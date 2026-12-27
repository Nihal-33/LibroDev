import type { Course } from '../courses-data';

export const reactCourse: Course = {
  id: 'a0e0a0e0-0000-0000-0000-000000000010',
  title: 'React 19 Practical Mastery',
  slug: 'react',
  description:
    'Learn modern React 19 (through 19.3) from first JSX component to production apps: props, useState, events, lists, controlled forms, Hooks, useEffect, Context, useReducer, refs, routing, and a complete Task Manager capstone.',
  thumbnail: 'React',
  difficulty: 'intermediate',
  estimatedHours: 24,
  status: 'published',
  projects: [
    {
      id: 'react-proj-1',
      title: 'Reusable Course Card & Welcome Kit',
      description:
        'Build composable JSX function components accepting destructured props, children wrappers, default prop values, and conditional status badges.',
      difficulty: 'easy',
      githubUrl: 'https://github.com/virelith/react-course-cards'
    },
    {
      id: 'react-proj-2',
      title: 'Vite Task Manager App',
      description:
        'Build the complete Task Manager capstone with controlled form input, immutable state updates, checkbox toggle, delete, empty states, filters, and derived completed counts.',
      difficulty: 'medium',
      githubUrl: 'https://github.com/virelith/react-task-manager'
    },
    {
      id: 'react-proj-3',
      title: 'Async Users Directory with AbortController',
      description:
        'Fetch API records inside useEffect handling loading, empty, error states, response.ok checks, and cleanup cancellation via AbortController.',
      difficulty: 'medium',
      githubUrl: 'https://github.com/virelith/react-async-directory'
    },
    {
      id: 'react-proj-4',
      title: 'Context + Reducer Multi-Route Portal',
      description:
        'Combine Context, useReducer, custom Hooks, DOM useRef focus helpers, and multi-route navigation with React Router.',
      difficulty: 'hard',
      githubUrl: 'https://github.com/virelith/react-context-portal'
    }
  ],
  modules: [
    {
      id: 'react-mod-1',
      title: '1. React at a Glance & Essential JavaScript',
      lessons: [
        {
          id: 'react-les-1',
          title: 'Declarative UI, Render Cycle & Core Modern JavaScript',
          slug: 'react-at-a-glance',
          readingTime: 9,
          markdownContent: `## React at a Glance & Essential JavaScript

![React at a Glance & Essential JavaScript](/images/react/react-glance-js.svg)

### Definition
**Definition:** **React** is a declarative JavaScript library for building user interfaces out of reusable functions called **components**. You describe *what* the UI should look like for the current state, and React efficiently updates only the changed parts of the browser DOM.

### How React Updates a Page
1. A component receives its current **props** and **state**.
2. React calls the component function to calculate the UI description (JSX).
3. React compares the new UI tree with the previous result.
4. React commits minimal targeted updates to the browser DOM.

### Essential JavaScript Before Starting React
| JS Feature | Why React Needs It |
| :--- | :--- |
| **\`const\` & Arrow Functions** | Event handlers, callbacks, concise helper transforms |
| **Object Destructuring** | Cleanly unpacks props (\`function Card({ title, level })\`) |
| **\`map()\`, \`filter()\`, \`find()\`** | Render UI lists, delete items, and derive totals |
| **Spread Syntax \`...\`** | Create new arrays/objects cleanly without mutating state |
| **Promises & \`async/await\`** | Load remote API data and manage loading states |

### Library vs Framework
React itself focuses on UI rendering. A full production setup often pairs React with a framework or specialized libraries for routing, server rendering, data loading, and deployment.`,
          codeExample: {
            code: `// Modern React JSX component paired with JS array transformation
const courses = [
  { id: 1, title: "HTML Foundations", level: "Beginner" },
  { id: 2, title: "React 19 UI", level: "Intermediate" }
];

function CourseBoard() {
  return (
    <section className="board">
      <h1>Active Tracks ({courses.length})</h1>
      <ul>
        {courses.map((c) => (
          <li key={c.id}>{c.title} — {c.level}</li>
        ))}
      </ul>
    </section>
  );
}`,
            explanation: 'Shows a React component combining modern const arrays, map(), destructured fields, and JSX.',
            language: 'react'
          },
          quiz: {
            id: 'react-quiz-1',
            title: 'React Overview & JS Essentials Quiz',
            questions: [
              {
                question: 'In React, how should developers update what appears on screen when data changes?',
                options: [
                  'Update React state and let React calculate and commit minimal DOM updates',
                  'Manually run document.getElementById on every click',
                  'Reload the entire browser tab',
                  'Edit node_modules directly'
                ],
                answer: 0,
                explanation: 'React uses a declarative UI model: update state, and React brings the DOM in sync.'
              },
              {
                question: 'Why is spread syntax ([...items, nextItem]) heavily used in React?',
                options: [
                  'It replaces JSX tags',
                  'It compresses images',
                  'It mutates the original array faster',
                  'It produces a brand-new array/object so React detects state updates without mutating old data'
                ],
                answer: 3,
                explanation: 'React relies on new object/array references to know state changed safely.'
              },
              {
                question: 'Which statement accurately describes React vs a full-stack framework?',
                options: [
                  'Frameworks cannot use React',
                  'React includes its own built-in SQL database',
                  'React focuses on UI components and rendering, while routing or SSR are handled by frameworks or libraries',
                  'React cannot render forms'
                ],
                answer: 2,
                explanation: 'React is a UI library; routers or meta-frameworks add broader application structure.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'react-mod-2',
      title: '2. Vite Setup & Project Structure',
      lessons: [
        {
          id: 'react-les-2',
          title: 'Bootstrapping with Vite, main.jsx, createRoot & StrictMode',
          slug: 'vite-setup-structure',
          readingTime: 8,
          markdownContent: `## Setting Up React with Vite & Project Structure

![Setting Up React with Vite & Project Structure](/images/react/react-vite-structure.svg)

### Definition
**Definition:** **Vite** is the lightweight modern build tool recommended for creating and practicing React apps locally. *(Note: Create React App is deprecated in modern React guidance.)*

### Quick Setup Commands
\`\`\`bash
npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install
npm run dev
\`\`\`

### Anatomy of a Vite React Workspace
| File / Folder | Purpose |
| :--- | :--- |
| **\`index.html\`** | HTML shell holding \`<div id="root"></div>\` |
| **\`src/main.jsx\`** | Mounts \`<App />\` via \`createRoot(...).render(<StrictMode><App /></StrictMode>)\` |
| **\`src/App.jsx\`** | Root component organizing your pages and UI sections |
| **\`public/\`** | Static assets served directly as-is |
| **\`package.json\`** | Dependencies and scripts (\`dev\`, \`build\`, \`preview\`) |

### StrictMode Note
\`<StrictMode>\` intentionally runs extra development checks (including Effect setup/cleanup cycles) to expose missing cleanups early—this double-invocation does not happen in production.`,
          codeExample: {
            code: `// src/main.jsx entry pattern mounting App into #root
function WelcomeApp() {
  return (
    <main className="card">
      <p>Mounted via Vite createRoot()</p>
      <h2>React 19 Workspace Ready</h2>
    </main>
  );
}`,
            explanation: 'Demonstrates a clean root component mounted into the browser DOM by Vite.',
            language: 'react'
          },
          quiz: {
            id: 'react-quiz-2',
            title: 'Vite & Project Structure Quiz',
            questions: [
              {
                question: 'Which command builds an optimized production dist/ bundle in a Vite React project?',
                options: ['npm run dev', 'npm run build', 'npm create vite', 'npm uninstall react'],
                answer: 1,
                explanation: 'npm run build bundles and minifies your React application into dist/ for deployment.'
              },
              {
                question: 'Why might Effects appear to run setup and cleanup twice during local Vite development?',
                options: [
                  'Browsers run React twice by default',
                  'Only CSS files cause double runs',
                  'Vite has a memory leak',
                  '<StrictMode> intentionally runs extra checks in development to expose unsafe Effects'
                ],
                answer: 3,
                explanation: 'StrictMode runs an extra dev setup/cleanup cycle so missing cleanups surface immediately.'
              },
              {
                question: 'Which file is the browser JavaScript entry point that mounts <App /> into #root?',
                options: ['vite.config.js', 'src/main.jsx', 'package-lock.json', 'public/robots.txt'],
                answer: 1,
                explanation: 'src/main.jsx calls createRoot(document.getElementById("root")).render(...).'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'react-mod-3',
      title: '3. JSX: Writing UI with JavaScript',
      lessons: [
        {
          id: 'react-les-3',
          title: 'JSX Rules, Fragments, Expressions & HTML vs JSX Differences',
          slug: 'jsx-syntax',
          readingTime: 8,
          markdownContent: `## JSX: Writing UI with JavaScript

![JSX: Writing UI with JavaScript](/images/react/react-jsx-syntax.svg)

### Definition
**Definition:** **JSX** is a JavaScript syntax extension that lets you write familiar HTML-like UI markup directly inside JavaScript components so UI structure and component logic live together.

### HTML vs JSX Side-by-Side
| HTML | React JSX |
| :--- | :--- |
| \`class="card"\` | \`className="card"\` |
| \`for="email"\` | \`htmlFor="email"\` |
| \`onclick="save()"\` | \`onClick={save}\` |
| \`<br>\` / \`<img src="a.png">\` | \`<br />\` / \`<img src="a.png" />\` |
| \`style="color: red"\` | \`style={{ color: "red" }}\` |

### Five Golden JSX Rules
1. Return **one** parent element (wrap siblings in a \`<div>\` or a Fragment \`<>...</>\`).
2. Explicitly **close every tag** (\`<input />\`, \`<img />\`).
3. Use \`className\` and camelCase event props (\`onClick\`, \`onChange\`).
4. Embed JavaScript **expressions** inside \`{...}\` (e.g., \`{isAvailable ? "In stock" : "Out of stock"}\`).
5. Do not put raw \`if\` or \`for\` statements directly inside curly braces—compute values before \`return\` or use ternaries/\`map()\`.`,
          codeExample: {
            code: `const price = 499;
const isAvailable = true;

function ProductInfo() {
  return (
    <section className="product-box">
      <h2>React Study Handbook</h2>
      <p>Price: ₹{price}</p>
      <p>{isAvailable ? "In stock" : "Out of stock"}</p>
    </section>
  );
}`,
            explanation: 'Demonstrates JSX className, single root element, curly-brace expressions, and ternary conditional text.',
            language: 'react'
          },
          quiz: {
            id: 'react-quiz-3',
            title: 'JSX Rules Quiz',
            questions: [
              {
                question: 'How do you return two sibling elements from a React component without adding an extra wrapper <div> to the DOM?',
                options: [
                  'Return an unclosed <span>',
                  'Separate them with a comma outside quotes',
                  'Wrap them in <Fragment> or <>...</>',
                  'Use class="fragment"'
                ],
                answer: 2,
                explanation: 'React Fragments (<>...</>) group sibling elements cleanly without emitting extra DOM nodes.'
              },
              {
                question: 'Which JSX attribute replaces HTML class and for attributes?',
                options: ['className & htmlFor', 'styleClass & inputFor', 'type & name', 'css & target'],
                answer: 0,
                explanation: 'Because class and for are reserved JavaScript keywords, JSX uses className and htmlFor.'
              },
              {
                question: 'Which inline style prop syntax is valid in React JSX?',
                options: [
                  'css={{ color: teal }}',
                  'style="color: teal"',
                  'style=[color: teal]',
                  'style={{ color: "teal", marginTop: "12px" }}'
                ],
                answer: 3,
                explanation: 'JSX style accepts a JavaScript object inside curly braces with camelCased CSS property names.'
              }
            ]
          },
          codingChallenge: {
            id: 'react-challenge-1',
            title: 'Build a StatusBadge JSX Component',
            description:
              'Complete StatusBadge({ title, inStock }) so it uses className="badge" (not class=) and displays "Available" when inStock is true or "Sold Out" when false.',
            starterCode: `function StatusBadge({ title, inStock }) {
  return (
    // TODO: fix className and ternary status text
    <div class="badge">
      <h3>{title}</h3>
      <span>Pending</span>
    </div>
  );
}`,
            expectedOutput: 'className="badge" and ternary text',
            hints: ['Replace class="badge" with className="badge" and replace Pending with {inStock ? "Available" : "Sold Out"}.'],
            solution: `function StatusBadge({ title, inStock }) {
  return (
    <div className="badge">
      <h3>{title}</h3>
      <span>{inStock ? "Available" : "Sold Out"}</span>
    </div>
  );
}`,
            difficulty: 'easy'
          }
        }
      ]
    },
    {
      id: 'react-mod-4',
      title: '4. Components & Props Passing',
      lessons: [
        {
          id: 'react-les-4',
          title: 'Reusable Components, Destructured Props, children & Defaults',
          slug: 'components-and-props',
          readingTime: 9,
          markdownContent: `## Components and Props

![Components and Props](/images/react/react-components-props.svg)

### Definition
**Definition:** A **component** is a capitalized JavaScript function returning UI. **Props** are read-only inputs passed from parent to child components, including nested markup passed automatically via the special **\`children\`** prop.

### Key Component Design Rules
- **Capitalize Component Names**: \`<CourseCard />\` tells React this is your component; lowercase tags like \`<article>\` are HTML elements.
- **Render with JSX, Don't Call Directly**: Always write \`<CourseCard />\`, never \`CourseCard()\`, so React tracks Hooks and re-renders cleanly.
- **Props Are Read-Only**: Never mutate incoming \`props\`. Own changing values in state in the parent and pass callbacks down.
- **Use \`children\` & Default Values**: Wrap reusable panels with \`{children}\` and assign JS defaults right in destructuring: \`({ label = "Continue" })\`.

### Example
\`\`\`jsx
function Panel({ title, children }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}
\`\`\``,
          codeExample: {
            code: `function CourseCard({ title = "React Basics", duration = "4 weeks", level = "Beginner", children }) {
  return (
    <article className="panel">
      <h2>{title}</h2>
      <p>Duration: {duration} • Level: {level}</p>
      <div>{children}</div>
    </article>
  );
}`,
            explanation: 'Demonstrates capitalized component naming, destructured props with default values, and nested children.',
            language: 'react'
          },
          quiz: {
            id: 'react-quiz-4',
            title: 'Components & Props Quiz',
            questions: [
              {
                question: 'Why must custom React component names always begin with an uppercase letter?',
                options: [
                  'JSX distinguishes built-in lowercase HTML tags (<div>) from custom React components (<CourseCard />)',
                  'CSS requires uppercase selectors',
                  'Uppercase functions run faster in V8',
                  'Vite rejects lowercase filenames'
                ],
                answer: 0,
                explanation: 'React compiles lowercase JSX tags as DOM strings ("div") and capitalized tags as component references.'
              },
              {
                question: 'When you nest elements inside <Panel title="Notice"><p>Due Friday</p></Panel>, which prop holds the <p>?',
                options: ['props.content', 'props.innerHTML', 'props.children', 'props.slot'],
                answer: 2,
                explanation: 'React passes nested JSX between opening and closing tags via the special children prop.'
              },
              {
                question: 'Can a child component directly reassign props.title = "New"?',
                options: [
                  'Yes, props are two-way mutable bindings',
                  'No—props are strictly read-only inputs passed from parent components',
                  'Only inside StrictMode',
                  'Yes, using delete props.title'
                ],
                answer: 1,
                explanation: 'Data flows down cleanly via read-only props; changes occur via state setters or callbacks.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'react-mod-5',
      title: '5. State & the useState Hook',
      lessons: [
        {
          id: 'react-les-5',
          title: 'useState, Functional Updaters & Immutable Arrays/Objects',
          slug: 'state-and-usestate',
          readingTime: 10,
          markdownContent: `## State and the useState Hook

![State and the useState Hook](/images/react/react-usestate.svg)

### Definition
**Definition:** **State** is memory a component retains across renders. Calling \`useState(initialValue)\` returns \`[value, setValue]\`; calling \`setValue\` schedules a fresh render with the new value.

### Why Local Variables Aren't Enough
Updating a regular \`let count = 0\` variable does not tell React to update the screen—only calling the state setter triggers a re-render.

### Rules & Patterns for State
| Scenario | Safe Pattern |
| :--- | :--- |
| **Depends on previous state** | \`setCount(prev => prev + 1)\` (functional updater) |
| **Update object property** | \`setUser(prev => ({ ...prev, city: "Surat" }))\` |
| **Add to array** | \`setItems(prev => [...prev, "React"])\` |
| **Remove from array** | \`setItems(prev => prev.filter(x => x !== "CSS"))\` |
| **Derived calculation** | Calculate during render (\`price * qty\`); do not duplicate into extra state! |

### Caution
Never mutate state directly via \`items.push()\` or \`user.city = ...\`—always supply a newly created array or object.`,
          codeExample: {
            code: `import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-box">
      <p>Clicks recorded: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment +1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}`,
            explanation: 'Demonstrates useState(0) paired with functional updater setCount(c => c + 1) and JSX buttons.',
            language: 'react'
          },
          quiz: {
            id: 'react-quiz-5',
            title: 'useState & Immutability Quiz',
            questions: [
              {
                question: 'If you queue setCount(c => c + 1) three times inside one event handler starting from 0, what will count become on the next render?',
                options: ['3', '1', '2', 'Undefined'],
                answer: 0,
                explanation: 'Each functional updater receives the latest queued state, incrementing 0 → 1 → 2 → 3.'
              },
              {
                question: 'If a component already stores items in state, how should totalItems = items.length be tracked?',
                options: [
                  'Store totalItems in window.localStorage only',
                  'Mutate items directly',
                  'Calculate const totalItems = items.length directly during render',
                  'Create a second useState(0) and sync it in useEffect'
                ],
                answer: 2,
                explanation: 'Derived values calculated during render stay automatically synchronized with zero sync bugs.'
              },
              {
                question: 'Which approach removes item id=5 cleanly from React array state?',
                options: [
                  'tasks.splice(5, 1)',
                  'setTasks(prev => prev.filter(t => t.id !== 5))',
                  'delete tasks[5]',
                  'tasks.pop()'
                ],
                answer: 1,
                explanation: 'filter() returns a new array omitting the target item without mutating the previous state array.'
              }
            ]
          },
          codingChallenge: {
            id: 'react-challenge-2',
            title: 'Immutable State Array Removal',
            description:
              'Complete removeTask(tasks, idToRemove) cleanly without mutating the original tasks array, returning only items whose id !== idToRemove.',
            starterCode: `const tasks = [
  { id: 1, title: "Setup Vite" },
  { id: 2, title: "Learn JSX" },
  { id: 3, title: "Master Hooks" }
];

function removeTask(list, idToRemove) {
  // TODO: return a new filtered array without mutating list
  return list;
}

console.log(JSON.stringify(removeTask(tasks, 2)));`,
            expectedOutput: '[{"id":1,"title":"Setup Vite"},{"id":3,"title":"Master Hooks"}]',
            hints: ['Use list.filter((task) => task.id !== idToRemove) instead of splice().'],
            solution: `const tasks = [
  { id: 1, title: "Setup Vite" },
  { id: 2, title: "Learn JSX" },
  { id: 3, title: "Master Hooks" }
];

function removeTask(list, idToRemove) {
  return list.filter((task) => task.id !== idToRemove);
}

console.log(JSON.stringify(removeTask(tasks, 2)));`,
            difficulty: 'easy'
          }
        }
      ]
    },
    {
      id: 'react-mod-6',
      title: '6. Handling Events, Conditional UI & Lists',
      lessons: [
        {
          id: 'react-les-6',
          title: 'Event Functions, Conditional Operators & Stable List Keys',
          slug: 'events-conditions-lists',
          readingTime: 9,
          markdownContent: `## Handling Events, Conditional Rendering & Lists

![Handling Events, Conditional Rendering & Lists](/images/react/react-events-lists.svg)

### Definition
**Definition:** React attaches event listeners via camelCase props (\`onClick\`, \`onSubmit\`), displays conditional UI branches with JavaScript \`if\`, ternaries, or \`&&\`, and renders collections via \`map()\` with stable **\`key\`** props.

### Event Pitfall: Pass a Function, Don't Call It!
\`\`\`jsx
<button onClick={handleSave}>Save</button>      // Correct
<button onClick={() => select(id)}>Edit</button> // Correct (passes args)
<button onClick={handleSave()}>Save</button>    // BUG: runs immediately during render!
\`\`\`

### Keys & Empty States
- **Why \`key\` Matters**: A unique stable \`course.id\` lets React match added, removed, or reordered DOM rows accurately. Avoid array \`index\` as key whenever items can be inserted, deleted, or reordered.
- **Empty States**: Show helpful text like *"No courses found"* when \`items.length === 0\` instead of leaving blank whitespace.`,
          codeExample: {
            code: `const courses = [
  { id: "c1", name: "HTML" },
  { id: "c2", name: "CSS" },
  { id: "c3", name: "React 19" }
];

function CourseList({ onSelect }) {
  if (courses.length === 0) return <p>No courses found.</p>;
  return (
    <ul>
      {courses.map((course) => (
        <li key={course.id}>
          <button onClick={() => onSelect(course.id)}>{course.name}</button>
        </li>
      ))}
    </ul>
  );
}`,
            explanation: 'Demonstrates empty state guard, stable key={course.id}, and deferred click handler () => onSelect(course.id).',
            language: 'react'
          },
          quiz: {
            id: 'react-quiz-6',
            title: 'Events & Lists Quiz',
            questions: [
              {
                question: 'What bug happens if you write <button onClick={handleDelete(item.id)}>Delete</button>?',
                options: [
                  'Nothing happens until hovered',
                  'React encrypts item.id',
                  'onClick converts into onChange',
                  'handleDelete executes immediately during rendering rather than waiting for the user click'
                ],
                answer: 3,
                explanation: 'Calling handleDelete() inside JSX executes immediately while rendering; wrap arguments in () => handleDelete(item.id).'
              },
              {
                question: 'Why should array indices (index) be avoided as keys when a list can be reordered or have items deleted?',
                options: [
                  'JavaScript forbids map((item, index))',
                  'Keys only work on buttons',
                  'Indices shift after insertion/deletion, confusing React state/DOM identity matching across rows',
                  'Numbers cannot be passed as keys'
                ],
                answer: 2,
                explanation: 'When items shift positions, index keys cause React to pair old item state with the wrong shifted item.'
              },
              {
                question: 'Which handler call stops the browser from reloading the page when submitting a <form onSubmit={...}>?',
                options: ['return false', 'event.stopImmediate()', 'event.cancelForm()', 'event.preventDefault()'],
                answer: 3,
                explanation: 'event.preventDefault() cancels native browser full-page form submission so React state handles it smoothly.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'react-mod-7',
      title: '7. Controlled Forms & Input Validation',
      lessons: [
        {
          id: 'react-les-7',
          title: 'Controlled Inputs, Multi-Field Handlers, Checkboxes & Validation',
          slug: 'forms-and-validation',
          readingTime: 9,
          markdownContent: `## Forms and Input Handling

![Forms and Input Handling](/images/react/react-forms-validation.svg)

### Definition
**Definition:** In a **controlled input**, React state is the single source of truth: an input displays \`value={state}\` (or \`checked={bool}\` for checkboxes) and updates state on every \`onChange\` event.

### Input Bindings Cheat Sheet
| Control Type | Value Prop | Update Expression |
| :--- | :--- | :--- |
| **Text / Email Input** | \`value={name}\` | \`e => setName(e.target.value)\` |
| **Checkbox** | \`checked={accepted}\` | \`e => setAccepted(e.target.checked)\` |
| **Select Dropdown** | \`value={level}\` | \`e => setLevel(e.target.value)\` |
| **Multi-Field Form** | \`name="email"\` + \`value={form.email}\` | \`setForm(p => ({ ...p, [name]: value }))\` |

### Accessibility & Validation Habit
Always pair every input with a real \`<label htmlFor="...">\`—placeholder text is **not** a label. Use client validation for quick UX feedback, while enforcing important validation on the server as well.`,
          codeExample: {
            code: `import { useState } from "react";

function SignupCard() {
  const [form, setForm] = useState({ email: "", role: "student", accepted: false });

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  return (
    <form className="panel">
      <label htmlFor="email">Email Address</label>
      <input id="email" name="email" value={form.email} onChange={handleChange} />
      <label>
        <input type="checkbox" name="accepted" checked={form.accepted} onChange={handleChange} /> Accept terms
      </label>
      <button type="submit">Create Account</button>
    </form>
  );
}`,
            explanation: 'Shows computed property updates ([name]: value) handling both controlled text inputs and controlled checkboxes.',
            language: 'react'
          },
          quiz: {
            id: 'react-quiz-7',
            title: 'Controlled Forms Quiz',
            questions: [
              {
                question: 'Which pair of props makes a checkbox a controlled React component?',
                options: [
                  'value and onClick',
                  'checked and onChange (reading e.target.checked)',
                  'defaultChecked and onBlur',
                  'selected and onSubmit'
                ],
                answer: 1,
                explanation: 'Checkboxes track boolean state via checked and update from event.target.checked inside onChange.'
              },
              {
                question: 'Is placeholder text alone a valid accessible replacement for a <label>?',
                options: [
                  'No—every form input needs a real connected <label htmlFor="..."> for screen readers and usability',
                  'Yes, if font-size is 14px',
                  'Only on type="email"',
                  'Yes, placeholders replace labels everywhere'
                ],
                answer: 0,
                explanation: 'Placeholders disappear when typing and do not give reliable accessible labels.'
              },
              {
                question: 'In a multi-field form handler, what does { ...prev, [name]: value } accomplish?',
                options: [
                  'Overwrites the whole form with one string',
                  'Copies previous form fields and dynamically updates only the changed field key matching input.name',
                  'Clears validation errors on the server',
                  'Submits an HTTP GET request'
                ],
                answer: 1,
                explanation: 'Computed property names ([name]) let one generic handleChange update multiple fields.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'react-mod-8',
      title: '8. Hooks Rules & Custom Hooks',
      lessons: [
        {
          id: 'react-les-8',
          title: 'Rules of Hooks, Core Hooks Table & Reusable Custom Hooks',
          slug: 'hooks-and-custom-hooks',
          readingTime: 9,
          markdownContent: `## Hooks: Rules and Everyday Use

![Hooks: Rules and Everyday Use](/images/react/react-hooks-custom.svg)

### Definition
**Definition:** **Hooks** are \`use...\` functions letting function components tap into React state, effects, refs, context, and transitions. A **custom Hook** (\`useOnlineStatus\`) extracts reusable stateful logic across components without duplicating UI.

### The Rules of Hooks (Mandatory)
1. Call Hooks **only at the top level** of a function component or custom Hook—never inside \`if\`, loops, nested functions, or event handlers.
2. Call Hooks in the **exact same order on every render** so React matches internal state slots reliably.
3. Only invoke Hooks from React function components or other custom Hooks.

### Everyday Hooks Overview
| Hook | Core Responsibility |
| :--- | :--- |
| \`useState\` / \`useReducer\` | Component state & action-driven state transitions |
| \`useEffect\` | Synchronize with external systems (timers, events, network) |
| \`useContext\` | Read shared ancestor Context values cleanly |
| \`useRef\` | Persist mutable non-visual values or DOM node handles |
| \`useMemo\` / \`useCallback\` | Cache expensive values or function identity when profiling justifies it |
| \`useId\` / \`useTransition\` | Accessible IDs and non-urgent UI transitions |`,
          codeExample: {
            code: `import { useEffect, useState } from "react";

function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(true);
  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);
  return isOnline;
}

function ConnectionBanner() {
  const online = useOnlineStatus();
  return <p>Network Status: {online ? "Online" : "Offline"}</p>;
}`,
            explanation: 'Demonstrates extracting online/offline browser synchronization into a reusable custom Hook with proper cleanup.',
            language: 'react'
          },
          quiz: {
            id: 'react-quiz-8',
            title: 'Hooks Rules & Custom Hooks Quiz',
            questions: [
              {
                question: 'Why does React forbid calling useState() inside an if statement or loop?',
                options: [
                  'React tracks Hooks by consistent call order across renders; conditional calls shift hook positions and break state',
                  'JavaScript syntax disallows functions inside if',
                  'Hooks only execute inside CSS modules',
                  'useState converts booleans to arrays inside loops'
                ],
                answer: 0,
                explanation: 'Consistent top-level Hook order guarantees React associates each Hook with its stored slot.'
              },
              {
                question: 'When two components both call custom Hook useOnlineStatus(), do they share the same state variable instance?',
                options: [
                  'Only inside Context',
                  'Yes, unless StrictMode is enabled',
                  'Yes, they overwrite each other',
                  'No—custom Hooks share stateful logic, while each component gets its own independent Hook state'
                ],
                answer: 3,
                explanation: 'Each component calling a custom Hook receives isolated state and Effects.'
              },
              {
                question: 'Which Hook generates unique accessibility IDs suitable for pairing <label> and <input>?',
                options: ['useCallback', 'useRef', 'useId', 'useMemo'],
                answer: 2,
                explanation: 'useId creates deterministic SSR-safe IDs for accessibility attributes like htmlFor and id.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'react-mod-9',
      title: '9. useEffect, Cleanup & API Fetching',
      lessons: [
        {
          id: 'react-les-9',
          title: 'Dependencies, Effect Cleanup & AbortController API Requests',
          slug: 'useeffect-and-api-fetching',
          readingTime: 10,
          markdownContent: `## useEffect & API Fetching

![useEffect & API Fetching](/images/react/react-useeffect.svg)

### Definition
**Definition:** \`useEffect\` synchronizes a React component with something **outside React** (browser listeners, timers, subscriptions, or network requests). Always return a **cleanup function** to undo timers, listeners, or in-flight fetches on unmount or dependency changes.

### Dependency Array Behaviour
| Syntax | When Effect Runs |
| :--- | :--- |
| \`useEffect(fn)\` | After **every** committed render |
| \`useEffect(fn, [])\` | After **initial mount** (+ cleanup on unmount) |
| \`useEffect(fn, [userId])\` | On mount and whenever \`userId\` changes (cleans up previous effect first) |

### Fetching Data Safely with Three UI States
1. **Check \`response.ok\`**: \`fetch()\` does NOT reject on HTTP 404 or 500 errors!
2. **Cancel Stale Requests**: Use \`AbortController\` and return \`() => controller.abort()\`.
3. **Render Loading, Error, and Empty/Success States**: Never leave users staring at blank screens—and never put secret API keys in frontend React code!

### Golden Litmus Test
Before writing \`useEffect\`, ask: *"Am I synchronizing with something outside React?"* If you are just deriving \`fullName\` from state, calculate it during render instead!`,
          codeExample: {
            code: `import { useEffect, useState } from "react";

function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const res = await fetch("/api/users", { signal: controller.signal });
        if (!res.ok) throw new Error("Server error");
        setUsers(await res.json());
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p role="alert">{error}</p>;
  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}`,
            explanation: 'Complete production-safe fetch pattern using response.ok checks, AbortController cleanup, and loading/error/success UI.',
            language: 'react'
          },
          quiz: {
            id: 'react-quiz-9',
            title: 'useEffect & Data Fetching Quiz',
            questions: [
              {
                question: 'Why must you explicitly check response.ok after calling fetch() in React?',
                options: [
                  'fetch() only returns XML without response.ok',
                  'response.ok cancels timers automatically',
                  'StrictMode removes JSON otherwise',
                  'fetch() resolves rather than rejecting on HTTP error codes like 404 or 500'
                ],
                answer: 3,
                explanation: 'fetch() only rejects on network failures; HTTP 4xx/5xx responses still resolve with response.ok === false.'
              },
              {
                question: 'What is the purpose of returning () => clearInterval(id) from a clock Effect?',
                options: [
                  'To convert milliseconds into seconds',
                  'To pass props upward',
                  'To stop the timer on unmount or re-run, preventing memory leaks and stale updates',
                  'To restart the interval on every keystroke'
                ],
                answer: 2,
                explanation: 'Cleanup functions tear down timers, listeners, or aborted fetches started by the Effect.'
              },
              {
                question: 'Should you use useEffect solely to compute fullName from firstName + lastName state?',
                options: [
                  'Yes, always copy derived state via useEffect',
                  'No—compute derived values directly during render to avoid unnecessary extra renders',
                  'Only when using TypeScript',
                  'Yes, if arrays are empty'
                ],
                answer: 1,
                explanation: 'Derived values calculated during render eliminate extra render cycles and sync bugs.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'react-mod-10',
      title: '10. Sharing State: Lifting State, Context & useReducer',
      lessons: [
        {
          id: 'react-les-10',
          title: 'Single Source of Truth, React 19 Context Syntax & Reducers',
          slug: 'sharing-state-context-reducer',
          readingTime: 9,
          markdownContent: `## Sharing State: Lifting State, Context and Reducer

![Sharing State: Lifting State, Context and Reducer](/images/react/react-shared-state.svg)

### Definition
**Definition:** React scales shared data cleanly across three tiers: **lifting state up** to a shared parent, distributing global values via **Context** (without prop drilling), and coordinating multi-action updates via **\`useReducer\`**.

### Choosing the Right State Pattern
| Tool | When It Is the Best Fit |
| :--- | :--- |
| **Props** | Passing data to direct children or nearby siblings |
| **Lifted State** | Two sibling components need the same single source of truth |
| **Context** | Many deep descendants read shared app values (theme, auth user) |
| **useReducer** | Multiple related state transitions driven by named actions |

### React 19 Context Syntax
In React 19, you can render the Context object directly in JSX (\`<ThemeContext value="dark">...</ThemeContext>\`), while older projects may still use \`<ThemeContext.Provider value="dark">\`.`,
          codeExample: {
            code: `import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
}

function ReducerCounter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <div className="panel">
      <p>Reducer Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>Add</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}`,
            explanation: 'Demonstrates useReducer with switch action dispatch for predictable multi-action state transitions.',
            language: 'react'
          },
          quiz: {
            id: 'react-quiz-10',
            title: 'Lifting State, Context & Reducer Quiz',
            questions: [
              {
                question: 'Two sibling panels need to stay synchronized on the currently selected filter tab. What is the idiomatic first step?',
                options: [
                  'Lift the shared filter state up to their closest common parent and pass value + setter down',
                  'Duplicate the filter state in both children',
                  'Read the DOM text from sibling div',
                  'Wrap the app in 5 reducers'
                ],
                answer: 0,
                explanation: 'Lifting state up maintains one reliable source of truth between siblings.'
              },
              {
                question: 'In React 19 JSX, how can you provide a Context value without writing .Provider?',
                options: [
                  'useContext("dark")',
                  '<ThemeContext.Provide>',
                  '<Context.Set value="dark">',
                  '<ThemeContext value="dark">...</ThemeContext>'
                ],
                answer: 3,
                explanation: 'React 19 allows rendering <MyContext value={...}> directly as a Context provider.'
              },
              {
                question: 'What does dispatch({ type: "reset" }) pass into your reducer function?',
                options: [
                  'The current state and the dispatched action object: reducer(state, action)',
                  'Nothing—dispatch directly mutates count',
                  'The DOM event only',
                  'All Context values in the tree'
                ],
                answer: 0,
                explanation: 'React invokes reducer(currentState, action) and schedules a re-render with the returned next state.'
              }
            ]
          },
          codingChallenge: {
            id: 'react-challenge-3',
            title: 'Implement a Cart Reducer Function',
            description:
              'Complete cartReducer(state, action) handling "add" (increment count by 1) and "clear" (reset count to 0), then log the final count after two adds.',
            starterCode: `function cartReducer(state, action) {
  switch (action.type) {
    // TODO: handle "add" and "clear"
    default:
      return state;
  }
}

let s = cartReducer({ count: 0 }, { type: "add" });
s = cartReducer(s, { type: "add" });
console.log(s.count);`,
            expectedOutput: '2',
            hints: ['Add case "add": return { count: state.count + 1 }; and case "clear": return { count: 0 };'],
            solution: `function cartReducer(state, action) {
  switch (action.type) {
    case "add":
      return { count: state.count + 1 };
    case "clear":
      return { count: 0 };
    default:
      return state;
  }
}

let s = cartReducer({ count: 0 }, { type: "add" });
s = cartReducer(s, { type: "add" });
console.log(s.count);`,
            difficulty: 'medium'
          }
        }
      ]
    },
    {
      id: 'react-mod-11',
      title: '11. Refs & Direct DOM Access (useRef)',
      lessons: [
        {
          id: 'react-les-11',
          title: 'Persistent Mutable Values, DOM Focus & State vs Ref',
          slug: 'refs-and-dom',
          readingTime: 7,
          markdownContent: `## Refs and the DOM

![Refs and the DOM](/images/react/react-refs-apis.svg)

### Definition
**Definition:** \`useRef(initialValue)\` returns a persistent \`{ current }\` object preserved across renders. Mutating \`ref.current\` does **not** trigger a re-render, making refs ideal for imperative DOM actions (like focusing an input) or storing timer IDs.

### Common Valid Uses for \`useRef\`
- Focus, scroll, or measure a real browser DOM element (\`inputRef.current?.focus()\`).
- Track a mutable interval/timeout ID across renders without forcing extra UI draws.
- Bridge imperative third-party canvas, map, or chart widgets with React.

### Critical Rule: Refs vs State
Never use \`useRef\` as a replacement for \`useState\` when displaying visible values—changing \`ref.current\` leaves the screen unchanged until something else renders.`,
          codeExample: {
            code: `import { useRef } from "react";

function SearchBox() {
  const inputRef = useRef(null);

  function focusInput() {
    inputRef.current?.focus();
  }

  return (
    <div className="search-row">
      <input ref={inputRef} placeholder="Search React lessons..." />
      <button type="button" onClick={focusInput}>Focus Input</button>
    </div>
  );
}`,
            explanation: 'Attaches inputRef to <input> so clicking the button calls DOM .focus() cleanly.',
            language: 'react'
          },
          quiz: {
            id: 'react-quiz-11',
            title: 'useRef & DOM Quiz',
            questions: [
              {
                question: 'Does updating ref.current = 42 trigger a component re-render?',
                options: [
                  'Yes, immediately',
                  'No—React keeps the ref object between renders without re-rendering when .current changes',
                  'Only inside StrictMode',
                  'Yes, after 100ms'
                ],
                answer: 1,
                explanation: 'Refs store mutable escape-hatch data silently without scheduling renders.'
              },
              {
                question: 'Which task is the idiomatic reason to reach for useRef?',
                options: [
                  'Replacing all form values globally',
                  'Rendering lists with map()',
                  'Programmatically calling .focus() on an <input> DOM node or holding a timer ID',
                  'Storing visible shopping cart totals'
                ],
                answer: 2,
                explanation: 'Imperative DOM methods like focus() or non-visual timer IDs belong in refs.'
              },
              {
                question: 'What property inside a ref object holds the referenced value or DOM element?',
                options: ['.current', '.dom', '.value', '.target'],
                answer: 0,
                explanation: 'useRef returns { current: initialValue }.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'react-mod-12',
      title: '12. Styling React & Client-Side Routing',
      lessons: [
        {
          id: 'react-les-12',
          title: 'CSS Approaches, Responsive Layouts & SPA Navigation',
          slug: 'styling-and-routing',
          readingTime: 8,
          markdownContent: `## Styling React Applications & Routing

![Styling React Applications & Routing](/images/react/react-styling-routing.svg)

### Definition
**Definition:** React imposes no single CSS tool—regular CSS files, CSS Modules, and utility CSS all work seamlessly—while **Single-Page Application (SPA) routing** (e.g., React Router or framework routes) maps URLs like \`/courses\` to UI views without reloading the HTML page.

### Styling Options Compared
| Method | Strength |
| :--- | :--- |
| **Regular CSS + \`className\`** | Zero runtime setup; works cleanly with responsive Grid/Flex |
| **CSS Modules** | Scopes class names locally per component, avoiding collisions |
| **Utility CSS (e.g. Tailwind)** | Composes responsive spacing & color tokens quickly in JSX |
| **Inline \`style={{ }}\`** | Handy for dynamic pixel/color values calculated at runtime |

### Production Routing Deployment Tip
When hosting a client-routed Vite SPA statically, configure fallback rewrites so refreshing a deep URL like \`/courses/react\` still serves \`index.html\` instead of a 404.`,
          codeExample: {
            code: `// Responsive Card combining CSS class styling + dynamic inline highlight style
function TrackTile({ name, accent = "#0d9488" }) {
  return (
    <article
      className="course-card"
      style={{ borderTop: "4px solid " + accent, padding: "14px", borderRadius: "10px" }}
    >
      <h3>{name}</h3>
      <p>Responsive grid card + SPA route ready</p>
    </article>
  );
}`,
            explanation: 'Combines className styling with camelCase dynamic inline style object and responsive spacing.',
            language: 'react'
          },
          quiz: {
            id: 'react-quiz-12',
            title: 'Styling & Routing Quiz',
            questions: [
              {
                question: 'Why does a client-side React Router SPA sometimes show 404 when a user refreshes /courses/react in production unless rewrites are configured?',
                options: [
                  'React deletes routes on refresh',
                  'CSS Modules block URLs',
                  'The static host looks for a physical /courses/react.html file unless configured to fall back to index.html',
                  'StrictMode redirects to localhost'
                ],
                answer: 2,
                explanation: 'SPAs handle sub-routes in JavaScript after index.html loads, so hosts must serve index.html on deep-link refreshes.'
              },
              {
                question: 'Does React automatically make components mobile-responsive?',
                options: [
                  'Only if using StrictMode',
                  'Only in Chrome',
                  'Yes, JSX converts divs into grids',
                  'No—responsive CSS (Flexbox, Grid, media queries) is still required'
                ],
                answer: 3,
                explanation: 'Responsive behavior comes from CSS layouts and breakpoints tested across screen sizes.'
              },
              {
                question: 'Why do teams use CSS Modules (*.module.css) in medium/large React apps?',
                options: [
                  'To compile Java inside browsers',
                  'To scope class names per component and avoid global CSS name collisions',
                  'To replace useState',
                  'To host APIs'
                ],
                answer: 1,
                explanation: 'CSS Modules generate unique local class identifiers automatically.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'react-mod-13',
      title: '13. React 19 / 19.3 Features, Performance & Accessibility',
      lessons: [
        {
          id: 'react-les-13',
          title: 'Actions, useOptimistic, use(), React 19.3, Compiler & Profiling',
          slug: 'react-19-and-performance',
          readingTime: 10,
          markdownContent: `## React 19 / 19.3 Features, Performance & Accessibility

![React 19 / 19.3 Features, Performance & Accessibility](/images/react/react-19-performance.svg)

### Definition
**Definition:** **React 19 (through 19.3)** streamlines async form submissions (**Actions**, \`useActionState\`, \`useOptimistic\`, \`useFormStatus\`), lets components pass **\`ref\` as a normal prop** without \`forwardRef\`, reads resources with **\`use()\`**, and pairs with **React 19.3 View Transitions**, **Fragment Refs**, and the **React Compiler**.

### React 19 & 19.3 Feature Highlights
| Feature | What It Simplifies |
| :--- | :--- |
| **Form Actions & \`useActionState\`** | Built-in async form handling + pending/result states |
| **\`useOptimistic\`** | Immediate UI feedback while async mutation completes |
| **\`ref\` as a normal prop** | Removes boilerplate \`forwardRef\` wrappers |
| **\`use(promiseOrContext)\`** | Reads Promises/Context flexibly where allowed by API rules |
| **React 19.3 View Transitions & Fragment Refs** | Smooth state transition animations and grouped fragment DOM refs |
| **React Compiler** | Build-time auto-memoization reducing manual \`useMemo\` / \`useCallback\` |

### Performance & Accessibility Habits
- **Measure First**: Profile with React DevTools before prematurely adding \`useMemo\`.
- **Keep State Local**: Lifting state higher than needed forces extra subtrees to re-render.
- **Accessible Semantics**: Prefer \`<button>\`, \`<main>\`, \`<nav>\`, keyboard focus indicators, connected \`<label>\`s, and never rely on colour alone.`,
          codeExample: {
            code: `// React 19 Form Action & ref-as-prop pattern
function EmailInput({ ref, label = "Email" }) {
  return (
    <div>
      <label htmlFor="r19-email">{label}</label>
      <input id="r19-email" ref={ref} name="email" type="email" required />
    </div>
  );
}

function SignupActionForm() {
  return (
    <form className="panel">
      <EmailInput label="Student Email" />
      <button type="submit">Join React 19 Track</button>
    </form>
  );
}`,
            explanation: 'Demonstrates React 19 ref accepted directly as a normal prop alongside accessible semantic form markup.',
            language: 'react'
          },
          quiz: {
            id: 'react-quiz-13',
            title: 'React 19, 19.3 & Performance Quiz',
            questions: [
              {
                question: 'Which React 19 capability lets function components receive a DOM ref cleanly without wrapping in forwardRef?',
                options: [
                  'Passing ref directly as a regular component prop',
                  'useGlobalRef()',
                  'StrictMode auto-refs',
                  'Document.queryRef()'
                ],
                answer: 0,
                explanation: 'React 19 supports ref as a standard prop on function components, replacing most uses of forwardRef.'
              },
              {
                question: 'What does the React Compiler automate at build time?',
                options: [
                  'SQL table creation',
                  'Memoizing components and values automatically to avoid unnecessary re-renders',
                  'Hosting static files on DNS',
                  'Writing unit tests'
                ],
                answer: 1,
                explanation: 'The React Compiler inserts fine-grained memoization during compilation.'
              },
              {
                question: 'Which two notable capabilities arrived in React 19.3 according to release guidance?',
                options: [
                  'Create React App v6',
                  'Class components and XML templates',
                  'SQL queries inside JSX',
                  'Stable View Transitions and Fragment Refs'
                ],
                answer: 3,
                explanation: 'React 19.3 introduced stable View Transitions and Fragment Refs for animating UI changes and referencing fragments.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'react-mod-14',
      title: '14. Mini Capstone: Task Manager & Interview Prep',
      lessons: [
        {
          id: 'react-les-14',
          title: 'Complete Vite Task Manager Build, Testing & Revision Sheet',
          slug: 'task-manager-capstone',
          readingTime: 12,
          markdownContent: `## Mini Project: Task Manager & Revision Sheet

![Mini Project: Task Manager & Revision Sheet](/images/react/react-capstone-review.svg)

### Definition
**Definition:** The **Task Manager capstone** integrates Vite setup, child components (\`TaskItem\`), controlled input state, immutable updates (\`addTask\`, \`toggleTask\`, \`deleteTask\`), stable \`crypto.randomUUID()\` keys, derived summary counts, and empty states into one complete app.

### Complete Architecture Flow
1. \`title\` state controls the \`<input>\` cleanly inside \`onSubmit={addTask}\`.
2. \`addTask\` trims whitespace, skips blank inputs, and appends \`{ id: crypto.randomUUID(), title, done: false }\`.
3. \`toggleTask(id)\` maps over \`tasks\` and flips \`done\` immutably for the matching \`id\`.
4. \`deleteTask(id)\` filters out the matching \`id\`.
5. \`completedCount\` is **derived during render** via \`tasks.filter(t => t.done).length\`.
6. Each row renders \`<TaskItem key={task.id} ... />\`, and an empty message displays when \`tasks.length === 0\`.

### Testing Checklist
Test **user-visible behaviour** with React Testing Library (does the added task text render? does toggling update completed count?) and end-to-end user journeys with Playwright.`,
          codeExample: {
            code: `import { useState } from "react";

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li>
      <label>
        <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
        <span>{task.title}</span>
      </label>
      <button type="button" onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
}

export default function App() {
  const [tasks, setTasks] = useState([{ id: "1", title: "Review React 19 notes", done: false }]);
  const completedCount = tasks.filter((t) => t.done).length;
  return (
    <main className="panel">
      <h1>Task Manager ({completedCount}/{tasks.length})</h1>
      <ul>{tasks.map((t) => <TaskItem key={t.id} task={t} onToggle={() => {}} onDelete={() => {}} />)}</ul>
    </main>
  );
}`,
            explanation: 'Complete TaskItem + App structure demonstrating derived completedCount and keyed TaskItem rendering.',
            language: 'react'
          },
          quiz: {
            id: 'react-quiz-14',
            title: 'Task Manager Capstone & Interview Quiz',
            questions: [
              {
                question: 'In the Task Manager capstone, why is completedCount calculated with tasks.filter(t => t.done).length instead of a second useState?',
                options: [
                  'useState cannot store numbers',
                  'filter() saves to localStorage automatically',
                  'Computing completedCount during render keeps it 100% consistent whenever tasks add, toggle, or delete',
                  'StrictMode removes extra numeric state'
                ],
                answer: 2,
                explanation: 'Derived state avoids duplicating truth and prevents out-of-sync counters.'
              },
              {
                question: 'How does toggleTask(id) update a single task done boolean immutably?',
                options: [
                  'setTasks(prev => prev.push(id))',
                  'useEffect(() => tasks.done)',
                  'tasks[id].done = true',
                  'setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))'
                ],
                answer: 3,
                explanation: 'map() produces a new array replacing only the matching item with a copied object.'
              },
              {
                question: 'What does React Testing Library encourage component tests to focus on?',
                options: [
                  'Database SQL indexes',
                  'Internal private variable names only',
                  'User-visible behaviour and accessible interactions rather than internal implementation details',
                  'CSS pixel colors only'
                ],
                answer: 2,
                explanation: 'Testing what the user sees and interacts with keeps tests resilient across refactors.'
              }
            ]
          },
          codingChallenge: {
            id: 'react-challenge-4',
            title: 'Toggle Task Completion Immutably',
            description:
              'Complete toggleTask(tasks, targetId) using .map() and object spread so only the matching task flips its done flag without mutating the original array. Log the new done flags.',
            starterCode: `const tasks = [
  { id: 1, title: "Read notes", done: false },
  { id: 2, title: "Build project", done: false }
];

function toggleTask(list, targetId) {
  // TODO: return new array with targetId's done toggled
  return list;
}

const next = toggleTask(tasks, 1);
console.log(next[0].done, tasks[0].done);`,
            expectedOutput: 'true false',
            hints: ['Use list.map(t => t.id === targetId ? { ...t, done: !t.done } : t).'],
            solution: `const tasks = [
  { id: 1, title: "Read notes", done: false },
  { id: 2, title: "Build project", done: false }
];

function toggleTask(list, targetId) {
  return list.map((t) => (t.id === targetId ? { ...t, done: !t.done } : t));
}

const next = toggleTask(tasks, 1);
console.log(next[0].done, tasks[0].done);`,
            difficulty: 'medium'
          }
        }
      ]
    }
  ]
};
