-- =============================================================================
-- Virelith Migration: Activity Logs, User Sync Backfill, Complete Course Seeding & Realtime
-- Safe, idempotent migration (NO TRUNCATE). Run in Supabase Dashboard SQL Editor.
-- =============================================================================

-- 1. Safely ensure module/lesson text IDs work even on older UUID schemas
DO $$
DECLARE
  mod_type text;
  les_type text;
BEGIN
  SELECT data_type INTO mod_type
  FROM information_schema.columns
  WHERE table_schema = 'public' AND table_name = 'modules' AND column_name = 'id';

  SELECT data_type INTO les_type
  FROM information_schema.columns
  WHERE table_schema = 'public' AND table_name = 'lessons' AND column_name = 'id';

  IF mod_type = 'uuid' OR les_type = 'uuid' THEN
    ALTER TABLE public.lessons DROP CONSTRAINT IF EXISTS lessons_module_id_fkey;
    ALTER TABLE public.examples DROP CONSTRAINT IF EXISTS examples_lesson_id_fkey;
    ALTER TABLE public.quizzes DROP CONSTRAINT IF EXISTS quizzes_lesson_id_fkey;
    ALTER TABLE public.coding_challenges DROP CONSTRAINT IF EXISTS coding_challenges_lesson_id_fkey;
    ALTER TABLE public.lesson_progress DROP CONSTRAINT IF EXISTS lesson_progress_lesson_id_fkey;
    ALTER TABLE public.bookmarks DROP CONSTRAINT IF EXISTS bookmarks_lesson_id_fkey;

    IF mod_type = 'uuid' THEN
      ALTER TABLE public.modules ALTER COLUMN id DROP DEFAULT;
      ALTER TABLE public.modules ALTER COLUMN id TYPE TEXT USING id::TEXT;
      ALTER TABLE public.lessons ALTER COLUMN module_id TYPE TEXT USING module_id::TEXT;
    END IF;

    IF les_type = 'uuid' THEN
      ALTER TABLE public.lessons ALTER COLUMN id DROP DEFAULT;
      ALTER TABLE public.lessons ALTER COLUMN id TYPE TEXT USING id::TEXT;
      ALTER TABLE public.examples ALTER COLUMN lesson_id TYPE TEXT USING lesson_id::TEXT;
      ALTER TABLE public.quizzes ALTER COLUMN lesson_id TYPE TEXT USING lesson_id::TEXT;
      ALTER TABLE public.coding_challenges ALTER COLUMN lesson_id TYPE TEXT USING lesson_id::TEXT;
      ALTER TABLE public.lesson_progress ALTER COLUMN lesson_id TYPE TEXT USING lesson_id::TEXT;
      ALTER TABLE public.bookmarks ALTER COLUMN lesson_id TYPE TEXT USING lesson_id::TEXT;
    END IF;

    ALTER TABLE public.lessons
      ADD CONSTRAINT lessons_module_id_fkey FOREIGN KEY (module_id) REFERENCES public.modules(id) ON DELETE CASCADE;
    ALTER TABLE public.lesson_progress
      ADD CONSTRAINT lesson_progress_lesson_id_fkey FOREIGN KEY (lesson_id) REFERENCES public.lessons(id) ON DELETE CASCADE;
    ALTER TABLE public.bookmarks
      ADD CONSTRAINT bookmarks_lesson_id_fkey FOREIGN KEY (lesson_id) REFERENCES public.lessons(id) ON DELETE CASCADE;
  END IF;
END $$;

-- 2. Create real-time activity_logs table with strict RLS
CREATE TABLE IF NOT EXISTS public.activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  user_email TEXT NOT NULL DEFAULT '',
  user_name TEXT NOT NULL DEFAULT '',
  event_type TEXT NOT NULL CHECK (
    event_type IN (
      'signup',
      'login',
      'enroll',
      'lesson_complete',
      'payment_submit',
      'payment_verified',
      'certificate_issued',
      'admin_action'
    )
  ),
  course_id TEXT NOT NULL DEFAULT '',
  course_title TEXT NOT NULL DEFAULT '',
  lesson_id TEXT NOT NULL DEFAULT '',
  lesson_title TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL DEFAULT '',
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_activity_logs_created_at ON public.activity_logs (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_activity_logs_user_id ON public.activity_logs (user_id);
CREATE INDEX IF NOT EXISTS idx_activity_logs_event_type ON public.activity_logs (event_type);

ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins can view all activity logs" ON public.activity_logs;
DROP POLICY IF EXISTS "Authenticated users can log own activity" ON public.activity_logs;
DROP POLICY IF EXISTS "Admins can manage activity logs" ON public.activity_logs;

CREATE POLICY "Admins can view all activity logs"
ON public.activity_logs
FOR SELECT
TO authenticated
USING (public.is_admin());

CREATE POLICY "Authenticated users can log own activity"
ON public.activity_logs
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Admins can manage activity logs"
ON public.activity_logs
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- 3. Upgrade handle_new_user trigger so EVERY Supabase signup creates public.users, public.profiles, AND activity_logs automatically
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  resolved_name TEXT;
  resolved_email TEXT;
BEGIN
  resolved_email := COALESCE(NEW.email, '');
  resolved_name := COALESCE(
    NULLIF(TRIM(NEW.raw_user_meta_data->>'full_name'), ''),
    NULLIF(split_part(resolved_email, '@', 1), ''),
    'Student'
  );

  INSERT INTO public.users (id, full_name, email, avatar_url, role)
  VALUES (
    NEW.id,
    resolved_name,
    resolved_email,
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', ''),
    'student'
  )
  ON CONFLICT (id) DO UPDATE SET
    email = COALESCE(NULLIF(EXCLUDED.email, ''), public.users.email),
    full_name = COALESCE(NULLIF(EXCLUDED.full_name, ''), public.users.full_name);

  INSERT INTO public.profiles (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;

  INSERT INTO public.activity_logs (
    user_id,
    user_email,
    user_name,
    event_type,
    details,
    metadata
  )
  VALUES (
    NEW.id,
    resolved_email,
    resolved_name,
    'signup',
    'Registered new student account',
    jsonb_build_object('source', 'auth_trigger')
  );

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 4. Backfill any existing auth.users missing from public.users / public.profiles
INSERT INTO public.users (id, full_name, email, avatar_url, role, created_at)
SELECT
  au.id,
  COALESCE(
    NULLIF(TRIM(au.raw_user_meta_data->>'full_name'), ''),
    NULLIF(split_part(COALESCE(au.email, ''), '@', 1), ''),
    'Student'
  ),
  COALESCE(au.email, ''),
  COALESCE(au.raw_user_meta_data->>'avatar_url', ''),
  'student',
  COALESCE(au.created_at, now())
FROM auth.users au
ON CONFLICT (id) DO UPDATE SET
  email = COALESCE(NULLIF(EXCLUDED.email, ''), public.users.email),
  full_name = COALESCE(NULLIF(EXCLUDED.full_name, ''), public.users.full_name);

INSERT INTO public.profiles (user_id)
SELECT id FROM public.users
ON CONFLICT (user_id) DO NOTHING;

-- 5. Idempotently upsert all 8 courses, modules, and lessons so enrollments & lesson_progress FKs never fail
-- Course 1: Introduction to HTML (html)
INSERT INTO public.courses (id, title, slug, description, thumbnail, difficulty, estimated_hours, "order", status) VALUES ('a0e0a0e0-0000-0000-0000-000000000001', 'Introduction to HTML', 'html', 'Learn the language that structures the web. Create documents, layouts, inputs, forms, and semantic markup.', 'HTML5', 'beginner', 8, 1, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, thumbnail = EXCLUDED.thumbnail, difficulty = EXCLUDED.difficulty, estimated_hours = EXCLUDED.estimated_hours, "order" = EXCLUDED."order", status = EXCLUDED.status;
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-1', (SELECT id FROM public.courses WHERE slug = 'html' LIMIT 1), 'Introduction & History', 1) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-1', 'html-mod-1', 'What is HTML & History', 'what-is-html', '## What is HTML?

### Definition
**Definition:** **HTML** (HyperText Markup Language) is the standard markup language used to structure web pages and describe their semantic meaning to browsers.

### A Brief History
HTML was created by **Tim Berners-Lee** in 1991 at CERN. Over the years, it evolved through several iterations:
- **HTML 1.0 & 2.0**: Very basic layouts.
- **HTML 3.2 & 4.01**: Introduced tables and CSS integration.
- **HTML5**: Released in 2014, adding audio/video tags, local storage, semantic elements, and native graphics.

### Key Advantages
1. **Easy to Learn**: Simple, human-readable structure.
2. **Highly Compatible**: Works on every browser and device.
3. **SEO Friendly**: Structured semantic elements help search engine crawlers understand context.', 5, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-2', (SELECT id FROM public.courses WHERE slug = 'html' LIMIT 1), 'HTML Basics & Structure', 2) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-2', 'html-mod-2', 'The HTML Document Structure', 'document-structure', '## Document Structure

![HTML5 Document Structure & DOM Tree](/images/html/html-document-structure.jpg)

### Definition
**Definition:** Every HTML5 document must begin with a `<!DOCTYPE html>` declaration so the browser parses the page using modern HTML5 standards.

### Structure Breakdown
Here is the skeletal layout of any HTML file:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Webpage</title>
</head>
<body>
    <h1>Welcome to Virelith</h1>
    <p>This is paragraph text.</p>
</body>
</html>
```

### Explanations:
- \`<!DOCTYPE html>\`: Defines that this document is HTML5.
- \`<html>\`: The root element of an HTML page.
- \`<head>\`: Contains meta-information about the page.
- \`<body>\`: Contains the visible page content.', 7, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-3', (SELECT id FROM public.courses WHERE slug = 'html' LIMIT 1), 'HTML Forms & Inputs', 3) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-3', 'html-mod-3', 'HTML Forms & Inputs', 'html-forms', '## HTML Forms

![HTML Forms & Submission Flow](/images/html/html-forms-inputs.jpg)

### Definition
**Definition:** HTML forms collect structured user input through interactive controls and submit the collected data to a server or client handler for processing.

### Simple Form Code Example
Below is a simple registration form layout:

```html
<form action="/submit-form" method="POST">
  <label for="name">Name:</label>
  <input type="text" id="name" name="userName" placeholder="Your Name" required>

  <label for="email">Email:</label>
  <input type="email" id="email" name="userEmail" required>

  <button type="submit">Register</button>
</form>
```', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-4', (SELECT id FROM public.courses WHERE slug = 'html' LIMIT 1), 'HTML Semantic Elements', 4) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-4', 'html-mod-4', 'Semantic Markup', 'semantic-markup', '## Semantic Elements

![HTML Semantic Page Layout](/images/html/html-semantic-layout.jpg)

### Definition
**Definition:** A semantic element clearly describes its meaning and role in the document to both the browser and the developer.

### Structure Elements
Instead of using \`<div>\` for everything, HTML5 introduces semantic tags:
- \`<header>\`: Defines a header for a document or section.
- \`<nav>\`: Defines navigation links.
- \`<main>\`: Defines the main body content.
- \`<footer>\`: Defines a footer layout.', 6, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-5', (SELECT id FROM public.courses WHERE slug = 'html' LIMIT 1), '5. HTML Links & Anchors', 5) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-5', 'html-mod-5', 'HTML Links & Anchors', 'html-links', '## HTML Links & Anchors

### Definition
**Definition:** HTML Links & Anchors focuses on creating hyperlinks to navigate between web pages using anchor tags.

### Syntax & Example

```html
<a href="#">Success</a>
```

### Key Concepts
1. **Core Understanding**: Apply **HTML Links & Anchors** cleanly using standard HTML syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-6', (SELECT id FROM public.courses WHERE slug = 'html' LIMIT 1), '6. HTML Images & Media', 6) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-6', 'html-mod-6', 'HTML Images & Media', 'html-images', '## HTML Images & Media

### Definition
**Definition:** HTML Images & Media focuses on embedding pictures, audio clips, and video players in HTML documents.

### Syntax & Example

```html
<img src="success.png" alt="Success" />
```

### Key Concepts
1. **Core Understanding**: Apply **HTML Images & Media** cleanly using standard HTML syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-7', (SELECT id FROM public.courses WHERE slug = 'html' LIMIT 1), '7. HTML Lists & Layouts', 7) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-7', 'html-mod-7', 'HTML Lists & Layouts', 'html-lists', '## HTML Lists & Layouts

### Definition
**Definition:** HTML Lists & Layouts focuses on structuring text arrays with ordered, unordered, and description lists.

### Syntax & Example

```html
<ul><li>Success</li></ul>
```

### Key Concepts
1. **Core Understanding**: Apply **HTML Lists & Layouts** cleanly using standard HTML syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-8', (SELECT id FROM public.courses WHERE slug = 'html' LIMIT 1), '8. HTML Tables & Cells', 8) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-8', 'html-mod-8', 'HTML Tables & Cells', 'html-tables', '## HTML Tables & Cells

### Definition
**Definition:** HTML Tables & Cells focuses on arranging structured tabular data inside table rows and headers.

### Syntax & Example

```html
<table><tr><td>Success</td></tr></table>
```

### Key Concepts
1. **Core Understanding**: Apply **HTML Tables & Cells** cleanly using standard HTML syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-9', (SELECT id FROM public.courses WHERE slug = 'html' LIMIT 1), '9. HTML Meta & SEO', 9) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-9', 'html-mod-9', 'HTML Meta & SEO', 'html-seo', '## HTML Meta & SEO

### Definition
**Definition:** HTML Meta & SEO focuses on setting document page headers, page descriptions, and keywords for search bots.

### Syntax & Example

```html
<meta name="keywords" content="Success" />
```

### Key Concepts
1. **Core Understanding**: Apply **HTML Meta & SEO** cleanly using standard HTML syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-10', (SELECT id FROM public.courses WHERE slug = 'html' LIMIT 1), '10. HTML Audio & Video', 10) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-10', 'html-mod-10', 'HTML Audio & Video', 'html-media-tags', '## HTML Audio & Video

### Definition
**Definition:** HTML Audio & Video focuses on native HTML multimedia playing using audio and video controls.

### Syntax & Example

```html
<audio controls src="success.mp3"></audio>
```

### Key Concepts
1. **Core Understanding**: Apply **HTML Audio & Video** cleanly using standard HTML syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-11', (SELECT id FROM public.courses WHERE slug = 'html' LIMIT 1), '11. HTML Frames & iFrames', 11) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-11', 'html-mod-11', 'HTML Frames & iFrames', 'html-iframes', '## HTML Frames & iFrames

### Definition
**Definition:** HTML Frames & iFrames focuses on embedding secondary web pages using inline frame viewport tags.

### Syntax & Example

```html
<iframe src="success.html"></iframe>
```

### Key Concepts
1. **Core Understanding**: Apply **HTML Frames & iFrames** cleanly using standard HTML syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-12', (SELECT id FROM public.courses WHERE slug = 'html' LIMIT 1), '12. HTML Canvas Graphic', 12) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-12', 'html-mod-12', 'HTML Canvas Graphic', 'html-canvas', '## HTML Canvas Graphic

### Definition
**Definition:** HTML Canvas Graphic focuses on drawing dynamic scriptable 2D outlines and charts using JavaScript canvas.

### Syntax & Example

```html
<canvas id="success"></canvas>
```

### Key Concepts
1. **Core Understanding**: Apply **HTML Canvas Graphic** cleanly using standard HTML syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-13', (SELECT id FROM public.courses WHERE slug = 'html' LIMIT 1), '13. HTML SVG Drawings', 13) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-13', 'html-mod-13', 'HTML SVG Drawings', 'html-svg', '## HTML SVG Drawings

### Definition
**Definition:** HTML SVG Drawings focuses on rendering sharp, vector scale illustrations using inline SVG elements.

### Syntax & Example

```html
<svg><text y="20">Success</text></svg>
```

### Key Concepts
1. **Core Understanding**: Apply **HTML SVG Drawings** cleanly using standard HTML syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-14', (SELECT id FROM public.courses WHERE slug = 'html' LIMIT 1), '14. HTML Web Storage', 14) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-14', 'html-mod-14', 'HTML Web Storage', 'html-storage', '## HTML Web Storage

### Definition
**Definition:** HTML Web Storage focuses on caching local client string keys and session records inside the browser.

### Syntax & Example

```html
<div data-status="Success"></div>
```

### Key Concepts
1. **Core Understanding**: Apply **HTML Web Storage** cleanly using standard HTML syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";

-- Course 2: Styling Webpages with CSS (css)
INSERT INTO public.courses (id, title, slug, description, thumbnail, difficulty, estimated_hours, "order", status) VALUES ('a0e0a0e0-0000-0000-0000-000000000002', 'Styling Webpages with CSS', 'css', 'Master stylesheet languages, CSS variables, flexbox, layout grids, responsiveness, transitions, and theme triggers.', 'CSS3', 'beginner', 8, 2, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, thumbnail = EXCLUDED.thumbnail, difficulty = EXCLUDED.difficulty, estimated_hours = EXCLUDED.estimated_hours, "order" = EXCLUDED."order", status = EXCLUDED.status;
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-1', (SELECT id FROM public.courses WHERE slug = 'css' LIMIT 1), 'CSS Selectors & Styling', 1) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-1', 'css-mod-1', 'Selectors and Rules', 'selectors-and-rules', '## Introduction to CSS

### Definition
**Definition:** **CSS** (Cascading Style Sheets) defines the visual presentation, layout, colors, and typography of HTML elements across different screen sizes.

### Selectors
Selectors are used to "target" the HTML elements you want to style:
- **Element Selector**: Targets tags directly (e.g. \`p { color: red; }\`).
- **Class Selector**: Targets items using class attributes (e.g. \`.box { background: blue; }\`).
- **ID Selector**: Targets a unique element (e.g. \`#header { font-size: 24px; }\`).', 6, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-2', (SELECT id FROM public.courses WHERE slug = 'css' LIMIT 1), 'CSS Box Model', 2) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-2', 'css-mod-2', 'Margin, Padding, and Border', 'box-model', '## The CSS Box Model

![The CSS Box Model](/images/css/css-box-model.jpg)

### Definition
**Definition:** Every rendered HTML element is represented as a rectangular box composed of four concentric layers: content, padding, border, and margin.

### Structure of Box Model
- **Content**: The text/images inside.
- **Padding**: Clears an area around the content. Inside the border.
- **Border**: A border that goes around the padding and content.
- **Margin**: Clears an area outside the border.', 7, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-3', (SELECT id FROM public.courses WHERE slug = 'css' LIMIT 1), 'CSS Flexbox Layouts', 3) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-3', 'css-mod-3', 'Flexible Box Model', 'flexbox-layouts', '## Flexible Box Layout

![CSS Flexbox & CSS Grid Layouts](/images/css/css-flexbox-grid.jpg)

### Definition
**Definition:** Flexbox is a one-dimensional CSS layout model that distributes space and aligns items dynamically along a main axis or cross axis inside a container.

### Flex Properties
- \`display: flex;\`: Enables flex container settings.
- \`justify-content\`: Aligns items horizontally (e.g. center, space-between).
- \`align-items\`: Aligns items vertically.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-4', (SELECT id FROM public.courses WHERE slug = 'css' LIMIT 1), 'CSS Grid Layouts', 4) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-4', 'css-mod-4', 'Grid Columns and Templates', 'grid-layouts', '## CSS Grid Layout

![CSS Flexbox & CSS Grid Layouts](/images/css/css-flexbox-grid.jpg)

### Definition
**Definition:** CSS Grid is a two-dimensional layout system that manages both columns and rows simultaneously for responsive page architectures.

### Grid Templates
Define grid configurations using columns:
```css
.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr; /* 3 Columns */
  gap: 16px;
}
```', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-5', (SELECT id FROM public.courses WHERE slug = 'css' LIMIT 1), '5. CSS Text & Fonts', 5) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-5', 'css-mod-5', 'CSS Text & Fonts', 'css-fonts', '## CSS Text & Fonts

### Definition
**Definition:** CSS Text & Fonts focuses on customizing typography sizes, line heights, text alignments, and Google Fonts.

### Syntax & Example

```css
p { font-family: sans-serif; content: "Success"; }
```

### Key Concepts
1. **Core Understanding**: Apply **CSS Text & Fonts** cleanly using standard CSS syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-6', (SELECT id FROM public.courses WHERE slug = 'css' LIMIT 1), '6. CSS Colors & Backgrounds', 6) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-6', 'css-mod-6', 'CSS Colors & Backgrounds', 'css-colors', '## CSS Colors & Backgrounds

### Definition
**Definition:** CSS Colors & Backgrounds focuses on setting gradient backgrounds, opacities, and RGBA/HSL color configurations.

### Syntax & Example

```css
body { background: linear-gradient(to right, green, white); } /* Success */
```

### Key Concepts
1. **Core Understanding**: Apply **CSS Colors & Backgrounds** cleanly using standard CSS syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-7', (SELECT id FROM public.courses WHERE slug = 'css' LIMIT 1), '7. CSS Positioning', 7) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-7', 'css-mod-7', 'CSS Positioning', 'css-positioning', '## CSS Positioning

### Definition
**Definition:** CSS Positioning focuses on controlling element placements with relative, absolute, fixed, and sticky options.

### Syntax & Example

```css
.popup { position: fixed; top: 0; } /* Success */
```

### Key Concepts
1. **Core Understanding**: Apply **CSS Positioning** cleanly using standard CSS syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-8', (SELECT id FROM public.courses WHERE slug = 'css' LIMIT 1), '8. CSS Overflow & Clip', 8) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-8', 'css-mod-8', 'CSS Overflow & Clip', 'css-overflow', '## CSS Overflow & Clip

### Definition
**Definition:** CSS Overflow & Clip focuses on managing hidden text clippings and auto scrolling scrollbars for large elements.

### Syntax & Example

```css
.scroll { overflow: auto; } /* Success */
```

### Key Concepts
1. **Core Understanding**: Apply **CSS Overflow & Clip** cleanly using standard CSS syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-9', (SELECT id FROM public.courses WHERE slug = 'css' LIMIT 1), '9. CSS Float & Clear', 9) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-9', 'css-mod-9', 'CSS Float & Clear', 'css-floats', '## CSS Float & Clear

### Definition
**Definition:** CSS Float & Clear focuses on aligning text wrappers around floated images and clearing margin float offsets.

### Syntax & Example

```css
img { float: left; } .clear { clear: both; } /* Success */
```

### Key Concepts
1. **Core Understanding**: Apply **CSS Float & Clear** cleanly using standard CSS syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-10', (SELECT id FROM public.courses WHERE slug = 'css' LIMIT 1), '10. CSS Combinators', 10) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-10', 'css-mod-10', 'CSS Combinators', 'css-combinators', '## CSS Combinators

### Definition
**Definition:** CSS Combinators focuses on targeting specific nested children, adjacent elements, and sibling tags.

### Syntax & Example

```css
div > p { color: green; } /* Success */
```

### Key Concepts
1. **Core Understanding**: Apply **CSS Combinators** cleanly using standard CSS syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-11', (SELECT id FROM public.courses WHERE slug = 'css' LIMIT 1), '11. CSS Pseudo-classes', 11) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-11', 'css-mod-11', 'CSS Pseudo-classes', 'css-pseudo-classes', '## CSS Pseudo-classes

### Definition
**Definition:** CSS Pseudo-classes focuses on styling hover mouse pointers, active button states, and nth-child grids.

### Syntax & Example

```css
a:hover { color: green; } /* Success */
```

### Key Concepts
1. **Core Understanding**: Apply **CSS Pseudo-classes** cleanly using standard CSS syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-12', (SELECT id FROM public.courses WHERE slug = 'css' LIMIT 1), '12. CSS Pseudo-elements', 12) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-12', 'css-mod-12', 'CSS Pseudo-elements', 'css-pseudo-elements', '## CSS Pseudo-elements

### Definition
**Definition:** CSS Pseudo-elements focuses on inserting decorative elements using before/after contents and initial letters.

### Syntax & Example

```css
h1::before { content: "Success"; }
```

### Key Concepts
1. **Core Understanding**: Apply **CSS Pseudo-elements** cleanly using standard CSS syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-13', (SELECT id FROM public.courses WHERE slug = 'css' LIMIT 1), '13. CSS Transition Animations', 13) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-13', 'css-mod-13', 'CSS Transition Animations', 'css-transitions', '## CSS Transition Animations

### Definition
**Definition:** CSS Transition Animations focuses on smoothing layout property changes over a set duration time.

### Syntax & Example

```css
.btn { transition: background 0.3s ease; } /* Success */
```

### Key Concepts
1. **Core Understanding**: Apply **CSS Transition Animations** cleanly using standard CSS syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-14', (SELECT id FROM public.courses WHERE slug = 'css' LIMIT 1), '14. CSS Media Queries', 14) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-14', 'css-mod-14', 'CSS Media Queries', 'css-media-queries', '## CSS Media Queries

### Definition
**Definition:** CSS Media Queries focuses on designing responsive layouts matching mobile, tablet, and desktop viewports.

### Syntax & Example

```css
@media (max-width: 600px) { body { font-size: 14px; } } /* Success */
```

### Key Concepts
1. **Core Understanding**: Apply **CSS Media Queries** cleanly using standard CSS syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-15', (SELECT id FROM public.courses WHERE slug = 'css' LIMIT 1), '15. CSS Variables (Custom)', 15) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-15', 'css-mod-15', 'CSS Variables (Custom)', 'css-variables', '## CSS Variables (Custom)

### Definition
**Definition:** CSS Variables (Custom) focuses on declaring reusable theme tokens and variables inside root definitions.

### Syntax & Example

```css
:root { --success-color: green; }
```

### Key Concepts
1. **Core Understanding**: Apply **CSS Variables (Custom)** cleanly using standard CSS syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";

-- Course 3: Modern JavaScript (ES6+) (javascript)
INSERT INTO public.courses (id, title, slug, description, thumbnail, difficulty, estimated_hours, "order", status) VALUES ('a0e0a0e0-0000-0000-0000-000000000003', 'Modern JavaScript (ES6+)', 'javascript', 'Complete JavaScript guide from beginner to advanced: fundamentals, variables, control flow, functions, arrays, objects, DOM, events, ES6+ OOP, promises, async/await, Fetch API, and solved programs.', 'JS', 'intermediate', 18, 3, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, thumbnail = EXCLUDED.thumbnail, difficulty = EXCLUDED.difficulty, estimated_hours = EXCLUDED.estimated_hours, "order" = EXCLUDED."order", status = EXCLUDED.status;
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-1', (SELECT id FROM public.courses WHERE slug = 'javascript' LIMIT 1), '1. Introduction to JavaScript', 1) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('js-les-intro', 'js-mod-1', 'What is JavaScript, History, Features & Setup', 'introduction-to-javascript', '## Module 1: Introduction to JavaScript

![JavaScript Role, History & Adding to HTML](/images/javascript/js-intro-overview.svg)

### How to Use These Notes
Study one module at a time. Read the definition, understand the example, then type the code yourself in a browser console or code editor.
- **For theory**: Learn definitions, differences, features, and uses.
- **For practicals**: Type each program, run it, and change values to test your understanding.
- **For exams**: Practice the short and long questions at the end of the course.

### 1.1 What is JavaScript?
**Definition:** JavaScript is a high-level programming language commonly used to make websites interactive and dynamic. It can run in web browsers and also outside browsers using environments such as Node.js.

JavaScript can respond to user actions, validate forms, update page content, communicate with servers, and build complete web applications.

### 1.2 History
- JavaScript was created by **Brendan Eich** in **1995** for the Netscape browser.
- It was first developed under the name **Mocha**, then called **LiveScript**, and later **JavaScript**.
- **ECMAScript** is the standard specification on which JavaScript implementations are based.
- **ES6**, released in **2015**, introduced major modern features such as `let`, `const`, arrow functions, classes, promises, and modules.

### 1.3 Main Features

| Feature | Explanation |
| :--- | :--- |
| **High-level** | The language handles many low-level details for the programmer. |
| **Dynamic typing** | A variable can hold values of different types at different times. |
| **Event-driven** | Code can respond to clicks, key presses, form submissions, and other events. |
| **Multi-paradigm** | Supports procedural, object-oriented, and functional programming styles. |
| **Asynchronous** | Supports non-blocking operations through callbacks, promises, and async/await. |
| **Cross-platform** | Runs in modern browsers and several server-side and application environments. |

### 1.4 Uses of JavaScript
- Frontend web development and interactive user interfaces.
- Backend development using Node.js.
- Mobile and desktop applications using suitable frameworks.
- Browser games, animations, and visual effects.
- Working with APIs and dynamic data.

### 1.5 HTML vs CSS vs JavaScript

| Technology | Main Role | Example |
| :--- | :--- | :--- |
| **HTML** | Structure and content | Headings, paragraphs, buttons |
| **CSS** | Presentation and design | Colors, layout, fonts, spacing |
| **JavaScript** | Behavior and logic | Click actions, validation, dynamic updates |

### 1.6 Ways to Add JavaScript to HTML

**Inline:** Written in an HTML attribute (suitable only for very small demonstrations).
```html
<button onclick="alert(''Hello!'')">Click Me</button>
```

**Internal:** Written inside a `<script>` element in the HTML file.
```html
<!DOCTYPE html>
<html>
<body>
  <h1>Hello</h1>
  <script>
    console.log("Hello JavaScript");
  </script>
</body>
</html>
```

**External:** Stored in a separate `.js` file and linked to HTML (easier to maintain).
```html
<!-- index.html -->
<script src="script.js" defer></script>
```
```javascript
// script.js
console.log("Hello from an external file");
```

> **Note:** The `defer` attribute tells the browser to execute a classic external script after HTML parsing is complete.', 7, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-2', (SELECT id FROM public.courses WHERE slug = 'javascript' LIMIT 1), '2. Variables, Data Types and Operators', 2) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('js-les-1', 'js-mod-2', 'Variables, Data Types, Operators & Type Coercion', 'let-const-scopes', '## Module 2: Variables, Data Types and Operators

![JavaScript Variable Scopes: var, let & const](/images/javascript/js-scopes-variables.jpg)

### 2.1 Variables
**Definition:** A variable is a named binding used by a program to refer to a value. Variables allow data to be stored and reused.

```javascript
let studentName = "Nihal";
let age = 20;
const university = "Parul University";

console.log(studentName);
console.log(age);
console.log(university);
```

### 2.2 `var`, `let` and `const`

| Keyword | Scope | Reassignment | Redeclaration in same scope |
| :--- | :--- | :--- | :--- |
| `var` | Function-scoped | Allowed | Allowed |
| `let` | Block-scoped | Allowed | Not allowed |
| `const` | Block-scoped | Not allowed | Not allowed |

Use `const` by default when a binding should not be reassigned, and `let` when reassignment is needed. Avoid `var` in most modern code. A `const` object or array can still have its contents changed; `const` prevents reassignment of the binding.

### 2.3 Data Types
JavaScript has primitive types and the object type. Arrays and functions are specialized kinds of objects.

| Type | Meaning | Example |
| :--- | :--- | :--- |
| **String** | Text | `let name = ''Nihal'';` |
| **Number** | Integer and decimal numeric values | `let price = 99.5;` |
| **Boolean** | `true` or `false` | `let passed = true;` |
| **Undefined** | A declared variable without an assigned value | `let x;` |
| **Null** | Intentional absence of a value | `let data = null;` |
| **BigInt** | Very large integers | `let n = 123n;` |
| **Symbol** | Unique identifiers | `let id = Symbol(''id'');` |
| **Object** | Collection of properties | `let user = { name: ''A'' };` |

Use `typeof` to inspect value types. One well-known JavaScript behavior is `typeof null` returning `"object"` for historical reasons.

### 2.4 Operators

| Category | Operators | Purpose |
| :--- | :--- | :--- |
| **Arithmetic** | `+ - * / % ** ++ --` | Mathematical operations |
| **Assignment** | `= += -= *= /= %=` | Assign or update values |
| **Comparison** | `== === != !== > < >= <=` | Compare values |
| **Logical** | `&& || !` | Combine or reverse conditions |
| **Conditional** | `condition ? a : b` | Choose one of two expressions |

```javascript
console.log(5 == "5");   // true: loose equality
console.log(5 === "5");  // false: strict equality
```

### 2.5 Type Conversion and Coercion
**Type conversion** is an intentional conversion performed by the programmer. **Type coercion** is a conversion JavaScript performs automatically in certain operations.

```javascript
let text = "123";
let number = Number(text);
console.log(number + 1); // 124

console.log("5" + 2);    // "52" (string concatenation)
console.log("5" - 2);    // 3 (numeric conversion)
console.log(String(25)); // "25"
console.log(Boolean(1)); // true
```

### 2.6 Comments
```javascript
// Single-line comment

/*
  Multi-line comment
  Useful for longer explanations.
*/
```', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-3', (SELECT id FROM public.courses WHERE slug = 'javascript' LIMIT 1), '3. Conditional Statements and Loops', 3) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('js-les-2', 'js-mod-3', 'Conditionals, Switch, Loops & Break/Continue', 'conditionals-and-loops', '## Module 3: Conditional Statements and Loops

![Conditionals, Switch & Loop Control Flow](/images/javascript/js-conditionals-loops.svg)

### 3.1 Conditional Statements
Conditional statements control which block of code runs based on whether a condition is true or false.

#### `if`, `if-else`, and `else-if`
```javascript
let marks = 76;

if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 75) {
  console.log("Grade B");
} else if (marks >= 50) {
  console.log("Grade C");
} else {
  console.log("Fail");
}
```

#### Nested `if` & `switch`
```javascript
let day = 2;
switch (day) {
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  case 3: console.log("Wednesday"); break;
  default: console.log("Invalid day");
}
```
The `break` statement prevents execution from continuing into the next case. The `default` case runs when no case matches.

### 3.2 Loops
**Definition:** A loop repeats a block of code while a condition allows it to continue.

| Loop | Condition Check | Typical Use |
| :--- | :--- | :--- |
| `for` | Before each iteration | Counter-controlled repetition |
| `while` | Before each iteration | Repeat while a condition remains true |
| `do-while` | After each iteration | The body must run at least once |

```javascript
// for loop
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// do-while loop
let k = 1;
do {
  console.log(k);
  k++;
} while (k <= 5);
```

### 3.3 `break` and `continue`
```javascript
// break ends the loop
for (let i = 1; i <= 5; i++) {
  if (i === 3) break;
  console.log(i); // 1, 2
}

// continue skips the current iteration
for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;
  console.log(i); // 1, 2, 4, 5
}
```', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-4', (SELECT id FROM public.courses WHERE slug = 'javascript' LIMIT 1), '4. Functions, Scope and Hoisting', 4) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('js-les-functions', 'js-mod-4', 'Functions, Arrow Syntax, Callbacks, Scope & Hoisting', 'functions-scope-hoisting', '## Module 4: Functions, Scope and Hoisting

![Functions, Callbacks, Scope & Hoisting](/images/javascript/js-functions-hoisting.svg)

### 4.1 Function
**Definition:** A function is a reusable block of code designed to perform a particular task. It helps reduce repetition and organize a program.

```javascript
function greet() {
  console.log("Hello, student!");
}
greet();
```

### 4.2 Parameters, Arguments and Return
**Parameters** are names listed in the function definition. **Arguments** are the actual values passed when the function is called. `return` sends a result back to the caller.

```javascript
function add(a, b) { // a and b are parameters
  return a + b;
}
let result = add(10, 20); // 10 and 20 are arguments
console.log(result);      // 30
```

### 4.3 Function Expression & 4.4 Arrow Function
```javascript
const greetExpr = function() {
  console.log("Hello");
};

const addArrow = (a, b) => a + b;
const square = x => x * x;
```
Arrow functions have a shorter syntax and do not create their own `this` value. They are useful for callbacks, but are not interchangeable with every normal function.

### 4.5 Default Parameters & 4.6 Callback Functions
```javascript
function welcome(name = "Student") {
  console.log("Welcome " + name);
}
welcome();        // Welcome Student
welcome("Nihal"); // Welcome Nihal

// Callback: a function passed to another function to be called later
function processUser(name, callback) {
  console.log("User: " + name);
  callback();
}
processUser("Nihal", () => console.log("Processing finished"));
```

### 4.7 Scope

| Scope | Explanation |
| :--- | :--- |
| **Global scope** | Declared outside functions or blocks; accessible throughout its script or module context. |
| **Function scope** | A `var` binding declared inside a function is available within that function. |
| **Block scope** | `let` and `const` bindings declared inside a block `{}` are available only within that block. |

### 4.8 Hoisting
Hoisting describes how JavaScript processes declarations before executing code.
- `var` declarations are initialized with `undefined`.
- `let` and `const` are hoisted but cannot be accessed before initialization because of the **temporal dead zone (TDZ)** (throws a `ReferenceError`).
- Function declarations can generally be called before their position in the source.

```javascript
console.log(x); // undefined
var x = 10;

sayHello();     // "Hello"
function sayHello() {
  console.log("Hello");
}
```', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-5', (SELECT id FROM public.courses WHERE slug = 'javascript' LIMIT 1), '5. Arrays and Strings', 5) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('js-les-arrays-strings', 'js-mod-5', 'Arrays, Iteration Methods, Strings & Template Literals', 'arrays-and-strings', '## Module 5: Arrays and Strings

![JavaScript Arrays, Iteration Methods & Strings](/images/javascript/js-arrays-strings.svg)

### 5.1 Arrays
**Definition:** An array is an ordered collection that stores multiple values in one variable. Array indexes start at zero.

```javascript
let fruits = ["Apple", "Mango", "Banana"];
console.log(fruits[0]);     // Apple
console.log(fruits.length); // 3
```

### 5.2 Common Array Methods

| Method | Purpose |
| :--- | :--- |
| `push(value)` | Adds one or more elements at the end. |
| `pop()` | Removes and returns the last element. |
| `unshift(value)` | Adds one or more elements at the beginning. |
| `shift()` | Removes and returns the first element. |
| `includes(value)` | Checks whether a value exists. |
| `indexOf(value)` | Returns the first matching index, or `-1`. |
| `slice(start, end)` | Returns a shallow copy of a selected portion; does not change the original. |
| `splice(start, count, ...)` | Adds, removes, or replaces elements; changes the original. |
| `sort()` | Sorts elements; provide a comparator for numeric sorting. |
| `reverse()` | Reverses the array in place. |

### 5.3 Array Iteration Methods
- `forEach` runs a callback for each item.
- `map` creates a new transformed array.
- `filter` creates a new array containing items that pass a test.
- `reduce` combines items into one accumulated result.

```javascript
const values = [1, 2, 3, 4];
const doubled = values.map(v => v * 2);             // [2, 4, 6, 8]
const large = values.filter(v => v > 2);            // [3, 4]
const total = values.reduce((sum, v) => sum + v, 0); // 10
```

### 5.4 Multidimensional Arrays
```javascript
let matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
console.log(matrix[0][1]); // 2
console.log(matrix[2][0]); // 7
```

### 5.5 Strings
**Definition:** A string is a sequence of characters used to represent text. JavaScript strings are **immutable**, meaning string methods return new strings rather than changing the original string.

| Method / Property | Purpose |
| :--- | :--- |
| `length` | Returns the number of UTF-16 code units. |
| `toUpperCase()` / `toLowerCase()` | Returns uppercase or lowercase text. |
| `charAt(index)` | Returns the character at an index. |
| `indexOf(text)` | Finds the first occurrence. |
| `includes(text)` | Checks whether text is present. |
| `slice(start, end)` | Extracts a portion. |
| `replace(old, new)` | Replaces the first match by default. |
| `trim()` | Removes whitespace from both ends. |
| `split(separator)` | Splits a string into an array. |

### 5.6 Template Literals
Template literals use backticks. They allow expressions to be embedded with `${...}` and support multi-line strings.

```javascript
let name = "Nihal";
let age = 20;
console.log(`My name is ${name} and I am ${age} years old.`);
```', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-6', (SELECT id FROM public.courses WHERE slug = 'javascript' LIMIT 1), '6. Objects and Modern Object Syntax', 6) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('js-les-objects', 'js-mod-6', 'Objects, this, Destructuring, Spread, Rest & Constructors', 'objects-modern-syntax', '## Module 6: Objects and Modern Object Syntax

![Objects, Destructuring, Spread & Rest](/images/javascript/js-objects-syntax.svg)

### 6.1 Objects
**Definition:** An object is a collection of related data and functionality stored as key-value pairs. A key is also called a property name.

```javascript
let student = {
  name: "Nihal",
  age: 20,
  course: "B.Tech CSE"
};
console.log(student.name);
console.log(student["course"]);
```

### 6.2 Properties, Methods & 6.3 `this` Keyword
Properties hold information about an object; **methods** are functions stored as object properties.
The `this` keyword refers to a value determined by how a function is called. In a method call such as `object.method()`, `this` normally refers to the object before the dot. Arrow functions inherit `this` from their surrounding scope.

```javascript
const user = {
  name: "Nihal",
  showName() {
    console.log(this.name);
  }
};
user.showName(); // Nihal
```

### 6.4 Object Destructuring
```javascript
const student = { name: "Nihal", age: 20 };
const { name, age } = student;
console.log(name, age);
```

### 6.5 Spread Operator
The spread syntax expands elements of an iterable or properties of an object, often used to make shallow copies:
```javascript
const first = [1, 2, 3];
const second = [...first, 4, 5]; // [1, 2, 3, 4, 5]

const original = { name: "Nihal", age: 20 };
const updated = { ...original, age: 21 };
```

### 6.6 Rest Parameters
Rest parameters collect remaining function arguments into an array:
```javascript
function addAll(...numbers) {
  return numbers.reduce((sum, n) => sum + n, 0);
}
console.log(addAll(10, 20, 30)); // 60
```

### 6.7 Constructor Functions
```javascript
function Student(name, age) {
  this.name = name;
  this.age = age;
}
const s1 = new Student("Nihal", 20);
console.log(s1.name);
```', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-7', (SELECT id FROM public.courses WHERE slug = 'javascript' LIMIT 1), '7. DOM Manipulation', 7) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('js-les-dom', 'js-mod-7', 'DOM Tree, Selectors, Styles & Element Creation', 'dom-manipulation', '## Module 7: DOM Manipulation

![DOM Tree & Element Manipulation](/images/javascript/js-dom-tree.svg)

**DOM:** The Document Object Model is a programming interface that represents an HTML document as a tree of objects. JavaScript can use the DOM to read and update the page.

### 7.1 DOM Tree
An HTML document has a hierarchical structure: `document` contains `<html>`, which contains `<head>` and `<body>` elements, and child elements inside `<body>`.

### 7.2 Selecting Elements

| Method | Use |
| :--- | :--- |
| `getElementById(''id'')` | Selects the element with a given ID. |
| `getElementsByClassName(''class'')` | Returns a live `HTMLCollection` of matching class elements. |
| `getElementsByTagName(''tag'')` | Returns a live `HTMLCollection` of matching tag elements. |
| `querySelector(''selector'')` | Returns the first element matching a CSS selector. |
| `querySelectorAll(''selector'')` | Returns a static `NodeList` of matching elements. |

### 7.3 Changing Text and HTML
```javascript
// textContent changes text safely as plain text
document.getElementById("message").textContent = "Welcome!";

// innerHTML parses a string as HTML; only use trusted or safely sanitized content
document.getElementById("message").innerHTML = "<b>Welcome!</b>";
```

### 7.4 Changing CSS & 7.5 Creating / Removing Elements
```javascript
const heading = document.getElementById("title");
heading.style.color = "red";
heading.style.backgroundColor = "yellow";
heading.style.fontSize = "30px";

const paragraph = document.createElement("p");
paragraph.textContent = "A new paragraph";
document.body.appendChild(paragraph);
paragraph.remove();
```

### 7.6 Complete DOM Example
```html
<!DOCTYPE html>
<html>
<body>
  <h2 id="title">Original text</h2>
  <button id="changeBtn">Change text</button>
  <script>
    const title = document.getElementById("title");
    const button = document.getElementById("changeBtn");
    button.addEventListener("click", function() {
      title.textContent = "Text changed using JavaScript!";
      title.style.color = "green";
    });
  </script>
</body>
</html>
```', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-8', (SELECT id FROM public.courses WHERE slug = 'javascript' LIMIT 1), '8. Events and Event Handling', 8) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('js-les-events', 'js-mod-8', 'Event Types, addEventListener, Bubbling & Capturing', 'events-handling', '## Module 8: Events and Event Handling

![JavaScript Events: Capturing & Bubbling](/images/javascript/js-events-bubbling.svg)

**Definition:** An event is an action or occurrence detected by the browser, such as a click, key press, input change, or form submission. JavaScript can run code in response.

### 8.1 Common Events

| Event | Meaning |
| :--- | :--- |
| `click` | User clicks an element. |
| `dblclick` | User double-clicks an element. |
| `mouseover` / `mouseout` | Pointer enters or leaves an element. |
| `keydown` / `keyup` | Keyboard key is pressed or released. |
| `input` | User changes an input''s value. |
| `change` | A form control''s value is committed or changed. |
| `submit` | A form is submitted. |
| `load` | A resource or page finishes loading. |

### 8.2 `addEventListener()` & 8.3 Event Object
`addEventListener` attaches a handler function to an event, separates JS behavior from HTML markup, and allows multiple listeners on the same event.

```javascript
const button = document.querySelector("#btn");
button.addEventListener("click", function(event) {
  console.log("Event type:", event.type);
  console.log("Clicked element:", event.target);
});
```

### 8.4 Event Bubbling and Capturing
- **Bubbling:** The event starts at the target and travels upward through ancestors (default).
- **Capturing:** The event travels from ancestors toward the target. Pass `true` as the third argument to `addEventListener` to enable capture mode.

```javascript
parent.addEventListener("click", () => console.log("Parent bubbling handler"));
parent.addEventListener("click", () => console.log("Parent capturing handler"), true);
```

### 8.5 Form Event Example
```javascript
const form = document.querySelector("#signup");
form.addEventListener("submit", function(event) {
  event.preventDefault(); // stop normal page submission
  const name = document.querySelector("#name").value;
  console.log("Submitted name:", name);
});
```', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-9', (SELECT id FROM public.courses WHERE slug = 'javascript' LIMIT 1), '9. Advanced JavaScript: ES6+, OOP, Promises & Async/Await', 9) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('js-les-3', 'js-mod-9', 'ES6+ Classes, Inheritance, Error Handling & Modules', 'functions-classes', '## Module 9A: ES6+ Features, Classes, Inheritance & Error Handling

![ES6 Arrow Functions & JavaScript Classes](/images/javascript/js-functions-classes.jpg)

### 9.1 ES6+ Features
ES6 (ECMAScript 2015) and later editions introduced:
- `let` and `const` for block-scoped bindings
- Arrow functions for concise function expressions
- Template literals for interpolation and multi-line strings
- Destructuring for extracting array elements and object properties
- Spread and rest syntax
- Classes and inheritance syntax
- Promises and modules
- Default parameters

### 9.2 Classes & 9.3 Inheritance
**Definition:** A class is a template for creating objects. A `constructor` method initializes a newly created instance.
Inheritance allows a class to extend another class using `extends`, and a derived class uses `super()` to call the parent constructor.

```javascript
class Animal {
  constructor(name) {
    this.name = name;
  }
  eat() {
    console.log(this.name + " is eating");
  }
}

class Dog extends Animal {
  bark() {
    console.log(this.name + " is barking");
  }
}

const dog = new Dog("Tommy");
dog.eat();
dog.bark();
```

### 9.7 Error Handling (`try / catch / finally / throw`)
```javascript
try {
  const age = 15;
  if (age < 18) throw new Error("Age must be 18 or above");
  console.log("Allowed");
} catch (error) {
  console.log("Error:", error.message);
} finally {
  console.log("Validation finished");
}
```

### 9.8 JavaScript Modules
Modules split code into separate files. `export` makes values available to other modules; `import` brings exported values into a module.
```html
<script type="module" src="app.js"></script>
```', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('js-les-4', 'js-mod-9', 'Synchronous vs Asynchronous JS, Promises & Async/Await', 'async-javascript', '## Module 9B: Asynchronous JS, Promises & Async/Await

![Async JavaScript: Promises & Fetch API](/images/javascript/js-async-promises.svg)

### 9.4 Synchronous and Asynchronous JavaScript
- **Synchronous:** Statements normally run in order, and each operation completes before the next statement proceeds.
- **Asynchronous:** Operations such as timers and network requests complete later so the main thread can continue running other work.

```javascript
console.log("First");
setTimeout(() => console.log("Second"), 1000);
console.log("Third");
// Typical output: First -> Third -> Second
```

### 9.5 Promises
**Definition:** A Promise is an object representing the eventual completion or failure of an asynchronous operation. Its states are **pending**, **fulfilled**, and **rejected**.

```javascript
const promise = new Promise((resolve, reject) => {
  const success = true;
  if (success) resolve("Task completed");
  else reject(new Error("Task failed"));
});

promise
  .then(result => console.log(result))
  .catch(error => console.log(error.message))
  .finally(() => console.log("Finished"));
```

### 9.6 `async` and `await`
An `async` function always returns a Promise. The `await` keyword pauses that async function until the awaited Promise settles, without blocking the entire JavaScript environment.

```javascript
function getData() {
  return new Promise(resolve => setTimeout(() => resolve("Data received"), 1000));
}

async function display() {
  try {
    const result = await getData();
    console.log(result);
  } catch (error) {
    console.log(error);
  }
}
display();
```', 9, 2) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-10', (SELECT id FROM public.courses WHERE slug = 'javascript' LIMIT 1), '10. Browser APIs, Storage, JSON and Fetch', 10) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('js-les-browser-apis', 'js-mod-10', 'Window, Document, Storage, JSON, Fetch API & Timers', 'browser-apis-storage-fetch', '## Module 10: Browser APIs, Storage, JSON and Fetch

![Browser APIs, Storage, JSON & Fetch](/images/javascript/js-browser-apis-fetch.svg)

### 10.1 Window & 10.2 Document Objects
- **`window`**: Represents the browser window and acts as the global object in a classic browser script (`window.alert`, `confirm`, `prompt`).
- **`document`**: Represents the loaded web page and provides access to its DOM (`document.title`, `document.URL`).

### 10.3 Local Storage vs 10.4 Session Storage

| Local Storage | Session Storage |
| :--- | :--- |
| Persists until removed or browser data is cleared. | Usually lasts for the page session. |
| Shared by same-origin pages in the same browser storage area. | Separate page session storage for each tab. |
| Useful for persistent preferences. | Useful for temporary tab-specific state. |

```javascript
localStorage.setItem("name", "Nihal");
console.log(localStorage.getItem("name"));
localStorage.removeItem("name");
```

### 10.5 JSON (JavaScript Object Notation)
JSON is a text format used to exchange structured data between applications.
```javascript
const student = { name: "Nihal", age: 20 };
const jsonText = JSON.stringify(student); // Object -> JSON string
const parsed = JSON.parse(jsonText);      // JSON string -> JS value
console.log(parsed.name);
```

### 10.6 Fetch API
The Fetch API makes network requests and returns a Promise that resolves to a `Response`. Always check `response.ok` because HTTP error statuses (like 404/500) do not automatically reject the Fetch Promise.

```javascript
async function getUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error("HTTP error: " + response.status);
    const users = await response.json();
    console.log(users);
  } catch (error) {
    console.log("Request failed:", error.message);
  }
}
```

### 10.7 Timers
```javascript
const timeoutId = setTimeout(() => console.log("Runs once"), 2000);
const intervalId = setInterval(() => console.log("Repeats"), 2000);
clearTimeout(timeoutId);
clearInterval(intervalId);
```', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-11', (SELECT id FROM public.courses WHERE slug = 'javascript' LIMIT 1), '11. Solved JavaScript Practical Programs', 11) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('js-les-programs', 'js-mod-11', '12 Solved Practical JavaScript Programs', 'solved-practical-programs', '## Module 11: Solved JavaScript Practical Programs

![Solved Practical JavaScript Programs](/images/javascript/js-practical-programs.svg)

Run these practical programs in a browser console or the interactive compiler below.

### 11.1 Addition & 11.2 Even or Odd
```javascript
let a = 10, b = 20;
console.log("Addition =", a + b);

let num = 10;
console.log(num % 2 === 0 ? "Even number" : "Odd number");
```

### 11.3 Largest of Three Numbers & 11.4 Factorial
```javascript
let x = 10, y = 20, z = 30;
if (x >= y && x >= z) console.log("A is largest");
else if (y >= x && y >= z) console.log("B is largest");
else console.log("C is largest");

let fact = 1;
for (let i = 1; i <= 5; i++) fact *= i;
console.log("Factorial =", fact); // 120
```

### 11.5 Reverse a Number & 11.6 Check Prime Number
```javascript
let n = 1234, reverse = 0;
while (n > 0) {
  reverse = reverse * 10 + (n % 10);
  n = Math.floor(n / 10);
}
console.log(reverse); // 4321

let p = 7, isPrime = p > 1;
for (let i = 2; i <= Math.sqrt(p); i++) {
  if (p % i === 0) { isPrime = false; break; }
}
console.log(isPrime ? "Prime" : "Not prime");
```

### 11.7 Fibonacci Series & 11.8 Sum of Array Elements
```javascript
let f1 = 0, f2 = 1;
for (let i = 1; i <= 10; i++) {
  console.log(f1);
  const next = f1 + f2;
  f1 = f2;
  f2 = next;
}

const nums = [10, 20, 30, 40, 50];
let sum = 0;
for (let i = 0; i < nums.length; i++) sum += nums[i];
console.log("Sum =", sum); // 150
```

### 11.9 Palindrome String & 11.10 Simple Calculator
```javascript
const text = "madam";
const reversed = text.split("").reverse().join("");
console.log(text === reversed ? "Palindrome" : "Not palindrome");

let op = "+";
switch (op) {
  case "+": console.log(20 + 10); break;
  case "-": console.log(20 - 10); break;
  case "*": console.log(20 * 10); break;
  case "/": console.log(10 !== 0 ? 20 / 10 : "Cannot divide by zero"); break;
}
```

### 11.11 Find Largest Array Element & 11.12 Count Vowels
```javascript
const arr = [12, 45, 7, 89, 23];
let largest = arr[0];
for (const number of arr) if (number > largest) largest = number;
console.log("Largest =", largest); // 89

const str = "JavaScript Programming".toLowerCase();
let count = 0;
for (const char of str) if ("aeiou".includes(char)) count++;
console.log("Vowels =", count); // 6
```', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-12', (SELECT id FROM public.courses WHERE slug = 'javascript' LIMIT 1), '12. Exam Questions, Quick Revision & Roadmap', 12) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('js-les-revision', 'js-mod-12', '2/4/5-Mark Exam Q&A, Quick Revision Sheet & Projects', 'exam-questions-quick-revision', '## Module 12: Important Exam Questions & Quick Revision

![JavaScript Learning Roadmap & Mini Projects](/images/javascript/js-roadmap-projects.svg)

### 2-Mark Questions with Short Answers
1. **What is JavaScript?** A high-level programming language used to add dynamic behavior and interactivity to websites.
2. **What is a variable?** A named binding used to store or refer to a value in a program.
3. **What is DOM?** Document Object Model — represents an HTML page as a tree of objects.
4. **What is an array?** An ordered collection used to store multiple values in one variable.
5. **What is a function?** A reusable block of code that performs a particular task.
6. **What is an object?** A collection of key-value pairs representing related data and behavior.
7. **What is an event?** An action detected by the browser, such as a click or key press.
8. **What is JSON?** JavaScript Object Notation — a text format used to exchange data.
9. **What is a callback?** A function passed to another function to be called later or at a suitable time.
10. **What is a Promise?** Represents the eventual success or failure of an asynchronous operation.
11. **What is hoisting?** JavaScript’s processing of declarations before executing code in their scope.
12. **What is an arrow function?** A shorter function-expression syntax introduced in ES6.
13. **What is localStorage?** Stores string key-value data in the browser and persists until removed.
14. **What is the `this` keyword?** Refers to a value determined by how a function is called.
15. **What is Fetch API?** A browser interface for making network requests and handling responses.

### 4-Mark & 5-Mark Key Exam Topics
- **4-Mark Topics**: Features of JS; `var` vs `let` vs `const`; Data types; Conditional statements; Loops; Functions; Arrays & methods; DOM manipulation; Event handling; `localStorage` vs `sessionStorage`.
- **5-Mark Topics**: JS features & applications; Functions & types; Arrays & iteration methods; DOM & manipulation; Event handling (bubbling & capturing); ES6 features; Classes & inheritance (`Animal`/`Dog`); Promises & `async/await`; JSON methods; Fetch API with error handling.

### Quick Revision Sheet

| Keyword / Method | Use |
| :--- | :--- |
| `let` | Declare a block-scoped, reassignable binding. |
| `const` | Declare a block-scoped binding that cannot be reassigned. |
| `var` | Declare a function-scoped variable. |
| `function` / `return` | Declare a function and return a value. |
| `if / else` / `for / while` | Conditional branching and iteration. |
| `break` / `continue` | Exit a loop/switch or skip current iteration. |
| `class` / `extends` / `new` | Define classes, subclasses, and construct instances. |
| `async / await` | Work with Promises using async functions. |
| `try / catch` / `throw` | Handle or raise exceptions. |
| `push() / pop()` | Add/remove an array item at the end. |
| `map() / filter() / reduce()` | Transform, select, and combine array values. |
| `querySelector()` | Select the first CSS-selector match. |
| `addEventListener()` | Attach an event handler. |
| `JSON.stringify()` / `JSON.parse()` | Serialize to JSON text or parse JSON text to JS value. |
| `fetch()` | Make a network request. |

### Mini Projects & Practice Checklist

| Project | Concepts to Practice |
| :--- | :--- |
| **Calculator** | Variables, functions, conditions, DOM events |
| **To-Do List** | Arrays, objects, DOM, localStorage |
| **Weather App** | Fetch API, JSON, async/await, error handling |
| **Student Management** | Objects, arrays, forms, and CRUD operations |

- Write each example without copying it, change inputs and predict outputs, and build at least two small projects.
- **Final note:** These notes cover the core JavaScript language and commonly used browser APIs. Frameworks and libraries such as React, Angular, and Vue are separate topics built around JavaScript.', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";

-- Course 4: AngularJS Foundations (angularjs)
INSERT INTO public.courses (id, title, slug, description, thumbnail, difficulty, estimated_hours, "order", status) VALUES ('a0e0a0e0-0000-0000-0000-000000000004', 'AngularJS Foundations', 'angularjs', 'Master the legacy MVC framework AngularJS. Learn controllers, scopes, two-way data bindings, and custom directives.', 'AngularJS', 'intermediate', 10, 4, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, thumbnail = EXCLUDED.thumbnail, difficulty = EXCLUDED.difficulty, estimated_hours = EXCLUDED.estimated_hours, "order" = EXCLUDED."order", status = EXCLUDED.status;
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('ng-mod-1', (SELECT id FROM public.courses WHERE slug = 'angularjs' LIMIT 1), 'AngularJS MVC Basics', 1) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('ng-les-1', 'ng-mod-1', 'Directives & Controllers', 'directives-controllers', '## AngularJS Introduction

![AngularJS MVC & Two-Way Data Binding](/images/angularjs/ng-mvc-binding.jpg)

### Definition
**Definition:** **AngularJS** (Angular 1.x) is a JavaScript MVC framework developed by Google in 2010 that extends static HTML using custom attributes called **Directives**.

### Two-Way Data Binding
AngularJS syncs data automatically between model variables and user interface elements.

```html
<div ng-app="" ng-init="name=''Student''">
  <input type="text" ng-model="name">
  <p>Hello, {{name}}!</p>
</div>
```', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('ng-mod-2', (SELECT id FROM public.courses WHERE slug = 'angularjs' LIMIT 1), 'Scope Variables', 2) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('ng-les-2', 'ng-mod-2', 'Scopes and Binding', 'scopes-binding', '## The Scope Object ($scope)

![AngularJS MVC & Two-Way Data Binding](/images/angularjs/ng-mvc-binding.jpg)

### Definition
**Definition:** In AngularJS, `$scope` is the application object that acts as glue connecting JavaScript controller logic to HTML template views.

### Scope Example
Variables defined on \`$scope\` are rendered using double-curly brackets \`{{}}\`:

```html
<div ng-controller="UserCtrl">
  <p>Welcome, {{userName}}</p>
</div>
```', 6, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('ng-mod-3', (SELECT id FROM public.courses WHERE slug = 'angularjs' LIMIT 1), 'AngularJS Services & HTTP', 3) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('ng-les-3', 'ng-mod-3', 'Services & HTTP requests', 'http-services', '## AngularJS Services

![AngularJS $http Service & SPA Routing](/images/angularjs/ng-http-routing.jpg)

### Definition
**Definition:** AngularJS services are reusable singleton objects injected into controllers to share data, HTTP networking, timers, and business logic across views.

### The $http Service
The \`$http\` service reads data from web servers:
```javascript
app.controller("myCtrl", function($scope, $http) {
  $http.get("https://api.example.com")
    .then(function(response) {
      $scope.data = response.data;
    });
});
```', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('ng-mod-4', (SELECT id FROM public.courses WHERE slug = 'angularjs' LIMIT 1), 'AngularJS Routing & Filters', 4) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('ng-les-4', 'ng-mod-4', 'Routing & Filters', 'routing-filters', '## Routing in AngularJS

![AngularJS $http Service & SPA Routing](/images/angularjs/ng-http-routing.jpg)

### Definition
**Definition:** AngularJS routing builds Single Page Applications (SPAs) by mapping URL paths to templates and controllers via the `ngRoute` module and `$routeProvider`.

### Custom Filters
Filters format data outputs without altering actual models (e.g. \`{{ name | uppercase }}\`):
```javascript
app.filter("myUppercase", function() {
  return function(text) {
    return text.toUpperCase();
  };
});
```', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-5', (SELECT id FROM public.courses WHERE slug = 'angularjs' LIMIT 1), '5. AngularJS Expressions', 5) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-5', 'angularjs-mod-5', 'AngularJS Expressions', 'ng-expressions', '## AngularJS Expressions

### Definition
**Definition:** AngularJS Expressions focuses on writing template expressions inside double-curly brackets to output variables.

### Syntax & Example

```javascript
// AngularJS Expression evaluation
console.log("Success");
```

### Key Concepts
1. **Core Understanding**: Apply **AngularJS Expressions** cleanly using standard JAVASCRIPT syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-6', (SELECT id FROM public.courses WHERE slug = 'angularjs' LIMIT 1), '6. AngularJS ng-repeat list', 6) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-6', 'angularjs-mod-6', 'AngularJS ng-repeat list', 'ng-repeat', '## AngularJS ng-repeat list

### Definition
**Definition:** AngularJS ng-repeat list focuses on looping through list arrays to render repeating template elements.

### Syntax & Example

```javascript
// ng-repeat directive
console.log("Success");
```

### Key Concepts
1. **Core Understanding**: Apply **AngularJS ng-repeat list** cleanly using standard JAVASCRIPT syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-7', (SELECT id FROM public.courses WHERE slug = 'angularjs' LIMIT 1), '7. AngularJS ng-show & hide', 7) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-7', 'angularjs-mod-7', 'AngularJS ng-show & hide', 'ng-show-hide', '## AngularJS ng-show & hide

### Definition
**Definition:** AngularJS ng-show & hide focuses on conditionally showing or hiding HTML blocks based on boolean states.

### Syntax & Example

```javascript
// ng-show / ng-hide directives
console.log("Success");
```

### Key Concepts
1. **Core Understanding**: Apply **AngularJS ng-show & hide** cleanly using standard JAVASCRIPT syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-8', (SELECT id FROM public.courses WHERE slug = 'angularjs' LIMIT 1), '8. AngularJS Event Bindings', 8) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-8', 'angularjs-mod-8', 'AngularJS Event Bindings', 'ng-events', '## AngularJS Event Bindings

### Definition
**Definition:** AngularJS Event Bindings focuses on catching user interaction events using ng-click, ng-blur, and ng-change.

### Syntax & Example

```javascript
// ng-click handler
console.log("Success");
```

### Key Concepts
1. **Core Understanding**: Apply **AngularJS Event Bindings** cleanly using standard JAVASCRIPT syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-9', (SELECT id FROM public.courses WHERE slug = 'angularjs' LIMIT 1), '9. AngularJS Form Validation', 9) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-9', 'angularjs-mod-9', 'AngularJS Form Validation', 'ng-validation', '## AngularJS Form Validation

### Definition
**Definition:** AngularJS Form Validation focuses on enforcing required form fields, validation states, and helper alerts.

### Syntax & Example

```javascript
// Form validations
console.log("Success");
```

### Key Concepts
1. **Core Understanding**: Apply **AngularJS Form Validation** cleanly using standard JAVASCRIPT syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-10', (SELECT id FROM public.courses WHERE slug = 'angularjs' LIMIT 1), '10. AngularJS Custom Services', 10) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-10', 'angularjs-mod-10', 'AngularJS Custom Services', 'ng-custom-services', '## AngularJS Custom Services

### Definition
**Definition:** AngularJS Custom Services focuses on declaring custom singleton services using factory and service provider models.

### Syntax & Example

```javascript
// Custom services factory
console.log("Success");
```

### Key Concepts
1. **Core Understanding**: Apply **AngularJS Custom Services** cleanly using standard JAVASCRIPT syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-11', (SELECT id FROM public.courses WHERE slug = 'angularjs' LIMIT 1), '11. AngularJS Custom Directives', 11) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-11', 'angularjs-mod-11', 'AngularJS Custom Directives', 'ng-custom-directives', '## AngularJS Custom Directives

### Definition
**Definition:** AngularJS Custom Directives focuses on extending HTML with new tags, attributes, and isolated scope configurations.

### Syntax & Example

```javascript
// Custom directive definition
console.log("Success");
```

### Key Concepts
1. **Core Understanding**: Apply **AngularJS Custom Directives** cleanly using standard JAVASCRIPT syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-12', (SELECT id FROM public.courses WHERE slug = 'angularjs' LIMIT 1), '12. AngularJS Dependency Injection', 12) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-12', 'angularjs-mod-12', 'AngularJS Dependency Injection', 'ng-di', '## AngularJS Dependency Injection

### Definition
**Definition:** AngularJS Dependency Injection focuses on managing clean loosely-coupled architectures with dependency injections.

### Syntax & Example

```javascript
// Dependency injections
console.log("Success");
```

### Key Concepts
1. **Core Understanding**: Apply **AngularJS Dependency Injection** cleanly using standard JAVASCRIPT syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-13', (SELECT id FROM public.courses WHERE slug = 'angularjs' LIMIT 1), '13. AngularJS RootScope', 13) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-13', 'angularjs-mod-13', 'AngularJS RootScope', 'ng-rootscope', '## AngularJS RootScope

### Definition
**Definition:** AngularJS RootScope focuses on accessing global root level parameters shared across all controller views.

### Syntax & Example

```javascript
// $rootScope variables
console.log("Success");
```

### Key Concepts
1. **Core Understanding**: Apply **AngularJS RootScope** cleanly using standard JAVASCRIPT syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-14', (SELECT id FROM public.courses WHERE slug = 'angularjs' LIMIT 1), '14. AngularJS Watchers & Digest', 14) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-14', 'angularjs-mod-14', 'AngularJS Watchers & Digest', 'ng-digest', '## AngularJS Watchers & Digest

### Definition
**Definition:** AngularJS Watchers & Digest focuses on understanding the digest cycle, watch lists, and $apply scope triggers.

### Syntax & Example

```javascript
// $watch and $digest
console.log("Success");
```

### Key Concepts
1. **Core Understanding**: Apply **AngularJS Watchers & Digest** cleanly using standard JAVASCRIPT syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-15', (SELECT id FROM public.courses WHERE slug = 'angularjs' LIMIT 1), '15. AngularJS Component API', 15) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-15', 'angularjs-mod-15', 'AngularJS Component API', 'ng-components', '## AngularJS Component API

### Definition
**Definition:** AngularJS Component API focuses on structuring modern components using the AngularJS 1.5+ component definition.

### Syntax & Example

```javascript
// Component configuration
console.log("Success");
```

### Key Concepts
1. **Core Understanding**: Apply **AngularJS Component API** cleanly using standard JAVASCRIPT syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-16', (SELECT id FROM public.courses WHERE slug = 'angularjs' LIMIT 1), '16. AngularJS Constant & Value', 16) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-16', 'angularjs-mod-16', 'AngularJS Constant & Value', 'ng-constants', '## AngularJS Constant & Value

### Definition
**Definition:** AngularJS Constant & Value focuses on setting environment variables and configurations using constant services.

### Syntax & Example

```javascript
// Constants and values
console.log("Success");
```

### Key Concepts
1. **Core Understanding**: Apply **AngularJS Constant & Value** cleanly using standard JAVASCRIPT syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-17', (SELECT id FROM public.courses WHERE slug = 'angularjs' LIMIT 1), '17. AngularJS Animation', 17) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-17', 'angularjs-mod-17', 'AngularJS Animation', 'ng-animations', '## AngularJS Animation

### Definition
**Definition:** AngularJS Animation focuses on adding smooth transitions on DOM changes using ngAnimate stylesheet classes.

### Syntax & Example

```javascript
// ngAnimate setups
console.log("Success");
```

### Key Concepts
1. **Core Understanding**: Apply **AngularJS Animation** cleanly using standard JAVASCRIPT syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";

-- Course 5: Python Programming (python)
INSERT INTO public.courses (id, title, slug, description, thumbnail, difficulty, estimated_hours, "order", status) VALUES ('a0e0a0e0-0000-0000-0000-000000000005', 'Python Programming', 'python', 'Complete classroom-to-interview Python 3 mastery covering variables, data types, operators, conditionals, loops, strings, collections, functions, recursion, modules, files, exceptions, OOP, comprehensions, 15 solved programs, and exam Q&A.', 'Python', 'beginner', 22, 5, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, thumbnail = EXCLUDED.thumbnail, difficulty = EXCLUDED.difficulty, estimated_hours = EXCLUDED.estimated_hours, "order" = EXCLUDED."order", status = EXCLUDED.status;
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-1', (SELECT id FROM public.courses WHERE slug = 'python' LIMIT 1), '1. Introduction to Python', 1) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-1', 'py-mod-1', 'What is Python, Features, Indentation & First Program', 'introduction-to-python', '## Module 1: Introduction to Python

![Module 1: Introduction to Python & Execution Flow](/images/python/py-intro-overview.svg)

### How to Study Python
- Read each definition first to understand the purpose of the concept.
- Run every example in Python 3 using IDLE, VS Code, PyCharm, or the Virelith playground.
- Pay close attention to indentation—Python uses leading spaces to group blocks.
- Practice the solved programs at the end without looking at the solution first.

### 1.1 What is Python?
**Definition:** Python is a high-level, general-purpose programming language known for readable syntax, allowing programs to be written in fewer lines for automation, web development, data analysis, AI, and scientific computing.

A programming language lets us give instructions to a computer. Python provides clear keywords and rules for writing instructions that a Python interpreter can execute.

### 1.2 A Short History
- Python was created by **Guido van Rossum** and first released in **1991**.
- The name Python came from the comedy group *Monty Python*, not from the snake.
- Python is developed as an open-source language guided by the Python community and the Python Software Foundation (PSF).
- **Python 3** is the modern version used for all new projects.

### 1.3 Features of Python

| Feature | Simple Explanation |
| :--- | :--- |
| **Easy to read** | Its syntax is designed to be clear and readable. |
| **High-level** | Programmers do not normally manage low-level memory details. |
| **Interpreted execution** | Python code runs via bytecode and the Python virtual machine. |
| **Dynamically typed** | A variable name can refer to values of different types at different times. |
| **Portable** | The same program can run across Windows, macOS, and Linux with little or no change. |
| **Large library** | Includes rich built-in modules and an extensive third-party ecosystem. |
| **Object-oriented** | Supports classes, objects, inheritance, and core OOP principles. |

### 1.4 Where Python is Used
- **Web development**: Building websites and server applications.
- **Data analysis**: Cleaning, exploring, and visualizing datasets.
- **Artificial intelligence & ML**: Experimenting with models and intelligent apps.
- **Automation**: Handling repetitive tasks like renaming files or generating reports.
- **Scientific computing**: Solving mathematical and research problems.

### 1.5 First Python Program
```python
print("Hello, World!")
```
The `print()` function displays output on the screen. The text inside quotation marks is a string.

### 1.6 Comments and Indentation
A comment explains code to humans and is ignored at runtime. Single-line comments start with `#`. Four spaces are commonly used for indentation.

```python
# This is a comment
print("Welcome to Python")

if 5 > 2:
    print("Five is greater than two")
    print("Both lines belong to the if block")
```

**Note:** Incorrect indentation can cause an `IndentationError` or change the meaning of a program.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-2', (SELECT id FROM public.courses WHERE slug = 'python' LIMIT 1), '2. Variables, Identifiers, Keywords & Constants', 2) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-2', 'py-mod-2', 'Variables, Naming Rules, Multiple Assignment & Keywords', 'variables-identifiers-keywords', '## Module 2: Variables, Identifiers and Keywords

![Module 2: Variables, Identifiers & Keywords](/images/python/py-variables-keywords.svg)

### 2.1 Variables
**Definition:** A variable is a name that refers to a value in a program. It helps store information and reuse it later.

```python
name = "Nihal"
age = 20
course = "B.Tech CSE"

print(name)
print(age)
print(course)
```

Python does not require a separate declaration statement. Because Python is dynamically typed, the same name can later refer to a value of another type:

```python
value = 10
print(value)

value = "Python"
print(value)
```

### 2.2 Rules for Naming Variables
- A name can contain letters, digits, and underscores (`_`).
- A name cannot start with a digit.
- Spaces and hyphens are not allowed in a variable name.
- Python keywords cannot be used as variable names.
- Variable names are case-sensitive (`age` and `Age` are different).

| Valid Names | Invalid Names |
| :--- | :--- |
| `student_name` | `student name` (contains space) |
| `age2` | `2age` (starts with digit) |
| `total_marks` | `total-marks` (hyphen not allowed) |
| `_count` | `class` (reserved keyword) |

### 2.3 Multiple Assignment
```python
a, b, c = 10, 20, 30
print(a, b, c)

x = y = z = 0
print(x, y, z)
```

### 2.4 Keywords
Keywords are reserved words that have special syntactic meaning in Python (such as `if`, `else`, `for`, `while`, `def`, `return`, `class`, `try`, `except`, `import`, `True`, `False`, `None`).

```python
import keyword
print(keyword.kwlist)
```

### 2.5 Constants
Python does not strictly enforce constants, so by convention programmers name constants in `UPPERCASE`:

```python
PI = 3.14159
MAX_ATTEMPTS = 3
```', 7, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-3', (SELECT id FROM public.courses WHERE slug = 'python' LIMIT 1), '3. Data Types and Type Conversion', 3) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-3', 'py-mod-3', 'Data Types, type(), Casting & Mutability', 'data-types-conversion', '## Module 3: Data Types and Type Conversion

![Module 3: Data Types, Type Conversion & Mutability](/images/python/py-datatypes-conversion.svg)

### 3.1 What is a Data Type?
**Definition:** A data type defines what kind of value is being represented and what operations are suitable for it.

| Type | Meaning | Example |
| :--- | :--- | :--- |
| `int` | Whole numbers | `age = 20` |
| `float` | Numbers with a decimal part | `price = 99.50` |
| `complex` | Complex numbers | `z = 2 + 3j` |
| `str` | Text characters | `name = ''Nihal''` |
| `bool` | True or False | `is_passed = True` |
| `list` | Ordered, changeable collection | `marks = [70, 80, 90]` |
| `tuple` | Ordered, unchangeable collection | `point = (4, 5)` |
| `set` | Collection of unique elements | `ids = {1, 2, 3}` |
| `dict` | Key-value pairs | `user = {''name'': ''Nihal''}` |
| `NoneType` | Absence of a value | `result = None` |

### 3.2 Checking the Type
```python
age = 20
name = "Nihal"

print(type(age))   # <class ''int''>
print(type(name))  # <class ''str''>
```

### 3.3 Type Conversion
Type conversion changes a value from one data type to another using functions such as `int()`, `float()`, `str()`, and `bool()`.

```python
age_text = "20"
age_number = int(age_text)

price = 99
price_decimal = float(price)

number = 25
number_text = str(number)

print(age_number + 5)  # 25
print(price_decimal)   # 99.0
print(number_text)     # "25"
```

**Note:** Conversion fails with `ValueError` when the input cannot be parsed cleanly (for example, `int("hello")`).

### 3.4 Mutable and Immutable Types
A **mutable** object can be modified in place after creation; an **immutable** object cannot.

| Mutable Examples | Immutable Examples |
| :--- | :--- |
| `list`, `dict`, `set` | `int`, `float`, `bool`, `str`, `tuple` |

```python
items = [1, 2, 3]
items[0] = 99
print(items)  # [99, 2, 3]

word = "cat"
# Strings cannot change one character in place
word = "b" + word[1:]
print(word)   # bat
```', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-4', (SELECT id FROM public.courses WHERE slug = 'python' LIMIT 1), '4. Operators and Expressions', 4) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-4', 'py-mod-4', 'Arithmetic, Comparison, Logical, Membership & Identity Operators', 'operators-and-expressions', '## Module 4: Operators and Expressions

![Module 4: Operators & Expressions](/images/python/py-operators-expressions.svg)

### 4.0 Overview
**Definition:** An operator is a symbol or keyword that performs an operation on values, while an expression combines values, names, and operators to produce a result.

| Operator Group | Operators | Example |
| :--- | :--- | :--- |
| **Arithmetic** | `+ - * / // % **` | `10 // 3` gives `3` |
| **Comparison** | `== != > < >= <=` | `5 > 2` gives `True` |
| **Logical** | `and`, `or`, `not` | `age > 18 and passed` |
| **Assignment** | `= += -= *= /=` | `x += 2` |
| **Membership** | `in`, `not in` | `''a'' in ''cat''` |
| **Identity** | `is`, `is not` | `a is b` |
| **Bitwise** | `& | ^ ~ << >>` | `5 & 3` |

### 4.1 Arithmetic Operators
```python
a = 10
b = 3

print(a + b)   # 13
print(a - b)   # 7
print(a * b)   # 30
print(a / b)   # 3.333...
print(a // b)  # 3 (floor division)
print(a % b)   # 1 (remainder)
print(a ** b)  # 1000 (power)
```

### 4.2 Comparison Operators
```python
x = 10
y = 20

print(x == y)  # False
print(x != y)  # True
print(x < y)   # True
print(x >= y)  # False
```

### 4.3 Logical Operators
```python
age = 20
has_id = True

print(age >= 18 and has_id)  # True
print(age < 18 or has_id)    # True
print(not has_id)            # False
```

### 4.4 Membership and Identity
The `in` operator checks whether an item exists in a sequence. The `is` operator checks whether two names reference the **exact same object in memory**—use `==` for normal value comparison.

```python
colors = ["red", "blue"]
print("red" in colors)  # True

a = [1, 2]
b = [1, 2]
print(a == b)  # True: same contents
print(a is b)  # False: different objects
```', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-5', (SELECT id FROM public.courses WHERE slug = 'python' LIMIT 1), '5. Input and Output', 5) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-5', 'py-mod-5', 'print(), input() & Formatted f-Strings', 'input-and-output', '## Module 5: Input and Output

![Module 5: Input, Output & Formatted f-Strings](/images/python/py-input-output-fstrings.svg)

### 5.1 print() Function
**Definition:** The `print()` function writes text, numbers, variables, and multiple separated values to standard output.

```python
name = "Nihal"
age = 20

print("Name:", name)
print("Age:", age)
print("Python", "Programming", sep=" - ")
print("Hello", end=" ")
print("World")
```

### 5.2 input() Function
The `input()` function reads text typed by the user. It **always returns a string** (`str`), so convert it when arithmetic is needed.

```python
name = input("Enter your name: ")
print("Welcome", name)

age = int(input("Enter your age: "))
print("Next year you will be", age + 1)
```

### 5.3 Formatted Output (f-Strings)
Put `f` before the opening quote and write expressions directly inside curly braces `{}`.

```python
name = "Nihal"
marks = 85.5

print(f"{name} scored {marks} marks.")
print(f"Next year: {20 + 1}")
```', 6, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-6', (SELECT id FROM public.courses WHERE slug = 'python' LIMIT 1), '6. Conditional Statements', 6) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-6', 'py-mod-6', 'if, if-else, if-elif-else, Nested if & match-case', 'conditional-statements', '## Module 6: Conditional Statements

![Module 6: Conditional Statements & match-case](/images/python/py-conditionals-match.svg)

### 6.0 Overview
**Definition:** Conditional statements let a program make decisions by testing boolean conditions and running only the matching indented block.

### 6.1 if Statement
```python
age = 20
if age >= 18:
    print("You are eligible to vote")
```

### 6.2 if-else Statement
```python
number = 7
if number % 2 == 0:
    print("Even number")
else:
    print("Odd number")
```

### 6.3 if-elif-else Ladder
```python
marks = 76
if marks >= 90:
    grade = "A"
elif marks >= 75:
    grade = "B"
elif marks >= 50:
    grade = "C"
else:
    grade = "Fail"

print("Grade:", grade)
```

### 6.4 Nested if
```python
age = 20
has_id = True

if age >= 18:
    if has_id:
        print("Entry allowed")
    else:
        print("Please show your ID")
else:
    print("Entry not allowed")
```

### 6.5 match-case (Python 3.10+)
Python 3.10+ supports `match-case` for clean structural pattern matching:

```python
day = 2
match day:
    case 1:
        print("Monday")
    case 2:
        print("Tuesday")
    case 3:
        print("Wednesday")
    case _:
        print("Other day")
```', 7, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-7', (SELECT id FROM public.courses WHERE slug = 'python' LIMIT 1), '7. Loops and Loop Control', 7) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-7', 'py-mod-7', 'for, range(), while, Nested Loops & break/continue/pass', 'loops-and-control', '## Module 7: Loops and Loop Control

![Module 7: Loops & Loop Control (for, while, break, continue, pass)](/images/python/py-loops-control.svg)

### 7.0 Overview
**Definition:** A loop repeats a block of code multiple times over an iterable sequence or while a condition remains `True`.

### 7.1 for Loop & range()
A `for` loop iterates over items in a string, list, or `range(start, stop, step)`. Notice the `stop` value is excluded.

```python
for number in range(1, 6):
    print(number)  # 1, 2, 3, 4, 5

print(list(range(2, 11, 2)))  # [2, 4, 6, 8, 10]
```

### 7.2 while Loop
Ensure the loop variable updates so the condition eventually becomes `False`:

```python
count = 1
while count <= 5:
    print(count)
    count += 1
```

### 7.3 break, continue and pass

| Statement | Purpose |
| :--- | :--- |
| `break` | Immediately exits the nearest enclosing loop. |
| `continue` | Skips the rest of the current iteration and jumps to the next one. |
| `pass` | Does nothing; acts as a placeholder where syntax requires a statement. |

```python
for n in range(1, 6):
    if n == 3:
        continue
    if n == 5:
        break
    print(n)

def future_function():
    pass
```

### 7.4 Nested Loops
```python
for row in range(1, 4):
    for column in range(1, 4):
        print("*", end=" ")
    print()
```

### 7.5 for-else and while-else
A loop’s `else` block runs only when the loop completes normally without hitting `break`:

```python
for n in range(2, 5):
    print(n)
else:
    print("Loop completed normally")
```', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-8', (SELECT id FROM public.courses WHERE slug = 'python' LIMIT 1), '8. Strings and String Methods', 8) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-8', 'py-mod-8', 'Strings, Indexing, Slicing, Formatting & String Methods', 'strings-and-methods', '## Module 8: Strings and String Methods

![Module 8: Strings, Indexing, Slicing & Methods](/images/python/py-strings-methods.svg)

### 8.1 String
**Definition:** A string is an immutable sequence of characters used to represent text, written inside single, double, or triple quotes.

```python
name = "Nihal"
message = ''Welcome to Python''
paragraph = ''''''Python is easy to read.
It supports multi-line strings.''''''
```

### 8.2 Indexing and Slicing
```python
word = "PYTHON"

print(word[0])     # P
print(word[-1])    # N
print(word[1:4])   # YTH
print(word[:3])    # PYT
print(word[::2])   # PTO
```

### 8.3 Common String Methods

| Method | What It Does |
| :--- | :--- |
| `upper()` / `lower()` | Changes letter case in the returned string. |
| `capitalize()` / `title()` | Capitalizes the first character or each word. |
| `strip()` | Removes whitespace from both ends. |
| `replace(old, new)` | Returns a new string with replacements. |
| `find(text)` | Returns the first matching index, or `-1`. |
| `count(text)` | Counts non-overlapping occurrences. |
| `startswith()` / `endswith()` | Checks prefix or suffix match. |
| `split()` | Splits text into a list of strings. |
| `join(iterable)` | Joins strings using a separator. |

```python
text = "  learn python  "
print(text.strip())
print(text.upper())
print(text.replace("python", "programming"))

colors = "red,green,blue".split(",")
print(" - ".join(colors))
```

### 8.4 Checking Strings
```python
word = "Python123"
print(word.isalpha())    # False (digits present)
print(word.isdigit())    # False
print(word.isalnum())    # True
print("python".islower()) # True
```', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-9', (SELECT id FROM public.courses WHERE slug = 'python' LIMIT 1), '9. Lists, Tuples, Sets and Dictionaries', 9) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-9', 'py-mod-9', 'Python Collections Compared & Common Methods', 'python-collections', '## Module 9: Python Collections

![Module 9: Python Collections (List, Tuple, Set & Dictionary)](/images/python/py-collections-overview.svg)

### 9.1 List
**Definition:** A list is an ordered, mutable collection that can store duplicate values and items of different types.

```python
fruits = ["apple", "mango", "banana"]
fruits[1] = "orange"
fruits.append("grapes")
fruits.insert(1, "kiwi")
fruits.remove("apple")
last_item = fruits.pop()
print(fruits, "Removed:", last_item)
```

### 9.2 Common List Methods

| Method | Use |
| :--- | :--- |
| `append(x)` | Adds `x` at the end. |
| `insert(i, x)` | Inserts `x` at index `i`. |
| `extend(items)` | Appends all items from another iterable. |
| `remove(x)` | Removes the first matching value. |
| `pop(i)` | Removes and returns item at `i` (defaults to last). |
| `sort()` / `reverse()` | Sorts or reverses the list in place. |
| `index(x)` / `count(x)` | Finds first matching index or counts occurrences. |
| `clear()` | Removes all items. |

### 9.3 Tuple
**Definition:** A tuple is an ordered collection whose item references cannot be reassigned after creation.

```python
coordinates = (10, 20)
single_item = (5,)  # trailing comma marks a 1-item tuple
print(coordinates[0], type(single_item))
```

### 9.4 Set
**Definition:** A set is an unordered collection of unique hashable values that automatically removes duplicates.

```python
a = {1, 2, 3}
b = {3, 4, 5}
print(a | b)  # union
print(a & b)  # intersection
print(a - b)  # difference
```

### 9.5 Dictionary
**Definition:** A dictionary stores key-value pairs where keys must be unique and hashable.

```python
student = {"name": "Nihal", "age": 20, "course": "B.Tech CSE"}
student["age"] = 21
student["city"] = "Vadodara"
print(student.keys(), student.values(), student.items())
```

### 9.6 Difference Between List, Tuple, Set and Dictionary

| Collection | Ordered? | Mutable? | Duplicates |
| :--- | :--- | :--- | :--- |
| **List** | Yes | Yes | Allowed |
| **Tuple** | Yes | No (fixed references) | Allowed |
| **Set** | No guaranteed positional order | Yes | Not allowed |
| **Dictionary** | Insertion order preserved | Yes | Keys are unique |', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-10', (SELECT id FROM public.courses WHERE slug = 'python' LIMIT 1), '10. Functions, Arguments, Scope & Recursion', 10) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-10', 'py-mod-10', 'Functions, *args/**kwargs, Scope, Lambda, map/filter/reduce & Recursion', 'functions-scope-recursion', '## Module 10: Functions, Arguments, Scope and Recursion

![Module 10: Functions, Arguments, Scope & Recursion](/images/python/py-functions-recursion.svg)

### 10.1 Function
**Definition:** A function is a named, reusable block of code that performs a specific task, making programs modular, testable, and easier to maintain.

```python
def greet():
    print("Hello, welcome to Python!")

greet()
```

### 10.2 Parameters and Return Value
Parameters appear in the function definition; arguments are values passed during calls. Without an explicit `return`, a function returns `None`.

```python
def add(a, b):
    return a + b

print(add(10, 20))
```

### 10.3 Types of Arguments
```python
def introduce(name, age=20):
    print(name, age)

introduce("Nihal", 20)             # Positional
introduce(age=20, name="Nihal")    # Keyword
introduce("Student")               # Default

def total(*numbers):
    return sum(numbers)            # Variable positional (*args)

def show_details(**details):
    print(details)                 # Variable keyword (**kwargs)
```

### 10.4 Scope of Variables
A **local** variable lives inside a function; a **global** variable lives at module level. Use `global` to rebind a module-level name or `nonlocal` for an enclosing function scope.

### 10.5 Lambda, map(), filter() and reduce()
```python
from functools import reduce

numbers = [1, 2, 3, 4, 5]
squares = list(map(lambda x: x * x, numbers))
evens = list(filter(lambda x: x % 2 == 0, numbers))
total = reduce(lambda a, b: a + b, numbers)
print(squares, evens, total)
```

### 10.6 Recursion
Recursion occurs when a function calls itself. Always include a **base case** so calls terminate cleanly.

```python
def factorial(n):
    if n < 0:
        raise ValueError("n must not be negative")
    if n == 0 or n == 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))  # 120
```', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-11', (SELECT id FROM public.courses WHERE slug = 'python' LIMIT 1), '11. Modules, Packages & Built-ins', 11) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-11', 'py-mod-11', 'Importing Modules, Packages, pip & Essential Built-in Functions', 'modules-packages-builtins', '## Module 11: Modules, Packages and Built-in Functions

![Module 11: Modules, Packages & Built-in Functions](/images/python/py-modules-packages.svg)

### 11.1 Module
**Definition:** A module is a Python file containing reusable functions, classes, and variables that can be imported into other programs.

```python
# math_demo.py
def square(number):
    return number * number

# main.py
import math_demo
print(math_demo.square(5))
```

### 11.2 Importing Built-in Modules
```python
import math
import random
from datetime import date

print(math.sqrt(25), math.pi)
print(random.randint(1, 10))
print(date.today())
```

### 11.3 Package & pip
A **package** organizes related modules inside directories. Third-party packages are installed via `pip`:

```python
# Terminal command:
# python -m pip install requests
```

### 11.4 Useful Built-in Functions

| Function | Purpose |
| :--- | :--- |
| `print()` / `input()` | Console output and user keyboard input. |
| `len()` / `type()` | Item count and object class inspection. |
| `int()`, `float()`, `str()` | Convert values between types. |
| `range()` | Generate sequences of integers. |
| `sum()`, `min()`, `max()`, `abs()` | Numeric calculations and extrema. |
| `sorted()` | Returns a new sorted list. |
| `enumerate()` | Yields `(index, value)` pairs while iterating. |
| `zip()` | Iterates across multiple iterables in parallel. |', 7, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-12', (SELECT id FROM public.courses WHERE slug = 'python' LIMIT 1), '12. File Handling & Exception Handling', 12) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-12', 'py-mod-12', 'open(), Modes, Context Managers & try/except/else/finally/raise', 'file-and-exception-handling', '## Module 12: File Handling and Exception Handling

![Module 12: File Handling & Exception Handling](/images/python/py-files-exceptions.svg)

### 12.1 File Handling & Modes
**Definition:** File handling lets Python programs persist data to files and read it back later. Always prefer `with open(...)` because it closes the file automatically when the block finishes.

| Mode | Meaning |
| :--- | :--- |
| `r` | Read mode (file must exist). |
| `w` | Write mode (creates or overwrites existing file). |
| `a` | Append mode (adds data to the end). |
| `x` | Exclusive creation (fails if file already exists). |
| `b` / `t` | Binary mode modifier vs Text mode modifier (default). |

### 12.2 Writing, Reading & Appending Files
```python
with open("notes.txt", "w", encoding="utf-8") as file:
    file.write("Learning Python is useful.\n")

with open("notes.txt", "a", encoding="utf-8") as file:
    file.write("Practice every day.")

with open("notes.txt", "r", encoding="utf-8") as file:
    content = file.read()
    print(content)
```

### 12.3 Exception Handling
**Definition:** An exception is a runtime error detected while executing a program. Exception handling lets programs recover cleanly instead of crashing.

```python
try:
    number = int(input("Enter a number: "))
    result = 100 / number
    print("Result:", result)
except ValueError:
    print("Please enter a valid whole number.")
except ZeroDivisionError:
    print("You cannot divide by zero.")
else:
    print("Calculation completed.")
finally:
    print("Program ended.")
```

- `try`: Code that may raise an exception.
- `except`: Handles matching exceptions.
- `else`: Runs only if no exception occurred.
- `finally`: Always runs whether an exception occurred or not.

### 12.4 Raising an Exception Explicitly
```python
age = -2
if age < 0:
    raise ValueError("Age cannot be negative")
```', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-13', (SELECT id FROM public.courses WHERE slug = 'python' LIMIT 1), '13. Object-Oriented Programming in Python', 13) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-13', 'py-mod-13', 'Classes, __init__, Inheritance, Encapsulation, Polymorphism & Abstraction', 'python-oop', '## Module 13: Object-Oriented Programming in Python

![Python Object-Oriented Programming (Classes)](/images/python/py-classes-oop.svg)

### 13.1 What is OOP?
**Definition:** Object-Oriented Programming (OOP) organizes software around objects combining data (attributes) and behavior (methods), created from class blueprints.

### 13.2 Class, Object & Constructor (__init__)
`__init__` is an initializer called when a new instance is created, and `self` refers explicitly to that instance:

```python
class Student:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def display(self):
        print("Name:", self.name, "Age:", self.age)

student1 = Student("Nihal", 20)
student1.display()
```

### 13.3 Inheritance & Types of Inheritance
Inheritance lets a child class reuse or extend parent class behavior (single, multiple, multilevel, hierarchical, and hybrid).

```python
class Animal:
    def eat(self):
        print("Animal is eating")

class Dog(Animal):
    def bark(self):
        print("Dog is barking")
```

### 13.4 Encapsulation
Encapsulation bundles attributes and methods while controlling access (double-underscore `__balance` triggers name mangling).

```python
class BankAccount:
    def __init__(self, balance):
        self.__balance = balance

    def deposit(self, amount):
        if amount > 0:
            self.__balance += amount

    def get_balance(self):
        return self.__balance
```

### 13.5 Polymorphism & Method Overriding
Different classes can implement the same method interface in their own way, or a child class can override a parent method:

```python
class Cat:
    def sound(self): print("Meow")

class Dog:
    def sound(self): print("Bark")

for animal in [Cat(), Dog()]:
    animal.sound()
```

### 13.6 Abstraction
Use Python’s `abc` module (`ABC` and `@abstractmethod`) to define abstract interfaces that subclasses must implement:

```python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

class Square(Shape):
    def __init__(self, side):
        self.side = side
    def area(self):
        return self.side * self.side
```', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-14', (SELECT id FROM public.courses WHERE slug = 'python' LIMIT 1), '14. Comprehensions, Iterators, Generators & Standard Library', 14) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-14', 'py-mod-14', 'List/Dict/Set Comprehensions, yield Generators & Standard Library', 'comprehensions-generators-stdlib', '## Module 14: Comprehensions and Other Useful Concepts

![Module 14: Comprehensions, Generators & Standard Library](/images/python/py-comprehensions-generators.svg)

### 14.1 List Comprehension
**Definition:** A list comprehension is a concise expression for building a new list from any iterable, optionally filtering items with an `if` condition.

```python
numbers = [1, 2, 3, 4, 5]
squares = [n * n for n in numbers]
evens = [n for n in numbers if n % 2 == 0]
print(squares, evens)
```

### 14.2 Dictionary and Set Comprehensions
```python
squares_map = {n: n * n for n in range(1, 5)}
unique_lengths = {len(word) for word in ["cat", "dog", "python"]}
print(squares_map, unique_lengths)
```

### 14.3 Iterators and Generators
An **iterable** can be looped over; an **iterator** produces values one at a time. A **generator** function uses `yield` to produce items lazily, saving memory.

```python
def count_up_to(limit):
    number = 1
    while number <= limit:
        yield number
        number += 1

for value in count_up_to(3):
    print(value)
```

### 14.4 Useful Standard Library Modules

| Module | Common Use |
| :--- | :--- |
| `math` | Mathematical functions and constants. |
| `random` | Generating pseudo-random numbers and choices. |
| `datetime` | Working with dates, times, and durations. |
| `os` | Operating-system interfaces and environment info. |
| `pathlib` | Object-oriented file and directory paths. |
| `json` | Reading, parsing, and writing JSON data. |
| `statistics` | Mean, median, and basic statistical calculations. |
| `collections` | Specialized container types (`Counter`, `deque`, etc.). |', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-15', (SELECT id FROM public.courses WHERE slug = 'python' LIMIT 1), '15. Solved Python Practical Programs', 15) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-15', 'py-mod-15', '15 Solved Beginner-to-Intermediate Practical Programs', 'solved-python-programs', '## Module 15: Solved Python Practical Programs

![Module 15: 15 Solved Python Practical Programs](/images/python/py-practical-programs.svg)

### 15.1–15.3 Numbers & Comparisons
```python
# 1. Add Two Numbers
a, b = 10, 20
print("Sum =", a + b)

# 2. Check Even or Odd
number = 14
print("Even" if number % 2 == 0 else "Odd")

# 3. Largest of Three Numbers
x, y, z = 10, 20, 30
if x >= y and x >= z:
    print("X is largest")
elif y >= x and y >= z:
    print("Y is largest")
else:
    print("Z is largest")
```

### 15.4–15.6 Factorial, Prime Check & Fibonacci
```python
# 4. Factorial of a Number
num, factorial = 5, 1
for i in range(1, num + 1):
    factorial *= i
print("Factorial =", factorial)

# 5. Check Prime Number
n = 17
is_prime = n > 1 and all(n % i != 0 for i in range(2, int(n ** 0.5) + 1))
print("Prime" if is_prime else "Not prime")

# 6. Fibonacci Series
a, b = 0, 1
for _ in range(10):
    print(a, end=" ")
    a, b = b, a + b
```

### 15.7–15.11 Strings & Lists
```python
# 7. Reverse a String & 8. Palindrome Check
text = "madam"
print("Reversed:", text[::-1])
print("Palindrome" if text == text[::-1] else "Not palindrome")

# 9. Sum & 10. Largest Element in List
nums = [12, 45, 7, 89, 23]
print("Sum =", sum(nums), "Largest =", max(nums))

# 11. Count Vowels
vowels = sum(1 for ch in "Python Programming".lower() if ch in "aeiou")
print("Vowels =", vowels)
```

### 15.12–15.15 Table, Calculator, Word Count & Variable Swap
```python
# 12. Multiplication Table
for i in range(1, 11):
    print(f"5 x {i} = {5 * i}")

# 13. Simple Calculator Logic
def calc(a, b, op):
    if op == "+": return a + b
    if op == "-": return a - b
    if op == "*": return a * b
    if op == "/": return a / b if b != 0 else "Cannot divide by zero"
    return "Invalid operator"

# 14. Count Words
print("Word count =", len("Python is easy to learn".split()))

# 15. Swap Two Variables
a, b = 10, 20
a, b = b, a
print("Swapped:", a, b)
```', 12, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-16', (SELECT id FROM public.courses WHERE slug = 'python' LIMIT 1), '16. Exam Questions, Quick Revision & Learning Plan', 16) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-16', 'py-mod-16', '2/4/5-Mark Exam Q&A, Syntax Sheet & 6-Stage Learning Plan', 'python-exam-revision', '## Module 16: Important University Exam Questions & Revision

![Module 16: Python Learning Plan, Exam Revision & Projects](/images/python/py-revision-roadmap.svg)

### 2-Mark Questions with Short Answers
1. **What is Python?** A high-level, general-purpose programming language known for readable syntax.
2. **Who developed Python?** Guido van Rossum (first released in 1991).
3. **What is a variable?** A name that refers to a value in memory.
4. **What is indentation?** Leading whitespace used to group code blocks in Python.
5. **What is a keyword?** A reserved word with special syntactic meaning.
6. **List vs Tuple?** Both are ordered and allow duplicates; lists are mutable (`[]`) while tuple item references cannot be reassigned (`()`).
7. **Dictionary vs Set?** Dictionaries store unique key-value pairs; sets store unique unordered hashable values.
8. **What is recursion?** A technique in which a function calls itself until reaching a base case.
9. **What is an exception?** A runtime error handled via `try`, `except`, `else`, `finally`, and `raise`.

### 4-Mark & 5-Mark Focus Topics
- **Python Features & Data Types**: Explain readability, dynamic typing, portability, standard library, and mutable vs immutable types.
- **Conditionals & Loops**: Compare `if/elif/else`, `match-case`, `for`, `while`, `break`, `continue`, and `pass`.
- **Functions & OOP**: Explain `*args`/`**kwargs`, LEGB scope, `__init__`, `self`, inheritance, encapsulation, polymorphism, and abstraction.
- **Files & Exceptions**: Describe `with open()` modes (`r`, `w`, `a`, `x`) and the complete `try/except/else/finally` execution flow.

### Quick Revision: Python Syntax

| Syntax | Purpose |
| :--- | :--- |
| `print(value)` / `input(prompt)` | Console output and user input. |
| `type(val)` / `len(val)` | Inspect object type and length. |
| `if / elif / else` | Conditional branching. |
| `for item in iterable` / `while cond` | Sequence and condition loops. |
| `def name():` / `return value` | Function definition and output. |
| `class Name:` | Define an object blueprint. |
| `try / except / finally` | Graceful runtime error handling. |
| `with open(...) as f:` | Auto-closed file operations. |
| `list.append(x)` / `dict.get(k)` | Safe collection updates and lookups. |
| `str.split()` / `sep.join(items)` | Convert between strings and lists. |

### A 6-Stage Learning Plan

| Stage | What to Practice |
| :--- | :--- |
| **1. Basics** | `print`, variables, data types, input, and operators |
| **2. Logic** | Conditionals, `for`/`while` loops, and number programs |
| **3. Collections** | Strings, lists, tuples, sets, and dictionaries |
| **4. Reusable Code** | Functions, arguments, modules, and recursion |
| **5. Strong Foundations** | File I/O, exception handling, and OOP |
| **6. Projects** | Calculator, student marks manager, to-do list, quiz, and expense tracker |

**Tip:** Good programming comes from writing code, observing errors, fixing mistakes, and testing small examples until you can combine them into real projects.', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";

-- Course 6: Java Fundamentals (java)
INSERT INTO public.courses (id, title, slug, description, thumbnail, difficulty, estimated_hours, "order", status) VALUES ('a0e0a0e0-0000-0000-0000-000000000006', 'Java Fundamentals', 'java', 'Complete 15-module Java programming mastery covering JDK/JRE/JVM, primitives, Scanner, loops, methods, arrays, OOP, constructors, inheritance, interfaces, packages, exceptions, Collections, generics, multithreading, file I/O, and exam Q&A.', 'Java', 'advanced', 26, 6, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, thumbnail = EXCLUDED.thumbnail, difficulty = EXCLUDED.difficulty, estimated_hours = EXCLUDED.estimated_hours, "order" = EXCLUDED."order", status = EXCLUDED.status;
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-1', (SELECT id FROM public.courses WHERE slug = 'java' LIMIT 1), '1. Introduction to Java & Program Structure', 1) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-1', 'java-mod-1', 'Java Architecture, JDK/JRE/JVM, main() & Naming Rules', 'introduction-to-java', '## Module 1: Introduction to Java and Program Structure

![Module 1: Introduction to Java & JVM Architecture](/images/java/java-intro-jvm.svg)

### 1.1 What is Java?
**Definition:** Java is a high-level, class-based, object-oriented programming language developed by **James Gosling** at Sun Microsystems (first released in **1995**) whose source code compiles into platform-independent bytecode executed by the Java Virtual Machine (JVM).

### 1.2 Main Features of Java
- **Platform independent**: Bytecode runs on any operating system with a compatible JVM (*Write once, run anywhere*).
- **Object-oriented**: Organizes software around classes and objects with encapsulation, inheritance, and polymorphism.
- **Robust**: Strong type checking, exception handling, and automatic garbage collection prevent common runtime errors.
- **Multithreaded & Portable**: Built-in thread support and uniform primitive sizes across platforms.

### 1.3 JDK, JRE and JVM

| Term | Meaning |
| :--- | :--- |
| **JDK** | Java Development Kit — includes tools (`javac`, debugger) needed to develop and compile Java programs. |
| **JRE** | Java Runtime Environment — runtime libraries and components needed to run Java applications. |
| **JVM** | Java Virtual Machine — executes `.class` bytecode using interpretation and JIT compilation. |

### 1.4 First Java Program
```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Java!");
    }
}
```
- `class Main`: Declares a class matching the file name `Main.java`.
- `public static void main(String[] args)`: Entry-point method called by the JVM launcher without instantiating `Main`.
- `System.out.println`: Prints text and appends a new line.

### 1.5 Comments & Naming Rules
Supports single-line (`//`), multi-line (`/* ... */`), and Javadoc (`/** ... */`) comments. Identifiers are case-sensitive, may contain letters, digits, `_`, and `$`, cannot begin with a digit, and follow `ClassName` / `methodName` conventions.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-2', (SELECT id FROM public.courses WHERE slug = 'java' LIMIT 1), '2. Variables, Data Types & Operators', 2) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-2', 'java-mod-2', '8 Primitive Types, Casting, Integer Division & Operator Precedence', 'variables-datatypes-operators', '## Module 2: Variables, Data Types and Operators

![Module 2: Variables, Primitive Types & Operators](/images/java/java-variables-operators.svg)

### 2.1 Variables & 8 Primitive Data Types
**Definition:** A variable is a typed named storage location whose value can change at runtime; Java defines **8 primitive types**, while `String` is a reference class.

| Type | Typical Size / Range | Example |
| :--- | :--- | :--- |
| `byte` / `short` | 8-bit / 16-bit signed integer | `byte n = 10;` |
| `int` / `long` | 32-bit / 64-bit signed integer | `long pop = 900000L;` |
| `float` / `double` | 32-bit / 64-bit floating point | `double pi = 3.14159;` |
| `char` | 16-bit UTF-16 code unit | `char ch = ''A'';` |
| `boolean` | `true` or `false` | `boolean ok = true;` |

### 2.2 Constants (`final`) & Type Casting
```java
final double PI = 3.14159;     // constant reference

int a = 10;
double x = a;                  // widening conversion (automatic)

double price = 9.8;
int whole = (int) price;       // narrowing conversion -> 9
```

### 2.3 Operators, Integer Division & Precedence
- **Arithmetic / Unary / Conditional**: `+ - * / %`, `++ --`, `cond ? val1 : val2`
- **Relational & Logical**: `== != > < >= <=`, `&& || !`
- **Integer division**: `5 / 2` evaluates to `2`; use `5.0 / 2` for `2.5`.
- **Precedence**: `2 + 3 * 4` equals `14`, whereas `(2 + 3) * 4` equals `20`.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-3', (SELECT id FROM public.courses WHERE slug = 'java' LIMIT 1), '3. Input, Output & Decision Statements', 3) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-3', 'java-mod-3', 'print/println/printf, Scanner, if-else Ladder & switch', 'io-and-decisions', '## Module 3: Input, Output and Decision Statements

![Module 3: Output, Scanner Input & Decision Statements](/images/java/java-scanner-decisions.svg)

### 3.1 Output (`print`, `println`, `printf`) & `Scanner` Input
**Definition:** `System.out` prints formatted or line-terminated output, while `java.util.Scanner` reads primitive and `String` tokens from standard input.

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter age: ");
        int age = sc.nextInt();
        System.out.printf("Age = %d%n", age);
        sc.close();
    }
}
```

**Note:** When mixing `nextInt()` with `nextLine()`, remember that `nextInt()` leaves the newline separator in the buffer.

### 3.2 `if`, `if-else`, `else-if` Ladder & `switch`
```java
int marks = 82;
if (marks >= 90)      System.out.println("Grade A+");
else if (marks >= 75) System.out.println("Grade A");
else if (marks >= 60) System.out.println("Grade B");
else                  System.out.println("Needs improvement");

int day = 2;
switch (day) {
    case 1: System.out.println("Monday"); break;
    case 2: System.out.println("Tuesday"); break;
    default: System.out.println("Unknown day");
}
```

Use `break` to avoid fall-through in classic `switch` blocks, or use ternary `(a > b) ? a : b` for short expressions.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-4', (SELECT id FROM public.courses WHERE slug = 'java' LIMIT 1), '4. Loops & Control-Transfer Statements', 4) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-4', 'java-mod-4', 'for, while, do-while, Enhanced For-Each & break/continue/return', 'loops-and-control-transfer', '## Module 4: Loops and Control-Transfer Statements

![Module 4: Loops & Control-Transfer Statements](/images/java/java-loops-control.svg)

### 4.1 `for`, `while`, `do-while` & Enhanced `for-each`
**Definition:** Loops repeat a block of statements either for a counted range or until a controlling condition changes.

```java
// Standard for loop & while loop
for (int i = 1; i <= 5; i++) {
    System.out.print(i + " ");
}

// Enhanced for loop across arrays/collections
int[] values = {10, 20, 30};
for (int value : values) {
    System.out.println(value);
}
```

### 4.2 Difference Between Loops

| Loop | Condition Checked | Minimum Runs |
| :--- | :--- | :--- |
| `for` | Before each iteration | `0` |
| `while` | Before each iteration | `0` |
| `do-while` | After the body | `1` |

### 4.3 Jump Statements & Common Errors
- `break`: Exits the nearest loop or `switch`.
- `continue`: Skips the remainder of the current iteration.
- `return`: Exits the current method and optionally returns a value.

**Warning:** Always update the loop counter to prevent infinite loops and verify `<` vs `<=` boundaries carefully.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-5', (SELECT id FROM public.courses WHERE slug = 'java' LIMIT 1), '5. Methods, Parameters & Recursion', 5) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-5', 'java-mod-5', 'Methods, Java Pass-by-Value, Overloading, Recursion & Scope', 'methods-parameters-recursion', '## Module 5: Methods, Parameters and Recursion

![Module 5: Methods, Parameters, Scope & Recursion](/images/java/java-methods-recursion.svg)

### 5.1 Methods & Pass-by-Value in Java
**Definition:** A method is a named block inside a class performing a reusable operation; **Java always passes arguments by value** (primitives pass a value copy; objects pass a copy of the reference value).

```java
public class Main {
    static int add(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        System.out.println(add(4, 6));
    }
}
```

### 5.2 Method Overloading & Recursion
Method overloading defines multiple methods with the same name but distinct parameter lists (return type alone cannot overload). Recursive methods require a **base case**:

```java
static int area(int side)              { return side * side; }
static int area(int length, int width) { return length * width; }

static int factorial(int n) {
    if (n <= 1) return 1;        // base case
    return n * factorial(n - 1);
}
```

### 5.3 Variable Scope
- **Local variable**: Declared inside a method/block; exists only in that scope.
- **Instance variable**: Belongs to each object instance.
- **Static variable**: Belongs to the class and is shared across all instances.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-6', (SELECT id FROM public.courses WHERE slug = 'java' LIMIT 1), '6. Arrays and Strings', 6) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-6', 'java-mod-6', '1D & 2D Arrays, String Immutability, .equals() & StringBuilder', 'arrays-and-strings', '## Module 6: Arrays and Strings

![Module 6: Arrays, String Immutability & StringBuilder](/images/java/java-arrays-strings.svg)

### 6.1 1D & 2D Arrays
**Definition:** A Java array holds a fixed number of same-type elements accessed via 0-based indexes with length available via the `.length` field.

```java
int[] marks = {70, 80, 65, 90, 75};
System.out.println(marks[0] + " len=" + marks.length);

int[][] matrix = {{1, 2, 3}, {4, 5, 6}};
System.out.println(matrix[1][2]); // 6
```

### 6.2 String Immutability & `.equals()` vs `==`
Java `String` objects are **immutable**. Always use `.equals()` to compare string contents rather than `==`, which compares object references:

```java
String a = new String("Java");
String b = new String("Java");

System.out.println(a.equals(b)); // true
System.out.println(a == b);      // false (different references)
```

### 6.3 `StringBuilder` & Common String Methods
Use `StringBuilder` for repeated modifications (`.append()`, `.insert()`). Essential `String` methods include `length()`, `charAt(index)`, `equals()`, `substring(start, end)`, `toUpperCase()`, `toLowerCase()`, and `contains()`.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-7', (SELECT id FROM public.courses WHERE slug = 'java' LIMIT 1), '7. Classes, Objects & Encapsulation', 7) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-7', 'java-mod-7', 'Class Blueprints, Encapsulation, Getters/Setters, this & Abstraction', 'classes-objects-encapsulation', '## Module 7: Classes, Objects and Encapsulation

![Module 7: Classes, Objects & Encapsulation](/images/java/java-classes-encapsulation.svg)

### 7.1 Class, Object & Encapsulation
**Definition:** A class defines fields and methods as a blueprint for objects; **encapsulation** bundles state and behavior while restricting direct field access via `private` fields and `public` getters/setters.

```java
class BankAccount {
    private double balance;

    public void deposit(double amount) {
        if (amount > 0) balance += amount;
    }

    public double getBalance() {
        return balance;
    }
}
```

### 7.2 `this` Keyword & Abstraction
`this` refers to the current object instance—commonly used to disambiguate instance fields from parameters (`this.name = name`). **Abstraction** exposes useful operations like `deposit()` while hiding internal implementation steps.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-8', (SELECT id FROM public.courses WHERE slug = 'java' LIMIT 1), '8. Constructors, static and final', 8) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-8', 'java-mod-8', 'Constructors, Overloading, this()/super(), static & final', 'constructors-static-final', '## Module 8: Constructors, static and final

![Module 8: Constructors, static & final Keywords](/images/java/java-constructors-static-final.svg)

### 8.1 Constructors, Overloading & `this()` / `super()`
**Definition:** A constructor initializes a newly instantiated object, shares the exact class name, and has **no return type** (not even `void`).

- **Default / No-arg constructor** vs **Parameterized constructor**
- `this()` invokes another overloaded constructor in the same class; `super()` calls the parent constructor (must be the first statement under classic rules).

### 8.2 `static` and `final` Keywords
- `static`: Belongs to the class rather than any single instance (e.g., `Counter.count`). Static methods cannot directly access instance members without an object.
- `final`: A `final` variable can only be assigned once; a `final` method cannot be overridden; a `final` class cannot be extended.

### 8.3 Constructor vs Method

| Constructor | Method |
| :--- | :--- |
| Initializes a new object | Performs an operation |
| Same name as class | Any valid identifier |
| Has no return type | Has a return type or `void` |
| Runs when an object is created | Runs when explicitly called |', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-9', (SELECT id FROM public.courses WHERE slug = 'java' LIMIT 1), '9. Inheritance and Method Overriding', 9) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-9', 'java-mod-9', 'extends, Inheritance Forms, super & @Override', 'inheritance', '## Module 9: Inheritance and Method Overriding

![Java OOP Pillars & Inheritance (extends)](/images/java/java-oop-inheritance.svg)

### 9.1 Inheritance & `extends`
**Definition:** Inheritance lets a subclass acquire accessible fields and methods from a superclass using `extends`, modeling an *is-a* relationship. Every Java class ultimately inherits from `Object`.

- Forms taught in Java: **Single**, **Multilevel**, and **Hierarchical**. (Java does **not** allow multiple inheritance of classes; use interfaces instead.)

### 9.2 `super` Keyword & Method Overriding (`@Override`)
```java
class Animal {
    void sound() {
        System.out.println("Some sound");
    }
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Bark");
    }
}
```

**Note:** Use `super` to call a superclass constructor or overridden method, and prefer composition when one class merely *uses* another.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-10', (SELECT id FROM public.courses WHERE slug = 'java' LIMIT 1), '10. Polymorphism, Abstraction & Interfaces', 10) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-10', 'java-mod-10', 'Dynamic Method Dispatch, Abstract Classes & Interfaces', 'interfaces', '## Module 10: Polymorphism, Abstraction and Interfaces

![Java Interfaces & Abstraction (implements)](/images/java/java-interfaces-abstraction.svg)

### 10.1 Run-Time Polymorphism & Dynamic Method Dispatch
**Definition:** Polymorphism enables one interface to work across many object forms—when an overridden method is invoked via a superclass reference (`Animal a = new Cat();`), the JVM picks the actual runtime object''s method dynamically.

### 10.2 Abstract Class vs Interface
```java
abstract class Shape {
    abstract double area();
}

interface Printable {
    void print(); // implicitly public abstract
}
```

| Abstract Class | Interface |
| :--- | :--- |
| A class can `extend` **one** class | A class can `implement` **multiple** interfaces |
| Can have instance fields & constructors | Cannot be instantiated; fields are constants |
| Useful for shared base state & code | Useful for defining a capability or contract |', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-11', (SELECT id FROM public.courses WHERE slug = 'java' LIMIT 1), '11. Packages and Access Modifiers', 11) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-11', 'java-mod-11', 'package, import, Built-in Packages & Visibility Matrix', 'packages-access-modifiers', '## Module 11: Packages and Access Modifiers

![Module 11: Packages & Access Modifiers](/images/java/java-packages-modifiers.svg)

### 11.1 Packages & `import`
**Definition:** A package groups related classes and interfaces into a namespace to organize projects, avoid name collisions, and control access boundaries.

- Common built-in packages: `java.lang` (imported automatically), `java.util` (Collections, `Scanner`), `java.io`, and `java.nio.file`.

### 11.2 Access Modifiers Matrix

| Modifier | Same Class | Same Package | Subclass (Other Pkg) | Other Packages |
| :--- | :--- | :--- | :--- | :--- |
| `private` | Yes | No | No | No |
| `default` (none) | Yes | Yes | No | No |
| `protected` | Yes | Yes | Yes (via inheritance) | No |
| `public` | Yes | Yes | Yes | Yes |', 7, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-12', (SELECT id FROM public.courses WHERE slug = 'java' LIMIT 1), '12. Exception Handling', 12) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-12', 'java-mod-12', 'Throwable, try/catch/finally, throw vs throws, Checked vs Unchecked & AutoCloseable', 'exception-handling', '## Module 12: Exception Handling

![Module 12: Exception Handling in Java](/images/java/java-exceptions.svg)

### 12.1 Exception Hierarchy & `try / catch / finally`
**Definition:** An exception interrupts normal control flow at runtime; `Throwable` is the root hierarchy splitting into `Error` (serious JVM issues) and `Exception` (application-recoverable problems).

```java
try {
    int result = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero");
} finally {
    System.out.println("Cleanup runs anyway");
}
```

### 12.2 `throw` vs `throws` & Checked vs Unchecked

| Checked Exceptions | Unchecked Exceptions |
| :--- | :--- |
| Checked by compiler (must handle or declare `throws`) | Subclasses of `RuntimeException` (not compiler-enforced) |
| Examples: `IOException`, `SQLException` | Examples: `NullPointerException`, `ArithmeticException` |

### 12.3 `try-with-resources`
Resources implementing `AutoCloseable` inside `try (...)` close automatically at block exit:

```java
try (java.io.FileReader reader = new java.io.FileReader("data.txt")) {
    System.out.println(reader.read());
} catch (java.io.IOException e) {
    System.out.println(e.getMessage());
}
```', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-13', (SELECT id FROM public.courses WHERE slug = 'java' LIMIT 1), '13. Collections and Generics', 13) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-13', 'java-mod-13', 'List, Set, Queue, Map, ArrayList, HashSet, HashMap & Generics', 'collections', '## Module 13: Collections and Generics

![Java Collections: ArrayList vs HashMap](/images/java/java-collections-framework.svg)

### 13.1 Collections Framework Interfaces (`java.util`)
**Definition:** The Java Collections Framework supplies unified interfaces and implementations for dynamic groups of objects, paired with **Generics** (`<T>`) for compile-time type safety.

| Interface | Purpose / Common Implementations |
| :--- | :--- |
| `List` | Ordered sequence allowing duplicates (`ArrayList`, `LinkedList`) |
| `Set` | Collection of unique elements (`HashSet`, `LinkedHashSet`, `TreeSet`) |
| `Queue` | Elements ordered for processing (`LinkedList`, `PriorityQueue`) |
| `Map` | Key-value pairs with unique keys (`HashMap`, `TreeMap`; not a `Collection` subtype) |

### 13.2 `ArrayList`, `HashSet` & `HashMap` Examples
```java
ArrayList<String> names = new ArrayList<>();
names.add("Aman");

HashSet<Integer> numbers = new HashSet<>();
numbers.add(10);
numbers.add(10); // duplicate ignored

HashMap<Integer, String> students = new HashMap<>();
students.put(1, "Aman");
System.out.println(students.get(1));
```

**Note:** Distinguish **`Collection`** (root interface for `List`/`Set`/`Queue`), **`Collections`** (utility class with `sort()`, `reverse()`, `shuffle()`), and **`Map`** (key-value hierarchy).', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-14', (SELECT id FROM public.courses WHERE slug = 'java' LIMIT 1), '14. Multithreading and File Handling', 14) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-14', 'java-mod-14', 'Thread vs Runnable, start(), Synchronization & FileWriter/Files', 'multithreading-and-files', '## Module 14: Multithreading and File Handling

![Module 14: Multithreading & File Handling](/images/java/java-threads-files.svg)

### 14.1 Threads (`Thread` & `Runnable`) & Synchronization
**Definition:** A thread is an independent execution path within a program; call `start()` (never `run()` directly) so the JVM launches a new concurrent thread.

```java
class Task implements Runnable {
    public void run() {
        System.out.println("Task running");
    }
}

public class Main {
    public static void main(String[] args) {
        Thread t = new Thread(new Task());
        t.start();
    }
}
```

- Common methods: `start()`, `run()`, `sleep()`, `join()`, `isAlive()`.
- **Synchronization**: `synchronized` methods/blocks coordinate monitor locks on shared state.

### 14.2 File Handling (`java.io` & `java.nio.file`)
```java
import java.io.FileWriter;
import java.nio.file.Files;
import java.nio.file.Path;

try (FileWriter writer = new FileWriter("notes.txt")) {
    writer.write("Learning Java file handling.");
}
String content = Files.readString(Path.of("notes.txt"));
```', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-15', (SELECT id FROM public.courses WHERE slug = 'java' LIMIT 1), '15. Important Exam Questions & Quick Revision', 15) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-15', 'java-mod-15', 'Exam Question Bank, Coding Checklist & 17-Term Revision Sheet', 'java-exam-revision', '## Module 15: Important Exam Questions and Quick Revision

![Module 15: Java Exam Preparation & Quick Revision](/images/java/java-exam-revision.svg)

### A. Very Short & Medium Questions Checklist
1. **JDK vs JRE vs JVM**: Tools + JRE (`javac`), runtime libraries + JVM, bytecode execution engine.
2. **8 Primitive Types**: `byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`.
3. **Pass-by-value**: Primitives pass value copies; objects pass reference copies.
4. **String vs StringBuilder**: Immutable objects vs mutable character sequences.
5. **Overloading vs Overriding**: Compile-time parameter differences vs runtime subclass virtual behavior.
6. **Abstract Class vs Interface**: Single extension with state vs multiple implementation contracts.
7. **Checked vs Unchecked Exceptions**: Compile-time enforced (`IOException`) vs runtime (`NullPointerException`).

### B. Quick Revision Sheet

| Term | Remember |
| :--- | :--- |
| **JDK / JRE / JVM** | Compiler/tools vs runtime environment vs bytecode execution VM |
| **Class / Object** | Blueprint defining fields/methods vs instance |
| **Encapsulation** | Bundle data & methods with private/public access control |
| **Inheritance / Polymorphism** | Subclass `extends` superclass; one interface taking many forms |
| **Constructor** | Initializes object; exact class name, no return type |
| **this / super** | Current object reference vs superclass part reference |
| **static / final** | Class-shared member vs once-assigned/non-overridable/non-extendable |
| **Interface / Exception** | Behavioral contract vs runtime disruption handled cleanly |
| **ArrayList / Thread** | Resizable list collection vs concurrent path of execution |

### C. Last-Minute Exam Tips
- Write clear definitions first paired with a small valid Java snippet.
- Use comparison tables for differentiation questions and check class names, `main()`, braces, and semicolons.', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";

-- Course 7: C++ Essentials (cpp)
INSERT INTO public.courses (id, title, slug, description, thumbnail, difficulty, estimated_hours, "order", status) VALUES ('a0e0a0e0-0000-0000-0000-000000000007', 'C++ Essentials', 'cpp', 'Complete 14-module C++ programming mastery covering program structure, operators, control flow, functions, arrays, pointers, OOP, constructors, inheritance, virtual functions, file/exception handling, templates, STL, and exam revision.', 'C++', 'advanced', 28, 7, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, thumbnail = EXCLUDED.thumbnail, difficulty = EXCLUDED.difficulty, estimated_hours = EXCLUDED.estimated_hours, "order" = EXCLUDED."order", status = EXCLUDED.status;
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-1', (SELECT id FROM public.courses WHERE slug = 'cpp' LIMIT 1), '1. Introduction to C++ & Program Structure', 1) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-1', 'cpp-mod-1', 'C++ Overview, Build Process, Program Anatomy & Tokens', 'introduction-to-cpp', '## Module 1: Introduction to C++ and Program Structure

![Module 1: Introduction to C++ & Program Structure](/images/cpp/cpp-intro-structure.svg)

### How to Study These Notes
- **First reading**: Understand the meaning of each term instead of memorizing every line.
- **Second reading**: Write down core definitions and compare related ideas (`while` vs `do-while`, overloading vs overriding).
- **Programming practice**: Type every example, compile it, and alter inputs to observe behavior.

### 1.1 What is C++?
**Definition:** C++ is a compiled, general-purpose programming language developed by **Bjarne Stroustrup** as an extension of C, supporting both procedural and object-oriented programming (classes, objects, inheritance, and polymorphism).

### 1.2 Main Features of C++
- **Fast execution**: Compiled directly to native machine code.
- **Object-oriented**: Supports classes, objects, encapsulation, abstraction, inheritance, and polymorphism.
- **Portable source code**: Standard C++ programs compile across platforms with compatible compilers.
- **Rich standard library**: Provides containers, algorithms, strings, and I/O streams.
- **Memory control**: Pointers and dynamic memory allocation enable low-level control when needed.

### 1.3 Compiler and Execution Process
A compiler translates source code into machine-executable binaries through four classic stages: **preprocessing**, **compilation**, **assembling**, and **linking**.

### 1.4 Structure of a Basic C++ Program
```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Hello, C++!";
    return 0;
}
```

- `#include <iostream>`: Includes standard input/output stream tools.
- `using namespace std;`: Lets us write `cout` instead of `std::cout` (explicit `std::` is preferred in larger codebases).
- `int main()`: Starting entry point of a standard C++ program.
- `cout`: Sends formatted output to the console screen.
- `return 0;`: Signals successful execution to the operating system.

### 1.5 Comments & Tokens
```cpp
// Single-line comment
/* Multi-line comment ignored by the compiler */
```
**Tokens** are the smallest meaningful building blocks: **Keywords** (`int`, `if`, `class`, `return`), **Identifiers** (`total`, `calculateSum`), **Literals** (`25`, `3.14`, `"Hello"`), and **Operators**.

### 1.6 Naming Rules
- Can contain letters, digits, and underscores (`_`), and **cannot** start with a digit.
- Spaces and C++ keywords are not allowed.
- Identifiers are **case-sensitive** (`total` and `Total` are distinct).', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-2', (SELECT id FROM public.courses WHERE slug = 'cpp' LIMIT 1), '2. Variables, Data Types, Constants & Operators', 2) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-2', 'cpp-mod-2', 'Types, Declaration, const, static_cast & Operator Precedence', 'variables-datatypes-operators', '## Module 2: Variables, Data Types, Constants and Operators

![Module 2: Variables, Data Types, Constants & Operators](/images/cpp/cpp-variables-operators.svg)

### 2.1 Variables & Built-in Data Types
**Definition:** A variable is a named memory location that stores a typed value whose contents can change while a C++ program executes.

| Type | Purpose | Example |
| :--- | :--- | :--- |
| `int` | Whole numbers | `int count = 10;` |
| `float` | Decimal values (single precision) | `float rate = 2.5f;` |
| `double` | Decimal values (double precision) | `double pi = 3.14159;` |
| `char` | Single character | `char section = ''B'';` |
| `bool` | Boolean `true` or `false` | `bool active = true;` |
| `void` | No value / empty return type | `void display();` |

### 2.2 Declaration, Initialization & Constants
```cpp
int marks;              // declaration
marks = 85;             // assignment
int score = 90;         // declaration with initialization
auto total = 45;        // compiler deduces int

const double TAX_RATE = 0.18;
const int MAX_USERS = 100;
```

### 2.3 Type Conversion (`static_cast`)
Type conversion converts values either implicitly or explicitly. Use `static_cast<double>(a)` to avoid integer truncation bugs:

```cpp
int a = 5, b = 2;
double result1 = a / b;                        // 2.0 (integer division first)
double result2 = static_cast<double>(a) / b;   // 2.5
```

### 2.4 Operators & Operator Precedence
- **Arithmetic**: `+`, `-`, `*`, `/`, `%` (integer remainder), `++`, `--`
- **Relational**: `==`, `!=`, `>`, `<`, `>=`, `<=` (evaluate to `bool`)
- **Logical**: `&&` (AND), `||` (OR), `!` (NOT)
- **Assignment & Ternary**: `=`, `+=`, `-=`, `*=`, `/=`, and `condition ? val1 : val2`

**Note:** Precedence governs evaluation order—`2 + 3 * 4` equals `14`, whereas `(2 + 3) * 4` equals `20`. Use parentheses whenever clarity matters.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-3', (SELECT id FROM public.courses WHERE slug = 'cpp' LIMIT 1), '3. Input, Output & Decision-Making Statements', 3) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-3', 'cpp-mod-3', 'cout/cin, if-else Ladder, Nested if, switch & Conditional Operator', 'io-and-decision-making', '## Module 3: Input, Output and Decision-Making Statements

![Module 3: Stream I/O (cout/cin) & Decision-Making](/images/cpp/cpp-io-decisions.svg)

### 3.1 Output (`cout`) & Input (`cin`)
**Definition:** `cout` sends formatted data to standard output using the insertion operator `<<`, while `cin` reads keyboard input using the extraction operator `>>`.

```cpp
int number;
cout << "Enter a number: ";
cin >> number;
cout << "Next number: " << number + 1 << ''\n'';
```

### 3.2 `if`, `if-else`, and `else-if` Ladder
```cpp
int marks = 82;
if (marks >= 90) {
    cout << "Grade A+";
} else if (marks >= 75) {
    cout << "Grade A";
} else if (marks >= 60) {
    cout << "Grade B";
} else {
    cout << "Needs improvement";
}
```

### 3.3 Nested `if` & `switch` Statement
A **nested `if`** places a second condition inside an outer `if`/`else` block. A `switch` statement selects one branch matching an integral or enumeration value—use `break;` to stop fall-through:

```cpp
int choice = 2;
switch (choice) {
    case 1:
        cout << "Add";
        break;
    case 2:
        cout << "Subtract";
        break;
    default:
        cout << "Invalid choice";
}
```

### 3.4 Conditional Operator (`?:`)
```cpp
int a = 12, b = 8;
int larger = (a > b) ? a : b;
cout << larger;
```', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-4', (SELECT id FROM public.courses WHERE slug = 'cpp' LIMIT 1), '4. Loops and Jump Statements', 4) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-4', 'cpp-mod-4', 'for, while, do-while, Nested Loops & Jump Statements', 'loops-and-jump-statements', '## Module 4: Loops and Jump Statements

![Module 4: Loops & Jump Statements](/images/cpp/cpp-loops-jumps.svg)

### 4.1 `for`, `while`, and `do-while` Loops
**Definition:** A loop repeatedly executes a block of statements while a controlling condition permits continuation.

```cpp
// for loop
for (int i = 1; i <= 5; i++) {
    cout << i << " ";
}

// while loop (entry-controlled)
int j = 1;
while (j <= 5) {
    cout << j++ << " ";
}

// do-while loop (exit-controlled: runs at least once)
int k = 1;
do {
    cout << k++ << " ";
} while (k <= 5);
```

### 4.2 Difference Between Loops

| Loop | Condition Checked | Minimum Executions |
| :--- | :--- | :--- |
| `for` | Before body | `0` |
| `while` | Before body | `0` |
| `do-while` | After body | `1` |

### 4.3 Nested Loops
```cpp
for (int row = 1; row <= 3; row++) {
    for (int col = 1; col <= 3; col++) {
        cout << "* ";
    }
    cout << ''\n'';
}
```

### 4.4 Jump Statements & Common Loop Mistakes
- `break`: Immediately exits the nearest loop or `switch`.
- `continue`: Skips remaining statements in the current iteration and continues to the next iteration.
- `return`: Exits the current function and optionally returns a value.
- `goto`: Jumps to a labeled statement (avoid in clean structured C++).

**Warning:** Avoid forgetting to update loop counters (infinite loop), mixing up `<` and `<=` (off-by-one error), or placing a stray semicolon right after `for (...);`.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-5', (SELECT id FROM public.courses WHERE slug = 'cpp' LIMIT 1), '5. Functions and Parameter Passing', 5) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-5', 'cpp-mod-5', 'Prototypes, Call by Value vs Reference, Overloading & Recursion', 'functions-and-parameters', '## Module 5: Functions and Parameter Passing

![Module 5: Functions, Overloading & Parameter Passing](/images/cpp/cpp-functions-passing.svg)

### 5.1 Function Declaration, Definition & Call
**Definition:** A function is a named block of code that performs a specific task, dividing large programs into smaller, testable, reusable units.

```cpp
#include <iostream>
using namespace std;

int add(int, int);        // declaration / prototype

int main() {
    cout << add(4, 6);    // function call
    return 0;
}

int add(int a, int b) {   // definition
    return a + b;
}
```

### 5.2 Call by Value vs Call by Reference
- **Call by value**: Receives a copy; changes inside the function do **not** modify the caller''s variable.
- **Call by reference** (`int &x`): Binds directly to the original variable so changes affect the caller.

```cpp
void changeByValue(int x)  { x = 100; }   // caller unchanged
void changeByRef(int &x)   { x = 100; }   // caller becomes 100
```

### 5.3 Default Arguments & Function Overloading
Function overloading lets multiple functions share the same name as long as their parameter lists differ (return type alone is insufficient).

```cpp
int multiply(int a, int b = 2) { return a * b; }

int area(int side)              { return side * side; }
int area(int length, int width) { return length * width; }
```

### 5.4 Recursion
A recursive function calls itself and requires a **base case** to terminate cleanly:

```cpp
int factorial(int n) {
    if (n <= 1) return 1;            // base case
    return n * factorial(n - 1);     // recursive case
}
```', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-6', (SELECT id FROM public.courses WHERE slug = 'cpp' LIMIT 1), '6. Arrays and Strings', 6) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-6', 'cpp-mod-6', '1D & 2D Arrays, C-Strings (\0), std::string & Bounds Safety', 'arrays-and-strings', '## Module 6: Arrays and Strings

![Module 6: Arrays & Strings in C++](/images/cpp/cpp-arrays-strings.svg)

### 6.1 1D Arrays & Traversal
**Definition:** An array stores multiple elements of the same type in contiguous memory locations, indexed starting from `0`.

```cpp
int values[5] = {2, 4, 6, 8, 10};
int sum = 0;
for (int i = 0; i < 5; i++) {
    sum += values[i];
}
cout << "Sum = " << sum;
```

### 6.2 Two-Dimensional Arrays
```cpp
int matrix[2][3] = {
    {1, 2, 3},
    {4, 5, 6}
};
cout << matrix[1][2]; // 6
```

### 6.3 C-Style Strings vs `std::string`
A C-style string is a character array ending with `''\0''`. Modern C++ prefers `std::string` from `<string>` with `getline(cin, name)` for safer text handling.

```cpp
#include <iostream>
#include <string>
using namespace std;

string text = "Programming";
cout << text.length();       // 11
cout << text.substr(0, 7);   // Programm
```

- Common operations: `length()`/`size()`, `empty()`, `at(index)` (bounds checked), `append()`, `find()`, `substr()`.

**Warning:** Never index outside valid array bounds (`0` to `size - 1`); out-of-range access on built-in arrays triggers undefined behaviour.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-7', (SELECT id FROM public.courses WHERE slug = 'cpp' LIMIT 1), '7. Pointers, References & Dynamic Memory', 7) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-7', 'cpp-mod-7', 'Pointers, nullptr, References, new/delete & Memory Pitfalls', 'pointers-and-memory', '## Module 7: Pointers, References and Dynamic Memory

![C++ Pointers, Memory Addresses & Dereferencing](/images/cpp/cpp-pointers-memory.svg)

### 7.1 Pointer & `nullptr`
**Definition:** A pointer stores the memory address of another object; the address-of operator `&` retrieves an address, `*` dereferences it, and `nullptr` marks an empty pointer.

```cpp
int number = 25;
int* ptr = &number;
cout << *ptr << ''\n'';      // 25

int* empty = nullptr;
if (empty == nullptr) {
    cout << "Pointer is empty";
}
```

### 7.2 Pointer-Array Relationship & References
An array name decays to a pointer to its first element. A **reference** (`int&`) is a permanent alias that must be initialized when declared:

```cpp
int data[3] = {10, 20, 30};
int* p = data;
cout << *(p + 1); // 20

int value = 50;
int& ref = value;
ref = 75;         // updates value to 75
```

### 7.3 Dynamic Memory (`new` / `delete`) & Common Pitfalls
```cpp
int* p = new int(42);
delete p;
p = nullptr;

int* values = new int[3]{10, 20, 30};
delete[] values;
values = nullptr;
```

- **Wild pointer**: Uninitialized pointer.
- **Dangling pointer**: Points to memory whose lifetime has already ended.
- **Memory leak**: Dynamically allocated heap memory never released.
- **Double delete**: Deleting the same allocation twice (undefined behaviour).', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-8', (SELECT id FROM public.courses WHERE slug = 'cpp' LIMIT 1), '8. Object-Oriented Programming Fundamentals', 8) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-8', 'cpp-mod-8', 'Classes, Objects, Access Specifiers, Encapsulation & 4 Pillars', 'oop-fundamentals', '## Module 8: Object-Oriented Programming Fundamentals

![Module 8: Object-Oriented Programming Fundamentals](/images/cpp/cpp-oop-pillars.svg)

### 8.1 Class, Object & Access Specifiers
**Definition:** A class is a user-defined blueprint describing data members and member functions, and an object is a concrete instance of that class. Class members default to `private`; `struct` members default to `public`.

- `public`: Accessible anywhere the object is visible.
- `private`: Accessible only inside class member functions and friends.
- `protected`: Accessible to the class, friends, and derived classes.

### 8.2 Encapsulation & Abstraction Example
```cpp
class BankAccount {
private:
    double balance = 0;

public:
    void deposit(double amount) {
        if (amount > 0) balance += amount;
    }

    double getBalance() const {
        return balance;
    }
};
```

### 8.3 OOP’s Four Core Pillars
1. **Encapsulation**: Bundling data and related methods with controlled access.
2. **Abstraction**: Exposing essential operations while hiding internal details.
3. **Inheritance**: Creating derived classes based on existing base classes.
4. **Polymorphism**: Allowing one interface or function name to exhibit multiple behaviors.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-9', (SELECT id FROM public.courses WHERE slug = 'cpp' LIMIT 1), '9. Constructors, Destructors & Operator Overloading', 9) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-9', 'cpp-mod-9', 'Constructor Types, Initializer Lists, Destructors & Operator Overloading', 'constructors-destructors-overloading', '## Module 9: Constructors, Destructors and Operator Overloading

![Module 9: Constructors, Destructors & Operator Overloading](/images/cpp/cpp-constructors-overloading.svg)

### 9.1 Constructors & Member Initializer Lists
**Definition:** A constructor is a special member function sharing the class name (with no return type) that automatically initializes objects upon creation; member initializer lists initialize fields before the constructor body runs.

```cpp
class Student {
public:
    string name;
    int age;

    Student() : name("Unknown"), age(0) {}                          // Default
    Student(string n, int a) : name(n), age(a) {}                   // Parameterized
    Student(const Student& o) : name(o.name), age(o.age) {}         // Copy
};
```

### 9.2 Destructor (`~ClassName`)
A destructor runs automatically when an object''s lifetime ends, takes no parameters, cannot be overloaded, and releases owned resources.

```cpp
class Demo {
public:
    Demo()  { cout << "Object created\n"; }
    ~Demo() { cout << "Object destroyed\n"; }
};
```

### 9.3 Operator Overloading
Operator overloading gives an operator intuitive meaning for user-defined types without altering precedence or operand count:

```cpp
class Point {
public:
    int x, y;
    Point(int a, int b) : x(a), y(b) {}

    Point operator+(const Point& other) const {
        return Point(x + other.x, y + other.y);
    }
};
```', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-10', (SELECT id FROM public.courses WHERE slug = 'cpp' LIMIT 1), '10. Inheritance', 10) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-10', 'cpp-mod-10', 'Inheritance Types, Access Modes, Construction Order & Ambiguity', 'cpp-inheritance', '## Module 10: Inheritance

![Module 10: Inheritance & Access Modes](/images/cpp/cpp-inheritance.svg)

### 10.1 Meaning & Syntax of Inheritance
**Definition:** Inheritance lets a derived class reuse and extend members of an existing base class, modeling an *is-a* relationship.

```cpp
class Animal {
public:
    void eat() { cout << "Eating\n"; }
};

class Dog : public Animal {
public:
    void bark() { cout << "Barking\n"; }
};
```

### 10.2 Types of Inheritance
- **Single**: One derived class inherits from one base class.
- **Multilevel**: Derived class acts as base for another class (`A -> B -> C`).
- **Multiple**: Derived class inherits from more than one base class.
- **Hierarchical**: Multiple derived classes share one base class.
- **Hybrid**: Combination of two or more inheritance patterns.

### 10.3 Inheritance Access Modes

| Inheritance Mode | Base `public` Becomes | Base `protected` Becomes |
| :--- | :--- | :--- |
| `public` | `public` | `protected` |
| `protected` | `protected` | `protected` |
| `private` | `private` | `private` |

### 10.4 Constructor/Destructor Order & Ambiguity
Base-class constructors run **before** derived constructors; derived destructors run **before** base destructors. In multiple inheritance, resolve identical member names using scope resolution (`Base1::func()`).', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-11', (SELECT id FROM public.courses WHERE slug = 'cpp' LIMIT 1), '11. Polymorphism and Virtual Functions', 11) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-11', 'cpp-mod-11', 'Compile-Time vs Run-Time Polymorphism, virtual, override & Abstract Classes', 'polymorphism-virtual-functions', '## Module 11: Polymorphism and Virtual Functions

![Module 11: Polymorphism & Virtual Functions](/images/cpp/cpp-polymorphism-virtual.svg)

### 11.1 Compile-Time vs Run-Time Polymorphism
**Definition:** Polymorphism means *many forms*—one interface or name exhibiting different behavior either at compile time (function/operator overloading, templates) or at run time (virtual function dispatch).

```cpp
class Animal {
public:
    virtual void sound() { cout << "Some sound\n"; }
    virtual ~Animal() = default;
};

class Dog : public Animal {
public:
    void sound() override { cout << "Bark\n"; }
};

int main() {
    Dog dog;
    Animal& ref = dog;
    ref.sound(); // Outputs: Bark
}
```

### 11.2 Pure Virtual Functions & Abstract Classes
A pure virtual function (`= 0`) forces derived classes to provide concrete implementations; any class containing one is **abstract** and cannot be instantiated directly.

```cpp
class Shape {
public:
    virtual double area() const = 0;
    virtual ~Shape() = default;
};

class Circle : public Shape {
    double radius;
public:
    Circle(double r) : radius(r) {}
    double area() const override { return 3.14159 * radius * radius; }
};
```

### 11.3 Overloading vs Overriding

| Overloading | Overriding |
| :--- | :--- |
| Same name, different parameter lists | Derived class redefines a base virtual function |
| Resolved at compile time | Supports run-time dynamic dispatch |
| Same scope or across scopes | Requires inheritance hierarchy |', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-12', (SELECT id FROM public.courses WHERE slug = 'cpp' LIMIT 1), '12. File Handling & Exception Handling', 12) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-12', 'cpp-mod-12', 'ifstream/ofstream/fstream Modes, try/throw/catch & RAII Practices', 'file-and-exception-handling', '## Module 12: File Handling and Exception Handling

![Module 12: File Handling (<fstream>) & Exception Handling](/images/cpp/cpp-files-exceptions.svg)

### 12.1 File Streams & Open Modes (`<fstream>`)
**Definition:** The `<fstream>` header provides `ifstream` (reading), `ofstream` (writing), and `fstream` (both) to persist data to disk files.

```cpp
#include <fstream>
#include <string>
using namespace std;

ofstream out("notes.txt");
if (out.is_open()) {
    out << "Learning C++ file handling.";
    out.close();
}

ifstream in("notes.txt");
string line;
while (getline(in, line)) {
    cout << line << ''\n'';
}
```

- **Open modes**: `ios::in` (read), `ios::out` (write), `ios::app` (append), `ios::ate` (open at end), `ios::trunc` (clear existing), `ios::binary` (binary mode).

### 12.2 Exception Handling (`try`, `throw`, `catch`)
**Definition:** Exception handling intercepts unexpected runtime conditions cleanly via `try` (monitored code), `throw` (signals an exception), and `catch` (handles matching exception objects).

```cpp
try {
    int age = -2;
    if (age < 0) {
        throw invalid_argument("Age cannot be negative");
    }
} catch (const exception& e) {
    cout << e.what();
}
```

**Note:** Always check `file.is_open()`, rely on RAII scope cleanup, and catch standard exceptions by `const reference` (`const exception& e`) to avoid object slicing.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-13', (SELECT id FROM public.courses WHERE slug = 'cpp' LIMIT 1), '13. Templates & Standard Template Library (STL)', 13) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-13', 'cpp-mod-13', 'Function & Class Templates, STL Containers, Iterators & sort()', 'templates-and-stl', '## Module 13: Templates and Standard Template Library (STL)

![Module 13: Templates & Standard Template Library (STL)](/images/cpp/cpp-templates-stl.svg)

### 13.1 Function & Class Templates
**Definition:** Templates enable generic programming so functions and classes operate safely across arbitrary data types without duplicating code.

```cpp
template <typename T>
T larger(T a, T b) {
    return (a > b) ? a : b;
}

template <typename T>
class Box {
    T value;
public:
    Box(T v) : value(v) {}
    T getValue() const { return value; }
};
```

### 13.2 Common STL Containers

| Container | Use |
| :--- | :--- |
| `vector` / `array` | Resizable dynamic sequence / fixed-size sequence |
| `list` / `deque` | Doubly linked list / double-ended queue |
| `stack` / `queue` | LIFO adaptor / FIFO adaptor |
| `priority_queue` | Highest-priority element served first |
| `set` | Stores unique sorted keys |
| `map` / `unordered_map` | Sorted key-value pairs vs hash-based key-value lookup |

### 13.3 Iterators & Algorithms
Iterators traverse container elements between `begin()` (first element) and `end()` (one past last element), powering `<algorithm>` utilities like `sort()`:

```cpp
#include <algorithm>
#include <vector>
#include <iostream>
using namespace std;

int main() {
    vector<int> v = {5, 2, 8, 1};
    v.push_back(4);
    sort(v.begin(), v.end());
    for (int x : v) cout << x << " ";
}
```', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-14', (SELECT id FROM public.courses WHERE slug = 'cpp' LIMIT 1), '14. Important Exam Questions & Quick Revision', 14) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-14', 'cpp-mod-14', 'Exam Q&A Bank, Programming Checklist & Quick Revision Sheet', 'cpp-exam-revision', '## Module 14: Important Exam Questions and Quick Revision

![Module 14: C++ Exam Preparation & Quick Revision](/images/cpp/cpp-exam-revision.svg)

### A. Very Short & Medium Exam Checklist
1. **What is C++ & who created it?** Compiled procedural + OOP language created by Bjarne Stroustrup.
2. **Declaration vs Initialization**: Declaration announces type & name; initialization gives an initial value.
3. **Call by value vs reference**: Value passes a copy; reference (`&`) aliases the caller variable.
4. **Loop comparisons**: `for` & `while` are entry-controlled (min 0 runs); `do-while` is exit-controlled (min 1 run).
5. **Overloading vs Overriding**: Overloading = compile-time same name + different params; Overriding = runtime derived virtual method.
6. **C-string vs `std::string`**: Null-terminated `char[]` vs bounds-safe dynamic `std::string`.

### B. Important Programming Questions to Practice
- Add/subtract/multiply/divide two numbers; check even/odd, leap year, largest of 3.
- Factorial (loop + recursion), prime check, Fibonacci series, number palindrome.
- Array sum/average/min/max/sort; vowel count in a string.
- `Student` and `BankAccount` classes; constructor overloading; single/multilevel inheritance.
- Runtime polymorphism with `virtual` functions, file read/write with `<fstream>`, and STL `vector` sorting.

### C. Quick Revision Sheet

| Concept | Remember |
| :--- | :--- |
| **Class / Object** | Blueprint defining data/behaviour vs concrete instance |
| **Encapsulation** | Bundle data + methods and restrict direct member access |
| **Abstraction** | Expose essential interface while hiding internal details |
| **Inheritance** | Build derived classes reusing base classes |
| **Polymorphism** | One interface expressing multiple runtime or compile-time forms |
| **Constructor / Destructor** | Initializes object vs runs cleanup with `~` on destruction |
| **Pointer / Reference** | Stores address (`*`, `&`, `nullptr`) vs permanent alias |
| **Virtual Function** | Enables dynamic run-time dispatch through base pointer/reference |
| **Template & STL** | Generic type-independent code + reusable containers, algorithms, iterators |

### D. Last-Minute Exam Tips
- Write the **definition first** followed by a **short valid C++ example**.
- Use small **comparison tables** for differentiation questions.
- Always include required headers (`#include <iostream>`, `<fstream>`, `<vector>`) and `int main()` in full program answers.', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";

-- Course 8: Blockchain Technology (blockchain)
INSERT INTO public.courses (id, title, slug, description, thumbnail, difficulty, estimated_hours, "order", status) VALUES ('a0e0a0e0-0000-0000-0000-000000000008', 'Blockchain Technology', 'blockchain', 'Master blockchain fundamentals, cryptography, consensus, Bitcoin, Ethereum, Solidity smart contracts, DApps, tokens, security, and Hyperledger Fabric.', 'Blockchain', 'intermediate', 24, 8, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, thumbnail = EXCLUDED.thumbnail, difficulty = EXCLUDED.difficulty, estimated_hours = EXCLUDED.estimated_hours, "order" = EXCLUDED."order", status = EXCLUDED.status;
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-1', (SELECT id FROM public.courses WHERE slug = 'blockchain' LIMIT 1), '1. Course Overview & Blockchain Fundamentals', 1) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('bc-les-1', 'bc-mod-1', 'Course Overview, Objectives & Study Method', 'course-overview', '## Blockchain Technology — Complete Course Guide

A structured learning eBook with expanded definitions, real-world examples, study points, practical activities, portfolio projects, a 12-week roadmap, and revision questions.

### Course Overview

| Item | Details |
| :--- | :--- |
| **Level** | Beginner to advanced introductory development |
| **Suggested Duration** | 12 weeks; about 1–2 hours daily |
| **Core Topics** | Fundamentals, architecture, cryptography, consensus, Bitcoin, Ethereum, Solidity, DApps, tokens, security and enterprise blockchain |
| **Outcome** | Conceptual understanding plus a tested introductory DApp prototype |

### Suggested Study Method
1. Read one module at a time and note key terms.
2. Explain each definition in your own words.
3. Complete the practical activity or diagram.
4. Use test networks and local environments for development practice.
5. Review the questions at the end and build a portfolio project.

### Learning Objectives
- Understand blockchain architecture and terminology.
- Explain cryptographic hashes, keys, signatures, and Merkle trees.
- Compare blockchain types and consensus mechanisms.
- Understand Bitcoin and Ethereum concepts.
- Write and test Solidity smart contracts.
- Connect a frontend to a contract and wallet on a test environment.
- Recognize common security risks and project limitations.

> **Safety Note:** This course is educational. Blockchain transactions, wallets, smart contracts, and digital assets carry technical, financial, and legal risks. Practice with local environments or test networks, protect recovery phrases, and do not deploy unreviewed contracts with real funds.', 5, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('bc-les-2', 'bc-mod-1', 'Blockchain Fundamentals', 'blockchain-fundamentals', '## 1. Blockchain Fundamentals

![Blockchain Fundamentals: Chained Blocks & Distributed Ledger](/images/blockchain/blockchain-fundamentals.jpg)

### Blockchain
Blockchain is a shared digital ledger where records are grouped into blocks and linked using cryptographic references. Network participants use agreed rules to validate and record information. Instead of depending on one central database administrator, the system can distribute verification and record keeping among participants.

### Distributed Ledger Technology (DLT)
DLT is a broader category of systems that maintain records across multiple participants or computers. Blockchain is one kind of DLT, but not every distributed ledger uses blocks linked in a chain.

### Decentralization
Decentralization means distributing control, decision-making, or infrastructure among multiple participants. It can reduce reliance on a single organization, although real systems may still have centralized elements.

### Transaction
A transaction is a digitally submitted instruction or record. It might transfer digital assets, update contract state, or record an event. Transactions are checked against the network''s rules before they are accepted.

### Block
A block is a structure that groups transactions or data with metadata. In many blockchains, it includes a reference to the previous block, a timestamp, and other protocol-specific information.

### Genesis Block
The genesis block is the first block in a blockchain. It establishes the starting point of the chain and typically has no ordinary previous-block reference.

### Immutability
Immutability describes how accepted records are difficult to alter without detection or without meeting the system''s consensus and governance rules. It is not a promise that records can never be changed.

### Transparency
Transparency means participants can inspect or verify some records or operations. The level of visibility depends on whether the blockchain is public or permissioned and how data is designed.

### Traceability
Traceability means following the history of records, transactions, or assets through the system. It can help audits and provenance checks, but the truth of information entered initially still matters.

### Module Example & Summary
**Example:** A product''s shipping events can be recorded by multiple authorized participants. The ledger can help show the history of submitted events, but it cannot automatically prove that every submitted event was truthful.', 8, 2) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-2', (SELECT id FROM public.courses WHERE slug = 'blockchain' LIMIT 1), '2. Blockchain Architecture', 2) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('bc-les-3', 'bc-mod-2', 'Block Structure, Nodes & P2P Networks', 'blockchain-architecture', '## 2. Blockchain Architecture

![Blockchain Architecture: Block Structure & P2P Nodes](/images/blockchain/blockchain-architecture.jpg)

### Block Header
A block header is metadata associated with a block. Depending on the blockchain, it may include the previous block hash, timestamp, Merkle root, and consensus-specific fields.

### Block Body
The block body contains the transactions or data included in the block.

### Hash
A hash is a fixed-size output created from input data by a hash function. It can act as a digital fingerprint for detecting changes.

### Previous Hash
A previous-hash reference links a block to an earlier block. If the referenced block''s content changes, the hash may no longer match the stored reference.

### Node
A node is a computer or software participant that connects to a blockchain network, receives information, and performs tasks such as storing or checking data.

### Full Node
A full node independently checks blockchain data according to the network''s rules. It can help a user avoid relying solely on another party''s view of the ledger.

### Light Client
A light client uses less data and may rely on proofs or other infrastructure to check selected information instead of downloading and verifying everything.

### Peer-to-Peer Network
A P2P network allows connected participants to communicate directly with peers. Blockchain networks use peer communication to distribute transactions and blocks.

### Distributed Ledger
A distributed ledger is a shared record replicated or maintained across multiple participants. Participants may have different roles and permissions.

### Module Summary
A blockchain network generally includes users, wallets, nodes, transactions, block producers or validators, and a protocol defining how participants interact.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-3', (SELECT id FROM public.courses WHERE slug = 'blockchain' LIMIT 1), '3. Cryptography', 3) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('bc-les-4', 'bc-mod-3', 'Hashes, Keys, Signatures & Merkle Trees', 'cryptography', '## 3. Cryptography

![Blockchain Cryptography: Hashing, Digital Signatures & Merkle Tree](/images/blockchain/cryptography-merkle.jpg)

### Cryptography
Cryptography uses mathematical techniques to protect information, establish authenticity, and support verification. Blockchain systems use cryptography for hashes, signatures, and other security mechanisms.

### Cryptographic Hash Function
A hash function maps input data to a fixed-length output. Cryptographic hash functions are designed to make it difficult to recover the input, find collisions, or predict how an output changes when input changes.

### SHA-256
SHA-256 is a cryptographic hash algorithm that produces a 256-bit digest. It is used in Bitcoin and many other systems.

### Collision
A collision occurs when two different inputs produce the same hash. Collision resistance means it should be computationally difficult to find such a pair for a secure hash function.

### Public Key
A public key is a cryptographic key that can be shared and used in certain verification operations, such as verifying digital signatures.

### Private Key
A private key is secret cryptographic material used for signing or other operations. Anyone who gains control of a private key may be able to perform actions authorized by it.

### Digital Signature
A digital signature allows a verifier to check that a message or transaction was signed using the corresponding private key and that the signed data has not been changed.

### Merkle Tree
A Merkle tree combines data hashes into a tree structure. The final root hash summarizes the data and can support efficient proofs that a particular item is included.

### Encryption
Encryption transforms data into a protected form using cryptographic keys, with the goal of allowing authorized recovery. Hashing and encryption are different operations.

### Module Example & Summary
**Example:** If a document is hashed before and after an edit, different hashes can indicate that the contents changed. A hash alone does not reveal the document or prove who created it.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-4', (SELECT id FROM public.courses WHERE slug = 'blockchain' LIMIT 1), '4. Blockchain Types and Governance', 4) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('bc-les-5', 'bc-mod-4', 'Public, Private, Consortium, Hybrid & Forks', 'blockchain-types-governance', '## 4. Blockchain Types and Governance

### Public Blockchain
A public blockchain is designed for open participation. Anyone may interact or participate in certain network roles if they meet protocol requirements.

### Private Blockchain
A private blockchain restricts participation and access under the control of an organization or administrator.

### Consortium Blockchain
A consortium blockchain is managed or governed by a group of organizations. It can support collaboration where participants have known identities.

### Hybrid Blockchain
A hybrid design combines controlled or private components with selected public components or visibility.

### Permissioned Network
A permissioned network requires authorization for participation or specific actions. Access may be managed using identities and policies.

### Permissionless Network
A permissionless network generally allows participants to join or perform roles according to open protocol requirements without approval from a central administrator.

### Governance
Governance describes how decisions, upgrades, policies, and dispute processes are handled by participants or organizations.

### Fork
A fork is a divergence in protocol rules or chain history. It may be temporary or lead to separate chains.

### Soft Fork
A soft fork is a protocol change designed to remain compatible with older software in certain conditions, often by tightening rules.

### Hard Fork
A hard fork is a change that is not backward-compatible with older software. If participants do not adopt the same rules, chains may diverge.

### Comparison Summary

| Type | Participation | Governance | Typical Trust Assumption |
| :--- | :--- | :--- | :--- |
| **Public** | Open / permissionless | Distributed community & protocol rules | Minimal reliance on a single entity |
| **Private** | Restricted | Single organization / administrator | Trust in administering organization |
| **Consortium** | Known authorized orgs | Group of participating organizations | Shared governance across members |
| **Hybrid** | Mixed private & public | Configurable per component | Selective visibility & control |

Compare access, privacy, performance, governance, and trust assumptions when choosing a blockchain type.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-5', (SELECT id FROM public.courses WHERE slug = 'blockchain' LIMIT 1), '5. Consensus Mechanisms', 5) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('bc-les-6', 'bc-mod-5', 'PoW, PoS, DPoS, PoA, PBFT & Finality', 'consensus-mechanisms', '## 5. Consensus Mechanisms

![Consensus Mechanisms: PoW vs PoS vs Permissioned](/images/blockchain/consensus-mechanisms.jpg)

### Consensus
Consensus is a process that allows participants in a distributed system to agree on valid records or system state under defined assumptions.

### Proof of Work (PoW)
Proof of Work uses computational effort to make block proposals costly. Participants verify the proposed result, and the network follows its protocol to determine the accepted chain.

### Mining
Mining in PoW systems involves performing computational work to propose blocks and support network security under the protocol.

### Proof of Stake (PoS)
Proof of Stake selects or assigns validators using stake and protocol rules. Validators participate in proposing or attesting to blocks; incentives and penalties may encourage correct behavior.

### Validator
A validator is a participant that performs duties such as proposing, checking, or attesting to blocks under a blockchain''s consensus rules.

### Delegated Proof of Stake (DPoS)
DPoS systems use a voting or delegation process to select a smaller group of block producers or validators according to the system''s design.

### Proof of Authority (PoA)
PoA uses designated identities or authorities to participate in block production or validation, often in permissioned settings.

### PBFT (Practical Byzantine Fault Tolerance)
Practical Byzantine Fault Tolerance is a consensus approach for reaching agreement among nodes despite a defined number of faulty or malicious participants, under its assumptions.

### Byzantine Fault
A Byzantine fault is an arbitrary fault where a participant may behave inconsistently, maliciously, or unpredictably.

### Finality
Finality describes the assurance that a block or transaction will not be reverted, according to the protocol''s finality rules and assumptions.

### Module Summary
Consensus helps address conflicting transactions and disagreement about the order or validity of records. Different consensus mechanisms have different trade-offs in performance, security, cost, and governance.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-6', (SELECT id FROM public.courses WHERE slug = 'blockchain' LIMIT 1), '6. Bitcoin and Cryptocurrency', 6) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('bc-les-7', 'bc-mod-6', 'Bitcoin, UTXO Model, Wallets & Double Spending', 'bitcoin-cryptocurrency', '## 6. Bitcoin and Cryptocurrency

![Bitcoin UTXO Transaction Model & Wallet Security](/images/blockchain/bitcoin-utxo.jpg)

### Bitcoin
Bitcoin is a peer-to-peer digital currency system with a distributed ledger and protocol-defined issuance and transaction rules.

### Cryptocurrency
A cryptocurrency is a digital asset managed through cryptographic methods and blockchain or related network protocols.

### UTXO (Unspent Transaction Output)
An Unspent Transaction Output is a transaction output that has not yet been spent and can be referenced as an input to a later transaction.

### Bitcoin Transaction
A Bitcoin transaction uses eligible prior outputs as inputs and creates new outputs, subject to the network''s validation rules.

### Double Spending
Double spending is an attempt to spend the same digital value more than once. Consensus and transaction validation help resolve and prevent accepted conflicting spends.

### Wallet
A wallet manages keys and helps users view or authorize transactions. It generally does not store coins as physical objects.

### Seed Phrase
A seed phrase is a backup phrase used by certain wallet systems to derive keys. It should be kept confidential and securely stored.

### Mining Reward
Mining rewards are protocol incentives that may include newly issued bitcoin and transaction fees, subject to the protocol.

### Address
A Bitcoin address is an identifier used to direct funds to a particular transaction script or spending condition.

### Exchange
An exchange is a service for trading digital assets. Centralized and decentralized exchanges have different custody, control, and risk models.

### Module Summary
Bitcoin''s UTXO model differs from Ethereum''s account-based model. Wallet safety, transaction fees, and confirmations are important concepts for users.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-7', (SELECT id FROM public.courses WHERE slug = 'blockchain' LIMIT 1), '7. Ethereum and Smart Contracts', 7) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('bc-les-8', 'bc-mod-7', 'Ethereum, EVM, Gas, ABI & Oracles', 'ethereum-smart-contracts', '## 7. Ethereum and Smart Contracts

![Ethereum, EVM & Smart Contracts](/images/blockchain/ethereum-evm.jpg)

### Ethereum
Ethereum is a blockchain platform that supports programmable smart contracts and decentralized applications.

### Ether (ETH)
Ether is Ethereum''s native asset. It is used for transaction fees and other protocol-related purposes.

### Smart Contract
A smart contract is code deployed on a blockchain that executes according to its programmed logic and network rules. It can store state and respond to transactions.

### EVM (Ethereum Virtual Machine)
The Ethereum Virtual Machine is the execution environment that processes EVM-compatible smart-contract instructions and state changes.

### Gas
Gas measures computational resources consumed by Ethereum operations. Transaction fees depend on gas usage and network fee conditions.

### Deployment
Deployment creates a contract on a blockchain through a transaction. The contract address and deployed code become available for interaction under the network''s rules.

### ABI (Application Binary Interface)
An Application Binary Interface describes how applications encode function calls and decode contract responses or events.

### State
State is the data maintained by a system at a given time. Contract state may include stored variables and other blockchain account information.

### Account Model
An account-based system represents accounts and their balances or state, rather than tracking only discrete spendable outputs.

### Oracle
An oracle provides external data or information to a smart contract. The oracle''s trust and reliability are part of the application''s security.

### Module Summary
Smart contracts automate rules but cannot automatically know whether off-chain events are true. External data often requires an oracle or other trusted input.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-8', (SELECT id FROM public.courses WHERE slug = 'blockchain' LIMIT 1), '8. Solidity Programming', 8) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('bc-les-9', 'bc-mod-8', 'Solidity Types, Data Structures & Functions', 'solidity-basics', '## 8. Solidity Programming — Core Types & Structures

### Solidity
Solidity is a programming language used to write smart contracts for Ethereum and EVM-compatible blockchains.

### Variable
A variable stores a value or references a data location. Solidity variables can be local, state, or other forms depending on context.

### Primitive Data Types
- **`uint`**: An unsigned integer type that stores non-negative integer values within its size range (e.g., `uint256`).
- **`int`**: A signed integer type that supports positive and negative values within its range.
- **`bool`**: A Boolean value, either `true` or `false`.
- **`address`**: A type representing a blockchain address.
- **`string`**: A type for text data.

### Composite Data Structures
- **Array**: An array stores multiple values of the same type in an ordered collection.
- **Mapping**: A mapping associates keys with values and is commonly used for lookups, such as address-to-balance.
- **Struct**: A struct groups related fields into a user-defined data type.

### Function & Constructor
- **Function**: Defines an operation that can be called to read information or change contract state.
- **Constructor**: A special function that runs once when a contract is created and can initialize state.

### Solidity Example: Student Record Contract

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract StudentRegistry {
    struct Student {
        string name;
        uint256 score;
        bool enrolled;
    }

    address public admin;
    mapping(address => Student) public students;
    address[] public studentAddresses;

    constructor() {
        admin = msg.sender;
    }

    function registerStudent(address _wallet, string memory _name, uint256 _score) public {
        students[_wallet] = Student(_name, _score, true);
        studentAddresses.push(_wallet);
    }
}
```', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('bc-les-10', 'bc-mod-8', 'Modifiers, Events, Inheritance & Visibility', 'solidity-advanced', '## 8. Solidity Programming — Control, Events & Visibility

### Modifier
A modifier adds reusable checks or logic around function execution (for example, restricting a function to the contract owner).

### Event
An event creates a log entry that applications can monitor to track contract activity.

### Inheritance
Inheritance allows a contract to extend or reuse functionality from another contract using the `is` keyword.

### Error Handling: `require` and `revert`
- **`require`**: Checks a condition and reverts execution if the condition is false.
- **`revert`**: Aborts execution and rolls back state changes in the current transaction context.

### Visibility
Visibility determines where functions or variables can be accessed, using keywords:
- `public`: Accessible externally and internally.
- `private`: Accessible only inside the defining contract.
- `internal`: Accessible inside the contract and derived (inherited) contracts.
- `external`: Intended to be called from outside the contract.

### State Mutability: `view` and `pure`
- **`view`**: Promises not to modify state, though it may read state.
- **`pure`**: Promises not to read or modify contract state.

### Complete Solidity Pattern

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Ownable {
    address public owner;
    constructor() { owner = msg.sender; }

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }
}

contract Vault is Ownable {
    uint256 private secretBalance;
    event Deposited(address indexed sender, uint256 amount);

    function deposit() external payable {
        if (msg.value == 0) revert("Zero value");
        secretBalance += msg.value;
        emit Deposited(msg.sender, msg.value);
    }

    function getBalance() public view returns (uint256) {
        return secretBalance;
    }

    function addNumbers(uint256 a, uint256 b) public pure returns (uint256) {
        return a + b;
    }
}
```

### Module Summary
Practice with simple contracts, then learn testing, access control, error handling, and safe development patterns using local environments or test networks.', 10, 2) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-9', (SELECT id FROM public.courses WHERE slug = 'blockchain' LIMIT 1), '9. DApps and Web3', 9) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('bc-les-11', 'bc-mod-9', 'DApp Architecture, Wallets, ethers.js, viem & IPFS', 'dapps-web3', '## 9. DApps and Web3

![DApp & Web3 Architecture](/images/blockchain/dapps-web3.jpg)

### DApp
A decentralized application uses blockchain contracts or decentralized infrastructure for some of its functions.

### Frontend
The frontend is the user interface through which people interact with an application.

### Web3
Web3 is a broad term for applications and infrastructure that use blockchain and decentralized technologies.

### Wallet Connection
Wallet connection lets a user share an account context with an application and request signing actions.

### Transaction Signing
Signing authorizes a transaction or message using a private key. Users should review what they are signing.

### ethers.js
A JavaScript/TypeScript library for interacting with Ethereum and EVM-compatible networks.

### viem
A TypeScript library providing interfaces for Ethereum-compatible network interactions.

### IPFS (InterPlanetary File System)
IPFS is a distributed content-addressing system for retrieving and sharing content.

### CID (Content Identifier)
A Content Identifier references content in IPFS using content-addressed information.

### RPC (Remote Procedure Call)
Remote Procedure Call is an interface used by applications to request blockchain information or submit transactions through a node or service.

### Testnet
A test network is intended for experimentation and development, generally using test assets rather than real-value assets.

### Module Summary
A DApp often combines a frontend, wallet, smart contracts, a blockchain node or RPC provider, and sometimes off-chain storage or services (such as IPFS).', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-10', (SELECT id FROM public.courses WHERE slug = 'blockchain' LIMIT 1), '10. Tokens, NFTs and DeFi', 10) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('bc-les-12', 'bc-mod-10', 'ERC-20, ERC-721, ERC-1155, DeFi & Tokenomics', 'tokens-nfts-defi', '## 10. Tokens, NFTs and DeFi

![Tokens, NFTs & DeFi Ecosystem](/images/blockchain/tokens-nfts-defi.jpg)

### Token
A token is a blockchain-based representation of value, utility, rights, or another defined asset.

### Fungible Token
A fungible token has units that are interchangeable under its rules, such as one unit being equivalent to another.

### ERC-20
ERC-20 is a widely used standard for fungible tokens on Ethereum.

### NFT (Non-Fungible Token)
A non-fungible token is a distinct token identifier representing an item or entitlement according to contract rules.

### ERC-721
ERC-721 is a common Ethereum standard for NFTs.

### ERC-1155
ERC-1155 supports multiple token types, including fungible and non-fungible categories, within one contract.

### DeFi (Decentralized Finance)
Decentralized finance refers to financial applications and services built using blockchain protocols and smart contracts.

### DEX (Decentralized Exchange)
A decentralized exchange uses protocol mechanisms and smart contracts to support trading.

### Liquidity Pool
A liquidity pool holds assets that a protocol uses to support exchanges or other operations.

### Governance Token
A governance token may provide voting or decision rights according to a project''s rules.

### Tokenomics
Tokenomics describes the design of a token''s supply, distribution, incentives, and economic mechanisms.

### Module Summary
Token standards support interoperability, but they do not guarantee safety, value, or legal status. DeFi risks can include contract bugs, market volatility, and loss.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-11', (SELECT id FROM public.courses WHERE slug = 'blockchain' LIMIT 1), '11. Security, Scalability & Advanced Concepts', 11) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('bc-les-13', 'bc-mod-11', 'Security Risks, Layer 2, Rollups, ZK & DAOs', 'security-scalability', '## 11. Security, Scalability and Advanced Concepts

![Blockchain Security & Layer 2 Scaling](/images/blockchain/security-scalability.jpg)

### Security Vulnerabilities & Risks
- **Reentrancy**: A vulnerability in which a contract interaction allows execution to re-enter a function before the original operation has safely completed.
- **Access Control**: Determines who is permitted to perform specific actions. Weak checks can let unauthorized users modify state or take assets.
- **Oracle Risk**: Arises when a contract relies on external information that may be inaccurate, delayed, manipulated, or unavailable.
- **Phishing**: A deceptive attempt to obtain secrets or trick users into approving harmful actions.
- **Audit**: A review of code, design, dependencies, and security assumptions to identify risks and weaknesses.

### Scalability & Architecture
- **Scalability**: Describes how a system handles increased workload while maintaining acceptable performance, costs, and reliability.
- **Layer 1**: Refers to a blockchain''s base protocol and network.
- **Layer 2**: Systems that operate on top of or alongside a base blockchain to improve throughput or cost, with different security and trust assumptions.
- **Rollup**: Processes transactions outside the base layer and submits data or proofs to the base layer according to its design.
- **Interoperability**: Allows different systems or blockchain networks to exchange information or interact.

### Advanced Cryptography, Governance & Privacy
- **Zero-Knowledge Proof (ZKP)**: Lets a prover demonstrate that a statement is true without revealing all underlying information.
- **DAO (Decentralized Autonomous Organization)**: Uses governance processes and often smart contracts to coordinate collective decisions.
- **Privacy**: Limits exposure or access to information. Public blockchain records may reveal data, so sensitive information should be carefully handled.
- **Decentralized Identity**: Aims to give individuals or entities more control over identity credentials and verification.

### Module Summary
Learn threat modelling, secure coding, testing, review, and auditing. No blockchain or smart contract is automatically secure.', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-12', (SELECT id FROM public.courses WHERE slug = 'blockchain' LIMIT 1), '12. Hyperledger Fabric & Enterprise Blockchain', 12) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('bc-les-14', 'bc-mod-12', 'Hyperledger Fabric Components & Permissioned Networks', 'hyperledger-fabric', '## 12. Hyperledger Fabric and Enterprise Blockchain

![Hyperledger Fabric Enterprise Architecture](/images/blockchain/hyperledger-fabric.jpg)

### Hyperledger
An open-source ecosystem of enterprise-oriented blockchain and distributed ledger projects.

### Hyperledger Fabric
A permissioned blockchain framework designed for enterprise networks with identifiable participants and modular components.

### Organization
An entity participating in a Fabric network and associated with identities, policies, and infrastructure.

### Peer
A Fabric node that can maintain a ledger and execute or endorse chaincode transactions according to configuration.

### Ordering Service
The ordering service arranges transactions into blocks and distributes them to peers under Fabric''s architecture.

### Channel
A channel is a private logical network with its own ledger and membership configuration.

### Chaincode
Chaincode is application logic executed within the Fabric framework (analogous to smart contracts).

### MSP (Membership Service Provider)
Membership Service Provider manages identity and membership validation concepts in Fabric.

### Endorsement Policy
An endorsement policy specifies which peers or organizations must endorse a transaction.

### Private Data Collection
A Fabric feature for sharing selected data among designated members while keeping that data from other channel participants.

### Module Summary
Fabric is useful to study for permissioned, multi-organization business networks. Its architecture and governance differ from public permissionless chains.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-13', (SELECT id FROM public.courses WHERE slug = 'blockchain' LIMIT 1), '13. Use Cases, Development Tools & Workflow', 13) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('bc-les-15', 'bc-mod-13', 'Blockchain Use Cases, Tooling & Development Workflow', 'use-cases-dev-tools', '## 13. Blockchain Use Cases

| Industry | Use Case | Important Consideration |
| :--- | :--- | :--- |
| **Supply chain** | Record product events and provenance | Ledger records cannot independently prove every event is true |
| **Healthcare** | Credential or consent tracking | Privacy and compliance are essential |
| **Education** | Verify certificates | Avoid storing unnecessary personal data |
| **Finance** | Settlement and tokenization | Regulatory and financial risks |
| **Identity** | Credential verification | Privacy-preserving design |
| **Government** | Audit trails or records | Governance and legal framework |
| **Energy** | Coordination and tracking | Measurement and integration challenges |
| **Insurance** | Automated rule-based claims | External facts need reliable inputs |
| **Voting** | Experimental verifiable voting designs | Blockchain alone does not solve secrecy, coercion, or endpoint security |

## 14. Development Tools
- **Remix IDE**: Browser-based Solidity editor, compiler, and deployment interface.
- **MetaMask**: Wallet for managing keys and interacting with networks; use a separate learning wallet.
- **Hardhat**: Local development, testing, and deployment framework.
- **OpenZeppelin**: Reusable contract libraries and security-oriented patterns.
- **Visual Studio Code**: Code editor.
- **Git/GitHub**: Version control and collaboration.
- **ethers.js or viem**: Libraries for interacting with Ethereum-compatible networks.
- **Block explorer**: Inspect public transactions, blocks, and contracts.
- **IPFS tools**: Content-addressed storage and retrieval.

### Typical Development Workflow
1. Define requirements and trust assumptions.
2. Design contract state, roles, and checks.
3. Write Solidity code.
4. Compile and inspect errors.
5. Write unit and integration tests.
6. Test locally; deploy to test networks for practice.
7. Connect a frontend and wallet.
8. Review code, documentation, and security.
9. Only deploy reviewed code to real networks; never commit secrets.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-14', (SELECT id FROM public.courses WHERE slug = 'blockchain' LIMIT 1), '14. Portfolio, 12-Week Roadmap, Careers & Revision', 14) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('bc-les-16', 'bc-mod-14', 'Project Portfolio, 12-Week Roadmap & Career Paths', 'roadmap-careers-projects', '## 15. Project Portfolio

| Project | Level | Features |
| :--- | :--- | :--- |
| **Simple blockchain simulator** | Beginner | Blocks, hashes, and chain validation |
| **Certificate verification** | Beginner | Issuer, certificate ID, verification lookup |
| **Voting prototype** | Intermediate | Candidates, eligibility, vote recording, limitations |
| **Supply-chain tracker** | Intermediate | Product ID, event history, roles |
| **NFT prototype** | Intermediate | Minting and metadata on a test network |
| **DApp dashboard** | Intermediate | Wallet connection, contract reads, and test transaction |
| **Token prototype** | Intermediate | Token contract and unit tests |
| **Enterprise ledger demo** | Advanced | Permissioned design, roles, and shared records |

## 16. 12-Week Learning Roadmap

| Week | Topics | Deliverable |
| :--- | :--- | :--- |
| **1** | Fundamentals | Glossary and diagram |
| **2** | Architecture | Blockchain model |
| **3** | Cryptography | Hash experiments |
| **4** | Consensus | Mechanism comparison |
| **5** | Bitcoin | Transaction and UTXO explanation |
| **6** | Ethereum | Understand deployment |
| **7** | Solidity | Simple contract |
| **8** | Data structures | Student record contract |
| **9** | Testing | Tested local contract |
| **10** | Frontend | Simple DApp UI |
| **11** | Tokens and security | Prototype and checklist |
| **12** | Final project | Demo, repository, and report |

## 17. Career Paths

| Role | Skills |
| :--- | :--- |
| **Blockchain developer** | Solidity, JavaScript/TypeScript, testing, DApps |
| **Smart contract developer** | Solidity, secure design, testing, auditing basics |
| **Web3 frontend developer** | React, wallet integration, ethers.js/viem |
| **Security engineer** | Threat modelling, code review, testing, and security tooling |
| **Blockchain architect** | Distributed systems, protocols, and governance |
| **Enterprise blockchain developer** | Fabric, identity, permissioned networks, and integration |', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('bc-les-17', 'bc-mod-14', 'Revision Questions, Official Resources & Safety Note', 'revision-resources', '## 18. Revision Questions Checklist

Use these 24 course revision prompts to test your mastery before claiming your certificate:

1. Define blockchain and DLT.
2. Explain block structure and node types.
3. Compare blockchain and traditional databases.
4. What is a hash function? Explain properties.
5. Explain public/private keys and digital signatures.
6. What is a Merkle tree?
7. Compare public, private, consortium, and hybrid chains.
8. What is consensus? Compare PoW and PoS.
9. Explain Bitcoin, UTXO, and double spending.
10. Explain Ethereum, EVM, and gas.
11. Define smart contracts and give examples.
12. Explain Solidity data types, functions, and visibility.
13. What are arrays, mappings, and structs?
14. Explain events, modifiers, and inheritance.
15. What is a DApp? Explain its architecture.
16. Explain wallet connection and signing.
17. Compare ERC-20, ERC-721, and ERC-1155.
18. Define DeFi, DEX, and liquidity pool.
19. Explain Layer 1, Layer 2, and rollups.
20. Define oracle, DAO, and zero-knowledge proof.
21. Explain reentrancy and access control.
22. What is Hyperledger Fabric? Describe its components.
23. Discuss blockchain use cases and limitations.
24. Outline a blockchain development workflow.

## 19. Learning Resources

| Resource | Link |
| :--- | :--- |
| **Ethereum documentation** | https://ethereum.org/developers/docs/ |
| **Solidity documentation** | https://docs.soliditylang.org/ |
| **Remix IDE** | https://remix.ethereum.org/ |
| **Hardhat** | https://hardhat.org/ |
| **OpenZeppelin** | https://www.openzeppelin.com/ |
| **CryptoZombies** | https://cryptozombies.io/ |
| **Cyfrin Updraft** | https://updraft.cyfrin.io/ |
| **Hyperledger Fabric documentation** | https://hyperledger-fabric.readthedocs.io/ |

### Final Safety Note
This document is educational. Blockchain transactions, wallets, smart contracts, and digital assets carry technical, financial, and legal risks. Practice with local environments or test networks, protect recovery phrases, and do not deploy unreviewed contracts with real funds.', 10, 2) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";

-- Course 9: React.js Mastery (react)
INSERT INTO public.courses (id, title, slug, description, thumbnail, difficulty, estimated_hours, "order", status) VALUES ('react-course-id', 'React.js Mastery', 'react', 'Component architecture, state, hooks, Virtual DOM, and rendering lifecycles.', 'React', 'intermediate', 14, 9, 'draft') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, thumbnail = EXCLUDED.thumbnail, difficulty = EXCLUDED.difficulty, estimated_hours = EXCLUDED.estimated_hours, "order" = EXCLUDED."order", status = EXCLUDED.status;

-- Course 10: Node.js Backend Dev (node)
INSERT INTO public.courses (id, title, slug, description, thumbnail, difficulty, estimated_hours, "order", status) VALUES ('node-course-id', 'Node.js Backend Dev', 'node', 'API design, event loops, filesystem buffers, Express, and server routing architectures.', 'Node.js', 'advanced', 12, 10, 'draft') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, thumbnail = EXCLUDED.thumbnail, difficulty = EXCLUDED.difficulty, estimated_hours = EXCLUDED.estimated_hours, "order" = EXCLUDED."order", status = EXCLUDED.status;

-- Course 11: SQL & Database Design (sql)
INSERT INTO public.courses (id, title, slug, description, thumbnail, difficulty, estimated_hours, "order", status) VALUES ('sql-course-id', 'SQL & Database Design', 'sql', 'Relational algebra, indexes, joins, triggers, subqueries, and execution plans.', 'SQL', 'intermediate', 8, 11, 'draft') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, thumbnail = EXCLUDED.thumbnail, difficulty = EXCLUDED.difficulty, estimated_hours = EXCLUDED.estimated_hours, "order" = EXCLUDED."order", status = EXCLUDED.status;

-- 6. Enable Supabase Realtime publication on all live user/course/payment/activity tables
DO $$
DECLARE
  tbl TEXT;
  tbls TEXT[] := ARRAY[
    'users',
    'profiles',
    'enrollments',
    'lesson_progress',
    'certificates',
    'course_payments',
    'bank_credit_alerts',
    'activity_logs'
  ];
BEGIN
  FOREACH tbl IN ARRAY tbls LOOP
    BEGIN
      EXECUTE format('ALTER PUBLICATION supabase_realtime ADD TABLE public.%I', tbl);
    EXCEPTION
      WHEN duplicate_object THEN NULL;
      WHEN undefined_table THEN NULL;
    END;
  END LOOP;
END $$;