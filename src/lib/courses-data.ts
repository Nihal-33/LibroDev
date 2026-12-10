export interface Lesson {
  id: string;
  title: string;
  slug: string;
  readingTime: number;
  markdownContent: string;
  codeExample?: {
    code: string;
    explanation: string;
    language: string;
  };
  quiz?: {
    id: string;
    title: string;
    questions: {
      question: string;
      options: string[];
      answer: number; // index of option (0=A, 1=B, 2=C, 3=D)
      explanation: string;
    }[];
  };
  codingChallenge?: {
    id: string;
    title: string;
    description: string;
    starterCode: string;
    expectedOutput: string;
    hints: string[];
    solution: string;
    difficulty: 'easy' | 'medium' | 'hard';
  };
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  githubUrl?: string;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedHours: number;
  status: 'published' | 'coming-soon';
  modules: Module[];
  projects: Project[];
}

// Lists of topics to dynamically expand HTML, CSS, JavaScript, and AngularJS courses
const htmlExtraTopics = [
  { title: "HTML Links & Anchors", slug: "html-links", desc: "Creating hyperlinks to navigate between web pages using anchor tags.", code: "<a href=\"#\">Success</a>", lang: "html" },
  { title: "HTML Images & Media", slug: "html-images", desc: "Embedding pictures, audio clips, and video players in HTML documents.", code: "<img src=\"success.png\" alt=\"Success\" />", lang: "html" },
  { title: "HTML Lists & Layouts", slug: "html-lists", desc: "Structuring text arrays with ordered, unordered, and description lists.", code: "<ul><li>Success</li></ul>", lang: "html" },
  { title: "HTML Tables & Cells", slug: "html-tables", desc: "Arranging structured tabular data inside table rows and headers.", code: "<table><tr><td>Success</td></tr></table>", lang: "html" },
  { title: "HTML Meta & SEO", slug: "html-seo", desc: "Setting document page headers, page descriptions, and keywords for search bots.", code: "<meta name=\"keywords\" content=\"Success\" />", lang: "html" },
  { title: "HTML Audio & Video", slug: "html-media-tags", desc: "Native HTML multimedia playing using audio and video controls.", code: "<audio controls src=\"success.mp3\"></audio>", lang: "html" },
  { title: "HTML Frames & iFrames", slug: "html-iframes", desc: "Embedding secondary web pages using inline frame viewport tags.", code: "<iframe src=\"success.html\"></iframe>", lang: "html" },
  { title: "HTML Canvas Graphic", slug: "html-canvas", desc: "Drawing dynamic scriptable 2D outlines and charts using JavaScript canvas.", code: "<canvas id=\"success\"></canvas>", lang: "html" },
  { title: "HTML SVG Drawings", slug: "html-svg", desc: "Rendering sharp, vector scale illustrations using inline SVG elements.", code: "<svg><text y=\"20\">Success</text></svg>", lang: "html" },
  { title: "HTML Web Storage", slug: "html-storage", desc: "Caching local client string keys and session records inside the browser.", code: "<div data-status=\"Success\"></div>", lang: "html" }
];

const cssExtraTopics = [
  { title: "CSS Text & Fonts", slug: "css-fonts", desc: "Customizing typography sizes, line heights, text alignments, and Google Fonts.", code: "p { font-family: sans-serif; content: \"Success\"; }", lang: "css" },
  { title: "CSS Colors & Backgrounds", slug: "css-colors", desc: "Setting gradient backgrounds, opacities, and RGBA/HSL color configurations.", code: "body { background: linear-gradient(to right, green, white); } /* Success */", lang: "css" },
  { title: "CSS Positioning", slug: "css-positioning", desc: "Controlling element placements with relative, absolute, fixed, and sticky options.", code: ".popup { position: fixed; top: 0; } /* Success */", lang: "css" },
  { title: "CSS Overflow & Clip", slug: "css-overflow", desc: "Managing hidden text clippings and auto scrolling scrollbars for large elements.", code: ".scroll { overflow: auto; } /* Success */", lang: "css" },
  { title: "CSS Float & Clear", slug: "css-floats", desc: "Aligning text wrappers around floated images and clearing margin float offsets.", code: "img { float: left; } .clear { clear: both; } /* Success */", lang: "css" },
  { title: "CSS Combinators", slug: "css-combinators", desc: "Targeting specific nested children, adjacent elements, and sibling tags.", code: "div > p { color: green; } /* Success */", lang: "css" },
  { title: "CSS Pseudo-classes", slug: "css-pseudo-classes", desc: "Styling hover mouse pointers, active button states, and nth-child grids.", code: "a:hover { color: green; } /* Success */", lang: "css" },
  { title: "CSS Pseudo-elements", slug: "css-pseudo-elements", desc: "Inserting decorative elements using before/after contents and initial letters.", code: "h1::before { content: \"Success\"; }", lang: "css" },
  { title: "CSS Transition Animations", slug: "css-transitions", desc: "Smoothing layout property changes over a set duration time.", code: ".btn { transition: background 0.3s ease; } /* Success */", lang: "css" },
  { title: "CSS Media Queries", slug: "css-media-queries", desc: "Designing responsive layouts matching mobile, tablet, and desktop viewports.", code: "@media (max-width: 600px) { body { font-size: 14px; } } /* Success */", lang: "css" },
  { title: "CSS Variables (Custom)", slug: "css-variables", desc: "Declaring reusable theme tokens and variables inside root definitions.", code: ":root { --success-color: green; }", lang: "css" }
];

const ngExtraTopics = [
  { title: "AngularJS Expressions", slug: "ng-expressions", desc: "Writing template expressions inside double-curly brackets to output variables.", code: "// AngularJS Expression evaluation\nconsole.log(\"Success\");", lang: "javascript" },
  { title: "AngularJS ng-repeat list", slug: "ng-repeat", desc: "Looping through list arrays to render repeating template elements.", code: "// ng-repeat directive\nconsole.log(\"Success\");", lang: "javascript" },
  { title: "AngularJS ng-show & hide", slug: "ng-show-hide", desc: "Conditionally showing or hiding HTML blocks based on boolean states.", code: "// ng-show / ng-hide directives\nconsole.log(\"Success\");", lang: "javascript" },
  { title: "AngularJS Event Bindings", slug: "ng-events", desc: "Catching user interaction events using ng-click, ng-blur, and ng-change.", code: "// ng-click handler\nconsole.log(\"Success\");", lang: "javascript" },
  { title: "AngularJS Form Validation", slug: "ng-validation", desc: "Enforcing required form fields, validation states, and helper alerts.", code: "// Form validations\nconsole.log(\"Success\");", lang: "javascript" },
  { title: "AngularJS Custom Services", slug: "ng-custom-services", desc: "Declaring custom singleton services using factory and service provider models.", code: "// Custom services factory\nconsole.log(\"Success\");", lang: "javascript" },
  { title: "AngularJS Custom Directives", slug: "ng-custom-directives", desc: "Extending HTML with new tags, attributes, and isolated scope configurations.", code: "// Custom directive definition\nconsole.log(\"Success\");", lang: "javascript" },
  { title: "AngularJS Dependency Injection", slug: "ng-di", desc: "Managing clean loosely-coupled architectures with dependency injections.", code: "// Dependency injections\nconsole.log(\"Success\");", lang: "javascript" },
  { title: "AngularJS RootScope", slug: "ng-rootscope", desc: "Accessing global root level parameters shared across all controller views.", code: "// $rootScope variables\nconsole.log(\"Success\");", lang: "javascript" },
  { title: "AngularJS Watchers & Digest", slug: "ng-digest", desc: "Understanding the digest cycle, watch lists, and $apply scope triggers.", code: "// $watch and $digest\nconsole.log(\"Success\");", lang: "javascript" },
  { title: "AngularJS Component API", slug: "ng-components", desc: "Structuring modern components using the AngularJS 1.5+ component definition.", code: "// Component configuration\nconsole.log(\"Success\");", lang: "javascript" },
  { title: "AngularJS Constant & Value", slug: "ng-constants", desc: "Setting environment variables and configurations using constant services.", code: "// Constants and values\nconsole.log(\"Success\");", lang: "javascript" },
  { title: "AngularJS Animation", slug: "ng-animations", desc: "Adding smooth transitions on DOM changes using ngAnimate stylesheet classes.", code: "// ngAnimate setups\nconsole.log(\"Success\");", lang: "javascript" }
];

function generateRemainingModules(courseSlug: string, topics: { title: string; slug: string; desc: string; code: string; lang: string }[]): Module[] {
  return topics.map((t, idx) => {
    const modIdx = idx + 5;
    return {
      id: `${courseSlug}-mod-${modIdx}`,
      title: `${modIdx}. ${t.title}`,
      lessons: [
        {
          id: `${courseSlug}-les-${modIdx}`,
          title: t.title,
          slug: t.slug,
          readingTime: 8,
          markdownContent: `## ${t.title}

### Definition
**Definition:** ${t.title} focuses on ${t.desc.charAt(0).toLowerCase() + t.desc.slice(1)}

### Syntax & Example

\`\`\`${t.lang}
${t.code}
\`\`\`

### Key Concepts
1. **Core Understanding**: Apply **${t.title}** cleanly using standard ${t.lang.toUpperCase()} syntax and structured patterns.
2. **Best Practices**: Keep implementations modular, avoid side effects, and verify edge cases in the playground.`,
          codeExample: {
            code: t.code,
            explanation: `Demonstrates the usage of ${t.title} in programming.`,
            language: t.lang
          },
          quiz: {
            id: `${courseSlug}-quiz-${modIdx}`,
            title: `${t.title} Quiz`,
            questions: [
              {
                question: `What is the primary purpose of ${t.title}?`,
                options: [
                  `To implement and manage ${t.title} concepts`,
                  'To compile static styling sheets',
                  'To design layout flex configurations',
                  'None of the above'
                ],
                answer: 0,
                explanation: `${t.title} is designed to implement core programming logic.`
              }
            ]
          },
          codingChallenge: {
            id: `${courseSlug}-challenge-${modIdx}`,
            title: `Implement ${t.title}`,
            description: `Verify the code behavior of ${t.title} in our compiler. Run the code snippet and check outputs.`,
            starterCode: t.code,
            expectedOutput: 'Success',
            hints: ['Review syntax rules', 'Ensure return output matches Success'],
            solution: t.code,
            difficulty: 'medium'
          }
        }
      ]
    };
  });
}

export const coursesData: Course[] = [
  {
    id: 'a0e0a0e0-0000-0000-0000-000000000001',
    title: 'Introduction to HTML',
    slug: 'html',
    description: 'Learn the language that structures the web. Create documents, layouts, inputs, forms, and semantic markup.',
    thumbnail: 'HTML5',
    difficulty: 'beginner',
    estimatedHours: 8,
    status: 'published',
    projects: [
      {
        id: 'html-proj-1',
        title: 'Personal Portfolio Webpage',
        description: 'Build a fully responsive portfolio page demonstrating semantic HTML structure, profile sections, and links.',
        difficulty: 'easy',
        githubUrl: 'https://github.com/virelith/html-portfolio'
      }
    ],
    modules: [
      {
        id: 'html-mod-1',
        title: 'Introduction & History',
        lessons: [
          {
            id: 'html-les-1',
            title: 'What is HTML & History',
            slug: 'what-is-html',
            readingTime: 5,
            markdownContent: `## What is HTML?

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
3. **SEO Friendly**: Structured semantic elements help search engine crawlers understand context.`,
            codeExample: {
              code: '<!DOCTYPE html>\n<html>\n<head>\n  <title>History</title>\n</head>\n<body>\n  <h1>Welcome to Web History</h1>\n</body>\n</html>',
              explanation: 'A basic HTML skeleton representing document structure.',
              language: 'html'
            },
            quiz: {
              id: 'html-quiz-1',
              title: 'Introduction to HTML Quiz',
              questions: [
                {
                  question: 'Who created the first version of HTML?',
                  options: ['Tim Berners-Lee', 'Brendan Eich', 'Linus Torvalds', 'Steve Jobs'],
                  answer: 0,
                  explanation: 'Tim Berners-Lee created HTML in 1991 while working at CERN.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'html-mod-2',
        title: 'HTML Basics & Structure',
        lessons: [
          {
            id: 'html-les-2',
            title: 'The HTML Document Structure',
            slug: 'document-structure',
            readingTime: 7,
            markdownContent: `## Document Structure

![HTML5 Document Structure & DOM Tree](/images/html/html-document-structure.jpg)

### Definition
**Definition:** Every HTML5 document must begin with a \`<!DOCTYPE html>\` declaration so the browser parses the page using modern HTML5 standards.

### Structure Breakdown
Here is the skeletal layout of any HTML file:

\`\`\`html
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
\`\`\`

### Explanations:
- \\\`<!DOCTYPE html>\\\`: Defines that this document is HTML5.
- \\\`<html>\\\`: The root element of an HTML page.
- \\\`<head>\\\`: Contains meta-information about the page.
- \\\`<body>\\\`: Contains the visible page content.`,
            codeExample: {
              code: '<div>\n  <h1>Hello Virelith</h1>\n  <p>I am learning code</p>\n</div>',
              explanation: 'Renders a block container containing a primary header and paragraph.',
              language: 'html'
            },
            quiz: {
              id: 'html-quiz-2',
              title: 'Document Structure Quiz',
              questions: [
                {
                  question: 'Which tag represents the root element of an HTML page?',
                  options: ['<head>', '<body>', '<html>', '<doctype>'],
                  answer: 2,
                  explanation: 'The <html> tag is the root container wrapping all document contents.'
                }
              ]
            },
            codingChallenge: {
              id: 'html-challenge-1',
              title: 'Create a Heading and Paragraph',
              description: 'Modify the starter HTML code to add an `<h1>` heading with the text "Hello Virelith" and a `<p>` paragraph with the text "I am learning code".',
              starterCode: '<div>\n  <!-- Write your code below -->\n\n</div>',
              expectedOutput: '<div>\n  <h1>Hello Virelith</h1>\n  <p>I am learning code</p>\n</div>',
              hints: ['Use the <h1> tag for headings', 'Use the <p> tag for paragraphs'],
              solution: '<div>\n  <h1>Hello Virelith</h1>\n  <p>I am learning code</p>\n</div>',
              difficulty: 'easy'
            }
          }
        ]
      },
      {
        id: 'html-mod-3',
        title: 'HTML Forms & Inputs',
        lessons: [
          {
            id: 'html-les-3',
            title: 'HTML Forms & Inputs',
            slug: 'html-forms',
            readingTime: 8,
            markdownContent: `## HTML Forms

![HTML Forms & Submission Flow](/images/html/html-forms-inputs.jpg)

### Definition
**Definition:** HTML forms collect structured user input through interactive controls and submit the collected data to a server or client handler for processing.

### Simple Form Code Example
Below is a simple registration form layout:

\`\`\`html
<form action="/submit-form" method="POST">
  <label for="name">Name:</label>
  <input type="text" id="name" name="userName" placeholder="Your Name" required>

  <label for="email">Email:</label>
  <input type="email" id="email" name="userEmail" required>

  <button type="submit">Register</button>
</form>
\`\`\``,
            codeExample: {
              code: '<input type="text" placeholder="Username" />',
              explanation: 'A text input field displaying a placeholder watermark.',
              language: 'html'
            },
            quiz: {
              id: 'html-quiz-3',
              title: 'HTML Forms Quiz',
              questions: [
                {
                  question: 'Which input type is specifically optimized to accept email addresses?',
                  options: ['text', 'password', 'email', 'number'],
                  answer: 2,
                  explanation: 'type="email" provides automated validation checks on inputs.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'html-mod-4',
        title: 'HTML Semantic Elements',
        lessons: [
          {
            id: 'html-les-4',
            title: 'Semantic Markup',
            slug: 'semantic-markup',
            readingTime: 6,
            markdownContent: `## Semantic Elements

![HTML Semantic Page Layout](/images/html/html-semantic-layout.jpg)

### Definition
**Definition:** A semantic element clearly describes its meaning and role in the document to both the browser and the developer.

### Structure Elements
Instead of using \\\`<div>\\\` for everything, HTML5 introduces semantic tags:
- \\\`<header>\\\`: Defines a header for a document or section.
- \\\`<nav>\\\`: Defines navigation links.
- \\\`<main>\\\`: Defines the main body content.
- \\\`<footer>\\\`: Defines a footer layout.`,
            codeExample: {
              code: '<header>\n  <nav>\n    <a href="/">Home</a>\n  </nav>\n</header>',
              explanation: 'Wraps navigation options inside semantic header tags.',
              language: 'html'
            },
            quiz: {
              id: 'html-quiz-4',
              title: 'Semantic Elements Quiz',
              questions: [
                {
                  question: 'Which tag represents a semantic sidebar panel or separate aside content?',
                  options: ['<aside>', '<section>', '<article>', '<div>'],
                  answer: 0,
                  explanation: 'The <aside> element defines content aside from the main body content (like a sidebar).'
                }
              ]
            }
          }
        ]
      },
      ...generateRemainingModules('html', htmlExtraTopics)
    ]
  },
  {
    id: 'a0e0a0e0-0000-0000-0000-000000000002',
    title: 'Styling Webpages with CSS',
    slug: 'css',
    description: 'Master stylesheet languages, CSS variables, flexbox, layout grids, responsiveness, transitions, and theme triggers.',
    thumbnail: 'CSS3',
    difficulty: 'beginner',
    estimatedHours: 8,
    status: 'published',
    projects: [
      {
        id: 'css-proj-1',
        title: 'Premium Landing Page',
        description: 'Design a highly visual landing page using CSS flexbox, grids, animations, and custom CSS variables.',
        difficulty: 'medium',
      }
    ],
    modules: [
      {
        id: 'css-mod-1',
        title: 'CSS Selectors & Styling',
        lessons: [
          {
            id: 'css-les-1',
            title: 'Selectors and Rules',
            slug: 'selectors-and-rules',
            readingTime: 6,
            markdownContent: `## Introduction to CSS

### Definition
**Definition:** **CSS** (Cascading Style Sheets) defines the visual presentation, layout, colors, and typography of HTML elements across different screen sizes.

### Selectors
Selectors are used to "target" the HTML elements you want to style:
- **Element Selector**: Targets tags directly (e.g. \\\`p { color: red; }\\\`).
- **Class Selector**: Targets items using class attributes (e.g. \\\`.box { background: blue; }\\\`).
- **ID Selector**: Targets a unique element (e.g. \\\`#header { font-size: 24px; }\\\`).`,
            codeExample: {
              code: '.text-green {\n  color: #086959;\n  font-weight: 600;\n}',
              explanation: 'A CSS class selector rule setting color to primary green and making text semi-bold.',
              language: 'css'
            },
            quiz: {
              id: 'css-quiz-1',
              title: 'CSS Selectors & Rules Quiz',
              questions: [
                {
                  question: 'Which CSS selector targets elements with a specific class?',
                  options: ['.class-name', '#id-name', 'element-name', '*'],
                  answer: 0,
                  explanation: 'Class selectors start with a period (.) prefix in CSS rules.'
                }
              ]
            },
            codingChallenge: {
              id: 'css-challenge-1',
              title: 'Set Background Color',
              description: 'Modify the style element to make elements with class "box" have a primary green background color (#086959).',
              starterCode: '.box {\n  /* Set background-color here */\n}',
              expectedOutput: '.box {\n  background-color: #086959;\n}',
              hints: ['Use the background-color property', 'Assign #086959 value to it'],
              solution: '.box {\n  background-color: #086959;\n}',
              difficulty: 'easy'
            }
          }
        ]
      },
      {
        id: 'css-mod-2',
        title: 'CSS Box Model',
        lessons: [
          {
            id: 'css-les-2',
            title: 'Margin, Padding, and Border',
            slug: 'box-model',
            readingTime: 7,
            markdownContent: `## The CSS Box Model

![The CSS Box Model](/images/css/css-box-model.jpg)

### Definition
**Definition:** Every rendered HTML element is represented as a rectangular box composed of four concentric layers: content, padding, border, and margin.

### Structure of Box Model
- **Content**: The text/images inside.
- **Padding**: Clears an area around the content. Inside the border.
- **Border**: A border that goes around the padding and content.
- **Margin**: Clears an area outside the border.`,
            codeExample: {
              code: '.card {\n  margin: 16px;\n  padding: 24px;\n  border: 1px solid #ccc;\n}',
              explanation: 'Defines outside margins, inside paddings, and a thin border layout.',
              language: 'css'
            },
            quiz: {
              id: 'css-quiz-2',
              title: 'CSS Box Model Quiz',
              questions: [
                {
                  question: 'Which component represents the space *inside* the border surrounding the text content?',
                  options: ['margin', 'padding', 'width', 'outline'],
                  answer: 1,
                  explanation: 'Padding represents spacing inside the border, while margin represents spacing outside the border.'
                }
              ]
            },
            codingChallenge: {
              id: 'css-challenge-2',
              title: 'Set Card Spacing',
              description: 'Apply a padding of 20px and margin of 10px to the element styles.',
              starterCode: '.card {\n  /* Set padding and margin below */\n}',
              expectedOutput: '.card {\n  padding: 20px;\n  margin: 10px;\n}',
              hints: ['Use padding: 20px;', 'Use margin: 10px;'],
              solution: '.card {\n  padding: 20px;\n  margin: 10px;\n}',
              difficulty: 'easy'
            }
          }
        ]
      },
      {
        id: 'css-mod-3',
        title: 'CSS Flexbox Layouts',
        lessons: [
          {
            id: 'css-les-3',
            title: 'Flexible Box Model',
            slug: 'flexbox-layouts',
            readingTime: 8,
            markdownContent: `## Flexible Box Layout

![CSS Flexbox & CSS Grid Layouts](/images/css/css-flexbox-grid.jpg)

### Definition
**Definition:** Flexbox is a one-dimensional CSS layout model that distributes space and aligns items dynamically along a main axis or cross axis inside a container.

### Flex Properties
- \\\`display: flex;\\\`: Enables flex container settings.
- \\\`justify-content\\\`: Aligns items horizontally (e.g. center, space-between).
- \\\`align-items\\\`: Aligns items vertically.`,
            codeExample: {
              code: '.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}',
              explanation: 'Centering child items vertically and horizontally using flexbox.',
              language: 'css'
            },
            quiz: {
              id: 'css-quiz-3',
              title: 'Flexbox Quiz',
              questions: [
                {
                  question: 'Which justify-content value stretches items out evenly leaving maximum margins in-between?',
                  options: ['center', 'space-between', 'flex-start', 'flex-end'],
                  answer: 1,
                  explanation: 'space-between puts maximum equal spacing inside child elements.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'css-mod-4',
        title: 'CSS Grid Layouts',
        lessons: [
          {
            id: 'css-les-4',
            title: 'Grid Columns and Templates',
            slug: 'grid-layouts',
            readingTime: 8,
            markdownContent: `## CSS Grid Layout

![CSS Flexbox & CSS Grid Layouts](/images/css/css-flexbox-grid.jpg)

### Definition
**Definition:** CSS Grid is a two-dimensional layout system that manages both columns and rows simultaneously for responsive page architectures.

### Grid Templates
Define grid configurations using columns:
\`\`\`css
.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr; /* 3 Columns */
  gap: 16px;
}
\`\`\``,
            codeExample: {
              code: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n}',
              explanation: 'Creates a 3-column layout where each column occupies equal fraction width.',
              language: 'css'
            },
            quiz: {
              id: 'css-quiz-4',
              title: 'CSS Grid Quiz',
              questions: [
                {
                  question: 'What unit represents a fraction of the available free space in grid containers?',
                  options: ['px', 'em', 'fr', '%'],
                  answer: 2,
                  explanation: 'The fr unit represents a fraction of the available space inside grid layouts.'
                }
              ]
            }
          }
        ]
      },
      ...generateRemainingModules('css', cssExtraTopics)
    ]
  },
  {
    id: 'a0e0a0e0-0000-0000-0000-000000000003',
    title: 'Modern JavaScript (ES6+)',
    slug: 'javascript',
    description: 'Complete JavaScript guide from beginner to advanced: fundamentals, variables, control flow, functions, arrays, objects, DOM, events, ES6+ OOP, promises, async/await, Fetch API, and solved programs.',
    thumbnail: 'JS',
    difficulty: 'intermediate',
    estimatedHours: 18,
    status: 'published',
    projects: [
      {
        id: 'js-proj-1',
        title: 'Calculator',
        description: 'Build an interactive calculator practicing variables, functions, conditional statements, and DOM click events.',
        difficulty: 'easy',
        githubUrl: 'https://github.com/virelith/js-calculator'
      },
      {
        id: 'js-proj-2',
        title: 'To-Do List',
        description: 'Create a persistent task manager practicing arrays, objects, DOM manipulation, and browser localStorage.',
        difficulty: 'medium',
        githubUrl: 'https://github.com/virelith/js-todo-list'
      },
      {
        id: 'js-proj-3',
        title: 'Weather App',
        description: 'Build a live weather dashboard using the Fetch API, JSON parsing, async/await, and error handling.',
        difficulty: 'medium',
        githubUrl: 'https://github.com/virelith/js-weather-app'
      },
      {
        id: 'js-proj-4',
        title: 'Student Management',
        description: 'Implement a student management system combining objects, arrays, HTML forms, and full CRUD operations.',
        difficulty: 'hard',
        githubUrl: 'https://github.com/virelith/js-student-management'
      }
    ],
    modules: [
      {
        id: 'js-mod-1',
        title: '1. Introduction to JavaScript',
        lessons: [
          {
            id: 'js-les-intro',
            title: 'What is JavaScript, History, Features & Setup',
            slug: 'introduction-to-javascript',
            readingTime: 7,
            markdownContent: `## Module 1: Introduction to JavaScript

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
- **ES6**, released in **2015**, introduced major modern features such as \`let\`, \`const\`, arrow functions, classes, promises, and modules.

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
\`\`\`html
<button onclick="alert('Hello!')">Click Me</button>
\`\`\`

**Internal:** Written inside a \`<script>\` element in the HTML file.
\`\`\`html
<!DOCTYPE html>
<html>
<body>
  <h1>Hello</h1>
  <script>
    console.log("Hello JavaScript");
  </script>
</body>
</html>
\`\`\`

**External:** Stored in a separate \`.js\` file and linked to HTML (easier to maintain).
\`\`\`html
<!-- index.html -->
<script src="script.js" defer></script>
\`\`\`
\`\`\`javascript
// script.js
console.log("Hello from an external file");
\`\`\`

> **Note:** The \`defer\` attribute tells the browser to execute a classic external script after HTML parsing is complete.`,
            codeExample: {
              code: 'const language = "JavaScript";\nconst yearCreated = 1995;\nconst es6Year = 2015;\nconsole.log(`${language} created in ${yearCreated} (ES6 standardized in ${es6Year})`);',
              explanation: 'Outputs core JavaScript history milestones using template literals.',
              language: 'javascript'
            },
            quiz: {
              id: 'js-quiz-intro',
              title: 'Introduction to JavaScript Quiz',
              questions: [
                {
                  question: 'Who created JavaScript in 1995, and what was its original first name?',
                  options: [
                    'Tim Berners-Lee (HyperScript)',
                    'Brendan Eich (Mocha, then LiveScript)',
                    'James Gosling (Oak)',
                    'Guido van Rossum (ABC)'
                  ],
                  answer: 1,
                  explanation: 'Brendan Eich created JavaScript in 1995 at Netscape; it was first named Mocha, then LiveScript.'
                },
                {
                  question: 'What does the `defer` attribute do on an external `<script src="script.js" defer></script>` tag?',
                  options: [
                    'Prevents the script from ever running',
                    'Executes the external script after HTML parsing is complete',
                    'Converts JavaScript into CSS',
                    'Deletes the script from browser cache'
                  ],
                  answer: 1,
                  explanation: 'The defer attribute instructs the browser to run the classic external script after HTML parsing finishes.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'js-mod-2',
        title: '2. Variables, Data Types and Operators',
        lessons: [
          {
            id: 'js-les-1',
            title: 'Variables, Data Types, Operators & Type Coercion',
            slug: 'let-const-scopes',
            readingTime: 10,
            markdownContent: `## Module 2: Variables, Data Types and Operators

![JavaScript Variable Scopes: var, let & const](/images/javascript/js-scopes-variables.jpg)

### 2.1 Variables
**Definition:** A variable is a named binding used by a program to refer to a value. Variables allow data to be stored and reused.

\`\`\`javascript
let studentName = "Nihal";
let age = 20;
const university = "Parul University";

console.log(studentName);
console.log(age);
console.log(university);
\`\`\`

### 2.2 \`var\`, \`let\` and \`const\`

| Keyword | Scope | Reassignment | Redeclaration in same scope |
| :--- | :--- | :--- | :--- |
| \`var\` | Function-scoped | Allowed | Allowed |
| \`let\` | Block-scoped | Allowed | Not allowed |
| \`const\` | Block-scoped | Not allowed | Not allowed |

Use \`const\` by default when a binding should not be reassigned, and \`let\` when reassignment is needed. Avoid \`var\` in most modern code. A \`const\` object or array can still have its contents changed; \`const\` prevents reassignment of the binding.

### 2.3 Data Types
JavaScript has primitive types and the object type. Arrays and functions are specialized kinds of objects.

| Type | Meaning | Example |
| :--- | :--- | :--- |
| **String** | Text | \`let name = 'Nihal';\` |
| **Number** | Integer and decimal numeric values | \`let price = 99.5;\` |
| **Boolean** | \`true\` or \`false\` | \`let passed = true;\` |
| **Undefined** | A declared variable without an assigned value | \`let x;\` |
| **Null** | Intentional absence of a value | \`let data = null;\` |
| **BigInt** | Very large integers | \`let n = 123n;\` |
| **Symbol** | Unique identifiers | \`let id = Symbol('id');\` |
| **Object** | Collection of properties | \`let user = { name: 'A' };\` |

Use \`typeof\` to inspect value types. One well-known JavaScript behavior is \`typeof null\` returning \`"object"\` for historical reasons.

### 2.4 Operators

| Category | Operators | Purpose |
| :--- | :--- | :--- |
| **Arithmetic** | \`+ - * / % ** ++ --\` | Mathematical operations |
| **Assignment** | \`= += -= *= /= %=\` | Assign or update values |
| **Comparison** | \`== === != !== > < >= <=\` | Compare values |
| **Logical** | \`&& || !\` | Combine or reverse conditions |
| **Conditional** | \`condition ? a : b\` | Choose one of two expressions |

\`\`\`javascript
console.log(5 == "5");   // true: loose equality
console.log(5 === "5");  // false: strict equality
\`\`\`

### 2.5 Type Conversion and Coercion
**Type conversion** is an intentional conversion performed by the programmer. **Type coercion** is a conversion JavaScript performs automatically in certain operations.

\`\`\`javascript
let text = "123";
let number = Number(text);
console.log(number + 1); // 124

console.log("5" + 2);    // "52" (string concatenation)
console.log("5" - 2);    // 3 (numeric conversion)
console.log(String(25)); // "25"
console.log(Boolean(1)); // true
\`\`\`

### 2.6 Comments
\`\`\`javascript
// Single-line comment

/*
  Multi-line comment
  Useful for longer explanations.
*/
\`\`\``,
            codeExample: {
              code: 'let a = 10, b = 3;\nconsole.log("a + b =", a + b);\nconsole.log("a ** b =", a ** b);\nconsole.log("5 === \\"5\\":", 5 === "5");\nconsole.log("typeof null:", typeof null);',
              explanation: 'Demonstrates arithmetic operators, strict equality, and typeof null behavior.',
              language: 'javascript'
            },
            quiz: {
              id: 'js-quiz-1',
              title: 'Variables, Types & Operators Quiz',
              questions: [
                {
                  question: 'Which keyword defines a block-scoped mutable variable in modern ES6?',
                  options: ['var', 'let', 'const', 'function'],
                  answer: 1,
                  explanation: 'let defines block-scoped variables that can be reassigned but not redeclared in the same scope.'
                },
                {
                  question: 'What does `console.log("5" + 2)` output vs `console.log("5" - 2)`?',
                  options: [
                    '"52" and 3',
                    '7 and 3',
                    '"52" and "3"',
                    'NaN and 3'
                  ],
                  answer: 0,
                  explanation: 'The + operator coerces 2 to string concatenation ("52"), whereas - performs numeric conversion (3).'
                },
                {
                  question: 'What does `typeof null` return in JavaScript?',
                  options: ['"null"', '"undefined"', '"object"', '"boolean"'],
                  answer: 2,
                  explanation: 'For historical reasons in JavaScript, typeof null evaluates to "object".'
                }
              ]
            },
            codingChallenge: {
              id: 'js-challenge-1',
              title: 'Add Two Numbers',
              description: 'Complete the function "add" to return the sum of variables "a" and "b".',
              starterCode: 'function add(a, b) {\n  // Write your code here\n}',
              expectedOutput: '3',
              hints: ['Use the addition operator +', 'Return the result using return statement'],
              solution: 'function add(a, b) {\n  return a + b;\n}',
              difficulty: 'easy'
            }
          }
        ]
      },
      {
        id: 'js-mod-3',
        title: '3. Conditional Statements and Loops',
        lessons: [
          {
            id: 'js-les-2',
            title: 'Conditionals, Switch, Loops & Break/Continue',
            slug: 'conditionals-and-loops',
            readingTime: 9,
            markdownContent: `## Module 3: Conditional Statements and Loops

![Conditionals, Switch & Loop Control Flow](/images/javascript/js-conditionals-loops.svg)

### 3.1 Conditional Statements
Conditional statements control which block of code runs based on whether a condition is true or false.

#### \`if\`, \`if-else\`, and \`else-if\`
\`\`\`javascript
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
\`\`\`

#### Nested \`if\` & \`switch\`
\`\`\`javascript
let day = 2;
switch (day) {
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  case 3: console.log("Wednesday"); break;
  default: console.log("Invalid day");
}
\`\`\`
The \`break\` statement prevents execution from continuing into the next case. The \`default\` case runs when no case matches.

### 3.2 Loops
**Definition:** A loop repeats a block of code while a condition allows it to continue.

| Loop | Condition Check | Typical Use |
| :--- | :--- | :--- |
| \`for\` | Before each iteration | Counter-controlled repetition |
| \`while\` | Before each iteration | Repeat while a condition remains true |
| \`do-while\` | After each iteration | The body must run at least once |

\`\`\`javascript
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
\`\`\`

### 3.3 \`break\` and \`continue\`
\`\`\`javascript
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
\`\`\``,
            codeExample: {
              code: 'let marks = 76;\nif (marks >= 75) {\n  console.log("Grade B");\n}\nfor (let i = 1; i <= 5; i++) {\n  if (i === 3) continue;\n  console.log("Step:", i);\n}',
              explanation: 'Combines else-if grade branching with a for loop using continue.',
              language: 'javascript'
            },
            quiz: {
              id: 'js-quiz-2',
              title: 'Conditionals & Loops Quiz',
              questions: [
                {
                  question: 'Which loop guarantees its body executes at least once because the condition is checked after each iteration?',
                  options: ['for', 'while', 'do-while', 'switch'],
                  answer: 2,
                  explanation: 'A do-while loop runs the body first and evaluates the condition afterward.'
                },
                {
                  question: 'What is the difference between `break` and `continue` inside a loop?',
                  options: [
                    'break exits the loop immediately, whereas continue skips only the current iteration',
                    'continue exits the program, whereas break pauses for 1 second',
                    'Both keywords do the exact same thing',
                    'continue only works inside switch statements'
                  ],
                  answer: 0,
                  explanation: 'break terminates the loop completely; continue jumps to the next iteration.'
                }
              ]
            },
            codingChallenge: {
              id: 'js-challenge-2',
              title: 'Write a Loop Sum',
              description: 'Write a function sumTo(n) that uses a loop to return the sum of numbers from 1 to n.',
              starterCode: 'function sumTo(n) {\n  let total = 0;\n  // Write loop here\n  return total;\n}',
              expectedOutput: '15',
              hints: ['Use a for loop: for (let i = 1; i <= n; i++)', 'Add i to total each iteration'],
              solution: 'function sumTo(n) {\n  let total = 0;\n  for (let i = 1; i <= n; i++) {\n    total += i;\n  }\n  return total;\n}',
              difficulty: 'easy'
            }
          }
        ]
      },
      {
        id: 'js-mod-4',
        title: '4. Functions, Scope and Hoisting',
        lessons: [
          {
            id: 'js-les-functions',
            title: 'Functions, Arrow Syntax, Callbacks, Scope & Hoisting',
            slug: 'functions-scope-hoisting',
            readingTime: 10,
            markdownContent: `## Module 4: Functions, Scope and Hoisting

![Functions, Callbacks, Scope & Hoisting](/images/javascript/js-functions-hoisting.svg)

### 4.1 Function
**Definition:** A function is a reusable block of code designed to perform a particular task. It helps reduce repetition and organize a program.

\`\`\`javascript
function greet() {
  console.log("Hello, student!");
}
greet();
\`\`\`

### 4.2 Parameters, Arguments and Return
**Parameters** are names listed in the function definition. **Arguments** are the actual values passed when the function is called. \`return\` sends a result back to the caller.

\`\`\`javascript
function add(a, b) { // a and b are parameters
  return a + b;
}
let result = add(10, 20); // 10 and 20 are arguments
console.log(result);      // 30
\`\`\`

### 4.3 Function Expression & 4.4 Arrow Function
\`\`\`javascript
const greetExpr = function() {
  console.log("Hello");
};

const addArrow = (a, b) => a + b;
const square = x => x * x;
\`\`\`
Arrow functions have a shorter syntax and do not create their own \`this\` value. They are useful for callbacks, but are not interchangeable with every normal function.

### 4.5 Default Parameters & 4.6 Callback Functions
\`\`\`javascript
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
\`\`\`

### 4.7 Scope

| Scope | Explanation |
| :--- | :--- |
| **Global scope** | Declared outside functions or blocks; accessible throughout its script or module context. |
| **Function scope** | A \`var\` binding declared inside a function is available within that function. |
| **Block scope** | \`let\` and \`const\` bindings declared inside a block \`{}\` are available only within that block. |

### 4.8 Hoisting
Hoisting describes how JavaScript processes declarations before executing code.
- \`var\` declarations are initialized with \`undefined\`.
- \`let\` and \`const\` are hoisted but cannot be accessed before initialization because of the **temporal dead zone (TDZ)** (throws a \`ReferenceError\`).
- Function declarations can generally be called before their position in the source.

\`\`\`javascript
console.log(x); // undefined
var x = 10;

sayHello();     // "Hello"
function sayHello() {
  console.log("Hello");
}
\`\`\``,
            codeExample: {
              code: 'function processUser(name = "Student", callback) {\n  console.log("User:", name);\n  if (callback) callback();\n}\nprocessUser("Nihal", () => console.log("Callback executed!"));',
              explanation: 'Demonstrates default parameters, arrow callbacks, and execution order.',
              language: 'javascript'
            },
            quiz: {
              id: 'js-quiz-functions',
              title: 'Functions, Scope & Hoisting Quiz',
              questions: [
                {
                  question: 'What happens if you access a `let` or `const` variable before its declaration line?',
                  options: [
                    'It returns undefined without error',
                    'It throws a ReferenceError due to the Temporal Dead Zone (TDZ)',
                    'It returns null',
                    'It automatically converts to var'
                  ],
                  answer: 1,
                  explanation: 'let and const are hoisted into the Temporal Dead Zone and throw a ReferenceError if accessed before initialization.'
                },
                {
                  question: 'What is a callback function?',
                  options: [
                    'A function that only runs inside a switch case',
                    'A function passed as an argument to another function to be invoked later',
                    'A variable declared with var',
                    'A syntax error in strict mode'
                  ],
                  answer: 1,
                  explanation: 'A callback is a function passed into another function so it can be executed later or after a task finishes.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'js-mod-5',
        title: '5. Arrays and Strings',
        lessons: [
          {
            id: 'js-les-arrays-strings',
            title: 'Arrays, Iteration Methods, Strings & Template Literals',
            slug: 'arrays-and-strings',
            readingTime: 10,
            markdownContent: `## Module 5: Arrays and Strings

![JavaScript Arrays, Iteration Methods & Strings](/images/javascript/js-arrays-strings.svg)

### 5.1 Arrays
**Definition:** An array is an ordered collection that stores multiple values in one variable. Array indexes start at zero.

\`\`\`javascript
let fruits = ["Apple", "Mango", "Banana"];
console.log(fruits[0]);     // Apple
console.log(fruits.length); // 3
\`\`\`

### 5.2 Common Array Methods

| Method | Purpose |
| :--- | :--- |
| \`push(value)\` | Adds one or more elements at the end. |
| \`pop()\` | Removes and returns the last element. |
| \`unshift(value)\` | Adds one or more elements at the beginning. |
| \`shift()\` | Removes and returns the first element. |
| \`includes(value)\` | Checks whether a value exists. |
| \`indexOf(value)\` | Returns the first matching index, or \`-1\`. |
| \`slice(start, end)\` | Returns a shallow copy of a selected portion; does not change the original. |
| \`splice(start, count, ...)\` | Adds, removes, or replaces elements; changes the original. |
| \`sort()\` | Sorts elements; provide a comparator for numeric sorting. |
| \`reverse()\` | Reverses the array in place. |

### 5.3 Array Iteration Methods
- \`forEach\` runs a callback for each item.
- \`map\` creates a new transformed array.
- \`filter\` creates a new array containing items that pass a test.
- \`reduce\` combines items into one accumulated result.

\`\`\`javascript
const values = [1, 2, 3, 4];
const doubled = values.map(v => v * 2);             // [2, 4, 6, 8]
const large = values.filter(v => v > 2);            // [3, 4]
const total = values.reduce((sum, v) => sum + v, 0); // 10
\`\`\`

### 5.4 Multidimensional Arrays
\`\`\`javascript
let matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
console.log(matrix[0][1]); // 2
console.log(matrix[2][0]); // 7
\`\`\`

### 5.5 Strings
**Definition:** A string is a sequence of characters used to represent text. JavaScript strings are **immutable**, meaning string methods return new strings rather than changing the original string.

| Method / Property | Purpose |
| :--- | :--- |
| \`length\` | Returns the number of UTF-16 code units. |
| \`toUpperCase()\` / \`toLowerCase()\` | Returns uppercase or lowercase text. |
| \`charAt(index)\` | Returns the character at an index. |
| \`indexOf(text)\` | Finds the first occurrence. |
| \`includes(text)\` | Checks whether text is present. |
| \`slice(start, end)\` | Extracts a portion. |
| \`replace(old, new)\` | Replaces the first match by default. |
| \`trim()\` | Removes whitespace from both ends. |
| \`split(separator)\` | Splits a string into an array. |

### 5.6 Template Literals
Template literals use backticks. They allow expressions to be embedded with \`\${...}\` and support multi-line strings.

\`\`\`javascript
let name = "Nihal";
let age = 20;
console.log(\`My name is \${name} and I am \${age} years old.\`);
\`\`\``,
            codeExample: {
              code: 'const values = [1, 2, 3, 4];\nconsole.log("map:", values.map(v => v * 2));\nconsole.log("filter:", values.filter(v => v > 2));\nconsole.log("reduce:", values.reduce((s, v) => s + v, 0));\nconsole.log("split:", "red,green,blue".split(","));',
              explanation: 'Demonstrates map, filter, reduce, and string splitting.',
              language: 'javascript'
            },
            quiz: {
              id: 'js-quiz-arrays',
              title: 'Arrays & Strings Quiz',
              questions: [
                {
                  question: 'Which array method returns a shallow copy of a portion WITHOUT mutating the original array?',
                  options: ['splice()', 'slice()', 'push()', 'reverse()'],
                  answer: 1,
                  explanation: 'slice(start, end) returns a new shallow copy without modifying the original array, whereas splice() mutates it in place.'
                },
                {
                  question: 'Which array iteration method transforms every item and returns a new array of the same length?',
                  options: ['filter()', 'reduce()', 'map()', 'forEach()'],
                  answer: 2,
                  explanation: 'map() applies a transformation callback to each element and returns a new array.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'js-mod-6',
        title: '6. Objects and Modern Object Syntax',
        lessons: [
          {
            id: 'js-les-objects',
            title: 'Objects, this, Destructuring, Spread, Rest & Constructors',
            slug: 'objects-modern-syntax',
            readingTime: 9,
            markdownContent: `## Module 6: Objects and Modern Object Syntax

![Objects, Destructuring, Spread & Rest](/images/javascript/js-objects-syntax.svg)

### 6.1 Objects
**Definition:** An object is a collection of related data and functionality stored as key-value pairs. A key is also called a property name.

\`\`\`javascript
let student = {
  name: "Nihal",
  age: 20,
  course: "B.Tech CSE"
};
console.log(student.name);
console.log(student["course"]);
\`\`\`

### 6.2 Properties, Methods & 6.3 \`this\` Keyword
Properties hold information about an object; **methods** are functions stored as object properties.
The \`this\` keyword refers to a value determined by how a function is called. In a method call such as \`object.method()\`, \`this\` normally refers to the object before the dot. Arrow functions inherit \`this\` from their surrounding scope.

\`\`\`javascript
const user = {
  name: "Nihal",
  showName() {
    console.log(this.name);
  }
};
user.showName(); // Nihal
\`\`\`

### 6.4 Object Destructuring
\`\`\`javascript
const student = { name: "Nihal", age: 20 };
const { name, age } = student;
console.log(name, age);
\`\`\`

### 6.5 Spread Operator
The spread syntax expands elements of an iterable or properties of an object, often used to make shallow copies:
\`\`\`javascript
const first = [1, 2, 3];
const second = [...first, 4, 5]; // [1, 2, 3, 4, 5]

const original = { name: "Nihal", age: 20 };
const updated = { ...original, age: 21 };
\`\`\`

### 6.6 Rest Parameters
Rest parameters collect remaining function arguments into an array:
\`\`\`javascript
function addAll(...numbers) {
  return numbers.reduce((sum, n) => sum + n, 0);
}
console.log(addAll(10, 20, 30)); // 60
\`\`\`

### 6.7 Constructor Functions
\`\`\`javascript
function Student(name, age) {
  this.name = name;
  this.age = age;
}
const s1 = new Student("Nihal", 20);
console.log(s1.name);
\`\`\``,
            codeExample: {
              code: 'const original = { name: "Nihal", age: 20 };\nconst updated = { ...original, age: 21 };\nconst { name, age } = updated;\nfunction addAll(...nums) { return nums.reduce((a, b) => a + b, 0); }\nconsole.log(name, age, "Sum:", addAll(10, 20, 30));',
              explanation: 'Combines object spread copying, destructuring, and rest parameters.',
              language: 'javascript'
            },
            quiz: {
              id: 'js-quiz-objects',
              title: 'Objects & Modern Syntax Quiz',
              questions: [
                {
                  question: 'What does `const { name, age } = student;` accomplish?',
                  options: [
                    'Deletes name and age from student',
                    'Extracts the name and age properties from student into variables via object destructuring',
                    'Converts student to a JSON string',
                    'Creates a loop over keys'
                  ],
                  answer: 1,
                  explanation: 'Object destructuring unpacks properties from an object directly into distinct variables.'
                },
                {
                  question: 'What is the difference between spread (`...obj`) and rest (`...numbers`) syntax?',
                  options: [
                    'Spread expands elements/properties outward, while rest collects remaining arguments into an array',
                    'Rest only works on strings',
                    'Spread works only inside constructors',
                    'There is no difference'
                  ],
                  answer: 0,
                  explanation: 'Spread expands an iterable or object properties; rest gathers remaining function arguments into an array.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'js-mod-7',
        title: '7. DOM Manipulation',
        lessons: [
          {
            id: 'js-les-dom',
            title: 'DOM Tree, Selectors, Styles & Element Creation',
            slug: 'dom-manipulation',
            readingTime: 9,
            markdownContent: `## Module 7: DOM Manipulation

![DOM Tree & Element Manipulation](/images/javascript/js-dom-tree.svg)

**DOM:** The Document Object Model is a programming interface that represents an HTML document as a tree of objects. JavaScript can use the DOM to read and update the page.

### 7.1 DOM Tree
An HTML document has a hierarchical structure: \`document\` contains \`<html>\`, which contains \`<head>\` and \`<body>\` elements, and child elements inside \`<body>\`.

### 7.2 Selecting Elements

| Method | Use |
| :--- | :--- |
| \`getElementById('id')\` | Selects the element with a given ID. |
| \`getElementsByClassName('class')\` | Returns a live \`HTMLCollection\` of matching class elements. |
| \`getElementsByTagName('tag')\` | Returns a live \`HTMLCollection\` of matching tag elements. |
| \`querySelector('selector')\` | Returns the first element matching a CSS selector. |
| \`querySelectorAll('selector')\` | Returns a static \`NodeList\` of matching elements. |

### 7.3 Changing Text and HTML
\`\`\`javascript
// textContent changes text safely as plain text
document.getElementById("message").textContent = "Welcome!";

// innerHTML parses a string as HTML; only use trusted or safely sanitized content
document.getElementById("message").innerHTML = "<b>Welcome!</b>";
\`\`\`

### 7.4 Changing CSS & 7.5 Creating / Removing Elements
\`\`\`javascript
const heading = document.getElementById("title");
heading.style.color = "red";
heading.style.backgroundColor = "yellow";
heading.style.fontSize = "30px";

const paragraph = document.createElement("p");
paragraph.textContent = "A new paragraph";
document.body.appendChild(paragraph);
paragraph.remove();
\`\`\`

### 7.6 Complete DOM Example
\`\`\`html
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
\`\`\``,
            quiz: {
              id: 'js-quiz-dom',
              title: 'DOM Manipulation Quiz',
              questions: [
                {
                  question: 'Which DOM selector returns a static NodeList of ALL elements matching a CSS selector?',
                  options: [
                    'getElementById()',
                    'querySelector()',
                    'querySelectorAll()',
                    'getElementsByClassName()'
                  ],
                  answer: 2,
                  explanation: 'querySelectorAll() returns a static NodeList of all matching elements, whereas querySelector() returns only the first match.'
                },
                {
                  question: 'Why should `textContent` generally be preferred over `innerHTML` for user-supplied text?',
                  options: [
                    'textContent sets plain text safely without parsing untrusted strings as executable HTML',
                    'innerHTML cannot change headings',
                    'textContent automatically saves to localStorage',
                    'innerHTML only works in Node.js'
                  ],
                  answer: 0,
                  explanation: 'textContent treats input as raw text rather than HTML markup, avoiding HTML/script injection risks.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'js-mod-8',
        title: '8. Events and Event Handling',
        lessons: [
          {
            id: 'js-les-events',
            title: 'Event Types, addEventListener, Bubbling & Capturing',
            slug: 'events-handling',
            readingTime: 8,
            markdownContent: `## Module 8: Events and Event Handling

![JavaScript Events: Capturing & Bubbling](/images/javascript/js-events-bubbling.svg)

**Definition:** An event is an action or occurrence detected by the browser, such as a click, key press, input change, or form submission. JavaScript can run code in response.

### 8.1 Common Events

| Event | Meaning |
| :--- | :--- |
| \`click\` | User clicks an element. |
| \`dblclick\` | User double-clicks an element. |
| \`mouseover\` / \`mouseout\` | Pointer enters or leaves an element. |
| \`keydown\` / \`keyup\` | Keyboard key is pressed or released. |
| \`input\` | User changes an input's value. |
| \`change\` | A form control's value is committed or changed. |
| \`submit\` | A form is submitted. |
| \`load\` | A resource or page finishes loading. |

### 8.2 \`addEventListener()\` & 8.3 Event Object
\`addEventListener\` attaches a handler function to an event, separates JS behavior from HTML markup, and allows multiple listeners on the same event.

\`\`\`javascript
const button = document.querySelector("#btn");
button.addEventListener("click", function(event) {
  console.log("Event type:", event.type);
  console.log("Clicked element:", event.target);
});
\`\`\`

### 8.4 Event Bubbling and Capturing
- **Bubbling:** The event starts at the target and travels upward through ancestors (default).
- **Capturing:** The event travels from ancestors toward the target. Pass \`true\` as the third argument to \`addEventListener\` to enable capture mode.

\`\`\`javascript
parent.addEventListener("click", () => console.log("Parent bubbling handler"));
parent.addEventListener("click", () => console.log("Parent capturing handler"), true);
\`\`\`

### 8.5 Form Event Example
\`\`\`javascript
const form = document.querySelector("#signup");
form.addEventListener("submit", function(event) {
  event.preventDefault(); // stop normal page submission
  const name = document.querySelector("#name").value;
  console.log("Submitted name:", name);
});
\`\`\``,
            quiz: {
              id: 'js-quiz-events',
              title: 'Events & Event Handling Quiz',
              questions: [
                {
                  question: 'How does Event Bubbling differ from Event Capturing?',
                  options: [
                    'Bubbling goes from the target element upward through ancestors; capturing goes from ancestors downward to the target',
                    'Capturing only works on keyboard events',
                    'Bubbling stops all form submissions automatically',
                    'They travel in the exact same direction'
                  ],
                  answer: 0,
                  explanation: 'Events capture top-down from ancestors to the target (when the 3rd arg is true) and bubble bottom-up from the target back through ancestors by default.'
                },
                {
                  question: 'What does `event.preventDefault()` do inside a form `submit` listener?',
                  options: [
                    'Deletes the form from the DOM',
                    'Prevents the browser’s default form submission/page reload',
                    'Triggers a double-click event',
                    'Clears localStorage'
                  ],
                  answer: 1,
                  explanation: 'event.preventDefault() cancels the browser’s default submission reload so JavaScript can handle the form data dynamically.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'js-mod-9',
        title: '9. Advanced JavaScript: ES6+, OOP, Promises & Async/Await',
        lessons: [
          {
            id: 'js-les-3',
            title: 'ES6+ Classes, Inheritance, Error Handling & Modules',
            slug: 'functions-classes',
            readingTime: 9,
            markdownContent: `## Module 9A: ES6+ Features, Classes, Inheritance & Error Handling

![ES6 Arrow Functions & JavaScript Classes](/images/javascript/js-functions-classes.jpg)

### 9.1 ES6+ Features
ES6 (ECMAScript 2015) and later editions introduced:
- \`let\` and \`const\` for block-scoped bindings
- Arrow functions for concise function expressions
- Template literals for interpolation and multi-line strings
- Destructuring for extracting array elements and object properties
- Spread and rest syntax
- Classes and inheritance syntax
- Promises and modules
- Default parameters

### 9.2 Classes & 9.3 Inheritance
**Definition:** A class is a template for creating objects. A \`constructor\` method initializes a newly created instance.
Inheritance allows a class to extend another class using \`extends\`, and a derived class uses \`super()\` to call the parent constructor.

\`\`\`javascript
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
\`\`\`

### 9.7 Error Handling (\`try / catch / finally / throw\`)
\`\`\`javascript
try {
  const age = 15;
  if (age < 18) throw new Error("Age must be 18 or above");
  console.log("Allowed");
} catch (error) {
  console.log("Error:", error.message);
} finally {
  console.log("Validation finished");
}
\`\`\`

### 9.8 JavaScript Modules
Modules split code into separate files. \`export\` makes values available to other modules; \`import\` brings exported values into a module.
\`\`\`html
<script type="module" src="app.js"></script>
\`\`\``,
            codeExample: {
              code: 'class Animal {\n  constructor(name) { this.name = name; }\n  eat() { console.log(`${this.name} is eating`); }\n}\nclass Dog extends Animal {\n  bark() { console.log(`${this.name} is barking`); }\n}\nconst dog = new Dog("Tommy");\ndog.eat();\ndog.bark();',
              explanation: 'Demonstrates ES6 class definition, inheritance via extends, and method calls.',
              language: 'javascript'
            },
            quiz: {
              id: 'js-quiz-3',
              title: 'ES6 Classes, Inheritance & Errors Quiz',
              questions: [
                {
                  question: 'Which keyword creates a subclass in ES6, and what calls the parent constructor?',
                  options: [
                    'inherits and parent()',
                    'extends and super()',
                    'implements and base()',
                    'prototype and call()'
                  ],
                  answer: 1,
                  explanation: 'The extends keyword creates a subclass relationship and super() calls the parent class constructor.'
                },
                {
                  question: 'Do arrow functions create their own `this` binding?',
                  options: ['Yes', 'No, they inherit `this` from their surrounding scope', 'Only in async functions', 'Only in classes'],
                  answer: 1,
                  explanation: 'Arrow functions do not create their own this; they lexically inherit this from the enclosing scope.'
                }
              ]
            }
          },
          {
            id: 'js-les-4',
            title: 'Synchronous vs Asynchronous JS, Promises & Async/Await',
            slug: 'async-javascript',
            readingTime: 9,
            markdownContent: `## Module 9B: Asynchronous JS, Promises & Async/Await

![Async JavaScript: Promises & Fetch API](/images/javascript/js-async-promises.svg)

### 9.4 Synchronous and Asynchronous JavaScript
- **Synchronous:** Statements normally run in order, and each operation completes before the next statement proceeds.
- **Asynchronous:** Operations such as timers and network requests complete later so the main thread can continue running other work.

\`\`\`javascript
console.log("First");
setTimeout(() => console.log("Second"), 1000);
console.log("Third");
// Typical output: First -> Third -> Second
\`\`\`

### 9.5 Promises
**Definition:** A Promise is an object representing the eventual completion or failure of an asynchronous operation. Its states are **pending**, **fulfilled**, and **rejected**.

\`\`\`javascript
const promise = new Promise((resolve, reject) => {
  const success = true;
  if (success) resolve("Task completed");
  else reject(new Error("Task failed"));
});

promise
  .then(result => console.log(result))
  .catch(error => console.log(error.message))
  .finally(() => console.log("Finished"));
\`\`\`

### 9.6 \`async\` and \`await\`
An \`async\` function always returns a Promise. The \`await\` keyword pauses that async function until the awaited Promise settles, without blocking the entire JavaScript environment.

\`\`\`javascript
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
\`\`\``,
            codeExample: {
              code: 'const task = new Promise((resolve) => resolve("Task completed"));\ntask.then(res => console.log("Resolved:", res));\nasync function run() {\n  const val = await Promise.resolve("Async/Await ready");\n  console.log(val);\n}\nrun();',
              explanation: 'Demonstrates Promise resolution with .then() and async/await.',
              language: 'javascript'
            },
            quiz: {
              id: 'js-quiz-4',
              title: 'Promises & Async/Await Quiz',
              questions: [
                {
                  question: 'What are the three states of a JavaScript Promise?',
                  options: [
                    'start, middle, end',
                    'pending, fulfilled, rejected',
                    'open, closed, cached',
                    'loading, ready, deleted'
                  ],
                  answer: 1,
                  explanation: 'Every Promise is in one of three states: pending, fulfilled, or rejected.'
                },
                {
                  question: 'Which keyword pauses an async function until a Promise settles without blocking the whole environment?',
                  options: ['await', 'pause', 'sleep', 'defer'],
                  answer: 0,
                  explanation: 'await pauses execution inside the async function until the awaited Promise settles.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'js-mod-10',
        title: '10. Browser APIs, Storage, JSON and Fetch',
        lessons: [
          {
            id: 'js-les-browser-apis',
            title: 'Window, Document, Storage, JSON, Fetch API & Timers',
            slug: 'browser-apis-storage-fetch',
            readingTime: 9,
            markdownContent: `## Module 10: Browser APIs, Storage, JSON and Fetch

![Browser APIs, Storage, JSON & Fetch](/images/javascript/js-browser-apis-fetch.svg)

### 10.1 Window & 10.2 Document Objects
- **\`window\`**: Represents the browser window and acts as the global object in a classic browser script (\`window.alert\`, \`confirm\`, \`prompt\`).
- **\`document\`**: Represents the loaded web page and provides access to its DOM (\`document.title\`, \`document.URL\`).

### 10.3 Local Storage vs 10.4 Session Storage

| Local Storage | Session Storage |
| :--- | :--- |
| Persists until removed or browser data is cleared. | Usually lasts for the page session. |
| Shared by same-origin pages in the same browser storage area. | Separate page session storage for each tab. |
| Useful for persistent preferences. | Useful for temporary tab-specific state. |

\`\`\`javascript
localStorage.setItem("name", "Nihal");
console.log(localStorage.getItem("name"));
localStorage.removeItem("name");
\`\`\`

### 10.5 JSON (JavaScript Object Notation)
JSON is a text format used to exchange structured data between applications.
\`\`\`javascript
const student = { name: "Nihal", age: 20 };
const jsonText = JSON.stringify(student); // Object -> JSON string
const parsed = JSON.parse(jsonText);      // JSON string -> JS value
console.log(parsed.name);
\`\`\`

### 10.6 Fetch API
The Fetch API makes network requests and returns a Promise that resolves to a \`Response\`. Always check \`response.ok\` because HTTP error statuses (like 404/500) do not automatically reject the Fetch Promise.

\`\`\`javascript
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
\`\`\`

### 10.7 Timers
\`\`\`javascript
const timeoutId = setTimeout(() => console.log("Runs once"), 2000);
const intervalId = setInterval(() => console.log("Repeats"), 2000);
clearTimeout(timeoutId);
clearInterval(intervalId);
\`\`\``,
            codeExample: {
              code: 'const student = { name: "Nihal", age: 20 };\nconst jsonText = JSON.stringify(student);\nconst parsed = JSON.parse(jsonText);\nconsole.log("JSON:", jsonText);\nconsole.log("Parsed name:", parsed.name);',
              explanation: 'Converts a JavaScript object to JSON text and parses it back into an object.',
              language: 'javascript'
            },
            quiz: {
              id: 'js-quiz-browser-apis',
              title: 'Browser APIs, JSON & Fetch Quiz',
              questions: [
                {
                  question: 'Why should you check `if (!response.ok)` when using `fetch()`?',
                  options: [
                    'Because HTTP error statuses like 404 or 500 do not automatically reject the Fetch Promise',
                    'Because fetch() only returns strings',
                    'Because JSON.stringify requires response.ok',
                    'Because localStorage deletes failed responses'
                  ],
                  answer: 0,
                  explanation: 'fetch() only rejects on network failures, so checking response.ok catches HTTP 4xx/5xx error statuses.'
                },
                {
                  question: 'Which method converts a JavaScript object into a JSON string?',
                  options: ['JSON.parse()', 'JSON.stringify()', 'JSON.convert()', 'Object.toJSON()'],
                  answer: 1,
                  explanation: 'JSON.stringify() serializes a JS value to JSON text; JSON.parse() parses JSON text back to a JS value.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'js-mod-11',
        title: '11. Solved JavaScript Practical Programs',
        lessons: [
          {
            id: 'js-les-programs',
            title: '12 Solved Practical JavaScript Programs',
            slug: 'solved-practical-programs',
            readingTime: 10,
            markdownContent: `## Module 11: Solved JavaScript Practical Programs

![Solved Practical JavaScript Programs](/images/javascript/js-practical-programs.svg)

Run these practical programs in a browser console or the interactive compiler below.

### 11.1 Addition & 11.2 Even or Odd
\`\`\`javascript
let a = 10, b = 20;
console.log("Addition =", a + b);

let num = 10;
console.log(num % 2 === 0 ? "Even number" : "Odd number");
\`\`\`

### 11.3 Largest of Three Numbers & 11.4 Factorial
\`\`\`javascript
let x = 10, y = 20, z = 30;
if (x >= y && x >= z) console.log("A is largest");
else if (y >= x && y >= z) console.log("B is largest");
else console.log("C is largest");

let fact = 1;
for (let i = 1; i <= 5; i++) fact *= i;
console.log("Factorial =", fact); // 120
\`\`\`

### 11.5 Reverse a Number & 11.6 Check Prime Number
\`\`\`javascript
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
\`\`\`

### 11.7 Fibonacci Series & 11.8 Sum of Array Elements
\`\`\`javascript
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
\`\`\`

### 11.9 Palindrome String & 11.10 Simple Calculator
\`\`\`javascript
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
\`\`\`

### 11.11 Find Largest Array Element & 11.12 Count Vowels
\`\`\`javascript
const arr = [12, 45, 7, 89, 23];
let largest = arr[0];
for (const number of arr) if (number > largest) largest = number;
console.log("Largest =", largest); // 89

const str = "JavaScript Programming".toLowerCase();
let count = 0;
for (const char of str) if ("aeiou".includes(char)) count++;
console.log("Vowels =", count); // 6
\`\`\``,
            codeExample: {
              code: 'const arr = [12, 45, 7, 89, 23];\nlet largest = arr[0];\nfor (const n of arr) if (n > largest) largest = n;\nconsole.log("Largest =", largest);\n\nconst text = "madam";\nconsole.log("Palindrome?", text === text.split("").reverse().join(""));',
              explanation: 'Executes the Largest Array Element and Palindrome practical programs.',
              language: 'javascript'
            },
            quiz: {
              id: 'js-quiz-programs',
              title: 'Solved Programs Quiz',
              questions: [
                {
                  question: 'What does `"madam".split("").reverse().join("")` evaluate to?',
                  options: ['"madam"', '"mdm"', '["m","a","d","a","m"]', '"amdam"'],
                  answer: 0,
                  explanation: 'split("") turns the string into an array of characters, reverse() reverses it, and join("") rejoins it into "madam".'
                },
                {
                  question: 'How many vowels are counted in `"JavaScript Programming"`?',
                  options: ['4', '5', '6', '7'],
                  answer: 2,
                  explanation: 'The vowels a, a, i, o, a, i appear 6 times.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'js-mod-12',
        title: '12. Exam Questions, Quick Revision & Roadmap',
        lessons: [
          {
            id: 'js-les-revision',
            title: '2/4/5-Mark Exam Q&A, Quick Revision Sheet & Projects',
            slug: 'exam-questions-quick-revision',
            readingTime: 10,
            markdownContent: `## Module 12: Important Exam Questions & Quick Revision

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
14. **What is the \`this\` keyword?** Refers to a value determined by how a function is called.
15. **What is Fetch API?** A browser interface for making network requests and handling responses.

### 4-Mark & 5-Mark Key Exam Topics
- **4-Mark Topics**: Features of JS; \`var\` vs \`let\` vs \`const\`; Data types; Conditional statements; Loops; Functions; Arrays & methods; DOM manipulation; Event handling; \`localStorage\` vs \`sessionStorage\`.
- **5-Mark Topics**: JS features & applications; Functions & types; Arrays & iteration methods; DOM & manipulation; Event handling (bubbling & capturing); ES6 features; Classes & inheritance (\`Animal\`/\`Dog\`); Promises & \`async/await\`; JSON methods; Fetch API with error handling.

### Quick Revision Sheet

| Keyword / Method | Use |
| :--- | :--- |
| \`let\` | Declare a block-scoped, reassignable binding. |
| \`const\` | Declare a block-scoped binding that cannot be reassigned. |
| \`var\` | Declare a function-scoped variable. |
| \`function\` / \`return\` | Declare a function and return a value. |
| \`if / else\` / \`for / while\` | Conditional branching and iteration. |
| \`break\` / \`continue\` | Exit a loop/switch or skip current iteration. |
| \`class\` / \`extends\` / \`new\` | Define classes, subclasses, and construct instances. |
| \`async / await\` | Work with Promises using async functions. |
| \`try / catch\` / \`throw\` | Handle or raise exceptions. |
| \`push() / pop()\` | Add/remove an array item at the end. |
| \`map() / filter() / reduce()\` | Transform, select, and combine array values. |
| \`querySelector()\` | Select the first CSS-selector match. |
| \`addEventListener()\` | Attach an event handler. |
| \`JSON.stringify()\` / \`JSON.parse()\` | Serialize to JSON text or parse JSON text to JS value. |
| \`fetch()\` | Make a network request. |

### Mini Projects & Practice Checklist

| Project | Concepts to Practice |
| :--- | :--- |
| **Calculator** | Variables, functions, conditions, DOM events |
| **To-Do List** | Arrays, objects, DOM, localStorage |
| **Weather App** | Fetch API, JSON, async/await, error handling |
| **Student Management** | Objects, arrays, forms, and CRUD operations |

- Write each example without copying it, change inputs and predict outputs, and build at least two small projects.
- **Final note:** These notes cover the core JavaScript language and commonly used browser APIs. Frameworks and libraries such as React, Angular, and Vue are separate topics built around JavaScript.`,
            quiz: {
              id: 'js-quiz-revision',
              title: 'JavaScript Final Revision Quiz',
              questions: [
                {
                  question: 'Which pair correctly compares `localStorage` and `sessionStorage`?',
                  options: [
                    'localStorage persists until removed/cleared and is shared by same-origin pages; sessionStorage lasts for a tab’s page session',
                    'sessionStorage persists forever while localStorage clears on refresh',
                    'Both store raw binary objects without string conversion',
                    'localStorage only works on server-side Node.js'
                  ],
                  answer: 0,
                  explanation: 'localStorage persists across browser restarts for an origin, whereas sessionStorage is scoped to a single tab’s page session.'
                },
                {
                  question: 'Which statement accurately describes `try`, `catch`, `finally`, and `throw`?',
                  options: [
                    'try wraps code that may fail, catch handles exceptions, finally always runs, and throw raises an exception',
                    'finally runs only when an error occurs',
                    'throw silently ignores exceptions',
                    'catch prevents any Promise from settling'
                  ],
                  answer: 0,
                  explanation: 'try tests code, catch handles thrown errors, finally executes regardless of outcome, and throw creates an exception.'
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'a0e0a0e0-0000-0000-0000-000000000004',
    title: 'AngularJS Foundations',
    slug: 'angularjs',
    description: 'Master the legacy MVC framework AngularJS. Learn controllers, scopes, two-way data bindings, and custom directives.',
    thumbnail: 'AngularJS',
    difficulty: 'intermediate',
    estimatedHours: 10,
    status: 'published',
    projects: [],
    modules: [
      {
        id: 'ng-mod-1',
        title: 'AngularJS MVC Basics',
        lessons: [
          {
            id: 'ng-les-1',
            title: 'Directives & Controllers',
            slug: 'directives-controllers',
            readingTime: 8,
            markdownContent: `## AngularJS Introduction

![AngularJS MVC & Two-Way Data Binding](/images/angularjs/ng-mvc-binding.jpg)

### Definition
**Definition:** **AngularJS** (Angular 1.x) is a JavaScript MVC framework developed by Google in 2010 that extends static HTML using custom attributes called **Directives**.

### Two-Way Data Binding
AngularJS syncs data automatically between model variables and user interface elements.

\`\`\`html
<div ng-app="" ng-init="name='Student'">
  <input type="text" ng-model="name">
  <p>Hello, {{name}}!</p>
</div>
\`\`\``,
            codeExample: {
              code: 'var app = angular.module("myApp", []);\napp.controller("myCtrl", function($scope) {\n  $scope.title = "Virelith AngularJS";\n});',
              explanation: 'Initializes a controller linked to a model view scope in AngularJS.',
              language: 'javascript'
            },
            quiz: {
              id: 'ng-quiz-1',
              title: 'AngularJS Directives Quiz',
              questions: [
                {
                  question: 'Which AngularJS directive binds input values to model variables?',
                  options: ['ng-app', 'ng-init', 'ng-model', 'ng-bind'],
                  answer: 2,
                  explanation: 'ng-model binds input elements to active scope model properties.'
                }
              ]
            },
            codingChallenge: {
              id: 'ng-challenge-1',
              title: 'Define scope title',
              description: 'Set the value of "$scope.title" to "AngularJS Course" inside the controller.',
              starterCode: 'app.controller("myCtrl", function($scope) {\n  // Set $scope.title here\n});',
              expectedOutput: 'AngularJS Course',
              hints: ['Assign the string to $scope.title', 'Include controller context'],
              solution: 'app.controller("myCtrl", function($scope) {\n  $scope.title = "AngularJS Course";\n});',
              difficulty: 'easy'
            }
          }
        ]
      },
      {
        id: 'ng-mod-2',
        title: 'Scope Variables',
        lessons: [
          {
            id: 'ng-les-2',
            title: 'Scopes and Binding',
            slug: 'scopes-binding',
            readingTime: 6,
            markdownContent: `## The Scope Object ($scope)

![AngularJS MVC & Two-Way Data Binding](/images/angularjs/ng-mvc-binding.jpg)

### Definition
**Definition:** In AngularJS, \`$scope\` is the application object that acts as glue connecting JavaScript controller logic to HTML template views.

### Scope Example
Variables defined on \\\`$scope\\\` are rendered using double-curly brackets \\\`{{}}\\\`:

\`\`\`html
<div ng-controller="UserCtrl">
  <p>Welcome, {{userName}}</p>
</div>
\`\`\``,
            codeExample: {
              code: '$scope.points = 250;\n$scope.addPoints = function() {\n  $scope.points += 10;\n};',
              explanation: 'Binds primitive parameters and function callback actions to scope elements.',
              language: 'javascript'
            },
            quiz: {
              id: 'ng-quiz-2',
              title: 'AngularJS Scope Quiz',
              questions: [
                {
                  question: 'What is the parameter name used to represent controller scopes in AngularJS?',
                  options: ['$scope', 'scope', '$rootScope', '$context'],
                  answer: 0,
                  explanation: 'The special variable name $scope is dependency-injected into controllers.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'ng-mod-3',
        title: 'AngularJS Services & HTTP',
        lessons: [
          {
            id: 'ng-les-3',
            title: 'Services & HTTP requests',
            slug: 'http-services',
            readingTime: 8,
            markdownContent: `## AngularJS Services

![AngularJS $http Service & SPA Routing](/images/angularjs/ng-http-routing.jpg)

### Definition
**Definition:** AngularJS services are reusable singleton objects injected into controllers to share data, HTTP networking, timers, and business logic across views.

### The $http Service
The \\\`$http\\\` service reads data from web servers:
\`\`\`javascript
app.controller("myCtrl", function($scope, $http) {
  $http.get("https://api.example.com")
    .then(function(response) {
      $scope.data = response.data;
    });
});
\`\`\``,
            codeExample: {
              code: 'app.controller("ctrl", function($scope, $http) {\n  $http.get("/api/users").then(res => $scope.users = res.data);\n});',
              explanation: 'Fetches user details asynchronously from standard endpoint and sets scope.',
              language: 'javascript'
            },
            quiz: {
              id: 'ng-quiz-3',
              title: 'AngularJS Services Quiz',
              questions: [
                {
                  question: 'Which built-in AngularJS service is utilized to execute async AJAX HTTP requests?',
                  options: ['$get', '$http', '$ajax', '$fetch'],
                  answer: 1,
                  explanation: '$http is the standard AngularJS service wrapper executing AJAX request loops.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'ng-mod-4',
        title: 'AngularJS Routing & Filters',
        lessons: [
          {
            id: 'ng-les-4',
            title: 'Routing & Filters',
            slug: 'routing-filters',
            readingTime: 8,
            markdownContent: `## Routing in AngularJS

![AngularJS $http Service & SPA Routing](/images/angularjs/ng-http-routing.jpg)

### Definition
**Definition:** AngularJS routing builds Single Page Applications (SPAs) by mapping URL paths to templates and controllers via the \`ngRoute\` module and \`$routeProvider\`.

### Custom Filters
Filters format data outputs without altering actual models (e.g. \\\`{{ name | uppercase }}\\\`):
\`\`\`javascript
app.filter("myUppercase", function() {
  return function(text) {
    return text.toUpperCase();
  };
});
\`\`\``,
            codeExample: {
              code: '$routeProvider.when("/home", {\n  templateUrl: "home.html",\n  controller: "HomeCtrl"\n});',
              explanation: 'Configuring route paths to template templates and controllers in SPA structures.',
              language: 'javascript'
            },
            quiz: {
              id: 'ng-quiz-4',
              title: 'AngularJS Routing Quiz',
              questions: [
                {
                  question: 'Which element is used to insert SPA page template views in HTML pages?',
                  options: ['<div ng-view></div>', '<div ng-app></div>', '<div ng-model></div>', '<div ng-route></div>'],
                  answer: 0,
                  explanation: 'The ng-view directive inserts the template of the current route inside layouts.'
                }
              ]
            }
          }
        ]
      },
      ...generateRemainingModules('angularjs', ngExtraTopics)
    ]
  },
  {
    id: 'a0e0a0e0-0000-0000-0000-000000000005',
    title: 'Python Programming',
    slug: 'python',
    description: 'Complete classroom-to-interview Python 3 mastery covering variables, data types, operators, conditionals, loops, strings, collections, functions, recursion, modules, files, exceptions, OOP, comprehensions, 15 solved programs, and exam Q&A.',
    thumbnail: 'Python',
    difficulty: 'beginner',
    estimatedHours: 22,
    status: 'published',
    projects: [
      {
        id: 'py-proj-1',
        title: 'CLI Calculator & Number Toolkit',
        description: 'Practice input(), operators, conditionals, zero-division guards, and functions.',
        difficulty: 'easy'
      },
      {
        id: 'py-proj-2',
        title: 'Student Marks & Grade Manager',
        description: 'Store student records in dictionaries, compute totals and averages, and assign letter grades.',
        difficulty: 'medium'
      },
      {
        id: 'py-proj-3',
        title: 'Persistent To-Do & Expense Tracker',
        description: 'Manage lists/dictionaries of tasks or expenses and save/load records cleanly with file handling.',
        difficulty: 'medium'
      },
      {
        id: 'py-proj-4',
        title: 'Interactive Quiz Application',
        description: 'Combine loops, conditionals, functions, and score tracking into a console quiz app.',
        difficulty: 'easy'
      }
    ],
    modules: [
      {
        id: 'py-mod-1',
        title: '1. Introduction to Python',
        lessons: [
          {
            id: 'py-les-1',
            title: 'What is Python, Features, Indentation & First Program',
            slug: 'introduction-to-python',
            readingTime: 8,
            markdownContent: `## Module 1: Introduction to Python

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
\`\`\`python
print("Hello, World!")
\`\`\`
The \`print()\` function displays output on the screen. The text inside quotation marks is a string.

### 1.6 Comments and Indentation
A comment explains code to humans and is ignored at runtime. Single-line comments start with \`#\`. Four spaces are commonly used for indentation.

\`\`\`python
# This is a comment
print("Welcome to Python")

if 5 > 2:
    print("Five is greater than two")
    print("Both lines belong to the if block")
\`\`\`

**Note:** Incorrect indentation can cause an \`IndentationError\` or change the meaning of a program.`,
            codeExample: {
              code: 'name = "Python 3"\nif len(name) > 0:\n    print("Welcome to", name)',
              explanation: 'Demonstrates comments, print() output, and 4-space indentation in Python.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-1',
              title: 'Introduction to Python Quiz',
              questions: [
                {
                  question: 'Who created Python and in which year was it first released?',
                  options: ['James Gosling in 1995', 'Guido van Rossum in 1991', 'Brendan Eich in 1995', 'Dennis Ritchie in 1972'],
                  answer: 1,
                  explanation: 'Guido van Rossum created Python and first released it in 1991.'
                },
                {
                  question: 'What does Python raise if code blocks inside an if statement use inconsistent indentation?',
                  options: ['SyntaxWarning', 'IndentationError', 'TypeError', 'NameError'],
                  answer: 1,
                  explanation: 'Python relies on leading whitespace indentation to group blocks and raises IndentationError when malformed.'
                }
              ]
            },
            codingChallenge: {
              id: 'py-challenge-1',
              title: 'First Python Print & Indentation',
              description: 'Update the function to print "Success" using proper 4-space indentation.',
              starterCode: 'def run():\n    # Print Success below\n    pass\n\nrun()',
              expectedOutput: 'Success',
              hints: ['Replace pass with print("Success")', 'Keep 4 spaces before print'],
              solution: 'def run():\n    print("Success")\n\nrun()',
              difficulty: 'easy'
            }
          }
        ]
      },
      {
        id: 'py-mod-2',
        title: '2. Variables, Identifiers, Keywords & Constants',
        lessons: [
          {
            id: 'py-les-2',
            title: 'Variables, Naming Rules, Multiple Assignment & Keywords',
            slug: 'variables-identifiers-keywords',
            readingTime: 7,
            markdownContent: `## Module 2: Variables, Identifiers and Keywords

![Module 2: Variables, Identifiers & Keywords](/images/python/py-variables-keywords.svg)

### 2.1 Variables
**Definition:** A variable is a name that refers to a value in a program. It helps store information and reuse it later.

\`\`\`python
name = "Nihal"
age = 20
course = "B.Tech CSE"

print(name)
print(age)
print(course)
\`\`\`

Python does not require a separate declaration statement. Because Python is dynamically typed, the same name can later refer to a value of another type:

\`\`\`python
value = 10
print(value)

value = "Python"
print(value)
\`\`\`

### 2.2 Rules for Naming Variables
- A name can contain letters, digits, and underscores (\`_\`).
- A name cannot start with a digit.
- Spaces and hyphens are not allowed in a variable name.
- Python keywords cannot be used as variable names.
- Variable names are case-sensitive (\`age\` and \`Age\` are different).

| Valid Names | Invalid Names |
| :--- | :--- |
| \`student_name\` | \`student name\` (contains space) |
| \`age2\` | \`2age\` (starts with digit) |
| \`total_marks\` | \`total-marks\` (hyphen not allowed) |
| \`_count\` | \`class\` (reserved keyword) |

### 2.3 Multiple Assignment
\`\`\`python
a, b, c = 10, 20, 30
print(a, b, c)

x = y = z = 0
print(x, y, z)
\`\`\`

### 2.4 Keywords
Keywords are reserved words that have special syntactic meaning in Python (such as \`if\`, \`else\`, \`for\`, \`while\`, \`def\`, \`return\`, \`class\`, \`try\`, \`except\`, \`import\`, \`True\`, \`False\`, \`None\`).

\`\`\`python
import keyword
print(keyword.kwlist)
\`\`\`

### 2.5 Constants
Python does not strictly enforce constants, so by convention programmers name constants in \`UPPERCASE\`:

\`\`\`python
PI = 3.14159
MAX_ATTEMPTS = 3
\`\`\``,
            codeExample: {
              code: 'PI = 3.14159\nx, y = 10, 20\nprint("Sum:", x + y, "PI:", PI)',
              explanation: 'Shows constant naming conventions and multiple variable assignment.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-2',
              title: 'Variables & Identifiers Quiz',
              questions: [
                {
                  question: 'Which of the following is a valid Python variable name?',
                  options: ['2student', 'total-marks', '_score_1', 'class'],
                  answer: 2,
                  explanation: '_score_1 starts with an underscore and only contains letters, digits, and underscores.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'py-mod-3',
        title: '3. Data Types and Type Conversion',
        lessons: [
          {
            id: 'py-les-3',
            title: 'Data Types, type(), Casting & Mutability',
            slug: 'data-types-conversion',
            readingTime: 8,
            markdownContent: `## Module 3: Data Types and Type Conversion

![Module 3: Data Types, Type Conversion & Mutability](/images/python/py-datatypes-conversion.svg)

### 3.1 What is a Data Type?
**Definition:** A data type defines what kind of value is being represented and what operations are suitable for it.

| Type | Meaning | Example |
| :--- | :--- | :--- |
| \`int\` | Whole numbers | \`age = 20\` |
| \`float\` | Numbers with a decimal part | \`price = 99.50\` |
| \`complex\` | Complex numbers | \`z = 2 + 3j\` |
| \`str\` | Text characters | \`name = 'Nihal'\` |
| \`bool\` | True or False | \`is_passed = True\` |
| \`list\` | Ordered, changeable collection | \`marks = [70, 80, 90]\` |
| \`tuple\` | Ordered, unchangeable collection | \`point = (4, 5)\` |
| \`set\` | Collection of unique elements | \`ids = {1, 2, 3}\` |
| \`dict\` | Key-value pairs | \`user = {'name': 'Nihal'}\` |
| \`NoneType\` | Absence of a value | \`result = None\` |

### 3.2 Checking the Type
\`\`\`python
age = 20
name = "Nihal"

print(type(age))   # <class 'int'>
print(type(name))  # <class 'str'>
\`\`\`

### 3.3 Type Conversion
Type conversion changes a value from one data type to another using functions such as \`int()\`, \`float()\`, \`str()\`, and \`bool()\`.

\`\`\`python
age_text = "20"
age_number = int(age_text)

price = 99
price_decimal = float(price)

number = 25
number_text = str(number)

print(age_number + 5)  # 25
print(price_decimal)   # 99.0
print(number_text)     # "25"
\`\`\`

**Note:** Conversion fails with \`ValueError\` when the input cannot be parsed cleanly (for example, \`int("hello")\`).

### 3.4 Mutable and Immutable Types
A **mutable** object can be modified in place after creation; an **immutable** object cannot.

| Mutable Examples | Immutable Examples |
| :--- | :--- |
| \`list\`, \`dict\`, \`set\` | \`int\`, \`float\`, \`bool\`, \`str\`, \`tuple\` |

\`\`\`python
items = [1, 2, 3]
items[0] = 99
print(items)  # [99, 2, 3]

word = "cat"
# Strings cannot change one character in place
word = "b" + word[1:]
print(word)   # bat
\`\`\``,
            codeExample: {
              code: 'raw_marks = "85"\nscore = int(raw_marks) + 5\nprint(type(score), score)',
              explanation: 'Converts a string number to an integer before performing addition.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-3',
              title: 'Data Types & Mutability Quiz',
              questions: [
                {
                  question: 'Which set of Python types is completely immutable?',
                  options: ['list, dict, set', 'int, str, tuple', 'list, str, int', 'dict, tuple, bool'],
                  answer: 1,
                  explanation: 'int, float, bool, str, and tuple are immutable types in Python.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'py-mod-4',
        title: '4. Operators and Expressions',
        lessons: [
          {
            id: 'py-les-4',
            title: 'Arithmetic, Comparison, Logical, Membership & Identity Operators',
            slug: 'operators-and-expressions',
            readingTime: 8,
            markdownContent: `## Module 4: Operators and Expressions

![Module 4: Operators & Expressions](/images/python/py-operators-expressions.svg)

### 4.0 Overview
**Definition:** An operator is a symbol or keyword that performs an operation on values, while an expression combines values, names, and operators to produce a result.

| Operator Group | Operators | Example |
| :--- | :--- | :--- |
| **Arithmetic** | \`+ - * / // % **\` | \`10 // 3\` gives \`3\` |
| **Comparison** | \`== != > < >= <=\` | \`5 > 2\` gives \`True\` |
| **Logical** | \`and\`, \`or\`, \`not\` | \`age > 18 and passed\` |
| **Assignment** | \`= += -= *= /=\` | \`x += 2\` |
| **Membership** | \`in\`, \`not in\` | \`'a' in 'cat'\` |
| **Identity** | \`is\`, \`is not\` | \`a is b\` |
| **Bitwise** | \`& | ^ ~ << >>\` | \`5 & 3\` |

### 4.1 Arithmetic Operators
\`\`\`python
a = 10
b = 3

print(a + b)   # 13
print(a - b)   # 7
print(a * b)   # 30
print(a / b)   # 3.333...
print(a // b)  # 3 (floor division)
print(a % b)   # 1 (remainder)
print(a ** b)  # 1000 (power)
\`\`\`

### 4.2 Comparison Operators
\`\`\`python
x = 10
y = 20

print(x == y)  # False
print(x != y)  # True
print(x < y)   # True
print(x >= y)  # False
\`\`\`

### 4.3 Logical Operators
\`\`\`python
age = 20
has_id = True

print(age >= 18 and has_id)  # True
print(age < 18 or has_id)    # True
print(not has_id)            # False
\`\`\`

### 4.4 Membership and Identity
The \`in\` operator checks whether an item exists in a sequence. The \`is\` operator checks whether two names reference the **exact same object in memory**—use \`==\` for normal value comparison.

\`\`\`python
colors = ["red", "blue"]
print("red" in colors)  # True

a = [1, 2]
b = [1, 2]
print(a == b)  # True: same contents
print(a is b)  # False: different objects
\`\`\``,
            codeExample: {
              code: 'a, b = 10, 3\nprint("Floor:", a // b, "Mod:", a % b, "Power:", a ** b)',
              explanation: 'Shows Python floor division, modulus, and exponentiation operators.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-4',
              title: 'Operators & Expressions Quiz',
              questions: [
                {
                  question: 'What is the key difference between `==` and `is` in Python?',
                  options: [
                    '`==` checks memory identity and `is` checks value equality',
                    '`==` compares values while `is` checks if both variables point to the same object in memory',
                    'They are identical in all cases',
                    '`is` only works on numbers'
                  ],
                  answer: 1,
                  explanation: '`==` evaluates value equality whereas `is` checks object identity in memory.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'py-mod-5',
        title: '5. Input and Output',
        lessons: [
          {
            id: 'py-les-5',
            title: 'print(), input() & Formatted f-Strings',
            slug: 'input-and-output',
            readingTime: 6,
            markdownContent: `## Module 5: Input and Output

![Module 5: Input, Output & Formatted f-Strings](/images/python/py-input-output-fstrings.svg)

### 5.1 print() Function
**Definition:** The \`print()\` function writes text, numbers, variables, and multiple separated values to standard output.

\`\`\`python
name = "Nihal"
age = 20

print("Name:", name)
print("Age:", age)
print("Python", "Programming", sep=" - ")
print("Hello", end=" ")
print("World")
\`\`\`

### 5.2 input() Function
The \`input()\` function reads text typed by the user. It **always returns a string** (\`str\`), so convert it when arithmetic is needed.

\`\`\`python
name = input("Enter your name: ")
print("Welcome", name)

age = int(input("Enter your age: "))
print("Next year you will be", age + 1)
\`\`\`

### 5.3 Formatted Output (f-Strings)
Put \`f\` before the opening quote and write expressions directly inside curly braces \`{}\`.

\`\`\`python
name = "Nihal"
marks = 85.5

print(f"{name} scored {marks} marks.")
print(f"Next year: {20 + 1}")
\`\`\``,
            codeExample: {
              code: 'student = "Nihal"\nscore = 92\nprint(f"{student} earned {score}% in Python!", sep=" | ")',
              explanation: 'Formats dynamic values inside strings concisely using f-string interpolation.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-5',
              title: 'Input & Output Quiz',
              questions: [
                {
                  question: 'What data type does Python’s `input()` function always return?',
                  options: ['int', 'float', 'str', 'bool'],
                  answer: 2,
                  explanation: 'input() always returns user keyboard text as a str, requiring explicit int() or float() conversion for numbers.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'py-mod-6',
        title: '6. Conditional Statements',
        lessons: [
          {
            id: 'py-les-6',
            title: 'if, if-else, if-elif-else, Nested if & match-case',
            slug: 'conditional-statements',
            readingTime: 7,
            markdownContent: `## Module 6: Conditional Statements

![Module 6: Conditional Statements & match-case](/images/python/py-conditionals-match.svg)

### 6.0 Overview
**Definition:** Conditional statements let a program make decisions by testing boolean conditions and running only the matching indented block.

### 6.1 if Statement
\`\`\`python
age = 20
if age >= 18:
    print("You are eligible to vote")
\`\`\`

### 6.2 if-else Statement
\`\`\`python
number = 7
if number % 2 == 0:
    print("Even number")
else:
    print("Odd number")
\`\`\`

### 6.3 if-elif-else Ladder
\`\`\`python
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
\`\`\`

### 6.4 Nested if
\`\`\`python
age = 20
has_id = True

if age >= 18:
    if has_id:
        print("Entry allowed")
    else:
        print("Please show your ID")
else:
    print("Entry not allowed")
\`\`\`

### 6.5 match-case (Python 3.10+)
Python 3.10+ supports \`match-case\` for clean structural pattern matching:

\`\`\`python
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
\`\`\``,
            codeExample: {
              code: 'marks = 82\nstatus = "Pass" if marks >= 50 else "Fail"\nprint(status)',
              explanation: 'Evaluates conditional logic cleanly using Python ternary expression.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-6',
              title: 'Conditional Statements Quiz',
              questions: [
                {
                  question: 'Which wildcard pattern matches any fallback value in a Python `match-case` block?',
                  options: ['default:', 'else:', 'case _:', 'case *:'],
                  answer: 2,
                  explanation: 'case _: serves as the wildcard fallback pattern when previous cases do not match.'
                }
              ]
            },
            codingChallenge: {
              id: 'py-challenge-2',
              title: 'Check Even Number',
              description: 'Complete is_even(num) to return True when num is even and False otherwise.',
              starterCode: 'def is_even(num):\n    # Return True if even\n    return False',
              expectedOutput: 'True',
              hints: ['Use num % 2 == 0'],
              solution: 'def is_even(num):\n    return num % 2 == 0',
              difficulty: 'easy'
            }
          }
        ]
      },
      {
        id: 'py-mod-7',
        title: '7. Loops and Loop Control',
        lessons: [
          {
            id: 'py-les-7',
            title: 'for, range(), while, Nested Loops & break/continue/pass',
            slug: 'loops-and-control',
            readingTime: 8,
            markdownContent: `## Module 7: Loops and Loop Control

![Module 7: Loops & Loop Control (for, while, break, continue, pass)](/images/python/py-loops-control.svg)

### 7.0 Overview
**Definition:** A loop repeats a block of code multiple times over an iterable sequence or while a condition remains \`True\`.

### 7.1 for Loop & range()
A \`for\` loop iterates over items in a string, list, or \`range(start, stop, step)\`. Notice the \`stop\` value is excluded.

\`\`\`python
for number in range(1, 6):
    print(number)  # 1, 2, 3, 4, 5

print(list(range(2, 11, 2)))  # [2, 4, 6, 8, 10]
\`\`\`

### 7.2 while Loop
Ensure the loop variable updates so the condition eventually becomes \`False\`:

\`\`\`python
count = 1
while count <= 5:
    print(count)
    count += 1
\`\`\`

### 7.3 break, continue and pass

| Statement | Purpose |
| :--- | :--- |
| \`break\` | Immediately exits the nearest enclosing loop. |
| \`continue\` | Skips the rest of the current iteration and jumps to the next one. |
| \`pass\` | Does nothing; acts as a placeholder where syntax requires a statement. |

\`\`\`python
for n in range(1, 6):
    if n == 3:
        continue
    if n == 5:
        break
    print(n)

def future_function():
    pass
\`\`\`

### 7.4 Nested Loops
\`\`\`python
for row in range(1, 4):
    for column in range(1, 4):
        print("*", end=" ")
    print()
\`\`\`

### 7.5 for-else and while-else
A loop’s \`else\` block runs only when the loop completes normally without hitting \`break\`:

\`\`\`python
for n in range(2, 5):
    print(n)
else:
    print("Loop completed normally")
\`\`\``,
            codeExample: {
              code: 'for i in range(1, 6):\n    if i == 3:\n        continue\n    print(i, end=" ")',
              explanation: 'Iterates 1..5 while skipping 3 using continue.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-7',
              title: 'Loops & Loop Control Quiz',
              questions: [
                {
                  question: 'When does a `for ... else` block in Python execute?',
                  options: [
                    'Only when break is called',
                    'Whenever the loop finishes normally without executing break',
                    'Only on the first iteration',
                    'Never in Python 3'
                  ],
                  answer: 1,
                  explanation: 'The else clause of a loop executes after exhaustion unless terminated early by break.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'py-mod-8',
        title: '8. Strings and String Methods',
        lessons: [
          {
            id: 'py-les-8',
            title: 'Strings, Indexing, Slicing, Formatting & String Methods',
            slug: 'strings-and-methods',
            readingTime: 8,
            markdownContent: `## Module 8: Strings and String Methods

![Module 8: Strings, Indexing, Slicing & Methods](/images/python/py-strings-methods.svg)

### 8.1 String
**Definition:** A string is an immutable sequence of characters used to represent text, written inside single, double, or triple quotes.

\`\`\`python
name = "Nihal"
message = 'Welcome to Python'
paragraph = '''Python is easy to read.
It supports multi-line strings.'''
\`\`\`

### 8.2 Indexing and Slicing
\`\`\`python
word = "PYTHON"

print(word[0])     # P
print(word[-1])    # N
print(word[1:4])   # YTH
print(word[:3])    # PYT
print(word[::2])   # PTO
\`\`\`

### 8.3 Common String Methods

| Method | What It Does |
| :--- | :--- |
| \`upper()\` / \`lower()\` | Changes letter case in the returned string. |
| \`capitalize()\` / \`title()\` | Capitalizes the first character or each word. |
| \`strip()\` | Removes whitespace from both ends. |
| \`replace(old, new)\` | Returns a new string with replacements. |
| \`find(text)\` | Returns the first matching index, or \`-1\`. |
| \`count(text)\` | Counts non-overlapping occurrences. |
| \`startswith()\` / \`endswith()\` | Checks prefix or suffix match. |
| \`split()\` | Splits text into a list of strings. |
| \`join(iterable)\` | Joins strings using a separator. |

\`\`\`python
text = "  learn python  "
print(text.strip())
print(text.upper())
print(text.replace("python", "programming"))

colors = "red,green,blue".split(",")
print(" - ".join(colors))
\`\`\`

### 8.4 Checking Strings
\`\`\`python
word = "Python123"
print(word.isalpha())    # False (digits present)
print(word.isdigit())    # False
print(word.isalnum())    # True
print("python".islower()) # True
\`\`\``,
            codeExample: {
              code: 'text = "  python notes  ".strip().title()\nprint(text, "| Reversed:", text[::-1])',
              explanation: 'Demonstrates method chaining on immutable Python strings and step -1 reversal.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-8',
              title: 'Strings & Methods Quiz',
              questions: [
                {
                  question: 'What does `"PYTHON"[1:4]` return in Python?',
                  options: ['"PYT"', '"YTH"', '"YTHO"', '"PYTH"'],
                  answer: 1,
                  explanation: 'Slicing includes index 1 (Y), 2 (T), and 3 (H), stopping before index 4.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'py-mod-9',
        title: '9. Lists, Tuples, Sets and Dictionaries',
        lessons: [
          {
            id: 'py-les-9',
            title: 'Python Collections Compared & Common Methods',
            slug: 'python-collections',
            readingTime: 10,
            markdownContent: `## Module 9: Python Collections

![Module 9: Python Collections (List, Tuple, Set & Dictionary)](/images/python/py-collections-overview.svg)

### 9.1 List
**Definition:** A list is an ordered, mutable collection that can store duplicate values and items of different types.

\`\`\`python
fruits = ["apple", "mango", "banana"]
fruits[1] = "orange"
fruits.append("grapes")
fruits.insert(1, "kiwi")
fruits.remove("apple")
last_item = fruits.pop()
print(fruits, "Removed:", last_item)
\`\`\`

### 9.2 Common List Methods

| Method | Use |
| :--- | :--- |
| \`append(x)\` | Adds \`x\` at the end. |
| \`insert(i, x)\` | Inserts \`x\` at index \`i\`. |
| \`extend(items)\` | Appends all items from another iterable. |
| \`remove(x)\` | Removes the first matching value. |
| \`pop(i)\` | Removes and returns item at \`i\` (defaults to last). |
| \`sort()\` / \`reverse()\` | Sorts or reverses the list in place. |
| \`index(x)\` / \`count(x)\` | Finds first matching index or counts occurrences. |
| \`clear()\` | Removes all items. |

### 9.3 Tuple
**Definition:** A tuple is an ordered collection whose item references cannot be reassigned after creation.

\`\`\`python
coordinates = (10, 20)
single_item = (5,)  # trailing comma marks a 1-item tuple
print(coordinates[0], type(single_item))
\`\`\`

### 9.4 Set
**Definition:** A set is an unordered collection of unique hashable values that automatically removes duplicates.

\`\`\`python
a = {1, 2, 3}
b = {3, 4, 5}
print(a | b)  # union
print(a & b)  # intersection
print(a - b)  # difference
\`\`\`

### 9.5 Dictionary
**Definition:** A dictionary stores key-value pairs where keys must be unique and hashable.

\`\`\`python
student = {"name": "Nihal", "age": 20, "course": "B.Tech CSE"}
student["age"] = 21
student["city"] = "Vadodara"
print(student.keys(), student.values(), student.items())
\`\`\`

### 9.6 Difference Between List, Tuple, Set and Dictionary

| Collection | Ordered? | Mutable? | Duplicates |
| :--- | :--- | :--- | :--- |
| **List** | Yes | Yes | Allowed |
| **Tuple** | Yes | No (fixed references) | Allowed |
| **Set** | No guaranteed positional order | Yes | Not allowed |
| **Dictionary** | Insertion order preserved | Yes | Keys are unique |`,
            codeExample: {
              code: 'nums = [1, 2, 2, 3]\nunique = set(nums)\nstudent = {"name": "Nihal", "scores": list(unique)}\nprint(student)',
              explanation: 'Deduplicates values using a set and stores the list inside a dictionary.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-9',
              title: 'Python Collections Quiz',
              questions: [
                {
                  question: 'How do you create a valid one-element tuple in Python?',
                  options: ['(5)', '[5]', '(5,)', '{5}'],
                  answer: 2,
                  explanation: 'A trailing comma like (5,) distinguishes a single-element tuple from grouped parentheses.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'py-mod-10',
        title: '10. Functions, Arguments, Scope & Recursion',
        lessons: [
          {
            id: 'py-les-10',
            title: 'Functions, *args/**kwargs, Scope, Lambda, map/filter/reduce & Recursion',
            slug: 'functions-scope-recursion',
            readingTime: 10,
            markdownContent: `## Module 10: Functions, Arguments, Scope and Recursion

![Module 10: Functions, Arguments, Scope & Recursion](/images/python/py-functions-recursion.svg)

### 10.1 Function
**Definition:** A function is a named, reusable block of code that performs a specific task, making programs modular, testable, and easier to maintain.

\`\`\`python
def greet():
    print("Hello, welcome to Python!")

greet()
\`\`\`

### 10.2 Parameters and Return Value
Parameters appear in the function definition; arguments are values passed during calls. Without an explicit \`return\`, a function returns \`None\`.

\`\`\`python
def add(a, b):
    return a + b

print(add(10, 20))
\`\`\`

### 10.3 Types of Arguments
\`\`\`python
def introduce(name, age=20):
    print(name, age)

introduce("Nihal", 20)             # Positional
introduce(age=20, name="Nihal")    # Keyword
introduce("Student")               # Default

def total(*numbers):
    return sum(numbers)            # Variable positional (*args)

def show_details(**details):
    print(details)                 # Variable keyword (**kwargs)
\`\`\`

### 10.4 Scope of Variables
A **local** variable lives inside a function; a **global** variable lives at module level. Use \`global\` to rebind a module-level name or \`nonlocal\` for an enclosing function scope.

### 10.5 Lambda, map(), filter() and reduce()
\`\`\`python
from functools import reduce

numbers = [1, 2, 3, 4, 5]
squares = list(map(lambda x: x * x, numbers))
evens = list(filter(lambda x: x % 2 == 0, numbers))
total = reduce(lambda a, b: a + b, numbers)
print(squares, evens, total)
\`\`\`

### 10.6 Recursion
Recursion occurs when a function calls itself. Always include a **base case** so calls terminate cleanly.

\`\`\`python
def factorial(n):
    if n < 0:
        raise ValueError("n must not be negative")
    if n == 0 or n == 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))  # 120
\`\`\``,
            codeExample: {
              code: 'def sum_all(*nums):\n    return sum(nums)\n\nprint(sum_all(10, 20, 30))',
              explanation: 'Demonstrates arbitrary positional arguments using *nums.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-10',
              title: 'Functions & Recursion Quiz',
              questions: [
                {
                  question: 'Why must every recursive Python function define a base case?',
                  options: [
                    'To double execution speed',
                    'To ensure recursive calls stop rather than causing infinite recursion',
                    'To convert lists into tuples',
                    'To import functools automatically'
                  ],
                  answer: 1,
                  explanation: 'Without a base case, a recursive function calls itself indefinitely until hitting RecursionError.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'py-mod-11',
        title: '11. Modules, Packages & Built-ins',
        lessons: [
          {
            id: 'py-les-11',
            title: 'Importing Modules, Packages, pip & Essential Built-in Functions',
            slug: 'modules-packages-builtins',
            readingTime: 7,
            markdownContent: `## Module 11: Modules, Packages and Built-in Functions

![Module 11: Modules, Packages & Built-in Functions](/images/python/py-modules-packages.svg)

### 11.1 Module
**Definition:** A module is a Python file containing reusable functions, classes, and variables that can be imported into other programs.

\`\`\`python
# math_demo.py
def square(number):
    return number * number

# main.py
import math_demo
print(math_demo.square(5))
\`\`\`

### 11.2 Importing Built-in Modules
\`\`\`python
import math
import random
from datetime import date

print(math.sqrt(25), math.pi)
print(random.randint(1, 10))
print(date.today())
\`\`\`

### 11.3 Package & pip
A **package** organizes related modules inside directories. Third-party packages are installed via \`pip\`:

\`\`\`python
# Terminal command:
# python -m pip install requests
\`\`\`

### 11.4 Useful Built-in Functions

| Function | Purpose |
| :--- | :--- |
| \`print()\` / \`input()\` | Console output and user keyboard input. |
| \`len()\` / \`type()\` | Item count and object class inspection. |
| \`int()\`, \`float()\`, \`str()\` | Convert values between types. |
| \`range()\` | Generate sequences of integers. |
| \`sum()\`, \`min()\`, \`max()\`, \`abs()\` | Numeric calculations and extrema. |
| \`sorted()\` | Returns a new sorted list. |
| \`enumerate()\` | Yields \`(index, value)\` pairs while iterating. |
| \`zip()\` | Iterates across multiple iterables in parallel. |`,
            codeExample: {
              code: 'names = ["Asha", "Ravi"]\nscores = [88, 95]\nfor idx, (n, s) in enumerate(zip(names, scores), start=1):\n    print(idx, n, s)',
              explanation: 'Combines zip() and enumerate() built-ins to pair and number student scores.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-11',
              title: 'Modules & Built-ins Quiz',
              questions: [
                {
                  question: 'Which Python built-in function returns index-value pairs while looping?',
                  options: ['zip()', 'enumerate()', 'range()', 'sorted()'],
                  answer: 1,
                  explanation: 'enumerate() yields (index, item) pairs across any iterable.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'py-mod-12',
        title: '12. File Handling & Exception Handling',
        lessons: [
          {
            id: 'py-les-12',
            title: 'open(), Modes, Context Managers & try/except/else/finally/raise',
            slug: 'file-and-exception-handling',
            readingTime: 9,
            markdownContent: `## Module 12: File Handling and Exception Handling

![Module 12: File Handling & Exception Handling](/images/python/py-files-exceptions.svg)

### 12.1 File Handling & Modes
**Definition:** File handling lets Python programs persist data to files and read it back later. Always prefer \`with open(...)\` because it closes the file automatically when the block finishes.

| Mode | Meaning |
| :--- | :--- |
| \`r\` | Read mode (file must exist). |
| \`w\` | Write mode (creates or overwrites existing file). |
| \`a\` | Append mode (adds data to the end). |
| \`x\` | Exclusive creation (fails if file already exists). |
| \`b\` / \`t\` | Binary mode modifier vs Text mode modifier (default). |

### 12.2 Writing, Reading & Appending Files
\`\`\`python
with open("notes.txt", "w", encoding="utf-8") as file:
    file.write("Learning Python is useful.\\n")

with open("notes.txt", "a", encoding="utf-8") as file:
    file.write("Practice every day.")

with open("notes.txt", "r", encoding="utf-8") as file:
    content = file.read()
    print(content)
\`\`\`

### 12.3 Exception Handling
**Definition:** An exception is a runtime error detected while executing a program. Exception handling lets programs recover cleanly instead of crashing.

\`\`\`python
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
\`\`\`

- \`try\`: Code that may raise an exception.
- \`except\`: Handles matching exceptions.
- \`else\`: Runs only if no exception occurred.
- \`finally\`: Always runs whether an exception occurred or not.

### 12.4 Raising an Exception Explicitly
\`\`\`python
age = -2
if age < 0:
    raise ValueError("Age cannot be negative")
\`\`\``,
            codeExample: {
              code: 'try:\n    val = int("not_a_number")\nexcept ValueError as err:\n    print("Handled safely:", err)\nfinally:\n    print("Cleanup complete")',
              explanation: 'Catches ValueError cleanly and guarantees finally cleanup executes.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-12',
              title: 'File & Exception Handling Quiz',
              questions: [
                {
                  question: 'Why is `with open(...)` recommended over calling `open()` and `close()` manually?',
                  options: [
                    'It makes files read-only',
                    'It automatically closes the file even if an exception occurs inside the block',
                    'It converts binary files to JSON',
                    'It skips OS file permissions'
                  ],
                  answer: 1,
                  explanation: 'The with context manager guarantees file resource cleanup on normal exit or error.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'py-mod-13',
        title: '13. Object-Oriented Programming in Python',
        lessons: [
          {
            id: 'py-les-13',
            title: 'Classes, __init__, Inheritance, Encapsulation, Polymorphism & Abstraction',
            slug: 'python-oop',
            readingTime: 10,
            markdownContent: `## Module 13: Object-Oriented Programming in Python

![Python Object-Oriented Programming (Classes)](/images/python/py-classes-oop.svg)

### 13.1 What is OOP?
**Definition:** Object-Oriented Programming (OOP) organizes software around objects combining data (attributes) and behavior (methods), created from class blueprints.

### 13.2 Class, Object & Constructor (__init__)
\`__init__\` is an initializer called when a new instance is created, and \`self\` refers explicitly to that instance:

\`\`\`python
class Student:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def display(self):
        print("Name:", self.name, "Age:", self.age)

student1 = Student("Nihal", 20)
student1.display()
\`\`\`

### 13.3 Inheritance & Types of Inheritance
Inheritance lets a child class reuse or extend parent class behavior (single, multiple, multilevel, hierarchical, and hybrid).

\`\`\`python
class Animal:
    def eat(self):
        print("Animal is eating")

class Dog(Animal):
    def bark(self):
        print("Dog is barking")
\`\`\`

### 13.4 Encapsulation
Encapsulation bundles attributes and methods while controlling access (double-underscore \`__balance\` triggers name mangling).

\`\`\`python
class BankAccount:
    def __init__(self, balance):
        self.__balance = balance

    def deposit(self, amount):
        if amount > 0:
            self.__balance += amount

    def get_balance(self):
        return self.__balance
\`\`\`

### 13.5 Polymorphism & Method Overriding
Different classes can implement the same method interface in their own way, or a child class can override a parent method:

\`\`\`python
class Cat:
    def sound(self): print("Meow")

class Dog:
    def sound(self): print("Bark")

for animal in [Cat(), Dog()]:
    animal.sound()
\`\`\`

### 13.6 Abstraction
Use Python’s \`abc\` module (\`ABC\` and \`@abstractmethod\`) to define abstract interfaces that subclasses must implement:

\`\`\`python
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
\`\`\``,
            codeExample: {
              code: 'class Box:\n    def __init__(self, size):\n        self.size = size\n    def area(self):\n        return self.size ** 2\n\nprint("Square area:", Box(5).area())',
              explanation: 'Instantiates a class with __init__ and invokes an instance method.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-13',
              title: 'Python OOP Quiz',
              questions: [
                {
                  question: 'What is the role of `self` in Python instance methods?',
                  options: [
                    'It points to the parent module',
                    'It refers explicitly to the current object instance being operated on',
                    'It creates a global constant',
                    'It deletes private fields'
                  ],
                  answer: 1,
                  explanation: 'self binds the method call to the specific class instance so attributes are read/modified correctly.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'py-mod-14',
        title: '14. Comprehensions, Iterators, Generators & Standard Library',
        lessons: [
          {
            id: 'py-les-14',
            title: 'List/Dict/Set Comprehensions, yield Generators & Standard Library',
            slug: 'comprehensions-generators-stdlib',
            readingTime: 8,
            markdownContent: `## Module 14: Comprehensions and Other Useful Concepts

![Module 14: Comprehensions, Generators & Standard Library](/images/python/py-comprehensions-generators.svg)

### 14.1 List Comprehension
**Definition:** A list comprehension is a concise expression for building a new list from any iterable, optionally filtering items with an \`if\` condition.

\`\`\`python
numbers = [1, 2, 3, 4, 5]
squares = [n * n for n in numbers]
evens = [n for n in numbers if n % 2 == 0]
print(squares, evens)
\`\`\`

### 14.2 Dictionary and Set Comprehensions
\`\`\`python
squares_map = {n: n * n for n in range(1, 5)}
unique_lengths = {len(word) for word in ["cat", "dog", "python"]}
print(squares_map, unique_lengths)
\`\`\`

### 14.3 Iterators and Generators
An **iterable** can be looped over; an **iterator** produces values one at a time. A **generator** function uses \`yield\` to produce items lazily, saving memory.

\`\`\`python
def count_up_to(limit):
    number = 1
    while number <= limit:
        yield number
        number += 1

for value in count_up_to(3):
    print(value)
\`\`\`

### 14.4 Useful Standard Library Modules

| Module | Common Use |
| :--- | :--- |
| \`math\` | Mathematical functions and constants. |
| \`random\` | Generating pseudo-random numbers and choices. |
| \`datetime\` | Working with dates, times, and durations. |
| \`os\` | Operating-system interfaces and environment info. |
| \`pathlib\` | Object-oriented file and directory paths. |
| \`json\` | Reading, parsing, and writing JSON data. |
| \`statistics\` | Mean, median, and basic statistical calculations. |
| \`collections\` | Specialized container types (\`Counter\`, \`deque\`, etc.). |`,
            codeExample: {
              code: 'evens = [n for n in range(1, 11) if n % 2 == 0]\nsquares = {n: n**2 for n in evens}\nprint(squares)',
              explanation: 'Combines filtered list comprehension with dictionary comprehension.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-14',
              title: 'Comprehensions & Generators Quiz',
              questions: [
                {
                  question: 'Which keyword turns a Python function into a lazy generator?',
                  options: ['return', 'yield', 'pass', 'async'],
                  answer: 1,
                  explanation: 'yield pauses execution and returns one item at a time on demand without storing the entire sequence in memory.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'py-mod-15',
        title: '15. Solved Python Practical Programs',
        lessons: [
          {
            id: 'py-les-15',
            title: '15 Solved Beginner-to-Intermediate Practical Programs',
            slug: 'solved-python-programs',
            readingTime: 12,
            markdownContent: `## Module 15: Solved Python Practical Programs

![Module 15: 15 Solved Python Practical Programs](/images/python/py-practical-programs.svg)

### 15.1–15.3 Numbers & Comparisons
\`\`\`python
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
\`\`\`

### 15.4–15.6 Factorial, Prime Check & Fibonacci
\`\`\`python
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
\`\`\`

### 15.7–15.11 Strings & Lists
\`\`\`python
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
\`\`\`

### 15.12–15.15 Table, Calculator, Word Count & Variable Swap
\`\`\`python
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
\`\`\``,
            codeExample: {
              code: 'def is_palindrome(word):\n    return word == word[::-1]\n\nprint("madam ->", is_palindrome("madam"))',
              explanation: 'Checks palindromes concisely in Python using slice reversal.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-15',
              title: 'Solved Programs Quiz',
              questions: [
                {
                  question: 'How does Python swap two variables `a` and `b` cleanly without a temporary variable?',
                  options: ['swap(a, b)', 'a, b = b, a', 'a = b; b = a', 'a <-> b'],
                  answer: 1,
                  explanation: 'Tuple packing and unpacking (a, b = b, a) swaps both variables simultaneously.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'py-mod-16',
        title: '16. Exam Questions, Quick Revision & Learning Plan',
        lessons: [
          {
            id: 'py-les-16',
            title: '2/4/5-Mark Exam Q&A, Syntax Sheet & 6-Stage Learning Plan',
            slug: 'python-exam-revision',
            readingTime: 10,
            markdownContent: `## Module 16: Important University Exam Questions & Revision

![Module 16: Python Learning Plan, Exam Revision & Projects](/images/python/py-revision-roadmap.svg)

### 2-Mark Questions with Short Answers
1. **What is Python?** A high-level, general-purpose programming language known for readable syntax.
2. **Who developed Python?** Guido van Rossum (first released in 1991).
3. **What is a variable?** A name that refers to a value in memory.
4. **What is indentation?** Leading whitespace used to group code blocks in Python.
5. **What is a keyword?** A reserved word with special syntactic meaning.
6. **List vs Tuple?** Both are ordered and allow duplicates; lists are mutable (\`[]\`) while tuple item references cannot be reassigned (\`()\`).
7. **Dictionary vs Set?** Dictionaries store unique key-value pairs; sets store unique unordered hashable values.
8. **What is recursion?** A technique in which a function calls itself until reaching a base case.
9. **What is an exception?** A runtime error handled via \`try\`, \`except\`, \`else\`, \`finally\`, and \`raise\`.

### 4-Mark & 5-Mark Focus Topics
- **Python Features & Data Types**: Explain readability, dynamic typing, portability, standard library, and mutable vs immutable types.
- **Conditionals & Loops**: Compare \`if/elif/else\`, \`match-case\`, \`for\`, \`while\`, \`break\`, \`continue\`, and \`pass\`.
- **Functions & OOP**: Explain \`*args\`/\`**kwargs\`, LEGB scope, \`__init__\`, \`self\`, inheritance, encapsulation, polymorphism, and abstraction.
- **Files & Exceptions**: Describe \`with open()\` modes (\`r\`, \`w\`, \`a\`, \`x\`) and the complete \`try/except/else/finally\` execution flow.

### Quick Revision: Python Syntax

| Syntax | Purpose |
| :--- | :--- |
| \`print(value)\` / \`input(prompt)\` | Console output and user input. |
| \`type(val)\` / \`len(val)\` | Inspect object type and length. |
| \`if / elif / else\` | Conditional branching. |
| \`for item in iterable\` / \`while cond\` | Sequence and condition loops. |
| \`def name():\` / \`return value\` | Function definition and output. |
| \`class Name:\` | Define an object blueprint. |
| \`try / except / finally\` | Graceful runtime error handling. |
| \`with open(...) as f:\` | Auto-closed file operations. |
| \`list.append(x)\` / \`dict.get(k)\` | Safe collection updates and lookups. |
| \`str.split()\` / \`sep.join(items)\` | Convert between strings and lists. |

### A 6-Stage Learning Plan

| Stage | What to Practice |
| :--- | :--- |
| **1. Basics** | \`print\`, variables, data types, input, and operators |
| **2. Logic** | Conditionals, \`for\`/\`while\` loops, and number programs |
| **3. Collections** | Strings, lists, tuples, sets, and dictionaries |
| **4. Reusable Code** | Functions, arguments, modules, and recursion |
| **5. Strong Foundations** | File I/O, exception handling, and OOP |
| **6. Projects** | Calculator, student marks manager, to-do list, quiz, and expense tracker |

**Tip:** Good programming comes from writing code, observing errors, fixing mistakes, and testing small examples until you can combine them into real projects.`,
            codeExample: {
              code: 'stages = ["Basics", "Logic", "Collections", "Functions", "OOP", "Projects"]\nfor step, stage in enumerate(stages, 1):\n    print(f"Stage {step}: {stage}")',
              explanation: 'Prints the 6-stage Python mastery roadmap cleanly.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-16',
              title: 'Python Complete Revision Quiz',
              questions: [
                {
                  question: 'Which dictionary method safely retrieves a value without raising KeyError if the key is missing?',
                  options: ['dict[key]', 'dict.get(key)', 'dict.find(key)', 'dict.pop(key)'],
                  answer: 1,
                  explanation: 'dict.get(key) returns None (or a supplied default) if the key does not exist.'
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'a0e0a0e0-0000-0000-0000-000000000006',
    title: 'Java Fundamentals',
    slug: 'java',
    description: 'Complete 15-module Java programming mastery covering JDK/JRE/JVM, primitives, Scanner, loops, methods, arrays, OOP, constructors, inheritance, interfaces, packages, exceptions, Collections, generics, multithreading, file I/O, and exam Q&A.',
    thumbnail: 'Java',
    difficulty: 'advanced',
    estimatedHours: 26,
    status: 'published',
    projects: [
      {
        id: 'java-proj-1',
        title: 'Encapsulated BankAccount System',
        description: 'Build a BankAccount class with private balance, constructor initialization, deposit/withdraw checks, and getters.',
        difficulty: 'easy'
      },
      {
        id: 'java-proj-2',
        title: 'Shape & Interface Polymorphism Suite',
        description: 'Combine abstract Shape classes and Printable interfaces with dynamic method dispatch across subclasses.',
        difficulty: 'medium'
      },
      {
        id: 'java-proj-3',
        title: 'Generic Student Directory (HashMap & File I/O)',
        description: 'Store student records in ArrayList/HashMap and save/read reports cleanly using try-with-resources.',
        difficulty: 'medium'
      },
      {
        id: 'java-proj-4',
        title: 'Concurrent Task Runner with Runnable',
        description: 'Coordinate parallel background worker threads using Runnable, synchronized blocks, and exception handling.',
        difficulty: 'hard'
      }
    ],
    modules: [
      {
        id: 'java-mod-1',
        title: '1. Introduction to Java & Program Structure',
        lessons: [
          {
            id: 'java-les-1',
            title: 'Java Architecture, JDK/JRE/JVM, main() & Naming Rules',
            slug: 'introduction-to-java',
            readingTime: 8,
            markdownContent: `## Module 1: Introduction to Java and Program Structure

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
| **JDK** | Java Development Kit — includes tools (\`javac\`, debugger) needed to develop and compile Java programs. |
| **JRE** | Java Runtime Environment — runtime libraries and components needed to run Java applications. |
| **JVM** | Java Virtual Machine — executes \`.class\` bytecode using interpretation and JIT compilation. |

### 1.4 First Java Program
\`\`\`java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Java!");
    }
}
\`\`\`
- \`class Main\`: Declares a class matching the file name \`Main.java\`.
- \`public static void main(String[] args)\`: Entry-point method called by the JVM launcher without instantiating \`Main\`.
- \`System.out.println\`: Prints text and appends a new line.

### 1.5 Comments & Naming Rules
Supports single-line (\`//\`), multi-line (\`/* ... */\`), and Javadoc (\`/** ... */\`) comments. Identifiers are case-sensitive, may contain letters, digits, \`_\`, and \`$\`, cannot begin with a digit, and follow \`ClassName\` / \`methodName\` conventions.`,
            codeExample: {
              code: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java!");\n    }\n}',
              explanation: 'Minimal runnable Java class with standard entry-point method.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-1',
              title: 'Introduction to Java Quiz',
              questions: [
                {
                  question: 'Which command compiles a `.java` source file into `.class` bytecode?',
                  options: ['java', 'javac', 'jvm', 'jar'],
                  answer: 1,
                  explanation: 'The javac compiler translates Java source code into .class bytecode.'
                },
                {
                  question: 'Which Java component specifically includes development tools like `javac` in addition to the JRE?',
                  options: ['JVM', 'JRE', 'JDK', 'Javadoc'],
                  answer: 2,
                  explanation: 'JDK (Java Development Kit) bundles the JRE together with javac and development utilities.'
                }
              ]
            },
            codingChallenge: {
              id: 'java-challenge-1',
              title: 'Write main class method',
              description: 'Complete the static main method to print "Hello Virelith" to system output stream.',
              starterCode: 'public class Main {\n    public static void main(String[] args) {\n        // Print "Hello Virelith" below\n    }\n}',
              expectedOutput: 'Hello Virelith',
              hints: ['Use System.out.println()', 'Specify "Hello Virelith" inside quotes'],
              solution: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello Virelith");\n    }\n}',
              difficulty: 'easy'
            }
          }
        ]
      },
      {
        id: 'java-mod-2',
        title: '2. Variables, Data Types & Operators',
        lessons: [
          {
            id: 'java-les-2',
            title: '8 Primitive Types, Casting, Integer Division & Operator Precedence',
            slug: 'variables-datatypes-operators',
            readingTime: 9,
            markdownContent: `## Module 2: Variables, Data Types and Operators

![Module 2: Variables, Primitive Types & Operators](/images/java/java-variables-operators.svg)

### 2.1 Variables & 8 Primitive Data Types
**Definition:** A variable is a typed named storage location whose value can change at runtime; Java defines **8 primitive types**, while \`String\` is a reference class.

| Type | Typical Size / Range | Example |
| :--- | :--- | :--- |
| \`byte\` / \`short\` | 8-bit / 16-bit signed integer | \`byte n = 10;\` |
| \`int\` / \`long\` | 32-bit / 64-bit signed integer | \`long pop = 900000L;\` |
| \`float\` / \`double\` | 32-bit / 64-bit floating point | \`double pi = 3.14159;\` |
| \`char\` | 16-bit UTF-16 code unit | \`char ch = 'A';\` |
| \`boolean\` | \`true\` or \`false\` | \`boolean ok = true;\` |

### 2.2 Constants (\`final\`) & Type Casting
\`\`\`java
final double PI = 3.14159;     // constant reference

int a = 10;
double x = a;                  // widening conversion (automatic)

double price = 9.8;
int whole = (int) price;       // narrowing conversion -> 9
\`\`\`

### 2.3 Operators, Integer Division & Precedence
- **Arithmetic / Unary / Conditional**: \`+ - * / %\`, \`++ --\`, \`cond ? val1 : val2\`
- **Relational & Logical**: \`== != > < >= <=\`, \`&& || !\`
- **Integer division**: \`5 / 2\` evaluates to \`2\`; use \`5.0 / 2\` for \`2.5\`.
- **Precedence**: \`2 + 3 * 4\` equals \`14\`, whereas \`(2 + 3) * 4\` equals \`20\`.`,
            codeExample: {
              code: 'int whole = (int) 9.8;\ndouble dec = 5.0 / 2;\nSystem.out.println("Whole: " + whole + ", Dec: " + dec);',
              explanation: 'Shows narrowing cast vs floating-point division in Java.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-2',
              title: 'Primitive Types & Casting Quiz',
              questions: [
                {
                  question: 'Which of these is NOT a primitive data type in Java?',
                  options: ['char', 'boolean', 'String', 'double'],
                  answer: 2,
                  explanation: 'String is a class in java.lang rather than one of Java’s 8 primitive types.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'java-mod-3',
        title: '3. Input, Output & Decision Statements',
        lessons: [
          {
            id: 'java-les-3',
            title: 'print/println/printf, Scanner, if-else Ladder & switch',
            slug: 'io-and-decisions',
            readingTime: 8,
            markdownContent: `## Module 3: Input, Output and Decision Statements

![Module 3: Output, Scanner Input & Decision Statements](/images/java/java-scanner-decisions.svg)

### 3.1 Output (\`print\`, \`println\`, \`printf\`) & \`Scanner\` Input
**Definition:** \`System.out\` prints formatted or line-terminated output, while \`java.util.Scanner\` reads primitive and \`String\` tokens from standard input.

\`\`\`java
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
\`\`\`

**Note:** When mixing \`nextInt()\` with \`nextLine()\`, remember that \`nextInt()\` leaves the newline separator in the buffer.

### 3.2 \`if\`, \`if-else\`, \`else-if\` Ladder & \`switch\`
\`\`\`java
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
\`\`\`

Use \`break\` to avoid fall-through in classic \`switch\` blocks, or use ternary \`(a > b) ? a : b\` for short expressions.`,
            codeExample: {
              code: 'int day = 2;\nswitch (day) {\n    case 1: System.out.println("Monday"); break;\n    case 2: System.out.println("Tuesday"); break;\n    default: System.out.println("Other");\n}',
              explanation: 'Branches cleanly using switch-case with break guards.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-3',
              title: 'Scanner & Decisions Quiz',
              questions: [
                {
                  question: 'Which package provides the `Scanner` class in Java?',
                  options: ['java.io', 'java.util', 'java.lang', 'java.nio'],
                  answer: 1,
                  explanation: 'Scanner is part of java.util (java.util.Scanner).'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'java-mod-4',
        title: '4. Loops & Control-Transfer Statements',
        lessons: [
          {
            id: 'java-les-4',
            title: 'for, while, do-while, Enhanced For-Each & break/continue/return',
            slug: 'loops-and-control-transfer',
            readingTime: 8,
            markdownContent: `## Module 4: Loops and Control-Transfer Statements

![Module 4: Loops & Control-Transfer Statements](/images/java/java-loops-control.svg)

### 4.1 \`for\`, \`while\`, \`do-while\` & Enhanced \`for-each\`
**Definition:** Loops repeat a block of statements either for a counted range or until a controlling condition changes.

\`\`\`java
// Standard for loop & while loop
for (int i = 1; i <= 5; i++) {
    System.out.print(i + " ");
}

// Enhanced for loop across arrays/collections
int[] values = {10, 20, 30};
for (int value : values) {
    System.out.println(value);
}
\`\`\`

### 4.2 Difference Between Loops

| Loop | Condition Checked | Minimum Runs |
| :--- | :--- | :--- |
| \`for\` | Before each iteration | \`0\` |
| \`while\` | Before each iteration | \`0\` |
| \`do-while\` | After the body | \`1\` |

### 4.3 Jump Statements & Common Errors
- \`break\`: Exits the nearest loop or \`switch\`.
- \`continue\`: Skips the remainder of the current iteration.
- \`return\`: Exits the current method and optionally returns a value.

**Warning:** Always update the loop counter to prevent infinite loops and verify \`<\` vs \`<=\` boundaries carefully.`,
            codeExample: {
              code: 'int[] values = {10, 20, 30};\nfor (int v : values) {\n    if (v == 20) continue;\n    System.out.println(v);\n}',
              explanation: 'Iterates an array with enhanced for-each and skips 20 using continue.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-4',
              title: 'Java Loops Quiz',
              questions: [
                {
                  question: 'When is the condition of a `do-while` loop evaluated in Java?',
                  options: [
                    'Before the first iteration',
                    'After executing the loop body',
                    'Only once at compile time',
                    'When break is invoked'
                  ],
                  answer: 1,
                  explanation: 'do-while evaluates its condition after the body executes, ensuring at least 1 execution.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'java-mod-5',
        title: '5. Methods, Parameters & Recursion',
        lessons: [
          {
            id: 'java-les-5',
            title: 'Methods, Java Pass-by-Value, Overloading, Recursion & Scope',
            slug: 'methods-parameters-recursion',
            readingTime: 9,
            markdownContent: `## Module 5: Methods, Parameters and Recursion

![Module 5: Methods, Parameters, Scope & Recursion](/images/java/java-methods-recursion.svg)

### 5.1 Methods & Pass-by-Value in Java
**Definition:** A method is a named block inside a class performing a reusable operation; **Java always passes arguments by value** (primitives pass a value copy; objects pass a copy of the reference value).

\`\`\`java
public class Main {
    static int add(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        System.out.println(add(4, 6));
    }
}
\`\`\`

### 5.2 Method Overloading & Recursion
Method overloading defines multiple methods with the same name but distinct parameter lists (return type alone cannot overload). Recursive methods require a **base case**:

\`\`\`java
static int area(int side)              { return side * side; }
static int area(int length, int width) { return length * width; }

static int factorial(int n) {
    if (n <= 1) return 1;        // base case
    return n * factorial(n - 1);
}
\`\`\`

### 5.3 Variable Scope
- **Local variable**: Declared inside a method/block; exists only in that scope.
- **Instance variable**: Belongs to each object instance.
- **Static variable**: Belongs to the class and is shared across all instances.`,
            codeExample: {
              code: 'static int factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}',
              explanation: 'Classic recursive factorial method guarded by base case n <= 1.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-5',
              title: 'Java Methods Quiz',
              questions: [
                {
                  question: 'How does Java pass object arguments into methods?',
                  options: [
                    'By reference so reassigning the parameter updates the caller variable',
                    'By value — passing a copy of the object reference',
                    'By deep-cloning every object',
                    'Objects cannot be passed to methods'
                  ],
                  answer: 1,
                  explanation: 'Java is strictly pass-by-value; for objects, the reference value itself is copied.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'java-mod-6',
        title: '6. Arrays and Strings',
        lessons: [
          {
            id: 'java-les-6',
            title: '1D & 2D Arrays, String Immutability, .equals() & StringBuilder',
            slug: 'arrays-and-strings',
            readingTime: 9,
            markdownContent: `## Module 6: Arrays and Strings

![Module 6: Arrays, String Immutability & StringBuilder](/images/java/java-arrays-strings.svg)

### 6.1 1D & 2D Arrays
**Definition:** A Java array holds a fixed number of same-type elements accessed via 0-based indexes with length available via the \`.length\` field.

\`\`\`java
int[] marks = {70, 80, 65, 90, 75};
System.out.println(marks[0] + " len=" + marks.length);

int[][] matrix = {{1, 2, 3}, {4, 5, 6}};
System.out.println(matrix[1][2]); // 6
\`\`\`

### 6.2 String Immutability & \`.equals()\` vs \`==\`
Java \`String\` objects are **immutable**. Always use \`.equals()\` to compare string contents rather than \`==\`, which compares object references:

\`\`\`java
String a = new String("Java");
String b = new String("Java");

System.out.println(a.equals(b)); // true
System.out.println(a == b);      // false (different references)
\`\`\`

### 6.3 \`StringBuilder\` & Common String Methods
Use \`StringBuilder\` for repeated modifications (\`.append()\`, \`.insert()\`). Essential \`String\` methods include \`length()\`, \`charAt(index)\`, \`equals()\`, \`substring(start, end)\`, \`toUpperCase()\`, \`toLowerCase()\`, and \`contains()\`.`,
            codeExample: {
              code: 'StringBuilder sb = new StringBuilder("Hello");\nsb.append(" Java");\nsb.insert(5, ",");\nSystem.out.println(sb.toString());',
              explanation: 'Modifies character buffer cleanly in place using StringBuilder.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-6',
              title: 'Arrays & Strings Quiz',
              questions: [
                {
                  question: 'Why should `.equals()` be used instead of `==` when comparing Java String values?',
                  options: [
                    '== throws NullPointerException on literals',
                    '.equals() compares character contents whereas == checks object reference identity',
                    '== ignores uppercase letters',
                    '.equals() converts strings to StringBuilder'
                  ],
                  answer: 1,
                  explanation: '== checks whether two variables reference the same object instance, whereas .equals() compares text characters.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'java-mod-7',
        title: '7. Classes, Objects & Encapsulation',
        lessons: [
          {
            id: 'java-les-7',
            title: 'Class Blueprints, Encapsulation, Getters/Setters, this & Abstraction',
            slug: 'classes-objects-encapsulation',
            readingTime: 8,
            markdownContent: `## Module 7: Classes, Objects and Encapsulation

![Module 7: Classes, Objects & Encapsulation](/images/java/java-classes-encapsulation.svg)

### 7.1 Class, Object & Encapsulation
**Definition:** A class defines fields and methods as a blueprint for objects; **encapsulation** bundles state and behavior while restricting direct field access via \`private\` fields and \`public\` getters/setters.

\`\`\`java
class BankAccount {
    private double balance;

    public void deposit(double amount) {
        if (amount > 0) balance += amount;
    }

    public double getBalance() {
        return balance;
    }
}
\`\`\`

### 7.2 \`this\` Keyword & Abstraction
\`this\` refers to the current object instance—commonly used to disambiguate instance fields from parameters (\`this.name = name\`). **Abstraction** exposes useful operations like \`deposit()\` while hiding internal implementation steps.`,
            codeExample: {
              code: 'class Student {\n    private String name;\n    Student(String name) { this.name = name; }\n    public String getName() { return name; }\n}',
              explanation: 'Encapsulates name privately and initializes it via this.name.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-7',
              title: 'Classes & Encapsulation Quiz',
              questions: [
                {
                  question: 'What is the primary purpose of the `this` keyword inside a Java class?',
                  options: [
                    'To import packages automatically',
                    'To refer to the current object instance and distinguish its fields from parameters',
                    'To declare static constants',
                    'To invoke garbage collection'
                  ],
                  answer: 1,
                  explanation: 'this always points to the current object instance.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'java-mod-8',
        title: '8. Constructors, static and final',
        lessons: [
          {
            id: 'java-les-8',
            title: 'Constructors, Overloading, this()/super(), static & final',
            slug: 'constructors-static-final',
            readingTime: 8,
            markdownContent: `## Module 8: Constructors, static and final

![Module 8: Constructors, static & final Keywords](/images/java/java-constructors-static-final.svg)

### 8.1 Constructors, Overloading & \`this()\` / \`super()\`
**Definition:** A constructor initializes a newly instantiated object, shares the exact class name, and has **no return type** (not even \`void\`).

- **Default / No-arg constructor** vs **Parameterized constructor**
- \`this()\` invokes another overloaded constructor in the same class; \`super()\` calls the parent constructor (must be the first statement under classic rules).

### 8.2 \`static\` and \`final\` Keywords
- \`static\`: Belongs to the class rather than any single instance (e.g., \`Counter.count\`). Static methods cannot directly access instance members without an object.
- \`final\`: A \`final\` variable can only be assigned once; a \`final\` method cannot be overridden; a \`final\` class cannot be extended.

### 8.3 Constructor vs Method

| Constructor | Method |
| :--- | :--- |
| Initializes a new object | Performs an operation |
| Same name as class | Any valid identifier |
| Has no return type | Has a return type or \`void\` |
| Runs when an object is created | Runs when explicitly called |`,
            codeExample: {
              code: 'class Counter {\n    static int count = 0;\n    Counter() { count++; }\n}',
              explanation: 'Tracks total created instances across the entire class using a static field.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-8',
              title: 'Constructors, static & final Quiz',
              questions: [
                {
                  question: 'What happens if a Java class is declared `final`?',
                  options: [
                    'It cannot contain static methods',
                    'It cannot be extended by any subclass',
                    'It cannot have constructors',
                    'Its methods run automatically at startup'
                  ],
                  answer: 1,
                  explanation: 'Marking a class final prevents other classes from subclassing/extending it.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'java-mod-9',
        title: '9. Inheritance and Method Overriding',
        lessons: [
          {
            id: 'java-les-9',
            title: 'extends, Inheritance Forms, super & @Override',
            slug: 'inheritance',
            readingTime: 9,
            markdownContent: `## Module 9: Inheritance and Method Overriding

![Java OOP Pillars & Inheritance (extends)](/images/java/java-oop-inheritance.svg)

### 9.1 Inheritance & \`extends\`
**Definition:** Inheritance lets a subclass acquire accessible fields and methods from a superclass using \`extends\`, modeling an *is-a* relationship. Every Java class ultimately inherits from \`Object\`.

- Forms taught in Java: **Single**, **Multilevel**, and **Hierarchical**. (Java does **not** allow multiple inheritance of classes; use interfaces instead.)

### 9.2 \`super\` Keyword & Method Overriding (\`@Override\`)
\`\`\`java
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
\`\`\`

**Note:** Use \`super\` to call a superclass constructor or overridden method, and prefer composition when one class merely *uses* another.`,
            codeExample: {
              code: 'class Animal { void eat() { System.out.println("Eating..."); } }\nclass Dog extends Animal { void bark() { System.out.println("Barking..."); } }',
              explanation: 'Shows single subclass inheritance using extends.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-9',
              title: 'Inheritance & @Override Quiz',
              questions: [
                {
                  question: 'Which class sits at the root of Java’s entire class hierarchy?',
                  options: ['Main', 'System', 'Object', 'Class'],
                  answer: 2,
                  explanation: 'java.lang.Object is the direct or indirect superclass of every class in Java.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'java-mod-10',
        title: '10. Polymorphism, Abstraction & Interfaces',
        lessons: [
          {
            id: 'java-les-10',
            title: 'Dynamic Method Dispatch, Abstract Classes & Interfaces',
            slug: 'interfaces',
            readingTime: 9,
            markdownContent: `## Module 10: Polymorphism, Abstraction and Interfaces

![Java Interfaces & Abstraction (implements)](/images/java/java-interfaces-abstraction.svg)

### 10.1 Run-Time Polymorphism & Dynamic Method Dispatch
**Definition:** Polymorphism enables one interface to work across many object forms—when an overridden method is invoked via a superclass reference (\`Animal a = new Cat();\`), the JVM picks the actual runtime object's method dynamically.

### 10.2 Abstract Class vs Interface
\`\`\`java
abstract class Shape {
    abstract double area();
}

interface Printable {
    void print(); // implicitly public abstract
}
\`\`\`

| Abstract Class | Interface |
| :--- | :--- |
| A class can \`extend\` **one** class | A class can \`implement\` **multiple** interfaces |
| Can have instance fields & constructors | Cannot be instantiated; fields are constants |
| Useful for shared base state & code | Useful for defining a capability or contract |`,
            codeExample: {
              code: 'interface Printable { void print(); }\nclass Report implements Printable {\n    public void print() { System.out.println("Printing report"); }\n}',
              explanation: 'Implements an interface contract cleanly using implements.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-10',
              title: 'Polymorphism & Interfaces Quiz',
              questions: [
                {
                  question: 'How many interfaces can a single Java class implement at once?',
                  options: ['Only 1', 'At most 2', 'Multiple interfaces separated by commas', 'Zero'],
                  answer: 2,
                  explanation: 'Java classes can implement multiple interfaces simultaneously even though they extend only one class.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'java-mod-11',
        title: '11. Packages and Access Modifiers',
        lessons: [
          {
            id: 'java-les-11',
            title: 'package, import, Built-in Packages & Visibility Matrix',
            slug: 'packages-access-modifiers',
            readingTime: 7,
            markdownContent: `## Module 11: Packages and Access Modifiers

![Module 11: Packages & Access Modifiers](/images/java/java-packages-modifiers.svg)

### 11.1 Packages & \`import\`
**Definition:** A package groups related classes and interfaces into a namespace to organize projects, avoid name collisions, and control access boundaries.

- Common built-in packages: \`java.lang\` (imported automatically), \`java.util\` (Collections, \`Scanner\`), \`java.io\`, and \`java.nio.file\`.

### 11.2 Access Modifiers Matrix

| Modifier | Same Class | Same Package | Subclass (Other Pkg) | Other Packages |
| :--- | :--- | :--- | :--- | :--- |
| \`private\` | Yes | No | No | No |
| \`default\` (none) | Yes | Yes | No | No |
| \`protected\` | Yes | Yes | Yes (via inheritance) | No |
| \`public\` | Yes | Yes | Yes | Yes |`,
            codeExample: {
              code: 'package college;\nimport java.util.ArrayList;\npublic class Student { public void display() { System.out.println("Student"); } }',
              explanation: 'Organizes class inside a package and imports ArrayList cleanly.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-11',
              title: 'Packages & Modifiers Quiz',
              questions: [
                {
                  question: 'Which Java package is imported automatically into every source file?',
                  options: ['java.util', 'java.io', 'java.lang', 'java.nio.file'],
                  answer: 2,
                  explanation: 'java.lang (containing String, Math, System, Object) is imported implicitly.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'java-mod-12',
        title: '12. Exception Handling',
        lessons: [
          {
            id: 'java-les-12',
            title: 'Throwable, try/catch/finally, throw vs throws, Checked vs Unchecked & AutoCloseable',
            slug: 'exception-handling',
            readingTime: 9,
            markdownContent: `## Module 12: Exception Handling

![Module 12: Exception Handling in Java](/images/java/java-exceptions.svg)

### 12.1 Exception Hierarchy & \`try / catch / finally\`
**Definition:** An exception interrupts normal control flow at runtime; \`Throwable\` is the root hierarchy splitting into \`Error\` (serious JVM issues) and \`Exception\` (application-recoverable problems).

\`\`\`java
try {
    int result = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero");
} finally {
    System.out.println("Cleanup runs anyway");
}
\`\`\`

### 12.2 \`throw\` vs \`throws\` & Checked vs Unchecked

| Checked Exceptions | Unchecked Exceptions |
| :--- | :--- |
| Checked by compiler (must handle or declare \`throws\`) | Subclasses of \`RuntimeException\` (not compiler-enforced) |
| Examples: \`IOException\`, \`SQLException\` | Examples: \`NullPointerException\`, \`ArithmeticException\` |

### 12.3 \`try-with-resources\`
Resources implementing \`AutoCloseable\` inside \`try (...)\` close automatically at block exit:

\`\`\`java
try (java.io.FileReader reader = new java.io.FileReader("data.txt")) {
    System.out.println(reader.read());
} catch (java.io.IOException e) {
    System.out.println(e.getMessage());
}
\`\`\``,
            codeExample: {
              code: 'static void checkAge(int age) {\n    if (age < 18) throw new IllegalArgumentException("Must be 18+");\n}',
              explanation: 'Explicitly throws an unchecked exception inside validation code.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-12',
              title: 'Exception Handling Quiz',
              questions: [
                {
                  question: 'Which interface must a resource implement to be used in Java’s `try-with-resources` block?',
                  options: ['Serializable', 'Comparable', 'AutoCloseable', 'Runnable'],
                  answer: 2,
                  explanation: 'Any class implementing AutoCloseable (such as FileReader or Scanner) is closed automatically.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'java-mod-13',
        title: '13. Collections and Generics',
        lessons: [
          {
            id: 'java-les-13',
            title: 'List, Set, Queue, Map, ArrayList, HashSet, HashMap & Generics',
            slug: 'collections',
            readingTime: 9,
            markdownContent: `## Module 13: Collections and Generics

![Java Collections: ArrayList vs HashMap](/images/java/java-collections-framework.svg)

### 13.1 Collections Framework Interfaces (\`java.util\`)
**Definition:** The Java Collections Framework supplies unified interfaces and implementations for dynamic groups of objects, paired with **Generics** (\`<T>\`) for compile-time type safety.

| Interface | Purpose / Common Implementations |
| :--- | :--- |
| \`List\` | Ordered sequence allowing duplicates (\`ArrayList\`, \`LinkedList\`) |
| \`Set\` | Collection of unique elements (\`HashSet\`, \`LinkedHashSet\`, \`TreeSet\`) |
| \`Queue\` | Elements ordered for processing (\`LinkedList\`, \`PriorityQueue\`) |
| \`Map\` | Key-value pairs with unique keys (\`HashMap\`, \`TreeMap\`; not a \`Collection\` subtype) |

### 13.2 \`ArrayList\`, \`HashSet\` & \`HashMap\` Examples
\`\`\`java
ArrayList<String> names = new ArrayList<>();
names.add("Aman");

HashSet<Integer> numbers = new HashSet<>();
numbers.add(10);
numbers.add(10); // duplicate ignored

HashMap<Integer, String> students = new HashMap<>();
students.put(1, "Aman");
System.out.println(students.get(1));
\`\`\`

**Note:** Distinguish **\`Collection\`** (root interface for \`List\`/\`Set\`/\`Queue\`), **\`Collections\`** (utility class with \`sort()\`, \`reverse()\`, \`shuffle()\`), and **\`Map\`** (key-value hierarchy).`,
            codeExample: {
              code: 'import java.util.HashMap;\nHashMap<String, Integer> map = new HashMap<>();\nmap.put("streak", 5);',
              explanation: 'Type-safe HashMap pairing String keys with Integer values.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-13',
              title: 'Collections & Generics Quiz',
              questions: [
                {
                  question: 'What is the difference between `Collection` and `Collections` in Java?',
                  options: [
                    'They are aliases for ArrayList',
                    'Collection is the root interface while Collections is a utility class with static methods like sort()',
                    'Collections stores key-value pairs only',
                    'Collection is deprecated'
                  ],
                  answer: 1,
                  explanation: 'Collection is an interface; Collections provides helper algorithms like sort() and reverse().'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'java-mod-14',
        title: '14. Multithreading and File Handling',
        lessons: [
          {
            id: 'java-les-14',
            title: 'Thread vs Runnable, start(), Synchronization & FileWriter/Files',
            slug: 'multithreading-and-files',
            readingTime: 9,
            markdownContent: `## Module 14: Multithreading and File Handling

![Module 14: Multithreading & File Handling](/images/java/java-threads-files.svg)

### 14.1 Threads (\`Thread\` & \`Runnable\`) & Synchronization
**Definition:** A thread is an independent execution path within a program; call \`start()\` (never \`run()\` directly) so the JVM launches a new concurrent thread.

\`\`\`java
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
\`\`\`

- Common methods: \`start()\`, \`run()\`, \`sleep()\`, \`join()\`, \`isAlive()\`.
- **Synchronization**: \`synchronized\` methods/blocks coordinate monitor locks on shared state.

### 14.2 File Handling (\`java.io\` & \`java.nio.file\`)
\`\`\`java
import java.io.FileWriter;
import java.nio.file.Files;
import java.nio.file.Path;

try (FileWriter writer = new FileWriter("notes.txt")) {
    writer.write("Learning Java file handling.");
}
String content = Files.readString(Path.of("notes.txt"));
\`\`\``,
            codeExample: {
              code: 'Thread t = new Thread(() -> System.out.println("Worker running"));\nt.start();',
              explanation: 'Launches a concurrent Java thread via a Runnable lambda.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-14',
              title: 'Multithreading & File I/O Quiz',
              questions: [
                {
                  question: 'What happens if you call `t.run()` directly instead of `t.start()` on a `Thread` object?',
                  options: [
                    'A new OS thread spawns faster',
                    'It executes synchronously on the current thread as a regular method call',
                    'It throws IOException',
                    'It marks the thread synchronized'
                  ],
                  answer: 1,
                  explanation: 'Only start() instructs the JVM to create a separate thread and invoke run() on it.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'java-mod-15',
        title: '15. Important Exam Questions & Quick Revision',
        lessons: [
          {
            id: 'java-les-15',
            title: 'Exam Question Bank, Coding Checklist & 17-Term Revision Sheet',
            slug: 'java-exam-revision',
            readingTime: 10,
            markdownContent: `## Module 15: Important Exam Questions and Quick Revision

![Module 15: Java Exam Preparation & Quick Revision](/images/java/java-exam-revision.svg)

### A. Very Short & Medium Questions Checklist
1. **JDK vs JRE vs JVM**: Tools + JRE (\`javac\`), runtime libraries + JVM, bytecode execution engine.
2. **8 Primitive Types**: \`byte\`, \`short\`, \`int\`, \`long\`, \`float\`, \`double\`, \`char\`, \`boolean\`.
3. **Pass-by-value**: Primitives pass value copies; objects pass reference copies.
4. **String vs StringBuilder**: Immutable objects vs mutable character sequences.
5. **Overloading vs Overriding**: Compile-time parameter differences vs runtime subclass virtual behavior.
6. **Abstract Class vs Interface**: Single extension with state vs multiple implementation contracts.
7. **Checked vs Unchecked Exceptions**: Compile-time enforced (\`IOException\`) vs runtime (\`NullPointerException\`).

### B. Quick Revision Sheet

| Term | Remember |
| :--- | :--- |
| **JDK / JRE / JVM** | Compiler/tools vs runtime environment vs bytecode execution VM |
| **Class / Object** | Blueprint defining fields/methods vs instance |
| **Encapsulation** | Bundle data & methods with private/public access control |
| **Inheritance / Polymorphism** | Subclass \`extends\` superclass; one interface taking many forms |
| **Constructor** | Initializes object; exact class name, no return type |
| **this / super** | Current object reference vs superclass part reference |
| **static / final** | Class-shared member vs once-assigned/non-overridable/non-extendable |
| **Interface / Exception** | Behavioral contract vs runtime disruption handled cleanly |
| **ArrayList / Thread** | Resizable list collection vs concurrent path of execution |

### C. Last-Minute Exam Tips
- Write clear definitions first paired with a small valid Java snippet.
- Use comparison tables for differentiation questions and check class names, \`main()\`, braces, and semicolons.`,
            codeExample: {
              code: 'import java.util.List;\nList.of("JDK", "JVM", "OOP", "Collections").forEach(System.out::println);',
              explanation: 'Quick Java collection iteration reminder.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-15',
              title: 'Java Final Revision Quiz',
              questions: [
                {
                  question: 'Which statement accurately contrasts `super` and `this` in Java?',
                  options: [
                    'super refers to the current object; this refers to static fields',
                    'this refers to the current object instance; super refers to the parent superclass part of the object',
                    'Both refer strictly to interfaces',
                    'Neither can be called inside constructors'
                  ],
                  answer: 1,
                  explanation: 'this references the current instance, whereas super accesses parent superclass constructors or members.'
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'a0e0a0e0-0000-0000-0000-000000000007',
    title: 'C++ Essentials',
    slug: 'cpp',
    description: 'Complete 14-module C++ programming mastery covering program structure, operators, control flow, functions, arrays, pointers, OOP, constructors, inheritance, virtual functions, file/exception handling, templates, STL, and exam revision.',
    thumbnail: 'C++',
    difficulty: 'advanced',
    estimatedHours: 28,
    status: 'published',
    projects: [
      {
        id: 'cpp-proj-1',
        title: 'BankAccount OOP Simulator',
        description: 'Build a class with private balance, constructor initialization, deposit/withdraw validation, and const getters.',
        difficulty: 'easy'
      },
      {
        id: 'cpp-proj-2',
        title: 'Abstract Shape Hierarchy & Polymorphism',
        description: 'Implement a Shape abstract base class with pure virtual area() and Circle/Rectangle derived overrides.',
        difficulty: 'medium'
      },
      {
        id: 'cpp-proj-3',
        title: 'File-Backed Student Record Utility',
        description: 'Persist student details using ofstream/ifstream and handle invalid inputs cleanly with try/throw/catch.',
        difficulty: 'medium'
      },
      {
        id: 'cpp-proj-4',
        title: 'Generic STL Vector Sorter & Stats Tool',
        description: 'Write function/class templates paired with std::vector and std::sort to process arbitrary numeric datasets.',
        difficulty: 'hard'
      }
    ],
    modules: [
      {
        id: 'cpp-mod-1',
        title: '1. Introduction to C++ & Program Structure',
        lessons: [
          {
            id: 'cpp-les-1',
            title: 'C++ Overview, Build Process, Program Anatomy & Tokens',
            slug: 'introduction-to-cpp',
            readingTime: 8,
            markdownContent: `## Module 1: Introduction to C++ and Program Structure

![Module 1: Introduction to C++ & Program Structure](/images/cpp/cpp-intro-structure.svg)

### How to Study These Notes
- **First reading**: Understand the meaning of each term instead of memorizing every line.
- **Second reading**: Write down core definitions and compare related ideas (\`while\` vs \`do-while\`, overloading vs overriding).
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
\`\`\`cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Hello, C++!";
    return 0;
}
\`\`\`

- \`#include <iostream>\`: Includes standard input/output stream tools.
- \`using namespace std;\`: Lets us write \`cout\` instead of \`std::cout\` (explicit \`std::\` is preferred in larger codebases).
- \`int main()\`: Starting entry point of a standard C++ program.
- \`cout\`: Sends formatted output to the console screen.
- \`return 0;\`: Signals successful execution to the operating system.

### 1.5 Comments & Tokens
\`\`\`cpp
// Single-line comment
/* Multi-line comment ignored by the compiler */
\`\`\`
**Tokens** are the smallest meaningful building blocks: **Keywords** (\`int\`, \`if\`, \`class\`, \`return\`), **Identifiers** (\`total\`, \`calculateSum\`), **Literals** (\`25\`, \`3.14\`, \`"Hello"\`), and **Operators**.

### 1.6 Naming Rules
- Can contain letters, digits, and underscores (\`_\`), and **cannot** start with a digit.
- Spaces and C++ keywords are not allowed.
- Identifiers are **case-sensitive** (\`total\` and \`Total\` are distinct).`,
            codeExample: {
              code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, C++!" << endl;\n    return 0;\n}',
              explanation: 'Minimal valid C++ program with header include, main() entry point, and cout stream output.',
              language: 'cpp'
            },
            quiz: {
              id: 'cpp-quiz-1',
              title: 'Introduction to C++ Quiz',
              questions: [
                {
                  question: 'Who developed the C++ programming language?',
                  options: ['Dennis Ritchie', 'Bjarne Stroustrup', 'Guido van Rossum', 'James Gosling'],
                  answer: 1,
                  explanation: 'Bjarne Stroustrup created C++ as an object-oriented extension of the C language.'
                },
                {
                  question: 'What role does `#include <iostream>` play in a C++ source file?',
                  options: [
                    'Allocates heap memory automatically',
                    'Includes standard input/output stream tools like cin and cout',
                    'Declares a class constructor',
                    'Stops compilation errors'
                  ],
                  answer: 1,
                  explanation: '#include <iostream> brings standard stream declarations (cin, cout, endl) into scope during preprocessing.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'cpp-mod-2',
        title: '2. Variables, Data Types, Constants & Operators',
        lessons: [
          {
            id: 'cpp-les-2',
            title: 'Types, Declaration, const, static_cast & Operator Precedence',
            slug: 'variables-datatypes-operators',
            readingTime: 9,
            markdownContent: `## Module 2: Variables, Data Types, Constants and Operators

![Module 2: Variables, Data Types, Constants & Operators](/images/cpp/cpp-variables-operators.svg)

### 2.1 Variables & Built-in Data Types
**Definition:** A variable is a named memory location that stores a typed value whose contents can change while a C++ program executes.

| Type | Purpose | Example |
| :--- | :--- | :--- |
| \`int\` | Whole numbers | \`int count = 10;\` |
| \`float\` | Decimal values (single precision) | \`float rate = 2.5f;\` |
| \`double\` | Decimal values (double precision) | \`double pi = 3.14159;\` |
| \`char\` | Single character | \`char section = 'B';\` |
| \`bool\` | Boolean \`true\` or \`false\` | \`bool active = true;\` |
| \`void\` | No value / empty return type | \`void display();\` |

### 2.2 Declaration, Initialization & Constants
\`\`\`cpp
int marks;              // declaration
marks = 85;             // assignment
int score = 90;         // declaration with initialization
auto total = 45;        // compiler deduces int

const double TAX_RATE = 0.18;
const int MAX_USERS = 100;
\`\`\`

### 2.3 Type Conversion (\`static_cast\`)
Type conversion converts values either implicitly or explicitly. Use \`static_cast<double>(a)\` to avoid integer truncation bugs:

\`\`\`cpp
int a = 5, b = 2;
double result1 = a / b;                        // 2.0 (integer division first)
double result2 = static_cast<double>(a) / b;   // 2.5
\`\`\`

### 2.4 Operators & Operator Precedence
- **Arithmetic**: \`+\`, \`-\`, \`*\`, \`/\`, \`%\` (integer remainder), \`++\`, \`--\`
- **Relational**: \`==\`, \`!=\`, \`>\`, \`<\`, \`>=\`, \`<=\` (evaluate to \`bool\`)
- **Logical**: \`&&\` (AND), \`||\` (OR), \`!\` (NOT)
- **Assignment & Ternary**: \`=\`, \`+=\`, \`-=\`, \`*=\`, \`/=\`, and \`condition ? val1 : val2\`

**Note:** Precedence governs evaluation order—\`2 + 3 * 4\` equals \`14\`, whereas \`(2 + 3) * 4\` equals \`20\`. Use parentheses whenever clarity matters.`,
            codeExample: {
              code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 5, b = 2;\n    cout << "Integer div: " << (a / b) << endl;\n    cout << "Float div: " << static_cast<double>(a) / b << endl;\n    return 0;\n}',
              explanation: 'Demonstrates integer division versus explicit static_cast<double>() division.',
              language: 'cpp'
            },
            quiz: {
              id: 'cpp-quiz-2',
              title: 'Data Types & Operators Quiz',
              questions: [
                {
                  question: 'What value does `double r = 5 / 2;` produce in C++?',
                  options: ['2.5', '2.0', '3.0', 'Compile error'],
                  answer: 1,
                  explanation: 'Both 5 and 2 are int, so integer division happens first (2) before assignment to double (2.0).'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'cpp-mod-3',
        title: '3. Input, Output & Decision-Making Statements',
        lessons: [
          {
            id: 'cpp-les-3',
            title: 'cout/cin, if-else Ladder, Nested if, switch & Conditional Operator',
            slug: 'io-and-decision-making',
            readingTime: 8,
            markdownContent: `## Module 3: Input, Output and Decision-Making Statements

![Module 3: Stream I/O (cout/cin) & Decision-Making](/images/cpp/cpp-io-decisions.svg)

### 3.1 Output (\`cout\`) & Input (\`cin\`)
**Definition:** \`cout\` sends formatted data to standard output using the insertion operator \`<<\`, while \`cin\` reads keyboard input using the extraction operator \`>>\`.

\`\`\`cpp
int number;
cout << "Enter a number: ";
cin >> number;
cout << "Next number: " << number + 1 << '\\n';
\`\`\`

### 3.2 \`if\`, \`if-else\`, and \`else-if\` Ladder
\`\`\`cpp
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
\`\`\`

### 3.3 Nested \`if\` & \`switch\` Statement
A **nested \`if\`** places a second condition inside an outer \`if\`/\`else\` block. A \`switch\` statement selects one branch matching an integral or enumeration value—use \`break;\` to stop fall-through:

\`\`\`cpp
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
\`\`\`

### 3.4 Conditional Operator (\`?:\`)
\`\`\`cpp
int a = 12, b = 8;
int larger = (a > b) ? a : b;
cout << larger;
\`\`\``,
            codeExample: {
              code: 'int a = 12, b = 8;\nint maxVal = (a > b) ? a : b;\ncout << "Larger: " << maxVal << endl;',
              explanation: 'Selects the maximum of two integers using the ternary conditional operator.',
              language: 'cpp'
            },
            quiz: {
              id: 'cpp-quiz-3',
              title: 'I/O & Decision Statements Quiz',
              questions: [
                {
                  question: 'Why is `break;` placed inside each `case` block of a `switch` statement?',
                  options: [
                    'To exit the entire program immediately',
                    'To prevent execution from falling through into subsequent cases',
                    'To convert integers to chars',
                    'To skip the default label even before matching'
                  ],
                  answer: 1,
                  explanation: 'Without break;, execution continues sequentially through the following case statements (fall-through).'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'cpp-mod-4',
        title: '4. Loops and Jump Statements',
        lessons: [
          {
            id: 'cpp-les-4',
            title: 'for, while, do-while, Nested Loops & Jump Statements',
            slug: 'loops-and-jump-statements',
            readingTime: 8,
            markdownContent: `## Module 4: Loops and Jump Statements

![Module 4: Loops & Jump Statements](/images/cpp/cpp-loops-jumps.svg)

### 4.1 \`for\`, \`while\`, and \`do-while\` Loops
**Definition:** A loop repeatedly executes a block of statements while a controlling condition permits continuation.

\`\`\`cpp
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
\`\`\`

### 4.2 Difference Between Loops

| Loop | Condition Checked | Minimum Executions |
| :--- | :--- | :--- |
| \`for\` | Before body | \`0\` |
| \`while\` | Before body | \`0\` |
| \`do-while\` | After body | \`1\` |

### 4.3 Nested Loops
\`\`\`cpp
for (int row = 1; row <= 3; row++) {
    for (int col = 1; col <= 3; col++) {
        cout << "* ";
    }
    cout << '\\n';
}
\`\`\`

### 4.4 Jump Statements & Common Loop Mistakes
- \`break\`: Immediately exits the nearest loop or \`switch\`.
- \`continue\`: Skips remaining statements in the current iteration and continues to the next iteration.
- \`return\`: Exits the current function and optionally returns a value.
- \`goto\`: Jumps to a labeled statement (avoid in clean structured C++).

**Warning:** Avoid forgetting to update loop counters (infinite loop), mixing up \`<\` and \`<=\` (off-by-one error), or placing a stray semicolon right after \`for (...);\`.`,
            codeExample: {
              code: 'for (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    if (i == 5) break;\n    cout << i << " ";\n}',
              explanation: 'Demonstrates skipping 3 with continue and stopping before 5 with break.',
              language: 'cpp'
            },
            quiz: {
              id: 'cpp-quiz-4',
              title: 'Loops & Jump Statements Quiz',
              questions: [
                {
                  question: 'Which C++ loop guarantees its body executes at least once even if the condition is initially false?',
                  options: ['for', 'while', 'do-while', 'range-for'],
                  answer: 2,
                  explanation: 'do-while evaluates its loop condition after executing the loop body.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'cpp-mod-5',
        title: '5. Functions and Parameter Passing',
        lessons: [
          {
            id: 'cpp-les-5',
            title: 'Prototypes, Call by Value vs Reference, Overloading & Recursion',
            slug: 'functions-and-parameters',
            readingTime: 9,
            markdownContent: `## Module 5: Functions and Parameter Passing

![Module 5: Functions, Overloading & Parameter Passing](/images/cpp/cpp-functions-passing.svg)

### 5.1 Function Declaration, Definition & Call
**Definition:** A function is a named block of code that performs a specific task, dividing large programs into smaller, testable, reusable units.

\`\`\`cpp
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
\`\`\`

### 5.2 Call by Value vs Call by Reference
- **Call by value**: Receives a copy; changes inside the function do **not** modify the caller's variable.
- **Call by reference** (\`int &x\`): Binds directly to the original variable so changes affect the caller.

\`\`\`cpp
void changeByValue(int x)  { x = 100; }   // caller unchanged
void changeByRef(int &x)   { x = 100; }   // caller becomes 100
\`\`\`

### 5.3 Default Arguments & Function Overloading
Function overloading lets multiple functions share the same name as long as their parameter lists differ (return type alone is insufficient).

\`\`\`cpp
int multiply(int a, int b = 2) { return a * b; }

int area(int side)              { return side * side; }
int area(int length, int width) { return length * width; }
\`\`\`

### 5.4 Recursion
A recursive function calls itself and requires a **base case** to terminate cleanly:

\`\`\`cpp
int factorial(int n) {
    if (n <= 1) return 1;            // base case
    return n * factorial(n - 1);     // recursive case
}
\`\`\``,
            codeExample: {
              code: 'void doubleInPlace(int& x) {\n    x *= 2;\n}\nint main() {\n    int val = 15;\n    doubleInPlace(val);\n    cout << val; // 30\n}',
              explanation: 'Modifies the caller variable directly using a C++ reference parameter.',
              language: 'cpp'
            },
            quiz: {
              id: 'cpp-quiz-5',
              title: 'Functions & Overloading Quiz',
              questions: [
                {
                  question: 'Can two C++ functions be overloaded if they differ ONLY in their return type?',
                  options: [
                    'Yes, always',
                    'No, parameter types or count must differ',
                    'Only for void functions',
                    'Only inside structs'
                  ],
                  answer: 1,
                  explanation: 'The compiler distinguishes overloaded functions by parameter list signatures, never return type alone.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'cpp-mod-6',
        title: '6. Arrays and Strings',
        lessons: [
          {
            id: 'cpp-les-6',
            title: '1D & 2D Arrays, C-Strings (\\0), std::string & Bounds Safety',
            slug: 'arrays-and-strings',
            readingTime: 9,
            markdownContent: `## Module 6: Arrays and Strings

![Module 6: Arrays & Strings in C++](/images/cpp/cpp-arrays-strings.svg)

### 6.1 1D Arrays & Traversal
**Definition:** An array stores multiple elements of the same type in contiguous memory locations, indexed starting from \`0\`.

\`\`\`cpp
int values[5] = {2, 4, 6, 8, 10};
int sum = 0;
for (int i = 0; i < 5; i++) {
    sum += values[i];
}
cout << "Sum = " << sum;
\`\`\`

### 6.2 Two-Dimensional Arrays
\`\`\`cpp
int matrix[2][3] = {
    {1, 2, 3},
    {4, 5, 6}
};
cout << matrix[1][2]; // 6
\`\`\`

### 6.3 C-Style Strings vs \`std::string\`
A C-style string is a character array ending with \`'\\0'\`. Modern C++ prefers \`std::string\` from \`<string>\` with \`getline(cin, name)\` for safer text handling.

\`\`\`cpp
#include <iostream>
#include <string>
using namespace std;

string text = "Programming";
cout << text.length();       // 11
cout << text.substr(0, 7);   // Programm
\`\`\`

- Common operations: \`length()\`/\`size()\`, \`empty()\`, \`at(index)\` (bounds checked), \`append()\`, \`find()\`, \`substr()\`.

**Warning:** Never index outside valid array bounds (\`0\` to \`size - 1\`); out-of-range access on built-in arrays triggers undefined behaviour.`,
            codeExample: {
              code: 'string s = "Virelith C++";\ncout << "Len: " << s.length() << " | Slice: " << s.substr(0, 8) << endl;',
              explanation: 'Inspects length and extracts a substring cleanly with std::string.',
              language: 'cpp'
            },
            quiz: {
              id: 'cpp-quiz-6',
              title: 'Arrays & Strings Quiz',
              questions: [
                {
                  question: 'Which `std::string` method accesses a character with runtime bounds checking?',
                  options: ['str[i]', 'str.at(i)', 'str.find(i)', 'str.empty()'],
                  answer: 1,
                  explanation: 'at(index) validates bounds and throws std::out_of_range if invalid.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'cpp-mod-7',
        title: '7. Pointers, References & Dynamic Memory',
        lessons: [
          {
            id: 'cpp-les-7',
            title: 'Pointers, nullptr, References, new/delete & Memory Pitfalls',
            slug: 'pointers-and-memory',
            readingTime: 10,
            markdownContent: `## Module 7: Pointers, References and Dynamic Memory

![C++ Pointers, Memory Addresses & Dereferencing](/images/cpp/cpp-pointers-memory.svg)

### 7.1 Pointer & \`nullptr\`
**Definition:** A pointer stores the memory address of another object; the address-of operator \`&\` retrieves an address, \`*\` dereferences it, and \`nullptr\` marks an empty pointer.

\`\`\`cpp
int number = 25;
int* ptr = &number;
cout << *ptr << '\\n';      // 25

int* empty = nullptr;
if (empty == nullptr) {
    cout << "Pointer is empty";
}
\`\`\`

### 7.2 Pointer-Array Relationship & References
An array name decays to a pointer to its first element. A **reference** (\`int&\`) is a permanent alias that must be initialized when declared:

\`\`\`cpp
int data[3] = {10, 20, 30};
int* p = data;
cout << *(p + 1); // 20

int value = 50;
int& ref = value;
ref = 75;         // updates value to 75
\`\`\`

### 7.3 Dynamic Memory (\`new\` / \`delete\`) & Common Pitfalls
\`\`\`cpp
int* p = new int(42);
delete p;
p = nullptr;

int* values = new int[3]{10, 20, 30};
delete[] values;
values = nullptr;
\`\`\`

- **Wild pointer**: Uninitialized pointer.
- **Dangling pointer**: Points to memory whose lifetime has already ended.
- **Memory leak**: Dynamically allocated heap memory never released.
- **Double delete**: Deleting the same allocation twice (undefined behaviour).`,
            codeExample: {
              code: 'int* p = new int(42);\ncout << "Heap val: " << *p << endl;\ndelete p;\np = nullptr;',
              explanation: 'Allocates an integer on the heap, dereferences it, frees it, and resets to nullptr.',
              language: 'cpp'
            },
            quiz: {
              id: 'cpp-quiz-7',
              title: 'Pointers, References & Memory Quiz',
              questions: [
                {
                  question: 'Which operator correctly deallocates a dynamic array created with `new int[5]`?',
                  options: ['delete arr;', 'delete[] arr;', 'free(arr);', 'remove arr;'],
                  answer: 1,
                  explanation: 'Array allocations via new[] must always be paired with delete[].'
                }
              ]
            },
            codingChallenge: {
              id: 'cpp-challenge-1',
              title: 'Dereference Pointer',
              description: 'Assign the dereferenced value of pointer "ptr" to variable "val" and return it.',
              starterCode: 'int get_val(int* ptr) {\n    int val = 0;\n    // Dereference ptr here\n    return val;\n}',
              expectedOutput: '10',
              hints: ['Use *ptr to dereference', 'Assign *ptr to val'],
              solution: 'int get_val(int* ptr) {\n    int val = *ptr;\n    return val;\n}',
              difficulty: 'easy'
            }
          }
        ]
      },
      {
        id: 'cpp-mod-8',
        title: '8. Object-Oriented Programming Fundamentals',
        lessons: [
          {
            id: 'cpp-les-8',
            title: 'Classes, Objects, Access Specifiers, Encapsulation & 4 Pillars',
            slug: 'oop-fundamentals',
            readingTime: 9,
            markdownContent: `## Module 8: Object-Oriented Programming Fundamentals

![Module 8: Object-Oriented Programming Fundamentals](/images/cpp/cpp-oop-pillars.svg)

### 8.1 Class, Object & Access Specifiers
**Definition:** A class is a user-defined blueprint describing data members and member functions, and an object is a concrete instance of that class. Class members default to \`private\`; \`struct\` members default to \`public\`.

- \`public\`: Accessible anywhere the object is visible.
- \`private\`: Accessible only inside class member functions and friends.
- \`protected\`: Accessible to the class, friends, and derived classes.

### 8.2 Encapsulation & Abstraction Example
\`\`\`cpp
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
\`\`\`

### 8.3 OOP’s Four Core Pillars
1. **Encapsulation**: Bundling data and related methods with controlled access.
2. **Abstraction**: Exposing essential operations while hiding internal details.
3. **Inheritance**: Creating derived classes based on existing base classes.
4. **Polymorphism**: Allowing one interface or function name to exhibit multiple behaviors.`,
            codeExample: {
              code: 'class Student {\npublic:\n    string name;\n    int age;\n    void display() { cout << name << " (" << age << ")"; }\n};',
              explanation: 'Defines a Student class with public attributes and display method.',
              language: 'cpp'
            },
            quiz: {
              id: 'cpp-quiz-8',
              title: 'C++ OOP Fundamentals Quiz',
              questions: [
                {
                  question: 'What is the default access specifier for members of a C++ `class` vs a `struct`?',
                  options: [
                    'Both default to public',
                    'class defaults to private; struct defaults to public',
                    'class defaults to public; struct defaults to private',
                    'Both default to protected'
                  ],
                  answer: 1,
                  explanation: 'In C++, class members are private by default whereas struct members are public by default.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'cpp-mod-9',
        title: '9. Constructors, Destructors & Operator Overloading',
        lessons: [
          {
            id: 'cpp-les-9',
            title: 'Constructor Types, Initializer Lists, Destructors & Operator Overloading',
            slug: 'constructors-destructors-overloading',
            readingTime: 9,
            markdownContent: `## Module 9: Constructors, Destructors and Operator Overloading

![Module 9: Constructors, Destructors & Operator Overloading](/images/cpp/cpp-constructors-overloading.svg)

### 9.1 Constructors & Member Initializer Lists
**Definition:** A constructor is a special member function sharing the class name (with no return type) that automatically initializes objects upon creation; member initializer lists initialize fields before the constructor body runs.

\`\`\`cpp
class Student {
public:
    string name;
    int age;

    Student() : name("Unknown"), age(0) {}                          // Default
    Student(string n, int a) : name(n), age(a) {}                   // Parameterized
    Student(const Student& o) : name(o.name), age(o.age) {}         // Copy
};
\`\`\`

### 9.2 Destructor (\`~ClassName\`)
A destructor runs automatically when an object's lifetime ends, takes no parameters, cannot be overloaded, and releases owned resources.

\`\`\`cpp
class Demo {
public:
    Demo()  { cout << "Object created\\n"; }
    ~Demo() { cout << "Object destroyed\\n"; }
};
\`\`\`

### 9.3 Operator Overloading
Operator overloading gives an operator intuitive meaning for user-defined types without altering precedence or operand count:

\`\`\`cpp
class Point {
public:
    int x, y;
    Point(int a, int b) : x(a), y(b) {}

    Point operator+(const Point& other) const {
        return Point(x + other.x, y + other.y);
    }
};
\`\`\``,
            codeExample: {
              code: 'struct Point {\n    int x, y;\n    Point(int a, int b) : x(a), y(b) {}\n    Point operator+(const Point& o) const { return Point(x + o.x, y + o.y); }\n};',
              explanation: 'Uses a member initializer list and overloads operator+ for Point objects.',
              language: 'cpp'
            },
            quiz: {
              id: 'cpp-quiz-9',
              title: 'Constructors & Overloading Quiz',
              questions: [
                {
                  question: 'Which statement about C++ destructors is TRUE?',
                  options: [
                    'A class can overload multiple destructors',
                    'A destructor takes no parameters, has no return type, and begins with ~',
                    'Destructors run before constructors',
                    'Destructors return bool'
                  ],
                  answer: 1,
                  explanation: 'Destructors (~ClassName) take no arguments, return nothing, and cannot be overloaded.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'cpp-mod-10',
        title: '10. Inheritance',
        lessons: [
          {
            id: 'cpp-les-10',
            title: 'Inheritance Types, Access Modes, Construction Order & Ambiguity',
            slug: 'cpp-inheritance',
            readingTime: 9,
            markdownContent: `## Module 10: Inheritance

![Module 10: Inheritance & Access Modes](/images/cpp/cpp-inheritance.svg)

### 10.1 Meaning & Syntax of Inheritance
**Definition:** Inheritance lets a derived class reuse and extend members of an existing base class, modeling an *is-a* relationship.

\`\`\`cpp
class Animal {
public:
    void eat() { cout << "Eating\\n"; }
};

class Dog : public Animal {
public:
    void bark() { cout << "Barking\\n"; }
};
\`\`\`

### 10.2 Types of Inheritance
- **Single**: One derived class inherits from one base class.
- **Multilevel**: Derived class acts as base for another class (\`A -> B -> C\`).
- **Multiple**: Derived class inherits from more than one base class.
- **Hierarchical**: Multiple derived classes share one base class.
- **Hybrid**: Combination of two or more inheritance patterns.

### 10.3 Inheritance Access Modes

| Inheritance Mode | Base \`public\` Becomes | Base \`protected\` Becomes |
| :--- | :--- | :--- |
| \`public\` | \`public\` | \`protected\` |
| \`protected\` | \`protected\` | \`protected\` |
| \`private\` | \`private\` | \`private\` |

### 10.4 Constructor/Destructor Order & Ambiguity
Base-class constructors run **before** derived constructors; derived destructors run **before** base destructors. In multiple inheritance, resolve identical member names using scope resolution (\`Base1::func()\`).`,
            codeExample: {
              code: 'class Base { public: Base() { cout << "1.Base "; } };\nclass Derived : public Base { public: Derived() { cout << "2.Derived"; } };',
              explanation: 'Illustrates base-first constructor execution order.',
              language: 'cpp'
            },
            quiz: {
              id: 'cpp-quiz-10',
              title: 'Inheritance Quiz',
              questions: [
                {
                  question: 'When an object of a derived class is destroyed, in what order do destructors run?',
                  options: [
                    'Base destructor first, then Derived destructor',
                    'Derived destructor first, then Base destructor',
                    'Random order',
                    'Only the Base destructor runs'
                  ],
                  answer: 1,
                  explanation: 'Destruction unwinds in reverse order of construction: Derived destructor executes before Base destructor.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'cpp-mod-11',
        title: '11. Polymorphism and Virtual Functions',
        lessons: [
          {
            id: 'cpp-les-11',
            title: 'Compile-Time vs Run-Time Polymorphism, virtual, override & Abstract Classes',
            slug: 'polymorphism-virtual-functions',
            readingTime: 9,
            markdownContent: `## Module 11: Polymorphism and Virtual Functions

![Module 11: Polymorphism & Virtual Functions](/images/cpp/cpp-polymorphism-virtual.svg)

### 11.1 Compile-Time vs Run-Time Polymorphism
**Definition:** Polymorphism means *many forms*—one interface or name exhibiting different behavior either at compile time (function/operator overloading, templates) or at run time (virtual function dispatch).

\`\`\`cpp
class Animal {
public:
    virtual void sound() { cout << "Some sound\\n"; }
    virtual ~Animal() = default;
};

class Dog : public Animal {
public:
    void sound() override { cout << "Bark\\n"; }
};

int main() {
    Dog dog;
    Animal& ref = dog;
    ref.sound(); // Outputs: Bark
}
\`\`\`

### 11.2 Pure Virtual Functions & Abstract Classes
A pure virtual function (\`= 0\`) forces derived classes to provide concrete implementations; any class containing one is **abstract** and cannot be instantiated directly.

\`\`\`cpp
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
\`\`\`

### 11.3 Overloading vs Overriding

| Overloading | Overriding |
| :--- | :--- |
| Same name, different parameter lists | Derived class redefines a base virtual function |
| Resolved at compile time | Supports run-time dynamic dispatch |
| Same scope or across scopes | Requires inheritance hierarchy |`,
            codeExample: {
              code: 'class Shape { public: virtual double area() const = 0; virtual ~Shape() = default; };\nclass Square : public Shape {\n    double s;\npublic:\n    Square(double side) : s(side) {}\n    double area() const override { return s * s; }\n};',
              explanation: 'Implements an abstract Shape interface overridden cleanly with override.',
              language: 'cpp'
            },
            quiz: {
              id: 'cpp-quiz-11',
              title: 'Polymorphism & Virtual Functions Quiz',
              questions: [
                {
                  question: 'What syntax declares a pure virtual function making a C++ class abstract?',
                  options: ['virtual void f() abstract;', 'virtual void f() = 0;', 'pure virtual void f();', 'override void f() = null;'],
                  answer: 1,
                  explanation: 'Appending = 0 to a virtual member function declaration makes it pure virtual.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'cpp-mod-12',
        title: '12. File Handling & Exception Handling',
        lessons: [
          {
            id: 'cpp-les-12',
            title: 'ifstream/ofstream/fstream Modes, try/throw/catch & RAII Practices',
            slug: 'file-and-exception-handling',
            readingTime: 9,
            markdownContent: `## Module 12: File Handling and Exception Handling

![Module 12: File Handling (<fstream>) & Exception Handling](/images/cpp/cpp-files-exceptions.svg)

### 12.1 File Streams & Open Modes (\`<fstream>\`)
**Definition:** The \`<fstream>\` header provides \`ifstream\` (reading), \`ofstream\` (writing), and \`fstream\` (both) to persist data to disk files.

\`\`\`cpp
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
    cout << line << '\\n';
}
\`\`\`

- **Open modes**: \`ios::in\` (read), \`ios::out\` (write), \`ios::app\` (append), \`ios::ate\` (open at end), \`ios::trunc\` (clear existing), \`ios::binary\` (binary mode).

### 12.2 Exception Handling (\`try\`, \`throw\`, \`catch\`)
**Definition:** Exception handling intercepts unexpected runtime conditions cleanly via \`try\` (monitored code), \`throw\` (signals an exception), and \`catch\` (handles matching exception objects).

\`\`\`cpp
try {
    int age = -2;
    if (age < 0) {
        throw invalid_argument("Age cannot be negative");
    }
} catch (const exception& e) {
    cout << e.what();
}
\`\`\`

**Note:** Always check \`file.is_open()\`, rely on RAII scope cleanup, and catch standard exceptions by \`const reference\` (\`const exception& e\`) to avoid object slicing.`,
            codeExample: {
              code: 'try {\n    throw runtime_error("Sample error caught cleanly");\n} catch (const exception& e) {\n    cout << "Handled: " << e.what() << endl;\n}',
              explanation: 'Throws and catches a standard exception by const reference.',
              language: 'cpp'
            },
            quiz: {
              id: 'cpp-quiz-12',
              title: 'File & Exception Handling Quiz',
              questions: [
                {
                  question: 'Which open mode appends new output to the end of an existing C++ file?',
                  options: ['ios::trunc', 'ios::in', 'ios::app', 'ios::out'],
                  answer: 2,
                  explanation: 'ios::app opens the stream and seeks to the end before every write.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'cpp-mod-13',
        title: '13. Templates & Standard Template Library (STL)',
        lessons: [
          {
            id: 'cpp-les-13',
            title: 'Function & Class Templates, STL Containers, Iterators & sort()',
            slug: 'templates-and-stl',
            readingTime: 10,
            markdownContent: `## Module 13: Templates and Standard Template Library (STL)

![Module 13: Templates & Standard Template Library (STL)](/images/cpp/cpp-templates-stl.svg)

### 13.1 Function & Class Templates
**Definition:** Templates enable generic programming so functions and classes operate safely across arbitrary data types without duplicating code.

\`\`\`cpp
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
\`\`\`

### 13.2 Common STL Containers

| Container | Use |
| :--- | :--- |
| \`vector\` / \`array\` | Resizable dynamic sequence / fixed-size sequence |
| \`list\` / \`deque\` | Doubly linked list / double-ended queue |
| \`stack\` / \`queue\` | LIFO adaptor / FIFO adaptor |
| \`priority_queue\` | Highest-priority element served first |
| \`set\` | Stores unique sorted keys |
| \`map\` / \`unordered_map\` | Sorted key-value pairs vs hash-based key-value lookup |

### 13.3 Iterators & Algorithms
Iterators traverse container elements between \`begin()\` (first element) and \`end()\` (one past last element), powering \`<algorithm>\` utilities like \`sort()\`:

\`\`\`cpp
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
\`\`\``,
            codeExample: {
              code: 'vector<int> nums = {30, 10, 20};\nsort(nums.begin(), nums.end());\nfor (int x : nums) cout << x << " ";',
              explanation: 'Sorts an STL vector in place using begin()/end() iterators.',
              language: 'cpp'
            },
            quiz: {
              id: 'cpp-quiz-13',
              title: 'Templates & STL Quiz',
              questions: [
                {
                  question: 'Which STL container stores key-value pairs using hashing without maintaining sorted key order?',
                  options: ['std::map', 'std::set', 'std::unordered_map', 'std::vector'],
                  answer: 2,
                  explanation: 'std::unordered_map uses hash buckets for average O(1) lookup without sorting keys.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'cpp-mod-14',
        title: '14. Important Exam Questions & Quick Revision',
        lessons: [
          {
            id: 'cpp-les-14',
            title: 'Exam Q&A Bank, Programming Checklist & Quick Revision Sheet',
            slug: 'cpp-exam-revision',
            readingTime: 10,
            markdownContent: `## Module 14: Important Exam Questions and Quick Revision

![Module 14: C++ Exam Preparation & Quick Revision](/images/cpp/cpp-exam-revision.svg)

### A. Very Short & Medium Exam Checklist
1. **What is C++ & who created it?** Compiled procedural + OOP language created by Bjarne Stroustrup.
2. **Declaration vs Initialization**: Declaration announces type & name; initialization gives an initial value.
3. **Call by value vs reference**: Value passes a copy; reference (\`&\`) aliases the caller variable.
4. **Loop comparisons**: \`for\` & \`while\` are entry-controlled (min 0 runs); \`do-while\` is exit-controlled (min 1 run).
5. **Overloading vs Overriding**: Overloading = compile-time same name + different params; Overriding = runtime derived virtual method.
6. **C-string vs \`std::string\`**: Null-terminated \`char[]\` vs bounds-safe dynamic \`std::string\`.

### B. Important Programming Questions to Practice
- Add/subtract/multiply/divide two numbers; check even/odd, leap year, largest of 3.
- Factorial (loop + recursion), prime check, Fibonacci series, number palindrome.
- Array sum/average/min/max/sort; vowel count in a string.
- \`Student\` and \`BankAccount\` classes; constructor overloading; single/multilevel inheritance.
- Runtime polymorphism with \`virtual\` functions, file read/write with \`<fstream>\`, and STL \`vector\` sorting.

### C. Quick Revision Sheet

| Concept | Remember |
| :--- | :--- |
| **Class / Object** | Blueprint defining data/behaviour vs concrete instance |
| **Encapsulation** | Bundle data + methods and restrict direct member access |
| **Abstraction** | Expose essential interface while hiding internal details |
| **Inheritance** | Build derived classes reusing base classes |
| **Polymorphism** | One interface expressing multiple runtime or compile-time forms |
| **Constructor / Destructor** | Initializes object vs runs cleanup with \`~\` on destruction |
| **Pointer / Reference** | Stores address (\`*\`, \`&\`, \`nullptr\`) vs permanent alias |
| **Virtual Function** | Enables dynamic run-time dispatch through base pointer/reference |
| **Template & STL** | Generic type-independent code + reusable containers, algorithms, iterators |

### D. Last-Minute Exam Tips
- Write the **definition first** followed by a **short valid C++ example**.
- Use small **comparison tables** for differentiation questions.
- Always include required headers (\`#include <iostream>\`, \`<fstream>\`, \`<vector>\`) and \`int main()\` in full program answers.`,
            codeExample: {
              code: '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<int> v = {4, 1, 3, 2};\n    sort(v.begin(), v.end());\n    for (int x : v) cout << x << " ";\n}',
              explanation: 'Complete STL sorting revision snippet ready for practical exams.',
              language: 'cpp'
            },
            quiz: {
              id: 'cpp-quiz-14',
              title: 'C++ Final Revision Quiz',
              questions: [
                {
                  question: 'Which pair correctly summarizes Encapsulation vs Abstraction?',
                  options: [
                    'Encapsulation deletes private members; Abstraction creates pointers',
                    'Encapsulation bundles data and methods with access control; Abstraction exposes essential operations while hiding details',
                    'Both mean single inheritance',
                    'Both require STL vectors'
                  ],
                  answer: 1,
                  explanation: 'Encapsulation protects internal state via access specifiers while abstraction presents a clean high-level interface.'
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'a0e0a0e0-0000-0000-0000-000000000008',
    title: 'Blockchain Technology',
    slug: 'blockchain',
    description: 'Master blockchain fundamentals, cryptography, consensus, Bitcoin, Ethereum, Solidity smart contracts, DApps, tokens, security, and Hyperledger Fabric.',
    thumbnail: 'Blockchain',
    difficulty: 'intermediate',
    estimatedHours: 24,
    status: 'published',
    projects: [
      {
        id: 'bc-proj-1',
        title: 'Simple Blockchain Simulator',
        description: 'Implement blocks, cryptographic hashes, previous-hash linking, and chain validation logic.',
        difficulty: 'easy',
        githubUrl: 'https://github.com/virelith/blockchain-simulator'
      },
      {
        id: 'bc-proj-2',
        title: 'Certificate Verification System',
        description: 'Build an issuer registry, unique certificate ID mapping, and public verification lookup.',
        difficulty: 'easy',
        githubUrl: 'https://github.com/virelith/blockchain-cert-verify'
      },
      {
        id: 'bc-proj-3',
        title: 'Voting Prototype',
        description: 'Create a smart contract supporting candidates, voter eligibility checks, vote recording, and documented security limitations.',
        difficulty: 'medium',
        githubUrl: 'https://github.com/virelith/blockchain-voting'
      },
      {
        id: 'bc-proj-4',
        title: 'Supply-Chain Tracker',
        description: 'Track product IDs, shipping event histories, and role-based authorized participants on-chain.',
        difficulty: 'medium',
        githubUrl: 'https://github.com/virelith/blockchain-supply-chain'
      },
      {
        id: 'bc-proj-5',
        title: 'NFT Prototype (ERC-721)',
        description: 'Deploy an ERC-721 contract with minting and metadata URI support on an Ethereum test network.',
        difficulty: 'medium',
        githubUrl: 'https://github.com/virelith/blockchain-nft'
      },
      {
        id: 'bc-proj-6',
        title: 'DApp Dashboard',
        description: 'Connect a frontend interface to a wallet, perform contract state reads, and submit test transactions.',
        difficulty: 'medium',
        githubUrl: 'https://github.com/virelith/blockchain-dapp-dashboard'
      },
      {
        id: 'bc-proj-7',
        title: 'Token Prototype (ERC-20)',
        description: 'Write an ERC-20 fungible token smart contract accompanied by automated unit tests.',
        difficulty: 'medium',
        githubUrl: 'https://github.com/virelith/blockchain-token'
      },
      {
        id: 'bc-proj-8',
        title: 'Enterprise Ledger Demo',
        description: 'Design a permissioned Hyperledger Fabric network with organizations, roles, channels, and shared records.',
        difficulty: 'hard',
        githubUrl: 'https://github.com/virelith/blockchain-enterprise-ledger'
      }
    ],
    modules: [
      {
        id: 'bc-mod-1',
        title: '1. Course Overview & Blockchain Fundamentals',
        lessons: [
          {
            id: 'bc-les-1',
            title: 'Course Overview, Objectives & Study Method',
            slug: 'course-overview',
            readingTime: 5,
            markdownContent: `## Blockchain Technology — Complete Course Guide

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

> **Safety Note:** This course is educational. Blockchain transactions, wallets, smart contracts, and digital assets carry technical, financial, and legal risks. Practice with local environments or test networks, protect recovery phrases, and do not deploy unreviewed contracts with real funds.`,
            quiz: {
              id: 'bc-quiz-1',
              title: 'Course Overview Quiz',
              questions: [
                {
                  question: 'Where should you practice deploying and testing smart contracts during this course?',
                  options: [
                    'Directly on Ethereum mainnet with real funds',
                    'On local development environments and test networks using test assets',
                    'By sharing your private recovery phrase with online tools',
                    'Without compiling or writing unit tests'
                  ],
                  answer: 1,
                  explanation: 'Always practice on local environments (like Hardhat) or testnets using test assets, and never expose recovery phrases or deploy unreviewed contracts with real funds.'
                },
                {
                  question: 'What is the primary outcome of completing the Blockchain Technology course?',
                  options: [
                    'Conceptual understanding plus a tested introductory DApp prototype',
                    'Mining Bitcoin profitably on a laptop',
                    'Replacing all SQL databases with public blockchains',
                    'Memorizing hexadecimal addresses'
                  ],
                  answer: 0,
                  explanation: 'The course combines conceptual mastery across 12 core modules with a tested introductory DApp prototype.'
                }
              ]
            }
          },
          {
            id: 'bc-les-2',
            title: 'Blockchain Fundamentals',
            slug: 'blockchain-fundamentals',
            readingTime: 8,
            markdownContent: `## 1. Blockchain Fundamentals

![Blockchain Fundamentals: Chained Blocks & Distributed Ledger](/images/blockchain/blockchain-fundamentals.jpg)

### Blockchain
Blockchain is a shared digital ledger where records are grouped into blocks and linked using cryptographic references. Network participants use agreed rules to validate and record information. Instead of depending on one central database administrator, the system can distribute verification and record keeping among participants.

### Distributed Ledger Technology (DLT)
DLT is a broader category of systems that maintain records across multiple participants or computers. Blockchain is one kind of DLT, but not every distributed ledger uses blocks linked in a chain.

### Decentralization
Decentralization means distributing control, decision-making, or infrastructure among multiple participants. It can reduce reliance on a single organization, although real systems may still have centralized elements.

### Transaction
A transaction is a digitally submitted instruction or record. It might transfer digital assets, update contract state, or record an event. Transactions are checked against the network's rules before they are accepted.

### Block
A block is a structure that groups transactions or data with metadata. In many blockchains, it includes a reference to the previous block, a timestamp, and other protocol-specific information.

### Genesis Block
The genesis block is the first block in a blockchain. It establishes the starting point of the chain and typically has no ordinary previous-block reference.

### Immutability
Immutability describes how accepted records are difficult to alter without detection or without meeting the system's consensus and governance rules. It is not a promise that records can never be changed.

### Transparency
Transparency means participants can inspect or verify some records or operations. The level of visibility depends on whether the blockchain is public or permissioned and how data is designed.

### Traceability
Traceability means following the history of records, transactions, or assets through the system. It can help audits and provenance checks, but the truth of information entered initially still matters.

### Module Example & Summary
**Example:** A product's shipping events can be recorded by multiple authorized participants. The ledger can help show the history of submitted events, but it cannot automatically prove that every submitted event was truthful.`,
            codeExample: {
              code: `// Simple Genesis & Linked Block Simulation
const genesisBlock = {
  index: 0,
  timestamp: "2026-01-01T00:00:00Z",
  transactions: ["Genesis Record"],
  previousHash: "0000"
};

const block1 = {
  index: 1,
  timestamp: "2026-01-01T00:05:00Z",
  transactions: ["Shipped: Warehouse A -> Port B"],
  previousHash: "hash_of_block_0"
};

console.log("Chain length:", 2);
console.log("Genesis previousHash:", genesisBlock.previousHash);
console.log("Block 1 event:", block1.transactions[0]);`,
              explanation: 'Models a genesis block and a subsequent block linked via a previousHash reference.',
              language: 'javascript'
            },
            quiz: {
              id: 'bc-quiz-2',
              title: 'Blockchain Fundamentals Quiz',
              questions: [
                {
                  question: 'How does Distributed Ledger Technology (DLT) relate to Blockchain?',
                  options: [
                    'Every DLT must use blocks linked in a chain',
                    'DLT is a broader category, and blockchain is one kind of DLT',
                    'Blockchain and DLT are completely unrelated technologies',
                    'DLT requires a single central database administrator'
                  ],
                  answer: 1,
                  explanation: 'DLT is the broader category of systems maintaining records across multiple participants; blockchain is one kind of DLT.'
                },
                {
                  question: 'What is the Genesis Block?',
                  options: [
                    'The final block created during a hard fork',
                    'A block containing only smart contract bytecode',
                    'The first block in a blockchain with no ordinary previous-block reference',
                    'A backup copy stored on a light client'
                  ],
                  answer: 2,
                  explanation: 'The genesis block establishes the starting point of the chain and typically has no ordinary previous-block reference.'
                },
                {
                  question: 'What is an important limitation of traceability in a supply-chain ledger?',
                  options: [
                    'Records cannot be queried in chronological order',
                    'The ledger cannot automatically prove that initially entered data was truthful',
                    'Blocks cannot store timestamps',
                    'Transactions do not follow network rules'
                  ],
                  answer: 1,
                  explanation: 'Traceability tracks the history of submitted events, but the truth of information entered initially still matters ("garbage in, garbage out").'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'bc-mod-2',
        title: '2. Blockchain Architecture',
        lessons: [
          {
            id: 'bc-les-3',
            title: 'Block Structure, Nodes & P2P Networks',
            slug: 'blockchain-architecture',
            readingTime: 8,
            markdownContent: `## 2. Blockchain Architecture

![Blockchain Architecture: Block Structure & P2P Nodes](/images/blockchain/blockchain-architecture.jpg)

### Block Header
A block header is metadata associated with a block. Depending on the blockchain, it may include the previous block hash, timestamp, Merkle root, and consensus-specific fields.

### Block Body
The block body contains the transactions or data included in the block.

### Hash
A hash is a fixed-size output created from input data by a hash function. It can act as a digital fingerprint for detecting changes.

### Previous Hash
A previous-hash reference links a block to an earlier block. If the referenced block's content changes, the hash may no longer match the stored reference.

### Node
A node is a computer or software participant that connects to a blockchain network, receives information, and performs tasks such as storing or checking data.

### Full Node
A full node independently checks blockchain data according to the network's rules. It can help a user avoid relying solely on another party's view of the ledger.

### Light Client
A light client uses less data and may rely on proofs or other infrastructure to check selected information instead of downloading and verifying everything.

### Peer-to-Peer Network
A P2P network allows connected participants to communicate directly with peers. Blockchain networks use peer communication to distribute transactions and blocks.

### Distributed Ledger
A distributed ledger is a shared record replicated or maintained across multiple participants. Participants may have different roles and permissions.

### Module Summary
A blockchain network generally includes users, wallets, nodes, transactions, block producers or validators, and a protocol defining how participants interact.`,
            codeExample: {
              code: `// Block Header vs Block Body & Chain Integrity Check
function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}

const block0 = { header: { prevHash: "00000000", ts: 1000 }, body: ["Alice->Bob: 5"] };
const hash0 = simpleHash(JSON.stringify(block0));
const block1 = { header: { prevHash: hash0, ts: 1060 }, body: ["Bob->Cara: 2"] };

console.log("Block 0 Hash:", hash0);
console.log("Block 1 prevHash matches Block 0?", block1.header.prevHash === hash0);`,
              explanation: 'Demonstrates separating a block into header and body and verifying the previous-hash link.',
              language: 'javascript'
            },
            quiz: {
              id: 'bc-quiz-3',
              title: 'Blockchain Architecture Quiz',
              questions: [
                {
                  question: 'Which part of a block contains the actual list of transactions?',
                  options: ['Block Header', 'Block Body', 'Previous Hash', 'Light Client'],
                  answer: 1,
                  explanation: 'The block body holds the transactions or data, while the block header holds metadata like timestamp, Merkle root, and previous block hash.'
                },
                {
                  question: 'What distinguishes a Full Node from a Light Client?',
                  options: [
                    'A full node independently verifies all blockchain data against network rules, whereas a light client uses less data and relies on proofs or other nodes',
                    'A light client creates new blocks while a full node only holds wallets',
                    'A full node cannot connect to a P2P network',
                    'There is no difference between them'
                  ],
                  answer: 0,
                  explanation: 'Full nodes independently validate blockchain data without trusting another party, while light clients verify selected info using minimal data.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'bc-mod-3',
        title: '3. Cryptography',
        lessons: [
          {
            id: 'bc-les-4',
            title: 'Hashes, Keys, Signatures & Merkle Trees',
            slug: 'cryptography',
            readingTime: 9,
            markdownContent: `## 3. Cryptography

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
**Example:** If a document is hashed before and after an edit, different hashes can indicate that the contents changed. A hash alone does not reveal the document or prove who created it.`,
            codeExample: {
              code: `// Merkle Tree Root & Tamper Detection Demo
function hashPair(a, b) {
  let h = 0;
  const s = a + "|" + b;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) - h + s.charCodeAt(i)) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

const txHashes = ["tx1", "tx2", "tx3", "tx4"].map(tx => hashPair(tx, ""));
const branchA = hashPair(txHashes[0], txHashes[1]);
const branchB = hashPair(txHashes[2], txHashes[3]);
const merkleRoot = hashPair(branchA, branchB);

console.log("Leaf hashes:", txHashes);
console.log("Merkle Root:", merkleRoot);`,
              explanation: 'Combines transaction leaf hashes pairwise into branches and a single Merkle root.',
              language: 'javascript'
            },
            quiz: {
              id: 'bc-quiz-4',
              title: 'Cryptography Quiz',
              questions: [
                {
                  question: 'How does hashing differ from encryption?',
                  options: [
                    'Hashing is two-way and allows authorized decryption; encryption is one-way',
                    'Hashing produces a fixed-length digest to detect changes without recovering the input, whereas encryption protects data so authorized keyholders can recover it',
                    'They are identical operations in SHA-256',
                    'Encryption does not use keys'
                  ],
                  answer: 1,
                  explanation: 'Hashing maps input to a fixed-length fingerprint (one-way), while encryption transforms data using keys to allow authorized recovery.'
                },
                {
                  question: 'What does a digital signature allow a verifier to confirm?',
                  options: [
                    'The transaction fee paid to miners',
                    'That the message was signed by the corresponding private key and has not been altered',
                    'The identity of every node in the P2P network',
                    'That the sender encrypted their public key'
                  ],
                  answer: 1,
                  explanation: 'Using the sender’s public key, anyone can verify that a digital signature matches the corresponding private key and that the signed data was not modified.'
                },
                {
                  question: 'What is the purpose of a Merkle Tree in a block?',
                  options: [
                    'To encrypt private keys inside the block header',
                    'To summarize all data hashes into a single root hash and support efficient inclusion proofs',
                    'To replace consensus mechanisms',
                    'To generate random seed phrases'
                  ],
                  answer: 1,
                  explanation: 'A Merkle tree combines hashes into a tree whose root summarizes the dataset and enables efficient Merkle proofs of inclusion.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'bc-mod-4',
        title: '4. Blockchain Types and Governance',
        lessons: [
          {
            id: 'bc-les-5',
            title: 'Public, Private, Consortium, Hybrid & Forks',
            slug: 'blockchain-types-governance',
            readingTime: 8,
            markdownContent: `## 4. Blockchain Types and Governance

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

Compare access, privacy, performance, governance, and trust assumptions when choosing a blockchain type.`,
            quiz: {
              id: 'bc-quiz-5',
              title: 'Blockchain Types & Governance Quiz',
              questions: [
                {
                  question: 'Which blockchain type is governed by a group of collaborating organizations with known identities?',
                  options: ['Public Blockchain', 'Consortium Blockchain', 'Permissionless Network', 'Hard Fork'],
                  answer: 1,
                  explanation: 'A consortium blockchain is managed by a group of organizations to support collaboration among participants with known identities.'
                },
                {
                  question: 'What is the key difference between a soft fork and a hard fork?',
                  options: [
                    'A soft fork is designed to remain backward-compatible with older software, while a hard fork is not backward-compatible',
                    'A hard fork only changes wallet UI colors',
                    'A soft fork permanently deletes the genesis block',
                    'Hard forks never cause chains to diverge'
                  ],
                  answer: 0,
                  explanation: 'Soft forks generally tighten rules while staying compatible with older nodes; hard forks introduce non-backward-compatible rules that can split the chain if nodes disagree.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'bc-mod-5',
        title: '5. Consensus Mechanisms',
        lessons: [
          {
            id: 'bc-les-6',
            title: 'PoW, PoS, DPoS, PoA, PBFT & Finality',
            slug: 'consensus-mechanisms',
            readingTime: 9,
            markdownContent: `## 5. Consensus Mechanisms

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
A validator is a participant that performs duties such as proposing, checking, or attesting to blocks under a blockchain's consensus rules.

### Delegated Proof of Stake (DPoS)
DPoS systems use a voting or delegation process to select a smaller group of block producers or validators according to the system's design.

### Proof of Authority (PoA)
PoA uses designated identities or authorities to participate in block production or validation, often in permissioned settings.

### PBFT (Practical Byzantine Fault Tolerance)
Practical Byzantine Fault Tolerance is a consensus approach for reaching agreement among nodes despite a defined number of faulty or malicious participants, under its assumptions.

### Byzantine Fault
A Byzantine fault is an arbitrary fault where a participant may behave inconsistently, maliciously, or unpredictably.

### Finality
Finality describes the assurance that a block or transaction will not be reverted, according to the protocol's finality rules and assumptions.

### Module Summary
Consensus helps address conflicting transactions and disagreement about the order or validity of records. Different consensus mechanisms have different trade-offs in performance, security, cost, and governance.`,
            codeExample: {
              code: `// Minimal Proof-of-Work Nonce Search Simulation
function miniHash(input) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

let nonce = 0;
let digest = "";
const prefix = "00";
while (!digest.startsWith(prefix)) {
  nonce++;
  digest = miniHash("block-data-" + nonce);
}

console.log("Found valid nonce:", nonce);
console.log("Resulting digest:", digest);`,
              explanation: 'Simulates PoW mining by incrementing a nonce until the block digest matches a target prefix.',
              language: 'javascript'
            },
            quiz: {
              id: 'bc-quiz-6',
              title: 'Consensus Mechanisms Quiz',
              questions: [
                {
                  question: 'How does Proof of Stake (PoS) select participants to propose or attest to blocks?',
                  options: [
                    'By requiring miners to solve energy-intensive hash puzzles',
                    'Using staked assets and protocol rules, often with incentives and penalties',
                    'By electing a single permanent database administrator',
                    'By letting light clients broadcast unverified blocks'
                  ],
                  answer: 1,
                  explanation: 'Proof of Stake assigns or selects validators based on stake and protocol rules, using rewards and slashing penalties to encourage honest behavior.'
                },
                {
                  question: 'What is a Byzantine fault?',
                  options: [
                    'A syntax error in a Solidity constructor',
                    'An arbitrary fault where a participant behaves inconsistently, maliciously, or unpredictably',
                    'A lost wallet seed phrase',
                    'A slow internet connection on a single user browser'
                  ],
                  answer: 1,
                  explanation: 'Byzantine faults cover arbitrary, inconsistent, or malicious node behavior in distributed networks.'
                },
                {
                  question: 'Which consensus approach relies on designated identities or authorities, often in permissioned networks?',
                  options: ['Proof of Work', 'Proof of Authority (PoA)', 'UTXO', 'Merkle Proof'],
                  answer: 1,
                  explanation: 'Proof of Authority (PoA) uses designated, known identities or authorities to validate and produce blocks.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'bc-mod-6',
        title: '6. Bitcoin and Cryptocurrency',
        lessons: [
          {
            id: 'bc-les-7',
            title: 'Bitcoin, UTXO Model, Wallets & Double Spending',
            slug: 'bitcoin-cryptocurrency',
            readingTime: 9,
            markdownContent: `## 6. Bitcoin and Cryptocurrency

![Bitcoin UTXO Transaction Model & Wallet Security](/images/blockchain/bitcoin-utxo.jpg)

### Bitcoin
Bitcoin is a peer-to-peer digital currency system with a distributed ledger and protocol-defined issuance and transaction rules.

### Cryptocurrency
A cryptocurrency is a digital asset managed through cryptographic methods and blockchain or related network protocols.

### UTXO (Unspent Transaction Output)
An Unspent Transaction Output is a transaction output that has not yet been spent and can be referenced as an input to a later transaction.

### Bitcoin Transaction
A Bitcoin transaction uses eligible prior outputs as inputs and creates new outputs, subject to the network's validation rules.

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
Bitcoin's UTXO model differs from Ethereum's account-based model. Wallet safety, transaction fees, and confirmations are important concepts for users.`,
            codeExample: {
              code: `// UTXO Spend & Double-Spend Prevention Simulation
const utxoSet = new Map([
  ["utxo_1", { owner: "Alice", amount: 1.5 }],
  ["utxo_2", { owner: "Bob", amount: 0.8 }]
]);

function spendUTXO(utxoId, recipient, sendAmount) {
  if (!utxoSet.has(utxoId)) {
    return "REJECTED: Double-spend attempt or unknown UTXO (" + utxoId + ")";
  }
  const input = utxoSet.get(utxoId);
  utxoSet.delete(utxoId);
  const change = Number((input.amount - sendAmount).toFixed(4));
  utxoSet.set(utxoId + "_to_" + recipient, { owner: recipient, amount: sendAmount });
  if (change > 0) {
    utxoSet.set(utxoId + "_change", { owner: input.owner, amount: change });
  }
  return "ACCEPTED: Sent " + sendAmount + " BTC to " + recipient + ", change: " + change;
}

console.log(spendUTXO("utxo_1", "Carol", 1.0));
console.log(spendUTXO("utxo_1", "Dave", 1.0));`,
              explanation: 'Models consuming an unspent output (UTXO), producing new outputs, and rejecting a second spend of the same output.',
              language: 'javascript'
            },
            quiz: {
              id: 'bc-quiz-7',
              title: 'Bitcoin & Cryptocurrency Quiz',
              questions: [
                {
                  question: 'What does a cryptocurrency wallet actually store and manage?',
                  options: [
                    'Physical coin files downloaded from miners',
                    'Cryptographic keys used to view balances and authorize transactions',
                    'The entire global exchange order book',
                    'Bank account routing numbers'
                  ],
                  answer: 1,
                  explanation: 'A wallet manages cryptographic keys and signs transactions; coins exist as ledger state on the blockchain.'
                },
                {
                  question: 'In Bitcoin, what is a UTXO?',
                  options: [
                    'An Unspent Transaction Output that can be referenced as an input to a later transaction',
                    'A type of Ethereum gas limit',
                    'A centralized exchange user account',
                    'A private key backup password'
                  ],
                  answer: 0,
                  explanation: 'UTXO stands for Unspent Transaction Output, which is consumed as an input when creating new outputs in a Bitcoin transaction.'
                },
                {
                  question: 'Why must a seed phrase be kept strictly confidential?',
                  options: [
                    'It only controls transaction display themes',
                    'Anyone with the seed phrase can derive the wallet’s private keys and control its funds',
                    'It is required by block explorers to read public transactions',
                    'It expires after 24 hours'
                  ],
                  answer: 1,
                  explanation: 'A seed phrase derives the wallet’s cryptographic keys; anyone who obtains it can authorize transactions.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'bc-mod-7',
        title: '7. Ethereum and Smart Contracts',
        lessons: [
          {
            id: 'bc-les-8',
            title: 'Ethereum, EVM, Gas, ABI & Oracles',
            slug: 'ethereum-smart-contracts',
            readingTime: 9,
            markdownContent: `## 7. Ethereum and Smart Contracts

![Ethereum, EVM & Smart Contracts](/images/blockchain/ethereum-evm.jpg)

### Ethereum
Ethereum is a blockchain platform that supports programmable smart contracts and decentralized applications.

### Ether (ETH)
Ether is Ethereum's native asset. It is used for transaction fees and other protocol-related purposes.

### Smart Contract
A smart contract is code deployed on a blockchain that executes according to its programmed logic and network rules. It can store state and respond to transactions.

### EVM (Ethereum Virtual Machine)
The Ethereum Virtual Machine is the execution environment that processes EVM-compatible smart-contract instructions and state changes.

### Gas
Gas measures computational resources consumed by Ethereum operations. Transaction fees depend on gas usage and network fee conditions.

### Deployment
Deployment creates a contract on a blockchain through a transaction. The contract address and deployed code become available for interaction under the network's rules.

### ABI (Application Binary Interface)
An Application Binary Interface describes how applications encode function calls and decode contract responses or events.

### State
State is the data maintained by a system at a given time. Contract state may include stored variables and other blockchain account information.

### Account Model
An account-based system represents accounts and their balances or state, rather than tracking only discrete spendable outputs.

### Oracle
An oracle provides external data or information to a smart contract. The oracle's trust and reliability are part of the application's security.

### Module Summary
Smart contracts automate rules but cannot automatically know whether off-chain events are true. External data often requires an oracle or other trusted input.`,
            codeExample: {
              code: `// Gas Fee & Smart Contract State Transition Example
const contractState = { owner: "0xAbC...123", count: 0 };

function executeTx(gasLimit, gasUsed, baseFeeGwei, priorityFeeGwei) {
  if (gasUsed > gasLimit) {
    return "REVERTED: Out of gas";
  }
  contractState.count += 1;
  const totalGwei = gasUsed * (baseFeeGwei + priorityFeeGwei);
  const ethFee = totalGwei / 1e9;
  return \`SUCCESS: count=\${contractState.count}, fee=\${ethFee.toFixed(6)} ETH\`;
}

console.log(executeTx(50000, 26500, 15, 2));
console.log("Updated State:", JSON.stringify(contractState));`,
              explanation: 'Illustrates EVM gas consumption, fee calculation in ETH, and smart contract state updates.',
              language: 'javascript'
            },
            quiz: {
              id: 'bc-quiz-8',
              title: 'Ethereum & Smart Contracts Quiz',
              questions: [
                {
                  question: 'How does Ethereum’s state model differ from Bitcoin’s?',
                  options: [
                    'Ethereum uses an account-based model tracking account balances and contract state, whereas Bitcoin uses UTXOs',
                    'Ethereum has no concept of state or balances',
                    'Bitcoin runs the EVM inside every wallet',
                    'Ethereum transactions never pay fees'
                  ],
                  answer: 0,
                  explanation: 'Ethereum tracks accounts and their balances/state directly (Account Model), whereas Bitcoin tracks discrete Unspent Transaction Outputs (UTXO).'
                },
                {
                  question: 'What is the role of an ABI (Application Binary Interface)?',
                  options: [
                    'To mine new Ether blocks',
                    'To describe how applications encode function calls and decode contract responses or events',
                    'To generate a user’s seed phrase',
                    'To replace the EVM'
                  ],
                  answer: 1,
                  explanation: 'The ABI acts as the interface specification for encoding calls to a smart contract and decoding returned values and event logs.'
                },
                {
                  question: 'Why do smart contracts need an Oracle to react to real-world prices or weather?',
                  options: [
                    'Because smart contracts cannot independently access or verify off-chain external data',
                    'Because Solidity has no integer types',
                    'Because gas cannot be paid in ETH',
                    'Because blocks do not have headers'
                  ],
                  answer: 0,
                  explanation: 'Smart contracts run deterministically inside the blockchain environment and need oracles to supply external off-chain data.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'bc-mod-8',
        title: '8. Solidity Programming',
        lessons: [
          {
            id: 'bc-les-9',
            title: 'Solidity Types, Data Structures & Functions',
            slug: 'solidity-basics',
            readingTime: 10,
            markdownContent: `## 8. Solidity Programming — Core Types & Structures

### Solidity
Solidity is a programming language used to write smart contracts for Ethereum and EVM-compatible blockchains.

### Variable
A variable stores a value or references a data location. Solidity variables can be local, state, or other forms depending on context.

### Primitive Data Types
- **\`uint\`**: An unsigned integer type that stores non-negative integer values within its size range (e.g., \`uint256\`).
- **\`int\`**: A signed integer type that supports positive and negative values within its range.
- **\`bool\`**: A Boolean value, either \`true\` or \`false\`.
- **\`address\`**: A type representing a blockchain address.
- **\`string\`**: A type for text data.

### Composite Data Structures
- **Array**: An array stores multiple values of the same type in an ordered collection.
- **Mapping**: A mapping associates keys with values and is commonly used for lookups, such as address-to-balance.
- **Struct**: A struct groups related fields into a user-defined data type.

### Function & Constructor
- **Function**: Defines an operation that can be called to read information or change contract state.
- **Constructor**: A special function that runs once when a contract is created and can initialize state.

### Solidity Example: Student Record Contract

\`\`\`solidity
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
\`\`\``,
            codeExample: {
              code: `// JavaScript representation of a Solidity Mapping + Struct Contract
const state = {
  admin: "0xAdmin",
  students: new Map(),
  studentAddresses: []
};

function registerStudent(wallet, name, score) {
  state.students.set(wallet, { name, score, enrolled: true });
  state.studentAddresses.push(wallet);
}

registerStudent("0xStudent1", "Asha", 95);
console.log("Admin:", state.admin);
console.log("Student Record:", JSON.stringify(state.students.get("0xStudent1")));`,
              explanation: 'Mirrors Solidity struct, mapping, and array state updates when registering a student.',
              language: 'javascript'
            },
            quiz: {
              id: 'bc-quiz-9',
              title: 'Solidity Types & Structures Quiz',
              questions: [
                {
                  question: 'Which Solidity type is best suited for an address-to-balance lookup table?',
                  options: ['bool', 'mapping', 'string', 'int8'],
                  answer: 1,
                  explanation: 'A mapping (e.g., mapping(address => uint256)) associates keys with values for O(1) key-value lookups.'
                },
                {
                  question: 'When does a Solidity constructor execute?',
                  options: [
                    'Every time a view function is called',
                    'Once, when the smart contract is deployed/created',
                    'Only when a transaction reverts',
                    'At the end of every block'
                  ],
                  answer: 1,
                  explanation: 'The constructor runs a single time upon contract creation to initialize contract state such as the owner/admin.'
                },
                {
                  question: 'What values can a Solidity `uint` store?',
                  options: [
                    'Only true or false',
                    'Negative and positive integers',
                    'Non-negative integers within its bit-size range',
                    'UTF-8 text strings'
                  ],
                  answer: 2,
                  explanation: 'uint stands for unsigned integer, storing only non-negative integer values (0 and above).'
                }
              ]
            }
          },
          {
            id: 'bc-les-10',
            title: 'Modifiers, Events, Inheritance & Visibility',
            slug: 'solidity-advanced',
            readingTime: 10,
            markdownContent: `## 8. Solidity Programming — Control, Events & Visibility

### Modifier
A modifier adds reusable checks or logic around function execution (for example, restricting a function to the contract owner).

### Event
An event creates a log entry that applications can monitor to track contract activity.

### Inheritance
Inheritance allows a contract to extend or reuse functionality from another contract using the \`is\` keyword.

### Error Handling: \`require\` and \`revert\`
- **\`require\`**: Checks a condition and reverts execution if the condition is false.
- **\`revert\`**: Aborts execution and rolls back state changes in the current transaction context.

### Visibility
Visibility determines where functions or variables can be accessed, using keywords:
- \`public\`: Accessible externally and internally.
- \`private\`: Accessible only inside the defining contract.
- \`internal\`: Accessible inside the contract and derived (inherited) contracts.
- \`external\`: Intended to be called from outside the contract.

### State Mutability: \`view\` and \`pure\`
- **\`view\`**: Promises not to modify state, though it may read state.
- **\`pure\`**: Promises not to read or modify contract state.

### Complete Solidity Pattern

\`\`\`solidity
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
\`\`\`

### Module Summary
Practice with simple contracts, then learn testing, access control, error handling, and safe development patterns using local environments or test networks.`,
            quiz: {
              id: 'bc-quiz-10',
              title: 'Solidity Modifiers, Visibility & Mutability Quiz',
              questions: [
                {
                  question: 'Which function keyword promises neither to read nor to modify contract state?',
                  options: ['view', 'pure', 'payable', 'internal'],
                  answer: 1,
                  explanation: 'A pure function does not read or modify state; a view function may read state without modifying it.'
                },
                {
                  question: 'What happens when `require(condition, "error")` fails during a transaction?',
                  options: [
                    'Execution continues and logs a warning',
                    'Execution aborts and state changes in the transaction are rolled back',
                    'The contract is permanently deleted',
                    'Only local variables are saved'
                  ],
                  answer: 1,
                  explanation: 'Both require (on false condition) and revert abort execution and roll back all state changes in the current transaction.'
                },
                {
                  question: 'Which visibility specifier allows a function to be accessed inside the contract and by child contracts that inherit from it, but not externally?',
                  options: ['public', 'external', 'internal', 'private'],
                  answer: 2,
                  explanation: 'internal functions/variables are accessible within the defining contract and derived contracts.'
                }
              ]
            },
            codingChallenge: {
              id: 'bc-challenge-1',
              title: 'Add a `require` Guard in Solidity',
              description: 'Complete the `withdraw` function by adding `require(msg.sender == owner, "Not authorized");` before updating `balance`.',
              starterCode: `function withdraw(uint256 amount) public {
  // Add require check below

  balance -= amount;
}`,
              expectedOutput: `require(msg.sender == owner, "Not authorized");`,
              hints: [
                'Use require(condition, "message"); to enforce access control.',
                'Check msg.sender == owner'
              ],
              solution: `function withdraw(uint256 amount) public {
  require(msg.sender == owner, "Not authorized");
  balance -= amount;
}`,
              difficulty: 'easy'
            }
          }
        ]
      },
      {
        id: 'bc-mod-9',
        title: '9. DApps and Web3',
        lessons: [
          {
            id: 'bc-les-11',
            title: 'DApp Architecture, Wallets, ethers.js, viem & IPFS',
            slug: 'dapps-web3',
            readingTime: 9,
            markdownContent: `## 9. DApps and Web3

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
A DApp often combines a frontend, wallet, smart contracts, a blockchain node or RPC provider, and sometimes off-chain storage or services (such as IPFS).`,
            codeExample: {
              code: `// Simulated DApp Wallet Connection & Contract Read/Write Flow
async function connectAndCall() {
  const walletAccount = "0x71C...89A";
  const rpcEndpoint = "https://sepolia.example-rpc.invalid";
  const ipfsCid = "bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi";

  console.log("Connected wallet:", walletAccount);
  console.log("Querying via RPC:", rpcEndpoint);
  console.log("Fetching metadata from IPFS CID:", ipfsCid);
  console.log("User reviewed & signed transaction -> Tx Submitted on Testnet");
}

connectAndCall();`,
              explanation: 'Illustrates the flow between a frontend, wallet account, RPC provider, IPFS CID, and testnet transaction signing.',
              language: 'javascript'
            },
            quiz: {
              id: 'bc-quiz-11',
              title: 'DApps and Web3 Quiz',
              questions: [
                {
                  question: 'What is the purpose of an RPC interface in a Web3 application?',
                  options: [
                    'To store private keys inside browser cookies',
                    'To allow applications to request blockchain data or submit transactions via a node or service',
                    'To compile Solidity into CSS',
                    'To mint NFTs without gas'
                  ],
                  answer: 1,
                  explanation: 'Applications use RPC (Remote Procedure Call) endpoints to read chain state and broadcast signed transactions through a node.'
                },
                {
                  question: 'How does IPFS identify stored content?',
                  options: [
                    'By centralized server IP address only',
                    'Using a Content Identifier (CID) derived via content addressing',
                    'Using an ERC-20 token balance',
                    'Via a Solidity constructor'
                  ],
                  answer: 1,
                  explanation: 'IPFS uses content-addressing where a Content Identifier (CID) references the content itself.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'bc-mod-10',
        title: '10. Tokens, NFTs and DeFi',
        lessons: [
          {
            id: 'bc-les-12',
            title: 'ERC-20, ERC-721, ERC-1155, DeFi & Tokenomics',
            slug: 'tokens-nfts-defi',
            readingTime: 9,
            markdownContent: `## 10. Tokens, NFTs and DeFi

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
A governance token may provide voting or decision rights according to a project's rules.

### Tokenomics
Tokenomics describes the design of a token's supply, distribution, incentives, and economic mechanisms.

### Module Summary
Token standards support interoperability, but they do not guarantee safety, value, or legal status. DeFi risks can include contract bugs, market volatility, and loss.`,
            codeExample: {
              code: `// Simple Liquidity Pool Constant-Product Swap Demo (x * y = k)
let reserveTokenA = 1000;
let reserveTokenB = 2000;
const k = reserveTokenA * reserveTokenB;

function swapAForB(amountAIn) {
  const newReserveA = reserveTokenA + amountAIn;
  const newReserveB = k / newReserveA;
  const amountBOut = reserveTokenB - newReserveB;
  reserveTokenA = newReserveA;
  reserveTokenB = newReserveB;
  return amountBOut;
}

const out = swapAForB(100);
console.log("Swapped 100 Token A for Token B:", out.toFixed(2));
console.log("Updated reserves:", reserveTokenA, reserveTokenB.toFixed(2));`,
              explanation: 'Demonstrates how a DEX liquidity pool calculates token output using a constant-product invariant.',
              language: 'javascript'
            },
            quiz: {
              id: 'bc-quiz-12',
              title: 'Tokens, NFTs & DeFi Quiz',
              questions: [
                {
                  question: 'Which Ethereum token standard supports both fungible and non-fungible token types inside a single contract?',
                  options: ['ERC-20', 'ERC-721', 'ERC-1155', 'SHA-256'],
                  answer: 2,
                  explanation: 'ERC-1155 is a multi-token standard supporting both fungible and non-fungible tokens in one contract.'
                },
                {
                  question: 'What does an ERC-20 standard guarantee about a token?',
                  options: [
                    'That the token is financially profitable and legally compliant',
                    'Interoperability with wallets and apps via a standard interface, though not safety or value',
                    'That the contract is immune to bugs',
                    'That each token ID is unique and non-interchangeable'
                  ],
                  answer: 1,
                  explanation: 'Token standards provide common interfaces for interoperability; they never guarantee safety, value, or legal status.'
                },
                {
                  question: 'What is a Liquidity Pool in DeFi?',
                  options: [
                    'A hardware cold-storage wallet',
                    'A pool holding assets used by a protocol to support exchanges or other DeFi operations',
                    'A list of rejected transactions',
                    'A mining pool for Bitcoin PoW'
                  ],
                  answer: 1,
                  explanation: 'Liquidity pools hold assets in smart contracts so decentralized exchanges and lending protocols can operate.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'bc-mod-11',
        title: '11. Security, Scalability & Advanced Concepts',
        lessons: [
          {
            id: 'bc-les-13',
            title: 'Security Risks, Layer 2, Rollups, ZK & DAOs',
            slug: 'security-scalability',
            readingTime: 10,
            markdownContent: `## 11. Security, Scalability and Advanced Concepts

![Blockchain Security & Layer 2 Scaling](/images/blockchain/security-scalability.jpg)

### Security Vulnerabilities & Risks
- **Reentrancy**: A vulnerability in which a contract interaction allows execution to re-enter a function before the original operation has safely completed.
- **Access Control**: Determines who is permitted to perform specific actions. Weak checks can let unauthorized users modify state or take assets.
- **Oracle Risk**: Arises when a contract relies on external information that may be inaccurate, delayed, manipulated, or unavailable.
- **Phishing**: A deceptive attempt to obtain secrets or trick users into approving harmful actions.
- **Audit**: A review of code, design, dependencies, and security assumptions to identify risks and weaknesses.

### Scalability & Architecture
- **Scalability**: Describes how a system handles increased workload while maintaining acceptable performance, costs, and reliability.
- **Layer 1**: Refers to a blockchain's base protocol and network.
- **Layer 2**: Systems that operate on top of or alongside a base blockchain to improve throughput or cost, with different security and trust assumptions.
- **Rollup**: Processes transactions outside the base layer and submits data or proofs to the base layer according to its design.
- **Interoperability**: Allows different systems or blockchain networks to exchange information or interact.

### Advanced Cryptography, Governance & Privacy
- **Zero-Knowledge Proof (ZKP)**: Lets a prover demonstrate that a statement is true without revealing all underlying information.
- **DAO (Decentralized Autonomous Organization)**: Uses governance processes and often smart contracts to coordinate collective decisions.
- **Privacy**: Limits exposure or access to information. Public blockchain records may reveal data, so sensitive information should be carefully handled.
- **Decentralized Identity**: Aims to give individuals or entities more control over identity credentials and verification.

### Module Summary
Learn threat modelling, secure coding, testing, review, and auditing. No blockchain or smart contract is automatically secure.`,
            codeExample: {
              code: `// Checks-Effects-Interactions (CEI) Pattern to Prevent Reentrancy
const balances = { alice: 100 };

function safeWithdraw(user, amount) {
  // 1. Checks
  if ((balances[user] || 0) < amount) {
    throw new Error("Insufficient balance");
  }
  // 2. Effects (update state BEFORE external interaction)
  balances[user] -= amount;
  // 3. Interactions (send value / call external contract last)
  console.log("Transferred", amount, "to", user, "| Remaining:", balances[user]);
}

safeWithdraw("alice", 40);`,
              explanation: 'Demonstrates the Checks-Effects-Interactions pattern that prevents reentrancy exploits by updating state before external calls.',
              language: 'javascript'
            },
            quiz: {
              id: 'bc-quiz-13',
              title: 'Security & Scalability Quiz',
              questions: [
                {
                  question: 'What is a Reentrancy vulnerability?',
                  options: [
                    'When a user loses their seed phrase',
                    'When an external contract interaction allows execution to re-enter a function before the original operation safely finishes',
                    'When a Layer 2 rollup increases throughput',
                    'When a hash collision happens in IPFS'
                  ],
                  answer: 1,
                  explanation: 'Reentrancy happens when an external call invokes the originating function again before state updates have been finalized.'
                },
                {
                  question: 'How does a Rollup help scale a Layer 1 blockchain?',
                  options: [
                    'By removing all cryptographic signatures',
                    'By processing transactions outside the base layer and submitting compressed data or proofs back to Layer 1',
                    'By turning a public chain into a single-user spreadsheet',
                    'By increasing block confirmation times'
                  ],
                  answer: 1,
                  explanation: 'Rollups execute transactions off-chain (Layer 2) and post data or validity/fraud proofs to the Layer 1 base chain.'
                },
                {
                  question: 'What capability does a Zero-Knowledge Proof (ZKP) provide?',
                  options: [
                    'Revealing all private keys publicly for faster auditing',
                    'Allowing a prover to demonstrate a statement is true without revealing all underlying data',
                    'Eliminating the need for smart contract audits',
                    'Preventing phishing emails'
                  ],
                  answer: 1,
                  explanation: 'Zero-knowledge proofs verify truth of a statement while keeping the underlying private inputs undisclosed.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'bc-mod-12',
        title: '12. Hyperledger Fabric & Enterprise Blockchain',
        lessons: [
          {
            id: 'bc-les-14',
            title: 'Hyperledger Fabric Components & Permissioned Networks',
            slug: 'hyperledger-fabric',
            readingTime: 9,
            markdownContent: `## 12. Hyperledger Fabric and Enterprise Blockchain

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
The ordering service arranges transactions into blocks and distributes them to peers under Fabric's architecture.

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
Fabric is useful to study for permissioned, multi-organization business networks. Its architecture and governance differ from public permissionless chains.`,
            codeExample: {
              code: `// Simulated Hyperledger Fabric Endorsement & Ordering Flow
const endorsements = ["Org1Peer", "Org2Peer"];
const requiredPolicy = ["Org1Peer", "Org2Peer"];

const endorsed = requiredPolicy.every(org => endorsements.includes(org));
console.log("Endorsement Policy Satisfied:", endorsed);
if (endorsed) {
  console.log("Ordering Service -> Packaged into Block -> Committed to Channel Ledger");
}`,
              explanation: 'Illustrates checking an endorsement policy across participating organizations before ordering and committing to a channel.',
              language: 'javascript'
            },
            quiz: {
              id: 'bc-quiz-14',
              title: 'Hyperledger Fabric Quiz',
              questions: [
                {
                  question: 'What is "Chaincode" in Hyperledger Fabric?',
                  options: [
                    'The physical fiber cable connecting enterprise servers',
                    'Application logic (smart contracts) executed within the Fabric framework',
                    'A Bitcoin UTXO script',
                    'A public cryptocurrency token'
                  ],
                  answer: 1,
                  explanation: 'Chaincode is the smart-contract application logic executed by peers in Hyperledger Fabric.'
                },
                {
                  question: 'Which Fabric component manages identity and membership validation concepts?',
                  options: ['Ordering Service', 'Membership Service Provider (MSP)', 'Channel', 'Private Data Collection'],
                  answer: 1,
                  explanation: 'The Membership Service Provider (MSP) defines identity rules and validates participant credentials.'
                },
                {
                  question: 'How can two organizations on the same Fabric channel keep sensitive fields hidden from a third organization on that channel?',
                  options: [
                    'By using a Private Data Collection',
                    'By broadcasting the data on a public testnet',
                    'By disabling the Ordering Service',
                    'By removing their MSP'
                  ],
                  answer: 0,
                  explanation: 'Private Data Collections share selected data only among designated members while keeping it confidential from other channel participants.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'bc-mod-13',
        title: '13. Use Cases, Development Tools & Workflow',
        lessons: [
          {
            id: 'bc-les-15',
            title: 'Blockchain Use Cases, Tooling & Development Workflow',
            slug: 'use-cases-dev-tools',
            readingTime: 9,
            markdownContent: `## 13. Blockchain Use Cases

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
9. Only deploy reviewed code to real networks; never commit secrets.`,
            quiz: {
              id: 'bc-quiz-15',
              title: 'Use Cases & Tooling Quiz',
              questions: [
                {
                  question: 'What is a critical consideration when using blockchain for Education certificate verification?',
                  options: [
                    'Store full private medical records on-chain',
                    'Avoid storing unnecessary personal data directly on a public ledger',
                    'Skip testing because certificates never expire',
                    'Require every student to run a Proof of Work miner'
                  ],
                  answer: 1,
                  explanation: 'Public ledgers expose recorded data, so unnecessary personal data should not be stored on-chain.'
                },
                {
                  question: 'Which tool provides a local development, testing, and deployment framework for Ethereum smart contracts?',
                  options: ['Hardhat', 'MetaMask', 'IPFS', 'Block Explorer'],
                  answer: 0,
                  explanation: 'Hardhat is a widely used local Ethereum development, testing, and deployment framework.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'bc-mod-14',
        title: '14. Portfolio, 12-Week Roadmap, Careers & Revision',
        lessons: [
          {
            id: 'bc-les-16',
            title: 'Project Portfolio, 12-Week Roadmap & Career Paths',
            slug: 'roadmap-careers-projects',
            readingTime: 8,
            markdownContent: `## 15. Project Portfolio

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
| **Enterprise blockchain developer** | Fabric, identity, permissioned networks, and integration |`,
            quiz: {
              id: 'bc-quiz-16',
              title: 'Roadmap & Career Paths Quiz',
              questions: [
                {
                  question: 'Which skills are most closely associated with a Web3 Frontend Developer role?',
                  options: [
                    'React, wallet integration, ethers.js/viem',
                    'Hyperledger Fabric MSP setup only',
                    'Hardware ASIC chip manufacturing',
                    'Writing PBFT networking kernels in assembly'
                  ],
                  answer: 0,
                  explanation: 'Web3 frontend developers focus on UI frameworks like React combined with wallet integration and libraries such as ethers.js or viem.'
                }
              ]
            }
          },
          {
            id: 'bc-les-17',
            title: 'Revision Questions, Official Resources & Safety Note',
            slug: 'revision-resources',
            readingTime: 10,
            markdownContent: `## 18. Revision Questions Checklist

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
This document is educational. Blockchain transactions, wallets, smart contracts, and digital assets carry technical, financial, and legal risks. Practice with local environments or test networks, protect recovery phrases, and do not deploy unreviewed contracts with real funds.`,
            quiz: {
              id: 'bc-quiz-17',
              title: 'Final Course Revision Exam',
              questions: [
                {
                  question: 'Which statement accurately describes immutability in blockchains?',
                  options: [
                    'Records can never be altered under any circumstances whatsoever',
                    'Accepted records are difficult to alter without detection or without meeting the system’s consensus and governance rules',
                    'Only the genesis block is stored on nodes',
                    'Smart contract bugs automatically self-heal after deployment'
                  ],
                  answer: 1,
                  explanation: 'Immutability means accepted records are difficult to alter without detection or meeting consensus/governance rules — not a magical guarantee.'
                },
                {
                  question: 'Which combination represents a typical Ethereum DApp stack?',
                  options: [
                    'Frontend + Wallet + Smart Contracts + RPC/Node + optional IPFS',
                    'HTML + CSS only with no RPC or wallet',
                    'Hyperledger Ordering Service + Bitcoin UTXO only',
                    'A private key committed to GitHub'
                  ],
                  answer: 0,
                  explanation: 'A DApp commonly combines a frontend UI, wallet connection, smart contracts, an RPC node provider, and optional off-chain storage like IPFS.'
                },
                {
                  question: 'Which security practice should ALWAYS be followed before deploying contracts to a live network?',
                  options: [
                    'Commit your .env private key to GitHub for backup',
                    'Write unit & integration tests, test locally and on testnets, and review/audit code & security assumptions',
                    'Disable access control modifiers to save gas',
                    'Trust unverified external oracles without checks'
                  ],
                  answer: 1,
                  explanation: 'Always test locally and on testnets, review security and access controls, and never commit secrets or deploy unreviewed contracts with real funds.'
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'react-course-id',
    title: 'React.js Mastery',
    slug: 'react',
    description: 'Component architecture, state, hooks, Virtual DOM, and rendering lifecycles.',
    thumbnail: 'React',
    difficulty: 'intermediate',
    estimatedHours: 14,
    status: 'coming-soon',
    projects: [],
    modules: []
  },
  {
    id: 'node-course-id',
    title: 'Node.js Backend Dev',
    slug: 'node',
    description: 'API design, event loops, filesystem buffers, Express, and server routing architectures.',
    thumbnail: 'Node.js',
    difficulty: 'advanced',
    estimatedHours: 12,
    status: 'coming-soon',
    projects: [],
    modules: []
  },
  {
    id: 'sql-course-id',
    title: 'SQL & Database Design',
    slug: 'sql',
    description: 'Relational algebra, indexes, joins, triggers, subqueries, and execution plans.',
    thumbnail: 'SQL',
    difficulty: 'intermediate',
    estimatedHours: 8,
    status: 'coming-soon',
    projects: [],
    modules: []
  }
];
