-- Seed Modules and Lessons from courses-data.ts
TRUNCATE public.lessons CASCADE;
TRUNCATE public.modules CASCADE;

-- Modules and Lessons for course: Introduction to HTML (a0e0a0e0-0000-0000-0000-000000000001)
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-1', 'a0e0a0e0-0000-0000-0000-000000000001', 'Introduction & History', 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-1', 'html-mod-1', 'What is HTML & History', 'what-is-html', '## What is HTML?

**HTML** stands for **HyperText Markup Language**. It is the standard markup language used to create web pages. It describes the structure of a web page semantically.

### A Brief History
HTML was created by **Tim Berners-Lee** in 1991 at CERN. Over the years, it evolved through several iterations:
- **HTML 1.0 & 2.0**: Very basic layouts.
- **HTML 3.2 & 4.01**: Introduced tables and CSS integration.
- **HTML5**: Released in 2014, adding audio/video tags, local storage, semantic elements, and native graphics.

### Key Advantages
1. **Easy to Learn**: Simple, human-readable structure.
2. **Highly Compatible**: Works on every browser and device.
3. **SEO Friendly**: Structured semantic elements help search engine crawlers understand context.', 5, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-2', 'a0e0a0e0-0000-0000-0000-000000000001', 'HTML Basics & Structure', 2) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-2', 'html-mod-2', 'The HTML Document Structure', 'document-structure', '## Document Structure

Every HTML5 document must begin with a \`<!DOCTYPE html>\` declaration. This lets the browser know it is parsing a modern HTML5 document.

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
    <h1>Welcome to LibroDev</h1>
    <p>This is paragraph text.</p>
</body>
</html>
```

### Explanations:
- \`<!DOCTYPE html>\`: Defines that this document is HTML5.
- \`<html>\`: The root element of an HTML page.
- \`<head>\`: Contains meta-information about the page.
- \`<body>\`: Contains the visible page content.', 7, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-3', 'a0e0a0e0-0000-0000-0000-000000000001', 'HTML Forms & Inputs', 3) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-3', 'html-mod-3', 'HTML Forms & Inputs', 'html-forms', '## HTML Forms

Forms are used to collect user input. The collected data is typically sent to a server for processing.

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
```', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-4', 'a0e0a0e0-0000-0000-0000-000000000001', 'HTML Semantic Elements', 4) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-4', 'html-mod-4', 'Semantic Markup', 'semantic-markup', '## Semantic Elements

A semantic element clearly describes its meaning to both the browser and the developer.

### Structure Elements
Instead of using \`<div>\` for everything, HTML5 introduces semantic tags:
- \`<header>\`: Defines a header for a document or section.
- \`<nav>\`: Defines navigation links.
- \`<main>\`: Defines the main body content.
- \`<footer>\`: Defines a footer layout.', 6, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-5', 'a0e0a0e0-0000-0000-0000-000000000001', '5. HTML Links & Anchors', 5) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-5', 'html-mod-5', 'HTML Links & Anchors', 'html-links', '## HTML Links & Anchors

In this chapter, we explore **HTML Links & Anchors**. Creating hyperlinks to navigate between web pages using anchor tags.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-6', 'a0e0a0e0-0000-0000-0000-000000000001', '6. HTML Images & Media', 6) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-6', 'html-mod-6', 'HTML Images & Media', 'html-images', '## HTML Images & Media

In this chapter, we explore **HTML Images & Media**. Embedding pictures, audio clips, and video players in HTML documents.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-7', 'a0e0a0e0-0000-0000-0000-000000000001', '7. HTML Lists & Layouts', 7) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-7', 'html-mod-7', 'HTML Lists & Layouts', 'html-lists', '## HTML Lists & Layouts

In this chapter, we explore **HTML Lists & Layouts**. Structuring text arrays with ordered, unordered, and description lists.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-8', 'a0e0a0e0-0000-0000-0000-000000000001', '8. HTML Tables & Cells', 8) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-8', 'html-mod-8', 'HTML Tables & Cells', 'html-tables', '## HTML Tables & Cells

In this chapter, we explore **HTML Tables & Cells**. Arranging structured tabular data inside table rows and headers.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-9', 'a0e0a0e0-0000-0000-0000-000000000001', '9. HTML Meta & SEO', 9) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-9', 'html-mod-9', 'HTML Meta & SEO', 'html-seo', '## HTML Meta & SEO

In this chapter, we explore **HTML Meta & SEO**. Setting document page headers, page descriptions, and keywords for search bots.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-10', 'a0e0a0e0-0000-0000-0000-000000000001', '10. HTML Audio & Video', 10) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-10', 'html-mod-10', 'HTML Audio & Video', 'html-media-tags', '## HTML Audio & Video

In this chapter, we explore **HTML Audio & Video**. Native HTML multimedia playing using audio and video controls.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-11', 'a0e0a0e0-0000-0000-0000-000000000001', '11. HTML Frames & iFrames', 11) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-11', 'html-mod-11', 'HTML Frames & iFrames', 'html-iframes', '## HTML Frames & iFrames

In this chapter, we explore **HTML Frames & iFrames**. Embedding secondary web pages using inline frame viewport tags.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-12', 'a0e0a0e0-0000-0000-0000-000000000001', '12. HTML Canvas Graphic', 12) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-12', 'html-mod-12', 'HTML Canvas Graphic', 'html-canvas', '## HTML Canvas Graphic

In this chapter, we explore **HTML Canvas Graphic**. Drawing dynamic scriptable 2D outlines and charts using JavaScript canvas.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-13', 'a0e0a0e0-0000-0000-0000-000000000001', '13. HTML SVG Drawings', 13) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-13', 'html-mod-13', 'HTML SVG Drawings', 'html-svg', '## HTML SVG Drawings

In this chapter, we explore **HTML SVG Drawings**. Rendering sharp, vector scale illustrations using inline SVG elements.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('html-mod-14', 'a0e0a0e0-0000-0000-0000-000000000001', '14. HTML Web Storage', 14) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('html-les-14', 'html-mod-14', 'HTML Web Storage', 'html-storage', '## HTML Web Storage

In this chapter, we explore **HTML Web Storage**. Caching local client string keys and session records inside the browser.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";

-- Modules and Lessons for course: Styling Webpages with CSS (a0e0a0e0-0000-0000-0000-000000000002)
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-1', 'a0e0a0e0-0000-0000-0000-000000000002', 'CSS Selectors & Styling', 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-1', 'css-mod-1', 'Selectors and Rules', 'selectors-and-rules', '## Introduction to CSS

**CSS** stands for **Cascading Style Sheets**. It describes how HTML elements are to be displayed on screens.

### Selectors
Selectors are used to "target" the HTML elements you want to style:
- **Element Selector**: Targets tags directly (e.g. \`p { color: red; }\`).
- **Class Selector**: Targets items using class attributes (e.g. \`.box { background: blue; }\`).
- **ID Selector**: Targets a unique element (e.g. \`#header { font-size: 24px; }\`).', 6, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-2', 'a0e0a0e0-0000-0000-0000-000000000002', 'CSS Box Model', 2) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-2', 'css-mod-2', 'Margin, Padding, and Border', 'box-model', '## The CSS Box Model

All HTML elements can be considered as boxes. In CSS, the term "box model" is used when talking about design and layout.

### Structure of Box Model
- **Content**: The text/images inside.
- **Padding**: Clears an area around the content. Inside the border.
- **Border**: A border that goes around the padding and content.
- **Margin**: Clears an area outside the border.', 7, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-3', 'a0e0a0e0-0000-0000-0000-000000000002', 'CSS Flexbox Layouts', 3) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-3', 'css-mod-3', 'Flexible Box Model', 'flexbox-layouts', '## Flexible Box Layout

Flexbox is a one-dimensional layout model. It allows elements to align dynamically within containers.

### Flex Properties
- \`display: flex;\`: Enables flex container settings.
- \`justify-content\`: Aligns items horizontally (e.g. center, space-between).
- \`align-items\`: Aligns items vertically.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-4', 'a0e0a0e0-0000-0000-0000-000000000002', 'CSS Grid Layouts', 4) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-4', 'css-mod-4', 'Grid Columns and Templates', 'grid-layouts', '## CSS Grid Layout

CSS Grid is a two-dimensional grid-based layout system. It handles both columns and rows simultaneously.

### Grid Templates
Define grid configurations using columns:
```css
.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr; /* 3 Columns */
  gap: 16px;
}
```', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-5', 'a0e0a0e0-0000-0000-0000-000000000002', '5. CSS Text & Fonts', 5) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-5', 'css-mod-5', 'CSS Text & Fonts', 'css-fonts', '## CSS Text & Fonts

In this chapter, we explore **CSS Text & Fonts**. Customizing typography sizes, line heights, text alignments, and Google Fonts.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-6', 'a0e0a0e0-0000-0000-0000-000000000002', '6. CSS Colors & Backgrounds', 6) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-6', 'css-mod-6', 'CSS Colors & Backgrounds', 'css-colors', '## CSS Colors & Backgrounds

In this chapter, we explore **CSS Colors & Backgrounds**. Setting gradient backgrounds, opacities, and RGBA/HSL color configurations.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-7', 'a0e0a0e0-0000-0000-0000-000000000002', '7. CSS Positioning', 7) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-7', 'css-mod-7', 'CSS Positioning', 'css-positioning', '## CSS Positioning

In this chapter, we explore **CSS Positioning**. Controlling element placements with relative, absolute, fixed, and sticky options.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-8', 'a0e0a0e0-0000-0000-0000-000000000002', '8. CSS Overflow & Clip', 8) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-8', 'css-mod-8', 'CSS Overflow & Clip', 'css-overflow', '## CSS Overflow & Clip

In this chapter, we explore **CSS Overflow & Clip**. Managing hidden text clippings and auto scrolling scrollbars for large elements.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-9', 'a0e0a0e0-0000-0000-0000-000000000002', '9. CSS Float & Clear', 9) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-9', 'css-mod-9', 'CSS Float & Clear', 'css-floats', '## CSS Float & Clear

In this chapter, we explore **CSS Float & Clear**. Aligning text wrappers around floated images and clearing margin float offsets.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-10', 'a0e0a0e0-0000-0000-0000-000000000002', '10. CSS Combinators', 10) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-10', 'css-mod-10', 'CSS Combinators', 'css-combinators', '## CSS Combinators

In this chapter, we explore **CSS Combinators**. Targeting specific nested children, adjacent elements, and sibling tags.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-11', 'a0e0a0e0-0000-0000-0000-000000000002', '11. CSS Pseudo-classes', 11) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-11', 'css-mod-11', 'CSS Pseudo-classes', 'css-pseudo-classes', '## CSS Pseudo-classes

In this chapter, we explore **CSS Pseudo-classes**. Styling hover mouse pointers, active button states, and nth-child grids.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-12', 'a0e0a0e0-0000-0000-0000-000000000002', '12. CSS Pseudo-elements', 12) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-12', 'css-mod-12', 'CSS Pseudo-elements', 'css-pseudo-elements', '## CSS Pseudo-elements

In this chapter, we explore **CSS Pseudo-elements**. Inserting decorative elements using before/after contents and initial letters.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-13', 'a0e0a0e0-0000-0000-0000-000000000002', '13. CSS Transition Animations', 13) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-13', 'css-mod-13', 'CSS Transition Animations', 'css-transitions', '## CSS Transition Animations

In this chapter, we explore **CSS Transition Animations**. Smoothing layout property changes over a set duration time.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-14', 'a0e0a0e0-0000-0000-0000-000000000002', '14. CSS Media Queries', 14) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-14', 'css-mod-14', 'CSS Media Queries', 'css-media-queries', '## CSS Media Queries

In this chapter, we explore **CSS Media Queries**. Designing responsive layouts matching mobile, tablet, and desktop viewports.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-15', 'a0e0a0e0-0000-0000-0000-000000000002', '15. CSS Variables (Custom)', 15) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-15', 'css-mod-15', 'CSS Variables (Custom)', 'css-variables', '## CSS Variables (Custom)

In this chapter, we explore **CSS Variables (Custom)**. Declaring reusable theme tokens and variables inside root definitions.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";

-- Modules and Lessons for course: Modern JavaScript (ES6+) (a0e0a0e0-0000-0000-0000-000000000003)
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-1', 'a0e0a0e0-0000-0000-0000-000000000003', 'Variables & Logic', 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('js-les-1', 'js-mod-1', 'Let, Const, Scopes', 'let-const-scopes', '## Variables in Modern JS

Modern JavaScript uses \`let\` and \`const\` to declare variables, replacing the legacy \`var\` keyword.

### Block Scope
Variables declared with \`let\` and \`const\` are block-scoped, meaning they only exist within the curly braces \`{}\` they were defined in.

```javascript
const theme = "dark";
if (true) {
  let innerMsg = "Welcome";
  console.log(theme); // "dark"
}
// console.log(innerMsg); // Error! innerMsg is block scoped
```', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-2', 'a0e0a0e0-0000-0000-0000-000000000003', 'Control Flow & Loops', 2) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('js-les-2', 'js-mod-2', 'Conditionals and Loops', 'conditionals-and-loops', '## Control Flow in JS

Control flow statements like \`if-else\` decisions and \`for\` iterations enable logic branches in code.

### The For Loop
Loops execute a block of code a specified number of times:

```javascript
for (let i = 0; i < 5; i++) {
  console.log("Count: " + i);
}
```', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-3', 'a0e0a0e0-0000-0000-0000-000000000003', 'Functions & ES6 Classes', 3) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('js-les-3', 'js-mod-3', 'Arrow Functions & Classes', 'functions-classes', '## Arrow Functions

ES6 introduced arrow functions, providing a shorter syntax to write function expressions.

### Arrow Syntax
```javascript
const greet = (name) => {
  return "Hello " + name;
};
```
If the function has only one statement, you can omit curly brackets and return keywords:
```javascript
const double = (x) => x * 2;
```', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-4', 'a0e0a0e0-0000-0000-0000-000000000003', 'Async JavaScript (Promises & Fetch)', 4) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('js-les-4', 'js-mod-4', 'Promises and Fetch', 'async-javascript', '## Async JavaScript

JavaScript is single-threaded, but handles asynchronous actions (like HTTP requests) using Promises and Async/Await.

### Promises
A Promise represents an operation that hasn''t completed yet but is expected in the future:
```javascript
const p = new Promise((resolve, reject) => {
  setTimeout(() => resolve("Success!"), 1000);
});
```', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('javascript-mod-5', 'a0e0a0e0-0000-0000-0000-000000000003', '5. JS Array Methods', 5) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('javascript-les-5', 'javascript-mod-5', 'JS Array Methods', 'js-arrays', '## JS Array Methods

In this chapter, we explore **JS Array Methods**. Iterating and transforming lists with map, filter, reduce, and find.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('javascript-mod-6', 'a0e0a0e0-0000-0000-0000-000000000003', '6. JS Objects & JSON', 6) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('javascript-les-6', 'javascript-mod-6', 'JS Objects & JSON', 'js-objects', '## JS Objects & JSON

In this chapter, we explore **JS Objects & JSON**. Creating object dictionaries, prototype inheritance, and parsing JSON strings.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('javascript-mod-7', 'a0e0a0e0-0000-0000-0000-000000000003', '7. JS DOM Selectors', 7) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('javascript-les-7', 'javascript-mod-7', 'JS DOM Selectors', 'js-dom-selectors', '## JS DOM Selectors

In this chapter, we explore **JS DOM Selectors**. Querying active page elements using getElementById and querySelector.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('javascript-mod-8', 'a0e0a0e0-0000-0000-0000-000000000003', '8. JS Event Listeners', 8) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('javascript-les-8', 'javascript-mod-8', 'JS Event Listeners', 'js-events', '## JS Event Listeners

In this chapter, we explore **JS Event Listeners**. Binding event triggers like click, submit, keydown, and scroll to actions.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('javascript-mod-9', 'a0e0a0e0-0000-0000-0000-000000000003', '9. JS Error Handling', 9) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('javascript-les-9', 'javascript-mod-9', 'JS Error Handling', 'js-errors', '## JS Error Handling

In this chapter, we explore **JS Error Handling**. Wrapping unstable code blocks in try-catch-finally error interceptors.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('javascript-mod-10', 'a0e0a0e0-0000-0000-0000-000000000003', '10. JS LocalStorage cache', 10) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('javascript-les-10', 'javascript-mod-10', 'JS LocalStorage cache', 'js-localstorage', '## JS LocalStorage cache

In this chapter, we explore **JS LocalStorage cache**. Storing persistent key-value strings directly inside the user browser.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('javascript-mod-11', 'a0e0a0e0-0000-0000-0000-000000000003', '11. JS Closures & Scopes', 11) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('javascript-les-11', 'javascript-mod-11', 'JS Closures & Scopes', 'js-closures', '## JS Closures & Scopes

In this chapter, we explore **JS Closures & Scopes**. Understanding execution contexts, lexical scopes, and function closures.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('javascript-mod-12', 'a0e0a0e0-0000-0000-0000-000000000003', '12. JS Destructuring syntax', 12) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('javascript-les-12', 'javascript-mod-12', 'JS Destructuring syntax', 'js-destructuring', '## JS Destructuring syntax

In this chapter, we explore **JS Destructuring syntax**. Extracting variables from array lists and object keys cleanly.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('javascript-mod-13', 'a0e0a0e0-0000-0000-0000-000000000003', '13. JS Rest & Spread', 13) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('javascript-les-13', 'javascript-mod-13', 'JS Rest & Spread', 'js-rest-spread', '## JS Rest & Spread

In this chapter, we explore **JS Rest & Spread**. Passing variable function arguments and merging lists with dot dot dot.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('javascript-mod-14', 'a0e0a0e0-0000-0000-0000-000000000003', '14. JS ES Modules', 14) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('javascript-les-14', 'javascript-mod-14', 'JS ES Modules', 'js-es-modules', '## JS ES Modules

In this chapter, we explore **JS ES Modules**. Structuring large codes by importing and exporting separate modules.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('javascript-mod-15', 'a0e0a0e0-0000-0000-0000-000000000003', '15. JS Strict Mode', 15) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('javascript-les-15', 'javascript-mod-15', 'JS Strict Mode', 'js-strict-mode', '## JS Strict Mode

In this chapter, we explore **JS Strict Mode**. Enforcing safer Javascript code executions with strict parsing rules.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('javascript-mod-16', 'a0e0a0e0-0000-0000-0000-000000000003', '16. JS Date & Timestamp', 16) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('javascript-les-16', 'javascript-mod-16', 'JS Date & Timestamp', 'js-date', '## JS Date & Timestamp

In this chapter, we explore **JS Date & Timestamp**. Calculating timezone dates, timestamps, elapsed times, and formats.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('javascript-mod-17', 'a0e0a0e0-0000-0000-0000-000000000003', '17. JS Maps and Sets', 17) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('javascript-les-17', 'javascript-mod-17', 'JS Maps and Sets', 'js-maps-sets', '## JS Maps and Sets

In this chapter, we explore **JS Maps and Sets**. Creating fast unique sets and hash maps for customized lookup keys.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('javascript-mod-18', 'a0e0a0e0-0000-0000-0000-000000000003', '18. JS Regular Expressions', 18) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('javascript-les-18', 'javascript-mod-18', 'JS Regular Expressions', 'js-regex', '## JS Regular Expressions

In this chapter, we explore **JS Regular Expressions**. Matching patterns in text strings using Regex match and test calls.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";

-- Modules and Lessons for course: AngularJS Foundations (a0e0a0e0-0000-0000-0000-000000000004)
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('ng-mod-1', 'a0e0a0e0-0000-0000-0000-000000000004', 'AngularJS MVC Basics', 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('ng-les-1', 'ng-mod-1', 'Directives & Controllers', 'directives-controllers', '## AngularJS Introduction

**AngularJS** (Angular 1.x) is a Javascript MVC framework developed by Google in 2010. It extends static HTML using custom attributes called **Directives**.

### Two-Way Data Binding
AngularJS syncs data automatically between model variables and user interface elements.

```html
<div ng-app="" ng-init="name=''Student''">
  <input type="text" ng-model="name">
  <p>Hello, {{name}}!</p>
</div>
```', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('ng-mod-2', 'a0e0a0e0-0000-0000-0000-000000000004', 'Scope Variables', 2) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('ng-les-2', 'ng-mod-2', 'Scopes and Binding', 'scopes-binding', '## The Scope Object ($scope)

In AngularJS, \`$scope\` is the glue that binds JavaScript controller functions to HTML template views.

### Scope Example
Variables defined on \`$scope\` are rendered using double-curly brackets \`{{}}\`:

```html
<div ng-controller="UserCtrl">
  <p>Welcome, {{userName}}</p>
</div>
```', 6, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('ng-mod-3', 'a0e0a0e0-0000-0000-0000-000000000004', 'AngularJS Services & HTTP', 3) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('ng-les-3', 'ng-mod-3', 'Services & HTTP requests', 'http-services', '## AngularJS Services

AngularJS provides built-in services for networking, timeouts, and bindings. Services are singletons injected into controllers.

### The $http Service
The \`$http\` service reads data from web servers:
```javascript
app.controller("myCtrl", function($scope, $http) {
  $http.get("https://api.example.com")
    .then(function(response) {
      $scope.data = response.data;
    });
});
```', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('ng-mod-4', 'a0e0a0e0-0000-0000-0000-000000000004', 'AngularJS Routing & Filters', 4) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('ng-les-4', 'ng-mod-4', 'Routing & Filters', 'routing-filters', '## Routing in AngularJS

AngularJS routing enables Single Page Application structures using the \`ngRoute\` module and \`$routeProvider\` configuration.

### Custom Filters
Filters format data outputs without altering actual models (e.g. \`{{ name | uppercase }}\`):
```javascript
app.filter("myUppercase", function() {
  return function(text) {
    return text.toUpperCase();
  };
});
```', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-5', 'a0e0a0e0-0000-0000-0000-000000000004', '5. AngularJS Expressions', 5) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-5', 'angularjs-mod-5', 'AngularJS Expressions', 'ng-expressions', '## AngularJS Expressions

In this chapter, we explore **AngularJS Expressions**. Writing template expressions inside double-curly brackets to output variables.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-6', 'a0e0a0e0-0000-0000-0000-000000000004', '6. AngularJS ng-repeat list', 6) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-6', 'angularjs-mod-6', 'AngularJS ng-repeat list', 'ng-repeat', '## AngularJS ng-repeat list

In this chapter, we explore **AngularJS ng-repeat list**. Looping through list arrays to render repeating template elements.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-7', 'a0e0a0e0-0000-0000-0000-000000000004', '7. AngularJS ng-show & hide', 7) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-7', 'angularjs-mod-7', 'AngularJS ng-show & hide', 'ng-show-hide', '## AngularJS ng-show & hide

In this chapter, we explore **AngularJS ng-show & hide**. Conditionally showing or hiding HTML blocks based on boolean states.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-8', 'a0e0a0e0-0000-0000-0000-000000000004', '8. AngularJS Event Bindings', 8) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-8', 'angularjs-mod-8', 'AngularJS Event Bindings', 'ng-events', '## AngularJS Event Bindings

In this chapter, we explore **AngularJS Event Bindings**. Catching user interaction events using ng-click, ng-blur, and ng-change.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-9', 'a0e0a0e0-0000-0000-0000-000000000004', '9. AngularJS Form Validation', 9) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-9', 'angularjs-mod-9', 'AngularJS Form Validation', 'ng-validation', '## AngularJS Form Validation

In this chapter, we explore **AngularJS Form Validation**. Enforcing required form fields, validation states, and helper alerts.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-10', 'a0e0a0e0-0000-0000-0000-000000000004', '10. AngularJS Custom Services', 10) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-10', 'angularjs-mod-10', 'AngularJS Custom Services', 'ng-custom-services', '## AngularJS Custom Services

In this chapter, we explore **AngularJS Custom Services**. Declaring custom singleton services using factory and service provider models.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-11', 'a0e0a0e0-0000-0000-0000-000000000004', '11. AngularJS Custom Directives', 11) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-11', 'angularjs-mod-11', 'AngularJS Custom Directives', 'ng-custom-directives', '## AngularJS Custom Directives

In this chapter, we explore **AngularJS Custom Directives**. Extending HTML with new tags, attributes, and isolated scope configurations.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-12', 'a0e0a0e0-0000-0000-0000-000000000004', '12. AngularJS Dependency Injection', 12) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-12', 'angularjs-mod-12', 'AngularJS Dependency Injection', 'ng-di', '## AngularJS Dependency Injection

In this chapter, we explore **AngularJS Dependency Injection**. Managing clean loosely-coupled architectures with dependency injections.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-13', 'a0e0a0e0-0000-0000-0000-000000000004', '13. AngularJS RootScope', 13) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-13', 'angularjs-mod-13', 'AngularJS RootScope', 'ng-rootscope', '## AngularJS RootScope

In this chapter, we explore **AngularJS RootScope**. Accessing global root level parameters shared across all controller views.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-14', 'a0e0a0e0-0000-0000-0000-000000000004', '14. AngularJS Watchers & Digest', 14) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-14', 'angularjs-mod-14', 'AngularJS Watchers & Digest', 'ng-digest', '## AngularJS Watchers & Digest

In this chapter, we explore **AngularJS Watchers & Digest**. Understanding the digest cycle, watch lists, and $apply scope triggers.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-15', 'a0e0a0e0-0000-0000-0000-000000000004', '15. AngularJS Component API', 15) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-15', 'angularjs-mod-15', 'AngularJS Component API', 'ng-components', '## AngularJS Component API

In this chapter, we explore **AngularJS Component API**. Structuring modern components using the AngularJS 1.5+ component definition.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-16', 'a0e0a0e0-0000-0000-0000-000000000004', '16. AngularJS Constant & Value', 16) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-16', 'angularjs-mod-16', 'AngularJS Constant & Value', 'ng-constants', '## AngularJS Constant & Value

In this chapter, we explore **AngularJS Constant & Value**. Setting environment variables and configurations using constant services.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('angularjs-mod-17', 'a0e0a0e0-0000-0000-0000-000000000004', '17. AngularJS Animation', 17) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('angularjs-les-17', 'angularjs-mod-17', 'AngularJS Animation', 'ng-animations', '## AngularJS Animation

In this chapter, we explore **AngularJS Animation**. Adding smooth transitions on DOM changes using ngAnimate stylesheet classes.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";

-- Modules and Lessons for course: Python Programming (a0e0a0e0-0000-0000-0000-000000000005)
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-1', 'a0e0a0e0-0000-0000-0000-000000000005', '1. Python Basics & Data Types', 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-1', 'py-mod-1', 'Data Types & Lists', 'data-types-lists', '## Welcome to Python

Python is a high-level, interpreted programming language known for its readability and simplicity.

### Lists
Lists are used to store multiple items in a single variable:

```python
courses = ["HTML", "CSS", "JavaScript"]
courses.append("Python")
for c in courses:
    print("Learning:", c)
```', 6, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-2', 'a0e0a0e0-0000-0000-0000-000000000005', '2. Control Structures', 2) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-2', 'py-mod-2', 'For Loops and If Statements', 'control-structures', '## Python Logic Flow

Python uses indentation whitespace to define scopes for control flow statements like \`if\` blocks and \`for\` loops.

### Indentation Rules
Incorrect indentation will raise an \`IndentationError\`!

```python
x = 10
if x > 5:
    print("Higher")
else:
    print("Lower")
```', 7, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-3', 'a0e0a0e0-0000-0000-0000-000000000005', '3. Python Functions & Scope', 3) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-3', 'py-mod-3', 'Functions & Parameters', 'python-functions', '## Python Functions

A function is a block of code which only runs when it is called. You can pass parameters into functions.

### Defining Functions
Use the \`def\` keyword to define Python functions:
```python
def my_func(x):
    return x * x
```', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('py-mod-4', 'a0e0a0e0-0000-0000-0000-000000000005', '4. OOP & Classes in Python', 4) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('py-les-4', 'py-mod-4', 'Classes and OOP', 'python-oop', '## Object Oriented Python

Python is a multi-paradigm programming language that supports object-oriented programming (OOP).

### Creating Classes
Use the \`class\` keyword and the \`__init__\` constructor method:
```python
class Person:
    def __init__(self, name):
        self.name = name
```', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('python-mod-5', 'a0e0a0e0-0000-0000-0000-000000000005', '5. File I/O & Exceptions', 5) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('python-les-5', 'python-mod-5', 'File I/O & Exceptions', 'file-io-exceptions', '## File I/O & Exceptions

In this chapter, we explore **File I/O & Exceptions**. Reading and writing files safely with try-except error handling.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('python-mod-6', 'a0e0a0e0-0000-0000-0000-000000000005', '6. Dicts & Sets', 6) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('python-les-6', 'python-mod-6', 'Dicts & Sets', 'dicts-sets', '## Dicts & Sets

In this chapter, we explore **Dicts & Sets**. Key-value dictionaries and unique unordered collections.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('python-mod-7', 'a0e0a0e0-0000-0000-0000-000000000005', '7. Decorators & Wrappers', 7) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('python-les-7', 'python-mod-7', 'Decorators & Wrappers', 'decorators', '## Decorators & Wrappers

In this chapter, we explore **Decorators & Wrappers**. Wrapping functions to dynamically extend their runtime behaviors.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('python-mod-8', 'a0e0a0e0-0000-0000-0000-000000000005', '8. Generators & Iterators', 8) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('python-les-8', 'python-mod-8', 'Generators & Iterators', 'generators', '## Generators & Iterators

In this chapter, we explore **Generators & Iterators**. Yielding data streams lazily to optimize memory usage.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('python-mod-9', 'a0e0a0e0-0000-0000-0000-000000000005', '9. List Comprehensions', 9) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('python-les-9', 'python-mod-9', 'List Comprehensions', 'list-comprehensions', '## List Comprehensions

In this chapter, we explore **List Comprehensions**. Shorthand syntax to filter and process array lists.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('python-mod-10', 'a0e0a0e0-0000-0000-0000-000000000005', '10. Regular Expressions', 10) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('python-les-10', 'python-mod-10', 'Regular Expressions', 'regular-expressions', '## Regular Expressions

In this chapter, we explore **Regular Expressions**. String pattern matching using the regex (re) module.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('python-mod-11', 'a0e0a0e0-0000-0000-0000-000000000005', '11. Modules & Packages', 11) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('python-les-11', 'python-mod-11', 'Modules & Packages', 'modules-packages', '## Modules & Packages

In this chapter, we explore **Modules & Packages**. Importing separate modules and structuring reusable packages.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('python-mod-12', 'a0e0a0e0-0000-0000-0000-000000000005', '12. Threading & Concurrency', 12) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('python-les-12', 'python-mod-12', 'Threading & Concurrency', 'threading-concurrency', '## Threading & Concurrency

In this chapter, we explore **Threading & Concurrency**. Running multiple execution tasks concurrently in threads.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('python-mod-13', 'a0e0a0e0-0000-0000-0000-000000000005', '13. Working with JSON', 13) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('python-les-13', 'python-mod-13', 'Working with JSON', 'working-with-json', '## Working with JSON

In this chapter, we explore **Working with JSON**. Parsing, formatting, and converting JSON objects.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('python-mod-14', 'a0e0a0e0-0000-0000-0000-000000000005', '14. Math & Statistics', 14) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('python-les-14', 'python-mod-14', 'Math & Statistics', 'math-stats', '## Math & Statistics

In this chapter, we explore **Math & Statistics**. Using built-in mathematical functions and statistical libraries.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('python-mod-15', 'a0e0a0e0-0000-0000-0000-000000000005', '15. Datetime Module', 15) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('python-les-15', 'python-mod-15', 'Datetime Module', 'datetime-module', '## Datetime Module

In this chapter, we explore **Datetime Module**. Managing timezone dates, timestamps, and time deltas.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('python-mod-16', 'a0e0a0e0-0000-0000-0000-000000000005', '16. Web Scraping Basics', 16) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('python-les-16', 'python-mod-16', 'Web Scraping Basics', 'web-scraping', '## Web Scraping Basics

In this chapter, we explore **Web Scraping Basics**. Fetching HTML webpage content and extracting text tags.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('python-mod-17', 'a0e0a0e0-0000-0000-0000-000000000005', '17. Unit Testing', 17) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('python-les-17', 'python-mod-17', 'Unit Testing', 'unit-testing', '## Unit Testing

In this chapter, we explore **Unit Testing**. Writing test assertions using python''s unittest framework.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('python-mod-18', 'a0e0a0e0-0000-0000-0000-000000000005', '18. Virtual Environments', 18) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('python-les-18', 'python-mod-18', 'Virtual Environments', 'virtual-environments', '## Virtual Environments

In this chapter, we explore **Virtual Environments**. Isolating package dependencies using venv tooling.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('python-mod-19', 'a0e0a0e0-0000-0000-0000-000000000005', '19. Lambda Functions', 19) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('python-les-19', 'python-mod-19', 'Lambda Functions', 'lambda-functions', '## Lambda Functions

In this chapter, we explore **Lambda Functions**. Writing short anonymous inline functions.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('python-mod-20', 'a0e0a0e0-0000-0000-0000-000000000005', '20. Sorting Algorithms', 20) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('python-les-20', 'python-mod-20', 'Sorting Algorithms', 'sorting-algorithms', '## Sorting Algorithms

In this chapter, we explore **Sorting Algorithms**. Implementing sorting and searching algorithms.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";

-- Modules and Lessons for course: Java Fundamentals (a0e0a0e0-0000-0000-0000-000000000006)
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-1', 'a0e0a0e0-0000-0000-0000-000000000006', '1. Java Classes & Main', 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-1', 'java-mod-1', 'Classes and Variables', 'classes-and-variables', '## Java OOP Principles

Java is a compiled, strongly typed object-oriented programming language. Everything in Java belongs to a class.

### Main Method
The entry point of any Java console program is the static \`main\` method.

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, LibroDev!");
    }
}
```', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-2', 'a0e0a0e0-0000-0000-0000-000000000006', '2. OOP Pillars', 2) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-2', 'java-mod-2', 'Inheritance and Subclasses', 'inheritance', '## Properties of Inheritance

Inheritance is an OOP concept where one class acquires the properties and behaviors (methods) of a parent class.

### The extends Keyword
Java uses the \`extends\` keyword to establish subclass inheritance:

```java
public class Animal {
    public void eat() {
        System.out.println("Eating...");
    }
}

public class Dog extends Animal {
    public void bark() {
        System.out.println("Barking...");
    }
}
```', 9, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-3', 'a0e0a0e0-0000-0000-0000-000000000006', '3. Interfaces & Abstraction', 3) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-3', 'java-mod-3', 'Java Interfaces', 'interfaces', '## Java Interfaces

An interface is a completely abstract class that is used to group related methods with empty bodies.

### Establishing Interfaces
Use the \`interface\` keyword and implement it using \`implements\`:
```java
public interface Playable {
    void play();
}
```', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-4', 'a0e0a0e0-0000-0000-0000-000000000006', '4. Java Collections Framework', 4) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-4', 'java-mod-4', 'Lists & HashMaps', 'collections', '## Collections in Java

Collections are utility data structures storing collections of objects (e.g. Lists, Sets, Maps).

### ArrayList Example
An \`ArrayList\` is a dynamic array storing items dynamically:
```java
import java.util.ArrayList;
ArrayList<String> list = new ArrayList<>();
list.add("HTML");
```', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-5', 'a0e0a0e0-0000-0000-0000-000000000006', '5. Exception Handling', 5) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-5', 'java-mod-5', 'Exception Handling', 'exception-handling', '## Exception Handling

In this chapter, we explore **Exception Handling**. Capturing program errors gracefully using try-catch blocks.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-6', 'a0e0a0e0-0000-0000-0000-000000000006', '6. Java Generics', 6) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-6', 'java-mod-6', 'Java Generics', 'java-generics', '## Java Generics

In this chapter, we explore **Java Generics**. Creating classes and methods that operate on customizable data types.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-7', 'a0e0a0e0-0000-0000-0000-000000000006', '7. Multithreading & Concurrency', 7) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-7', 'java-mod-7', 'Multithreading & Concurrency', 'multithreading', '## Multithreading & Concurrency

In this chapter, we explore **Multithreading & Concurrency**. Executing parallel tasks concurrently using Thread and Runnable.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-8', 'a0e0a0e0-0000-0000-0000-000000000006', '8. File Input/Output', 8) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-8', 'java-mod-8', 'File Input/Output', 'file-io', '## File Input/Output

In this chapter, we explore **File Input/Output**. Reading and writing files using java.io streams.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-9', 'a0e0a0e0-0000-0000-0000-000000000006', '9. Lambda Expressions & Streams', 9) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-9', 'java-mod-9', 'Lambda Expressions & Streams', 'lambdas-streams', '## Lambda Expressions & Streams

In this chapter, we explore **Lambda Expressions & Streams**. Functional interfaces and collection filtering pipelines.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-10', 'a0e0a0e0-0000-0000-0000-000000000006', '10. JDBC Database Access', 10) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-10', 'java-mod-10', 'JDBC Database Access', 'jdbc', '## JDBC Database Access

In this chapter, we explore **JDBC Database Access**. Connecting to SQL databases and running queries in Java.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-11', 'a0e0a0e0-0000-0000-0000-000000000006', '11. Memory & Garbage Collection', 11) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-11', 'java-mod-11', 'Memory & Garbage Collection', 'memory-gc', '## Memory & Garbage Collection

In this chapter, we explore **Memory & Garbage Collection**. How the JVM allocates heap objects and triggers garbage collection.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-12', 'a0e0a0e0-0000-0000-0000-000000000006', '12. Serialization & Files', 12) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-12', 'java-mod-12', 'Serialization & Files', 'serialization', '## Serialization & Files

In this chapter, we explore **Serialization & Files**. Converting objects to byte arrays for network storage.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-13', 'a0e0a0e0-0000-0000-0000-000000000006', '13. Annotations', 13) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-13', 'java-mod-13', 'Annotations', 'annotations', '## Annotations

In this chapter, we explore **Annotations**. Attaching metadata compiler hints like @Override.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-14', 'a0e0a0e0-0000-0000-0000-000000000006', '14. Java Reflection API', 14) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-14', 'java-mod-14', 'Java Reflection API', 'reflection-api', '## Java Reflection API

In this chapter, we explore **Java Reflection API**. Inspecting classes, fields, and methods dynamically at runtime.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-15', 'a0e0a0e0-0000-0000-0000-000000000006', '15. JVM Architecture', 15) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-15', 'java-mod-15', 'JVM Architecture', 'jvm-architecture', '## JVM Architecture

In this chapter, we explore **JVM Architecture**. Detailed analysis of classloaders, stacks, and execution engines.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-16', 'a0e0a0e0-0000-0000-0000-000000000006', '16. Socket Programming', 16) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-16', 'java-mod-16', 'Socket Programming', 'socket-programming', '## Socket Programming

In this chapter, we explore **Socket Programming**. Building network client-server connections using TCP sockets.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-17', 'a0e0a0e0-0000-0000-0000-000000000006', '17. StringBuilder & StringBuffer', 17) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-17', 'java-mod-17', 'StringBuilder & StringBuffer', 'stringbuilder-buffer', '## StringBuilder & StringBuffer

In this chapter, we explore **StringBuilder & StringBuffer**. Optimizing string manipulation and concat loops.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-18', 'a0e0a0e0-0000-0000-0000-000000000006', '18. Java 8 Date and Time API', 18) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-18', 'java-mod-18', 'Java 8 Date and Time API', 'date-time-api', '## Java 8 Date and Time API

In this chapter, we explore **Java 8 Date and Time API**. Modern date management using LocalDate and ZonedDateTime.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-19', 'a0e0a0e0-0000-0000-0000-000000000006', '19. Unit Testing with JUnit', 19) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-19', 'java-mod-19', 'Unit Testing with JUnit', 'junit', '## Unit Testing with JUnit

In this chapter, we explore **Unit Testing with JUnit**. Writing test assertions for individual classes.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('java-mod-20', 'a0e0a0e0-0000-0000-0000-000000000006', '20. Java Design Patterns', 20) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('java-les-20', 'java-mod-20', 'Java Design Patterns', 'design-patterns', '## Java Design Patterns

In this chapter, we explore **Java Design Patterns**. Structuring objects with patterns (Singleton, Factory, Builder).

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";

-- Modules and Lessons for course: C++ Essentials (a0e0a0e0-0000-0000-0000-000000000007)
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-1', 'a0e0a0e0-0000-0000-0000-000000000007', '1. C++ Basics & Pointers', 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-1', 'cpp-mod-1', 'Pointers & Memory', 'pointers-and-memory', '## Pointers in C++

A pointer is a variable that stores the memory address of another variable.

```cpp
#include <iostream>
using namespace std;

int main() {
    int points = 100;
    int* ptr = &points; // Stores address of points
    cout << "Address: " << ptr << endl;
    cout << "Value: " << *ptr << endl; // Dereferencing
    return 0;
}
```', 10, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-2', 'a0e0a0e0-0000-0000-0000-000000000007', '2. References & Vectors', 2) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-2', 'cpp-mod-2', 'References and Vectors', 'references-vectors', '## References in C++

A reference variable is an "alias" or an alternative name for an existing variable.

### C++ Vectors
Vectors are dynamic arrays available in the C++ standard template library (\`<vector>\`):

```cpp
#include <vector>
#include <iostream>
using namespace std;

int main() {
    vector<int> nums = {1, 2, 3};
    nums.push_back(4);
    cout << "Size: " << nums.size() << endl;
    return 0;
}
```', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-3', 'a0e0a0e0-0000-0000-0000-000000000007', '3. C++ Object Oriented Classes', 3) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-3', 'cpp-mod-3', 'C++ Classes & Constructors', 'classes-constructors', '## Classes in C++

C++ is an object-oriented programming language. Everything in C++ is associated with classes and objects.

### Constructors
A constructor is a special member function that is automatically called when an object is created:
```cpp
class Student {
  public:
    Student() {
      cout << "Created!";
    }
};
```', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-4', 'a0e0a0e0-0000-0000-0000-000000000007', '4. C++ Memory Management', 4) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-4', 'cpp-mod-4', 'Stack vs Heap allocation', 'memory-management', '## Stack vs Heap in C++

C++ programs manage memory directly. Local parameters reside in stack memory, whereas dynamic variables live on the heap.

### Allocating Memory
Use the \`new\` and \`delete\` operators to manage heap memory:
```cpp
int* p = new int; // Allocate
*p = 50;
delete p; // Free memory
```', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-5', 'a0e0a0e0-0000-0000-0000-000000000007', '5. Standard Template Library (STL)', 5) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-5', 'cpp-mod-5', 'Standard Template Library (STL)', 'stl', '## Standard Template Library (STL)

In this chapter, we explore **Standard Template Library (STL)**. Using template collections like vectors, sets, and maps.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-6', 'a0e0a0e0-0000-0000-0000-000000000007', '6. Exception Handling', 6) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-6', 'cpp-mod-6', 'Exception Handling', 'cpp-exceptions', '## Exception Handling

In this chapter, we explore **Exception Handling**. Writing robust try-catch-throw handlers in C++.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-7', 'a0e0a0e0-0000-0000-0000-000000000007', '7. Templates & Generics', 7) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-7', 'cpp-mod-7', 'Templates & Generics', 'templates-generics', '## Templates & Generics

In this chapter, we explore **Templates & Generics**. Writing type-safe generic functions and classes.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-8', 'a0e0a0e0-0000-0000-0000-000000000007', '8. C++ Move Semantics', 8) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-8', 'cpp-mod-8', 'C++ Move Semantics', 'move-semantics', '## C++ Move Semantics

In this chapter, we explore **C++ Move Semantics**. Optimizing temporary objects transfer using rvalue references.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-9', 'a0e0a0e0-0000-0000-0000-000000000007', '9. Smart Pointers', 9) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-9', 'cpp-mod-9', 'Smart Pointers', 'smart-pointers', '## Smart Pointers

In this chapter, we explore **Smart Pointers**. Automatic scope-bound memory management (unique_ptr, shared_ptr).

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-10', 'a0e0a0e0-0000-0000-0000-000000000007', '10. File Streams (fstream)', 10) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-10', 'cpp-mod-10', 'File Streams (fstream)', 'file-streams', '## File Streams (fstream)

In this chapter, we explore **File Streams (fstream)**. Reading and writing disk files using input/output file streams.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-11', 'a0e0a0e0-0000-0000-0000-000000000007', '11. Operator Overloading', 11) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-11', 'cpp-mod-11', 'Operator Overloading', 'operator-overloading', '## Operator Overloading

In this chapter, we explore **Operator Overloading**. Adding custom math operators to struct and class types.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-12', 'a0e0a0e0-0000-0000-0000-000000000007', '12. Virtual Functions', 12) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-12', 'cpp-mod-12', 'Virtual Functions', 'virtual-functions', '## Virtual Functions

In this chapter, we explore **Virtual Functions**. Polymorphism and abstract function dispatch tables.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-13', 'a0e0a0e0-0000-0000-0000-000000000007', '13. Multithreading in C++11', 13) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-13', 'cpp-mod-13', 'Multithreading in C++11', 'cpp-threads', '## Multithreading in C++11

In this chapter, we explore **Multithreading in C++11**. Executing code blocks concurrently using std::thread.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-14', 'a0e0a0e0-0000-0000-0000-000000000007', '14. Lambdas and Functors', 14) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-14', 'cpp-mod-14', 'Lambdas and Functors', 'cpp-lambdas', '## Lambdas and Functors

In this chapter, we explore **Lambdas and Functors**. Declaring inline anonymous function expressions in C++.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-15', 'a0e0a0e0-0000-0000-0000-000000000007', '15. Constexpr & Inline', 15) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-15', 'cpp-mod-15', 'Constexpr & Inline', 'constexpr-inline', '## Constexpr & Inline

In this chapter, we explore **Constexpr & Inline**. Moving calculation tasks to compile-time using constexpr.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-16', 'a0e0a0e0-0000-0000-0000-000000000007', '16. Namespaces & Scopes', 16) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-16', 'cpp-mod-16', 'Namespaces & Scopes', 'namespaces', '## Namespaces & Scopes

In this chapter, we explore **Namespaces & Scopes**. Resolving symbol naming collisions using namespaces.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-17', 'a0e0a0e0-0000-0000-0000-000000000007', '17. Structure and Union Types', 17) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-17', 'cpp-mod-17', 'Structure and Union Types', 'structs-unions', '## Structure and Union Types

In this chapter, we explore **Structure and Union Types**. Custom structured types and shared memory spaces.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-18', 'a0e0a0e0-0000-0000-0000-000000000007', '18. Preprocessor Directives', 18) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-18', 'cpp-mod-18', 'Preprocessor Directives', 'preprocessor', '## Preprocessor Directives

In this chapter, we explore **Preprocessor Directives**. Source text replacement macro tags like #define and #ifdef.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-19', 'a0e0a0e0-0000-0000-0000-000000000007', '19. STL Algorithms', 19) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-19', 'cpp-mod-19', 'STL Algorithms', 'stl-algorithms', '## STL Algorithms

In this chapter, we explore **STL Algorithms**. Using built-in algorithms like sort, binary_search, and reverse.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('cpp-mod-20', 'a0e0a0e0-0000-0000-0000-000000000007', '20. Smart Memory Allocations', 20) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('cpp-les-20', 'cpp-mod-20', 'Smart Memory Allocations', 'memory-allocations', '## Smart Memory Allocations

In this chapter, we explore **Smart Memory Allocations**. Avoiding memory fragmentation using buffers and custom heap pools.

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
