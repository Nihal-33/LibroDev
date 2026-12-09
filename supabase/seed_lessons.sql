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

![HTML5 Document Structure & DOM Tree](/images/html/html-document-structure.jpg)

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

![HTML Forms & Submission Flow](/images/html/html-forms-inputs.jpg)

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

![HTML Semantic Page Layout](/images/html/html-semantic-layout.jpg)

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

![The CSS Box Model](/images/css/css-box-model.jpg)

All HTML elements can be considered as boxes. In CSS, the term "box model" is used when talking about design and layout.

### Structure of Box Model
- **Content**: The text/images inside.
- **Padding**: Clears an area around the content. Inside the border.
- **Border**: A border that goes around the padding and content.
- **Margin**: Clears an area outside the border.', 7, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-3', 'a0e0a0e0-0000-0000-0000-000000000002', 'CSS Flexbox Layouts', 3) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-3', 'css-mod-3', 'Flexible Box Model', 'flexbox-layouts', '## Flexible Box Layout

![CSS Flexbox & CSS Grid Layouts](/images/css/css-flexbox-grid.jpg)

Flexbox is a one-dimensional layout model. It allows elements to align dynamically within containers.

### Flex Properties
- \`display: flex;\`: Enables flex container settings.
- \`justify-content\`: Aligns items horizontally (e.g. center, space-between).
- \`align-items\`: Aligns items vertically.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('css-mod-4', 'a0e0a0e0-0000-0000-0000-000000000002', 'CSS Grid Layouts', 4) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('css-les-4', 'css-mod-4', 'Grid Columns and Templates', 'grid-layouts', '## CSS Grid Layout

![CSS Flexbox & CSS Grid Layouts](/images/css/css-flexbox-grid.jpg)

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
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-1', 'a0e0a0e0-0000-0000-0000-000000000003', '1. Introduction to JavaScript', 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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

> **Note:** The `defer` attribute tells the browser to execute a classic external script after HTML parsing is complete.', 7, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-2', 'a0e0a0e0-0000-0000-0000-000000000003', '2. Variables, Data Types and Operators', 2) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
```', 10, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-3', 'a0e0a0e0-0000-0000-0000-000000000003', '3. Conditional Statements and Loops', 3) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
```', 9, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-4', 'a0e0a0e0-0000-0000-0000-000000000003', '4. Functions, Scope and Hoisting', 4) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
```', 10, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-5', 'a0e0a0e0-0000-0000-0000-000000000003', '5. Arrays and Strings', 5) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
```', 10, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-6', 'a0e0a0e0-0000-0000-0000-000000000003', '6. Objects and Modern Object Syntax', 6) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
```', 9, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-7', 'a0e0a0e0-0000-0000-0000-000000000003', '7. DOM Manipulation', 7) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
```', 9, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-8', 'a0e0a0e0-0000-0000-0000-000000000003', '8. Events and Event Handling', 8) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
```', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-9', 'a0e0a0e0-0000-0000-0000-000000000003', '9. Advanced JavaScript: ES6+, OOP, Promises & Async/Await', 9) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
```', 9, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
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
```', 9, 2) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-10', 'a0e0a0e0-0000-0000-0000-000000000003', '10. Browser APIs, Storage, JSON and Fetch', 10) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
```', 9, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-11', 'a0e0a0e0-0000-0000-0000-000000000003', '11. Solved JavaScript Practical Programs', 11) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
```', 10, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('js-mod-12', 'a0e0a0e0-0000-0000-0000-000000000003', '12. Exam Questions, Quick Revision & Roadmap', 12) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
- **Final note:** These notes cover the core JavaScript language and commonly used browser APIs. Frameworks and libraries such as React, Angular, and Vue are separate topics built around JavaScript.', 10, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";

-- Modules and Lessons for course: AngularJS Foundations (a0e0a0e0-0000-0000-0000-000000000004)
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('ng-mod-1', 'a0e0a0e0-0000-0000-0000-000000000004', 'AngularJS MVC Basics', 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('ng-les-1', 'ng-mod-1', 'Directives & Controllers', 'directives-controllers', '## AngularJS Introduction

![AngularJS MVC & Two-Way Data Binding](/images/angularjs/ng-mvc-binding.jpg)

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

![AngularJS MVC & Two-Way Data Binding](/images/angularjs/ng-mvc-binding.jpg)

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

![AngularJS $http Service & SPA Routing](/images/angularjs/ng-http-routing.jpg)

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

![AngularJS $http Service & SPA Routing](/images/angularjs/ng-http-routing.jpg)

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

![Python Data Types & Dynamic Lists](/images/python/py-lists-datatypes.svg)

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

![Python Control Flow: If/Elif & For Loops](/images/python/py-control-flow.svg)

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

![Python Object-Oriented Programming (Classes)](/images/python/py-classes-oop.svg)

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

![Java OOP Pillars & Inheritance (extends)](/images/java/java-oop-inheritance.svg)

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

![Java Interfaces & Abstraction (implements)](/images/java/java-interfaces-abstraction.svg)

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

![Java Collections: ArrayList vs HashMap](/images/java/java-collections-framework.svg)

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

![C++ Pointers, Memory Addresses & Dereferencing](/images/cpp/cpp-pointers-memory.svg)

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

![C++ Classes, Access Specifiers & Constructors](/images/cpp/cpp-classes-constructors.svg)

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

![C++ Memory Management: Stack vs Heap](/images/cpp/cpp-stack-vs-heap.svg)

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

-- Modules and Lessons for course: Blockchain Technology (a0e0a0e0-0000-0000-0000-000000000008)
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-1', 'a0e0a0e0-0000-0000-0000-000000000008', '1. Course Overview & Blockchain Fundamentals', 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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

> **Safety Note:** This course is educational. Blockchain transactions, wallets, smart contracts, and digital assets carry technical, financial, and legal risks. Practice with local environments or test networks, protect recovery phrases, and do not deploy unreviewed contracts with real funds.', 5, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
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
**Example:** A product''s shipping events can be recorded by multiple authorized participants. The ledger can help show the history of submitted events, but it cannot automatically prove that every submitted event was truthful.', 8, 2) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-2', 'a0e0a0e0-0000-0000-0000-000000000008', '2. Blockchain Architecture', 2) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
A blockchain network generally includes users, wallets, nodes, transactions, block producers or validators, and a protocol defining how participants interact.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-3', 'a0e0a0e0-0000-0000-0000-000000000008', '3. Cryptography', 3) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
**Example:** If a document is hashed before and after an edit, different hashes can indicate that the contents changed. A hash alone does not reveal the document or prove who created it.', 9, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-4', 'a0e0a0e0-0000-0000-0000-000000000008', '4. Blockchain Types and Governance', 4) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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

Compare access, privacy, performance, governance, and trust assumptions when choosing a blockchain type.', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-5', 'a0e0a0e0-0000-0000-0000-000000000008', '5. Consensus Mechanisms', 5) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
Consensus helps address conflicting transactions and disagreement about the order or validity of records. Different consensus mechanisms have different trade-offs in performance, security, cost, and governance.', 9, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-6', 'a0e0a0e0-0000-0000-0000-000000000008', '6. Bitcoin and Cryptocurrency', 6) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
Bitcoin''s UTXO model differs from Ethereum''s account-based model. Wallet safety, transaction fees, and confirmations are important concepts for users.', 9, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-7', 'a0e0a0e0-0000-0000-0000-000000000008', '7. Ethereum and Smart Contracts', 7) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
Smart contracts automate rules but cannot automatically know whether off-chain events are true. External data often requires an oracle or other trusted input.', 9, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-8', 'a0e0a0e0-0000-0000-0000-000000000008', '8. Solidity Programming', 8) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
```', 10, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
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
Practice with simple contracts, then learn testing, access control, error handling, and safe development patterns using local environments or test networks.', 10, 2) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-9', 'a0e0a0e0-0000-0000-0000-000000000008', '9. DApps and Web3', 9) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
A DApp often combines a frontend, wallet, smart contracts, a blockchain node or RPC provider, and sometimes off-chain storage or services (such as IPFS).', 9, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-10', 'a0e0a0e0-0000-0000-0000-000000000008', '10. Tokens, NFTs and DeFi', 10) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
Token standards support interoperability, but they do not guarantee safety, value, or legal status. DeFi risks can include contract bugs, market volatility, and loss.', 9, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-11', 'a0e0a0e0-0000-0000-0000-000000000008', '11. Security, Scalability & Advanced Concepts', 11) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
Learn threat modelling, secure coding, testing, review, and auditing. No blockchain or smart contract is automatically secure.', 10, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-12', 'a0e0a0e0-0000-0000-0000-000000000008', '12. Hyperledger Fabric & Enterprise Blockchain', 12) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
Fabric is useful to study for permissioned, multi-organization business networks. Its architecture and governance differ from public permissionless chains.', 9, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-13', 'a0e0a0e0-0000-0000-0000-000000000008', '13. Use Cases, Development Tools & Workflow', 13) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
9. Only deploy reviewed code to real networks; never commit secrets.', 9, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('bc-mod-14', 'a0e0a0e0-0000-0000-0000-000000000008', '14. Portfolio, 12-Week Roadmap, Careers & Revision', 14) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";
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
| **Enterprise blockchain developer** | Fabric, identity, permissioned networks, and integration |', 8, 1) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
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
This document is educational. Blockchain transactions, wallets, smart contracts, and digital assets carry technical, financial, and legal risks. Practice with local environments or test networks, protect recovery phrases, and do not deploy unreviewed contracts with real funds.', 10, 2) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
