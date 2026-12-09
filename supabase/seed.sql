-- Seed Achievements
INSERT INTO public.achievements (title, icon, description) VALUES
('First Steps', 'BookOpen', 'Complete your very first lesson'),
('Quiz Wizard', 'Award', 'Score 100% on any quiz'),
('Code Warrior', 'Terminal', 'Solve 5 coding challenges'),
('Polyglot', 'Code2', 'Enroll in 3 or more courses'),
('Streak Master', 'Flame', 'Keep a 5-day learning streak'),
('Certified Dev', 'GraduationCap', 'Earn your first course certificate')
ON CONFLICT (title) DO NOTHING;

-- Seed Courses
INSERT INTO public.courses (id, title, slug, description, thumbnail, difficulty, estimated_hours, "order", status) VALUES
('a0e0a0e0-0000-0000-0000-000000000001', 'Introduction to HTML', 'html', 'Learn the language that structures the web. Create pages, forms, and semantic structures.', 'html5.png', 'beginner', 6.0, 1, 'published'),
('a0e0a0e0-0000-0000-0000-000000000002', 'Styling Webpages with CSS', 'css', 'Master modern stylesheets, flexbox, CSS grid, responsiveness, and premium layouts.', 'css3.png', 'beginner', 8.0, 2, 'published'),
('a0e0a0e0-0000-0000-0000-000000000003', 'Modern JavaScript (ES6+)', 'javascript', 'Complete JavaScript guide from beginner to advanced: fundamentals, variables, control flow, functions, arrays, objects, DOM, events, ES6+ OOP, promises, async/await, Fetch API, and solved programs.', 'javascript.png', 'intermediate', 18.0, 3, 'published'),
('a0e0a0e0-0000-0000-0000-000000000004', 'AngularJS Foundations', 'angularjs', 'Learn the basics of the legacy AngularJS framework including controllers, directives, and scopes.', 'angular.png', 'intermediate', 10.0, 4, 'published'),
('a0e0a0e0-0000-0000-0000-000000000005', 'Python Programming', 'python', 'Get started with scripting, data analysis, object-oriented concepts, and automations.', 'python.png', 'beginner', 10.0, 5, 'published'),
('a0e0a0e0-0000-0000-0000-000000000006', 'Java Fundamentals', 'java', 'Build robust, object-oriented software with Java. Master compiler concepts, classes, and loops.', 'java.png', 'advanced', 15.0, 6, 'published'),
('a0e0a0e0-0000-0000-0000-000000000007', 'C++ Essentials', 'cpp', 'Understand memory allocation, pointers, algorithms, and system programming.', 'cpp.png', 'advanced', 18.0, 7, 'published'),
('a0e0a0e0-0000-0000-0000-000000000008', 'Blockchain Technology', 'blockchain', 'Master blockchain fundamentals, cryptography, consensus, Bitcoin, Ethereum, Solidity smart contracts, DApps, tokens, security, and Hyperledger Fabric.', 'blockchain.png', 'intermediate', 24.0, 8, 'published')
ON CONFLICT (slug) DO NOTHING;

-- Seed Modules for HTML Course
INSERT INTO public.modules (id, course_id, title, "order") VALUES
('b0e0b0e0-0000-0000-0000-000000000001', 'a0e0a0e0-0000-0000-0000-000000000001', 'Introduction & History', 1),
('b0e0b0e0-0000-0000-0000-000000000002', 'a0e0a0e0-0000-0000-0000-000000000001', 'HTML Basics & Structure', 2),
('b0e0b0e0-0000-0000-0000-000000000003', 'a0e0a0e0-0000-0000-0000-000000000001', 'Advanced Elements & Final Project', 3);

-- Seed Lessons for HTML Course
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES
('c0e0c0e0-0000-0000-0000-000000000001', 'b0e0b0e0-0000-0000-0000-000000000001', 'What is HTML & History', 'what-is-html', '## What is HTML?

**HTML** stands for **HyperText Markup Language**. It is the standard markup language used to create web pages. It describes the structure of a web page semantically.

### A Brief History
HTML was created by **Tim Berners-Lee** in 1991 at CERN. Over the years, it evolved through several iterations:
- **HTML 1.0 & 2.0**: Very basic layouts.
- **HTML 3.2 & 4.01**: Introduced tables and CSS integration.
- **HTML5**: Released in 2014, adding audio/video tags, local storage, semantic elements, and native graphics.

### Visual Diagram: How Browsers Render HTML
```mermaid
graph TD
    A[Browser requests HTML] --> B[Receives HTML text]
    B --> C[Parses HTML into DOM Tree]
    C --> D[Combines DOM with CSSOM]
    D --> E[Layout and Render Painting]
```

### Key Advantages
1. **Easy to Learn**: Simple, human-readable structure.
2. **Highly Compatible**: Works on every browser and device.
3. **SEO Friendly**: Structured semantic elements help search engine crawlers understand context.', 5, 1),

('c0e0c0e0-0000-0000-0000-000000000002', 'b0e0b0e0-0000-0000-0000-000000000002', 'The HTML Document Structure', 'document-structure', '## Document Structure

Every HTML5 document must begin with a `<!DOCTYPE html>` declaration. This lets the browser know it is parsing a modern HTML5 document.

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
- `<!DOCTYPE html>`: Defines that this document is HTML5.
- `<html>`: The root element of an HTML page.
- `<head>`: Contains meta-information about the page (meta tags, CSS links, page title).
- `<body>`: Contains the visible page content.', 7, 2),

('c0e0c0e0-0000-0000-0000-000000000003', 'b0e0b0e0-0000-0000-0000-000000000003', 'HTML Forms & Inputs', 'html-forms', '## HTML Forms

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
```

### Key Attributes:
- `action`: The URL where form data is sent.
- `method`: The HTTP method (GET or POST) used to transmit data.
- `required`: Prevents form submission if the field is empty.', 8, 3)
ON CONFLICT (module_id, slug) DO NOTHING;

-- Seed Code Examples
INSERT INTO public.examples (lesson_id, code, explanation, language) VALUES
('c0e0c0e0-0000-0000-0000-000000000002', '<!DOCTYPE html>
<html>
<head>
  <title>Basic Structure</title>
</head>
<body>
  <h1>Hello World!</h1>
  <p>Learn coding at LibroDev.</p>
</body>
</html>', 'A complete static HTML page layout displaying a heading and a paragraph.', 'html'),
('c0e0c0e0-0000-0000-0000-000000000003', '<form>
  <input type="text" placeholder="Username" required />
  <input type="password" placeholder="Password" />
  <button type="submit">Sign In</button>
</form>', 'A basic login form containing validation checking on Username field.', 'html');

-- Seed Quizzes
INSERT INTO public.quizzes (id, lesson_id, title) VALUES
('d0e0d0e0-0000-0000-0000-000000000001', 'c0e0c0e0-0000-0000-0000-000000000001', 'What is HTML & History Quiz'),
('d0e0d0e0-0000-0000-0000-000000000002', 'c0e0c0e0-0000-0000-0000-000000000002', 'Document Structure Quiz');

-- Seed Questions
INSERT INTO public.questions (quiz_id, question, option_a, option_b, option_c, option_d, answer, explanation) VALUES
('d0e0d0e0-0000-0000-0000-000000000001', 'What does HTML stand for?', 'HyperText Markup Language', 'HighText Machine Language', 'HyperTransfer Markup Language', 'Hyperlink Textual Markup Language', 'A', 'HTML stands for HyperText Markup Language, the standard structure language for webpages.'),
('d0e0d0e0-0000-0000-0000-000000000001', 'Who invented HTML?', 'Bill Gates', 'Tim Berners-Lee', 'Steve Jobs', 'Brendan Eich', 'B', 'Tim Berners-Lee invented HTML in 1991 at CERN.'),
('d0e0d0e0-0000-0000-0000-000000000002', 'Which tag is the root element of an HTML document?', '<body>', '<head>', '<html>', '<!DOCTYPE>', 'C', 'The <html> tag wraps all page structures and is the DOM root.');

-- Seed Coding Challenges
INSERT INTO public.coding_challenges (lesson_id, title, description, starter_code, expected_output, hints, solution, difficulty) VALUES
('c0e0c0e0-0000-0000-0000-000000000002', 'Create a Heading and Paragraph', 'Modify the starter HTML code to add an `<h1>` heading with the text "Hello LibroDev" and a `<p>` paragraph with the text "I am learning code".', 
'<div>
  <!-- Write your code below -->

</div>', 
'<div>
  <h1>Hello LibroDev</h1>
  <p>I am learning code</p>
</div>', 
ARRAY['Use the <h1> tag for headings', 'Use the <p> tag for paragraphs'],
'<div>
  <h1>Hello LibroDev</h1>
  <p>I am learning code</p>
</div>', 'easy');

-- Seed Projects
INSERT INTO public.projects (course_id, title, description, difficulty, github_url) VALUES
('a0e0a0e0-0000-0000-0000-000000000001', 'Personal Portfolio Webpage', 'Build a fully responsive portfolio page demonstrating semantic HTML structure, links, profiles, projects, and a contact form.', 'easy', 'https://github.com/librodev/html-portfolio-project'),
('a0e0a0e0-0000-0000-0000-000000000002', 'Creative landing page', 'Design a highly visual landing page with layouts structured via CSS flexbox and grid, smooth animations, and a dark mode toggle.', 'medium', 'https://github.com/librodev/css-landing-page-project'),
('a0e0a0e0-0000-0000-0000-000000000003', 'Calculator', 'Build an interactive calculator practicing variables, functions, conditional statements, and DOM click events.', 'easy', 'https://github.com/librodev/js-calculator'),
('a0e0a0e0-0000-0000-0000-000000000003', 'To-Do List', 'Create a persistent task manager practicing arrays, objects, DOM manipulation, and browser localStorage.', 'medium', 'https://github.com/librodev/js-todo-list'),
('a0e0a0e0-0000-0000-0000-000000000003', 'Weather App', 'Build a live weather dashboard using the Fetch API, JSON parsing, async/await, and error handling.', 'medium', 'https://github.com/librodev/js-weather-app'),
('a0e0a0e0-0000-0000-0000-000000000003', 'Student Management', 'Implement a student management system combining objects, arrays, HTML forms, and full CRUD operations.', 'hard', 'https://github.com/librodev/js-student-management'),
('a0e0a0e0-0000-0000-0000-000000000008', 'Simple Blockchain Simulator', 'Implement blocks, cryptographic hashes, previous-hash linking, and chain validation logic.', 'easy', 'https://github.com/librodev/blockchain-simulator'),
('a0e0a0e0-0000-0000-0000-000000000008', 'Certificate Verification System', 'Build an issuer registry, unique certificate ID mapping, and public verification lookup.', 'easy', 'https://github.com/librodev/blockchain-cert-verify'),
('a0e0a0e0-0000-0000-0000-000000000008', 'Voting Prototype', 'Create a smart contract supporting candidates, voter eligibility checks, vote recording, and documented security limitations.', 'medium', 'https://github.com/librodev/blockchain-voting'),
('a0e0a0e0-0000-0000-0000-000000000008', 'Supply-Chain Tracker', 'Track product IDs, shipping event histories, and role-based authorized participants on-chain.', 'medium', 'https://github.com/librodev/blockchain-supply-chain'),
('a0e0a0e0-0000-0000-0000-000000000008', 'NFT Prototype (ERC-721)', 'Deploy an ERC-721 contract with minting and metadata URI support on an Ethereum test network.', 'medium', 'https://github.com/librodev/blockchain-nft'),
('a0e0a0e0-0000-0000-0000-000000000008', 'DApp Dashboard', 'Connect a frontend interface to a wallet, perform contract state reads, and submit test transactions.', 'medium', 'https://github.com/librodev/blockchain-dapp-dashboard'),
('a0e0a0e0-0000-0000-0000-000000000008', 'Token Prototype (ERC-20)', 'Write an ERC-20 fungible token smart contract accompanied by automated unit tests.', 'medium', 'https://github.com/librodev/blockchain-token'),
('a0e0a0e0-0000-0000-0000-000000000008', 'Enterprise Ledger Demo', 'Design a permissioned Hyperledger Fabric network with organizations, roles, channels, and shared records.', 'hard', 'https://github.com/librodev/blockchain-enterprise-ledger');
