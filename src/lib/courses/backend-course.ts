import type { Course } from '../courses-data';

export const backendCourse: Course = {
  id: 'a0e0a0e0-0000-0000-0000-000000000009',
  title: 'Backend Development (Node.js & Databases)',
  slug: 'backend',
  description:
    'Master server-side engineering end-to-end: HTTP foundations, modern async JavaScript, Node.js, Express middleware, REST APIs, PostgreSQL, MongoDB, authentication, security, testing, and deployment.',
  thumbnail: 'Backend',
  difficulty: 'intermediate',
  estimatedHours: 26,
  status: 'published',
  projects: [
    {
      id: 'be-proj-1',
      title: 'Task Manager REST API',
      description:
        'Build an authenticated Express + PostgreSQL REST API for personal tasks with ownership checks, validation, pagination, and integration tests.',
      difficulty: 'easy',
      githubUrl: 'https://github.com/virelith/backend-task-manager-api'
    },
    {
      id: 'be-proj-2',
      title: 'Blog Platform Backend',
      description:
        'Design multi-table relationships (users, posts, comments, tags), draft/publish status rules, role-based moderation, and duplicate-slug conflict handling.',
      difficulty: 'medium',
      githubUrl: 'https://github.com/virelith/backend-blog-platform'
    },
    {
      id: 'be-proj-3',
      title: 'E-commerce & Inventory Backend',
      description:
        'Implement atomic order placement inside SQL transactions, server-side price snapshotting in order_items, stock movements ledger, and role-protected sales reports.',
      difficulty: 'hard',
      githubUrl: 'https://github.com/virelith/backend-shop-management'
    },
    {
      id: 'be-proj-4',
      title: 'Learning Platform Capstone API',
      description:
        'Architect a complete course, lesson, enrolment, quiz, and certificate eligibility backend with structured logging, RBAC, and health/readiness endpoints.',
      difficulty: 'hard',
      githubUrl: 'https://github.com/virelith/backend-learning-platform'
    }
  ],
  modules: [
    {
      id: 'be-mod-1',
      title: '1. Understanding Backend Development',
      lessons: [
        {
          id: 'be-les-1',
          title: 'Client-Server Architecture & Request Lifecycle',
          slug: 'understanding-backend-development',
          readingTime: 8,
          markdownContent: `## Understanding Backend Development

![Understanding Backend Development](/images/backend/backend-architecture.svg)

### Definition
**Definition:** The **backend** is the server-side layer of a web application that receives client requests, enforces business rules and authentication, reads or updates persistent data in a database, and sends back structured HTTP responses.

### Three Tiers of a Web Application
| Layer | Main Responsibility | Practical Example |
| :--- | :--- | :--- |
| **Frontend** | Displays UI and collects user actions | Login page, product catalog, checkout button |
| **Backend** | Applies business rules, validates input, coordinates storage | Checks password hash, calculates order total |
| **Database** | Stores organised persistent records | Users, products, orders, certificates |

### Client-Server Request Lifecycle
1. **User Action**: A learner clicks **Submit Order** or **Sign In** in the browser or mobile app.
2. **HTTP Request**: The frontend sends an HTTP method, URL, headers, and optional JSON body to the backend server.
3. **Route Matching & Middleware**: The server matches the URL + HTTP method to a route and runs middleware (JSON parsing, auth checks, rate limiting).
4. **Controller & Database Query**: Application logic runs and queries PostgreSQL or MongoDB cleanly.
5. **HTTP Response**: The server replies with a meaningful status code (e.g., \`200 OK\`, \`201 Created\`) and response payload.

### Core Terms to Master
- **API**: A defined contract allowing two software systems to exchange data cleanly.
- **Endpoint**: A specific URL path paired with an HTTP method (e.g., \`POST /api/orders\`).
- **Environment**: Configuration context such as \`development\` or \`production\`.

### Practice Tasks
- Trace a food-delivery checkout from client tap → backend price check → database write → confirmation response.
- Separate five tasks belonging strictly to the backend (hashing, price totals, role checks) from frontend UI tasks.`,
          codeExample: {
            code: `// Simulating a backend request lifecycle handler
function handleRequest(req) {
  if (!req.user) {
    return { status: 401, body: { error: "Unauthorized" } };
  }
  const total = req.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  return { status: 200, body: { customer: req.user, total } };
}

console.log(handleRequest({ user: "Asha", items: [{ price: 120, qty: 2 }] }));`,
            explanation: 'Illustrates how a backend controller verifies identity, calculates authoritative totals on the server, and returns a structured status + payload.',
            language: 'javascript'
          },
          quiz: {
            id: 'be-quiz-1',
            title: 'Backend Foundations Quiz',
            questions: [
              {
                question: 'Which responsibility belongs strictly to the backend rather than the frontend?',
                options: [
                  'Styling navigation buttons',
                  'Animating page transitions',
                  'Validating passwords and calculating authoritative order totals before database writes',
                  'Rendering HTML markup inside the browser'
                ],
                answer: 2,
                explanation: 'Client code can be inspected or altered by users, so business rules, price totals, and credentials must be enforced on the backend.'
              },
              {
                question: 'What runs immediately before a route controller to parse JSON or verify authentication?',
                options: [
                  'Middleware',
                  'DNS registrar',
                  'HTML parser',
                  'CSS cascade'
                ],
                answer: 0,
                explanation: 'Middleware functions intercept incoming requests to parse JSON bodies, log requests, or enforce auth before the controller runs.'
              },
              {
                question: 'What combines a specific URL path with an HTTP method such as POST /api/orders?',
                options: [
                  'Browser Cookie',
                  'Endpoint',
                  'DOM Node',
                  'Primary Index'
                ],
                answer: 1,
                explanation: 'An endpoint pairs a URL path with an HTTP method to identify an API operation.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'be-mod-2',
      title: '2. Web & HTTP Foundations',
      lessons: [
        {
          id: 'be-les-2',
          title: 'URLs, HTTP Methods, Status Codes, JSON & HTTPS',
          slug: 'web-http-foundations',
          readingTime: 9,
          markdownContent: `## Web and HTTP Foundations

![Web and HTTP Foundations](/images/backend/http-foundations.svg)

### Definition
**Definition:** **HTTP (Hypertext Transfer Protocol)** is the request-response protocol connecting clients and servers across the web. **HTTPS** wraps HTTP inside **TLS encryption** so data in transit cannot be read or tampered with.

### URL Anatomy
Consider \`https://api.example.com/products/42?currency=INR\`:
- **Scheme**: \`https\` (encrypted transport)
- **Host**: \`api.example.com\` (resolved via DNS)
- **Path**: \`/products/42\` (identifies resource)
- **Query Parameter**: \`currency=INR\` (filtering, sorting, pagination)

### HTTP Methods & Status Codes
| Method | Typical Purpose | Example |
| :--- | :--- | :--- |
| **GET** | Read resource(s) without modifying state | \`GET /api/products\` |
| **POST** | Create a new resource or trigger action | \`POST /api/orders\` |
| **PUT** | Replace an entire resource | \`PUT /api/users/8\` |
| **PATCH** | Update selected fields | \`PATCH /api/users/8\` |
| **DELETE** | Remove a resource | \`DELETE /api/products/42\` |

| Status Group | Key Examples |
| :--- | :--- |
| **2xx Success** | \`200 OK\`, \`201 Created\`, \`204 No Content\` |
| **3xx Redirect** | \`301 Moved Permanently\`, \`304 Not Modified\` |
| **4xx Client Error** | \`400 Bad Request\`, \`401 Unauthorized\`, \`403 Forbidden\`, \`404 Not Found\`, \`409 Conflict\`, \`429 Too Many Requests\` |
| **5xx Server Error** | \`500 Internal Server Error\`, \`502 Bad Gateway\`, \`503 Service Unavailable\` |

### Syntax & Example
Remember: \`401 Unauthorized\` means authentication is missing or invalid; \`403 Forbidden\` means your identity is known, but you lack permission for that action. HTTPS protects transport only—you still need parameterized SQL and strong server validation.`,
          codeExample: {
            code: `// JSON payload structure and status code mapping
const student = {
  id: 12,
  name: "Asha",
  rollNumber: "CS-204",
  subjects: ["Backend", "PostgreSQL"],
  active: true
};

console.log(JSON.stringify(student, null, 2));`,
            explanation: 'Demonstrates valid JSON serialization with double-quoted keys, arrays, numbers, strings, and booleans.',
            language: 'javascript'
          },
          quiz: {
            id: 'be-quiz-2',
            title: 'HTTP Foundations Quiz',
            questions: [
              {
                question: 'Which status code should an API return when a new resource has been successfully created via POST?',
                options: ['200 OK', '204 No Content', '409 Conflict', '201 Created'],
                answer: 3,
                explanation: '201 Created specifically indicates that a request succeeded and created a new server resource.'
              },
              {
                question: 'What is the difference between HTTP 401 and HTTP 403?',
                options: [
                  '401 means authentication is missing or failed; 403 means authenticated user lacks permission',
                  '401 means resource deleted; 403 means rate limit exceeded',
                  'There is no difference between 401 and 403',
                  '401 means server crash; 403 means missing JSON body'
                ],
                answer: 0,
                explanation: '401 signals unauthenticated requests, while 403 indicates an authenticated user is forbidden from the resource.'
              },
              {
                question: 'Does HTTPS alone prevent SQL injection or weak password storage?',
                options: [
                  'Only on cloud servers',
                  'Yes, TLS cleanses SQL queries automatically',
                  'Yes, if using POST requests',
                  'No—HTTPS only encrypts data in transit; backend validation and hashing are still required'
                ],
                answer: 3,
                explanation: 'HTTPS protects network traffic in transit; backend code must still validate inputs, parameterize SQL, and hash passwords.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'be-mod-3',
      title: '3. JavaScript Essentials for Backend',
      lessons: [
        {
          id: 'be-les-3',
          title: 'Modern JS, Arrays, Modules, Promises & Async/Await',
          slug: 'javascript-essentials-backend',
          readingTime: 10,
          markdownContent: `## JavaScript Essentials for Backend

![JavaScript Essentials for Backend](/images/backend/js-async-essentials.svg)

### Definition
**Definition:** Backend Node.js relies heavily on block-scoped variables (\`const\`/\`let\`), array transformations (\`map\`, \`filter\`, \`find\`), ES Modules (\`import\`/\`export\`), error boundaries (\`try/catch\`), and **Promises with \`async/await\`** for non-blocking I/O.

### Async/Await & Promises
| Promise State | Meaning |
| :--- | :--- |
| **pending** | Asynchronous operation (DB query, file read, API call) is still running |
| **fulfilled** | Operation completed with a result value |
| **rejected** | Operation failed with an \`Error\` caught by \`try/catch\` |

### Core Patterns
\`\`\`javascript
const { name, role } = user;              // Destructuring
const adminUser = { ...user, role: "admin" }; // Immutable spread update
const affordable = products.filter(p => p.price < 500);
\`\`\`

### Syntax & Example
Always validate \`response.ok\` when calling external APIs with \`fetch()\`, because HTTP 404/500 responses do not automatically throw unless handled.`,
          codeExample: {
            code: `const products = [
  { id: 1, name: "Pen", price: 10 },
  { id: 2, name: "Book", price: 80 },
  { id: 3, name: "Laptop Stand", price: 650 }
];

const affordableNames = products
  .filter((item) => item.price < 500)
  .map((item) => item.name);

console.log("Affordable:", affordableNames);`,
            explanation: 'Combines filter() and map() with const and arrow functions—core patterns used when shaping database query results.',
            language: 'javascript'
          },
          quiz: {
            id: 'be-quiz-3',
            title: 'Backend JS & Async Quiz',
            questions: [
              {
                question: 'Why should modern backend JavaScript prefer const and let over var?',
                options: [
                  'var does not support numbers',
                  'var is forbidden in browsers only',
                  'const/let are block-scoped, avoiding accidental hoisting and scope bugs of var',
                  'const makes values encrypted'
                ],
                answer: 2,
                explanation: 'const and let follow predictable block scoping rules and make state mutations explicit.'
              },
              {
                question: 'What are the three possible states of a JavaScript Promise?',
                options: [
                  'open, closed, cached',
                  'pending, fulfilled, rejected',
                  'sync, async, queued',
                  'start, pause, stop'
                ],
                answer: 1,
                explanation: 'Every Promise starts pending and settles to either fulfilled (success) or rejected (error).'
              },
              {
                question: 'Which array method returns only the subset of products matching price < 500?',
                options: ['join()', 'push()', 'forEach()', 'filter()'],
                answer: 3,
                explanation: 'Array.prototype.filter() returns a new array containing only items whose predicate returns true.'
              }
            ]
          },
          codingChallenge: {
            id: 'be-challenge-1',
            title: 'Filter High-Value Orders',
            description:
              'Complete getPaidTotal(orders) to sum totals only for orders whose status is "paid", then log the result.',
            starterCode: `const orders = [
  { id: 1, status: "paid", total: 250 },
  { id: 2, status: "pending", total: 100 },
  { id: 3, status: "paid", total: 150 }
];

function getPaidTotal(list) {
  // TODO: filter paid orders and sum total
  return 0;
}

console.log(getPaidTotal(orders));`,
            expectedOutput: '400',
            hints: ['Filter by item.status === "paid" then sum with reduce((acc, item) => acc + item.total, 0).'],
            solution: `const orders = [
  { id: 1, status: "paid", total: 250 },
  { id: 2, status: "pending", total: 100 },
  { id: 3, status: "paid", total: 150 }
];

function getPaidTotal(list) {
  return list
    .filter((item) => item.status === "paid")
    .reduce((sum, item) => sum + item.total, 0);
}

console.log(getPaidTotal(orders));`,
            difficulty: 'easy'
          }
        }
      ]
    },
    {
      id: 'be-mod-4',
      title: '4. Node.js Runtime & npm',
      lessons: [
        {
          id: 'be-les-4',
          title: 'V8 Runtime, package.json, Built-in Modules & .env Config',
          slug: 'nodejs-runtime-npm',
          readingTime: 9,
          markdownContent: `## Node.js and npm

![Node.js and npm](/images/backend/nodejs-runtime.svg)

### Definition
**Definition:** **Node.js** is a server-side JavaScript runtime built on Chrome's V8 engine that adds file I/O (\`node:fs/promises\`), HTTP networking (\`node:http\`), path utilities (\`node:path\`), and process environment access (\`process.env\`).

### Project Setup & package.json
\`\`\`json
{
  "name": "backend-learning",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node src/server.js",
    "dev": "node --watch src/server.js"
  }
}
\`\`\`
- **\`package.json\`**: Stores project metadata, scripts, and direct dependency ranges.
- **\`package-lock.json\`**: Locks the exact resolved dependency tree for reproducible installs across machines.
- **Environment Variables**: Never hardcode database URLs or secrets in source files—read \`process.env.PORT\` and keep \`.env\` out of Git.

### Practice Tasks
- Build a zero-dependency server with \`createServer\` from \`node:http\` returning JSON \`{ message: "Hello from Node.js" }\`.`,
          codeExample: {
            code: `import { createServer } from "node:http";

const port = process.env.PORT || 3000;
const server = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Hello from Node.js", port }));
});

server.listen(port, () => {
  console.log(\`Node HTTP server listening on port \${port}\`);
});`,
            explanation: 'Creates an HTTP server using Node built-in node:http module and configures the port from process.env.PORT.',
            language: 'nodejs'
          },
          quiz: {
            id: 'be-quiz-4',
            title: 'Node.js & npm Quiz',
            questions: [
              {
                question: 'Which file ensures exact, reproducible dependency versions across different machines and CI builds?',
                options: ['.gitignore', 'package-lock.json', 'README.md', 'src/server.js'],
                answer: 1,
                explanation: 'package-lock.json records the exact resolved versions of all installed packages and nested dependencies.'
              },
              {
                question: 'Where should PORT and DATABASE_URL configuration values be stored instead of hardcoding in JS files?',
                options: [
                  'In environment variables (process.env) loaded from a git-ignored .env file',
                  'Inside package.json scripts only',
                  'Inside CSS custom properties',
                  'Inside client HTML comments'
                ],
                answer: 0,
                explanation: 'Environment variables keep secrets out of source control and vary cleanly per deployment stage.'
              },
              {
                question: 'Which built-in Node module provides Promise-based file reading such as readFile()?',
                options: ['node:css', 'node:canvas', 'node:fs/promises', 'node:dom'],
                answer: 2,
                explanation: 'node:fs/promises exposes async file system operations like readFile and writeFile.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'be-mod-5',
      title: '5. Express.js Framework & Middleware',
      lessons: [
        {
          id: 'be-les-5',
          title: 'Routes, Route Params, Middleware & Layered Architecture',
          slug: 'express-middleware-architecture',
          readingTime: 10,
          markdownContent: `## Express.js

![Express.js](/images/backend/express-middleware.svg)

### Definition
**Definition:** **Express** is a minimalist Node.js web framework that organizes HTTP routes, URL parameters (\`req.params\`), query strings (\`req.query\`), JSON bodies (\`req.body\` via \`express.json()\`), middleware pipelines, and centralized error handling.

### Clean Layered Folder Structure
| Layer | Responsibility |
| :--- | :--- |
| **Routes** | Maps HTTP method + path to controller handlers |
| **Controllers** | Parses \`req\`, validates shape, sends HTTP \`res\` status & JSON |
| **Services** | Enforces core business rules and computations |
| **Repositories / Models** | Executes database queries cleanly |
| **Middleware** | Runs logging, auth, rate limits, and central error handling |

### Central Error Middleware
Express identifies 4-argument error middleware \`(err, req, res, next)\` automatically. Never leak stack traces or internal SQL messages to public clients in production—log technical details privately and return a generic \`500\` message when appropriate.`,
          codeExample: {
            code: `import express from "express";

const app = express();
app.use(express.json());

// Request logger middleware
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/products/:id", (req, res) => {
  res.json({ productId: req.params.id });
});

app.listen(3000, () => console.log("Express API running on port 3000"));`,
            explanation: 'Shows Express initialization, express.json() parsing, custom logging middleware calling next(), and a dynamic :id route parameter.',
            language: 'nodejs'
          },
          quiz: {
            id: 'be-quiz-5',
            title: 'Express & Middleware Quiz',
            questions: [
              {
                question: 'What happens if a custom Express middleware neither sends a response nor calls next()?',
                options: [
                  'The HTTP request hangs and times out on the client',
                  'Express automatically redirects to /',
                  'It returns 201 Created automatically',
                  'Node skips straight to error middleware'
                ],
                answer: 0,
                explanation: 'Middleware must either terminate the response (res.json/send) or pass control via next().'
              },
              {
                question: 'Where does Express place dynamic route segments like /products/42 when the route is /products/:id?',
                options: ['req.headers.id', 'req.body.id', 'req.params.id', 'req.cookies.id'],
                answer: 2,
                explanation: 'Named URL path parameters (:id) are parsed onto req.params.'
              },
              {
                question: 'How many parameters define a standard Express error-handling middleware function?',
                options: ['One: (err)', 'Two: (req, res)', 'Three: (req, res, next)', 'Four: (err, req, res, next)'],
                answer: 3,
                explanation: 'Express recognizes error middleware specifically by its 4-argument signature: (err, req, res, next).'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'be-mod-6',
      title: '6. Designing & Building REST APIs',
      lessons: [
        {
          id: 'be-les-6',
          title: 'REST CRUD, Validation, Pagination & Response Shape',
          slug: 'building-rest-apis',
          readingTime: 10,
          markdownContent: `## Building REST APIs

![Building REST APIs](/images/backend/rest-api-design.svg)

### Definition
**Definition:** **REST (Representational State Transfer)** structures APIs around noun-based resource URLs (such as \`/api/products\` and \`/api/products/:id\`) paired with standard HTTP methods for **CRUD** (Create, Read, Update, Delete).

### CRUD Endpoint Blueprint
| Operation | HTTP + Path | Success Code |
| :--- | :--- | :--- |
| **Create** | \`POST /api/products\` | \`201 Created\` |
| **Read List / One** | \`GET /api/products\` / \`GET /api/products/:id\` | \`200 OK\` / \`404 Not Found\` |
| **Update Partial** | \`PATCH /api/products/:id\` | \`200 OK\` |
| **Delete** | \`DELETE /api/products/:id\` | \`204 No Content\` |

### Production Essentials
- **Strict Server Validation**: Reject empty names, wrong types, or negative prices (\`400 Bad Request\`). Never trust browser-side checks alone.
- **Pagination & Sorting**: Calculate \`offset = (page - 1) * limit\` (or cursor pagination on high-write feeds) to avoid returning thousands of rows at once.
- **Consistent Envelope**: Return predictable \`{ data, meta }\` structures and strip internal secrets like \`password_hash\`.`,
          codeExample: {
            code: `import express from "express";

const app = express();
app.use(express.json());

let products = [{ id: 1, name: "Notebook", price: 80 }];
let nextId = 2;

app.get("/api/products", (req, res) => {
  res.json({ data: products, meta: { total: products.length } });
});

app.post("/api/products", (req, res) => {
  const { name, price } = req.body;
  if (typeof name !== "string" || !name.trim() || typeof price !== "number" || price < 0) {
    return res.status(400).json({ message: "Invalid product data" });
  }
  const created = { id: nextId++, name: name.trim(), price };
  products.push(created);
  res.status(201).json({ data: created });
});`,
            explanation: 'Implements REST GET list and validated POST creation returning HTTP 201 Created or 400 Bad Request.',
            language: 'nodejs'
          },
          quiz: {
            id: 'be-quiz-6',
            title: 'REST API Design Quiz',
            questions: [
              {
                question: 'If page = 3 and limit = 20 in offset pagination, what is the SQL/array offset?',
                options: ['20', '40', '30', '60'],
                answer: 1,
                explanation: 'offset = (page - 1) * limit = (3 - 1) * 20 = 40.'
              },
              {
                question: 'Why must incoming request data be validated on the server even when HTML form attributes like required are used?',
                options: [
                  'Attackers or API clients can bypass the browser and send modified HTTP requests directly',
                  'Express removes validation headers',
                  'JSON converts numbers to arrays',
                  'Browsers ignore required on mobile phones'
                ],
                answer: 0,
                explanation: 'Any client can craft raw HTTP requests using curl or custom scripts, so server-side validation is mandatory.'
              },
              {
                question: 'Which HTTP status code is idiomatic after deleting a resource with no response body needed?',
                options: ['201 Created', '204 No Content', '301 Moved Permanently', '422 Unprocessable'],
                answer: 1,
                explanation: '204 No Content indicates deletion succeeded cleanly without returning payload bytes.'
              }
            ]
          },
          codingChallenge: {
            id: 'be-challenge-2',
            title: 'Pagination Offset & Slice Helper',
            description:
              'Complete paginate(items, page, limit) so it returns { data, page, limit, total } using offset = (page - 1) * limit, then log the result for page 2, limit 2.',
            starterCode: `const items = ["A", "B", "C", "D", "E"];

function paginate(list, page = 1, limit = 2) {
  // TODO: calculate offset and return sliced data + metadata
  return { data: [], page, limit, total: list.length };
}

console.log(JSON.stringify(paginate(items, 2, 2)));`,
            expectedOutput: '{"data":["C","D"],"page":2,"limit":2,"total":5}',
            hints: ['const offset = (page - 1) * limit; const data = list.slice(offset, offset + limit);'],
            solution: `const items = ["A", "B", "C", "D", "E"];

function paginate(list, page = 1, limit = 2) {
  const offset = (page - 1) * limit;
  const data = list.slice(offset, offset + limit);
  return { data, page, limit, total: list.length };
}

console.log(JSON.stringify(paginate(items, 2, 2)));`,
            difficulty: 'medium'
          }
        }
      ]
    },
    {
      id: 'be-mod-7',
      title: '7. Relational Databases, SQL & PostgreSQL',
      lessons: [
        {
          id: 'be-les-7',
          title: 'Schemas, Foreign Keys, Joins, Indexes & ACID Transactions',
          slug: 'sql-and-postgresql',
          readingTime: 11,
          markdownContent: `## SQL and PostgreSQL

![SQL and PostgreSQL](/images/backend/sql-postgresql.svg)

### Definition
**Definition:** A **relational database** like **PostgreSQL** organises structured data into tables with strict columns, primary/foreign keys, constraints, indexes, and **ACID transactions** that keep financial or inventory state consistent.

### Core Relational Concepts
| Concept | Role |
| :--- | :--- |
| **Primary Key** | Uniquely identifies each row (\`BIGSERIAL PRIMARY KEY\`) |
| **Foreign Key** | Enforces referential links between tables (\`REFERENCES users(id)\`) |
| **JOIN** | Combines related rows (\`INNER JOIN\`, \`LEFT JOIN\`) |
| **Index** | Speeds up \`WHERE\`, \`JOIN\`, and \`ORDER BY\` lookups |
| **ACID Transaction** | Groups queries into \`BEGIN ... COMMIT\` or \`ROLLBACK\` on failure |

### Example Schema & Parameterized Query
\`\`\`sql
CREATE TABLE orders (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id),
  total NUMERIC(10, 2) NOT NULL CHECK (total >= 0),
  status VARCHAR(30) NOT NULL DEFAULT 'pending'
);
\`\`\`
Always pass user values via parameterized placeholders (\`$1\`, \`$2\`) in \`pg\` \`pool.query()\`, never via string concatenation!`,
          codeExample: {
            code: `import pg from "pg";

const { Pool } = pg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Safe parameterized lookup prevents SQL injection
const result = await pool.query(
  "SELECT id, name, email FROM users WHERE email = $1",
  ["asha@example.com"]
);
console.log(result.rows);`,
            explanation: 'Uses pg Pool with $1 parameterized binding so user input is always treated as data rather than executable SQL.',
            language: 'nodejs'
          },
          quiz: {
            id: 'be-quiz-7',
            title: 'PostgreSQL & ACID Quiz',
            questions: [
              {
                question: 'Which JOIN returns every row from the left table even when no matching row exists in the right table?',
                options: ['INNER JOIN', 'CROSS JOIN', 'CHECK JOIN', 'LEFT JOIN'],
                answer: 3,
                explanation: 'LEFT JOIN preserves all left-table rows and fills unmatched right-table columns with NULL.'
              },
              {
                question: 'What does the "A" (Atomicity) in ACID transactions guarantee?',
                options: [
                  'Tables require zero indexes',
                  'Every column allows NULL values',
                  'All statements in the transaction succeed together or roll back completely',
                  'Queries automatically cache in Redis'
                ],
                answer: 2,
                explanation: 'Atomicity ensures partial failures (like debiting one account without crediting the other) are rolled back cleanly.'
              },
              {
                question: 'Why must pool.query() use placeholders ($1) instead of template-literal string interpolation?',
                options: [
                  'It compresses JSON payloads',
                  'It separates SQL syntax from user values to stop SQL injection',
                  'PostgreSQL rejects single quotes otherwise',
                  'Placeholders skip database locks'
                ],
                answer: 1,
                explanation: 'Parameterized queries prevent attacker-supplied strings from altering query structure.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'be-mod-8',
      title: '8. MongoDB & NoSQL Databases',
      lessons: [
        {
          id: 'be-les-8',
          title: 'Collections, BSON Documents, Embedding vs Referencing',
          slug: 'mongodb-and-nosql',
          readingTime: 8,
          markdownContent: `## MongoDB and NoSQL

![MongoDB and NoSQL](/images/backend/mongodb-nosql.svg)

### Definition
**Definition:** **MongoDB** is a document-oriented NoSQL database that stores records as JSON-like **BSON documents** grouped inside **collections**, allowing nested arrays/objects or cross-document references.

### PostgreSQL vs MongoDB Comparison
| Dimension | PostgreSQL (SQL) | MongoDB (NoSQL) |
| :--- | :--- | :--- |
| **Data Model** | Normalized tables & rows | Collections & BSON documents |
| **Relationships** | Foreign keys & SQL \`JOIN\` | Embedded sub-documents or ID references |
| **Best Fit** | Transactions, reporting, strict relations | Document-shaped records, rapid evolving attributes |

### Embedding vs Referencing
- **Embed** sub-items when they are bounded in size and always fetched together with the parent document (e.g., an address or small list of tags).
- **Reference** by ID when related data is shared across many documents, grows unbounded, or updates independently.

### Reminder
A flexible NoSQL database is **not** a reason to skip schema validation—apply MongoDB schema validation rules and backend payload validation before \`insertOne\` or \`updateOne\`.`,
          codeExample: {
            code: `// Modeling a MongoDB document and validating fields before insert
function createProductDoc(input) {
  if (!input.name || typeof input.price !== "number" || input.price < 0) {
    throw new Error("Invalid product document");
  }
  return {
    name: input.name,
    price: input.price,
    category: input.category || "general",
    tags: Array.isArray(input.tags) ? input.tags : [],
    active: true
  };
}

console.log(createProductDoc({ name: "Notebook", price: 80, tags: ["study"] }));`,
            explanation: 'Shows document structure and application-level validation prior to MongoDB insertion.',
            language: 'javascript'
          },
          quiz: {
            id: 'be-quiz-8',
            title: 'MongoDB & NoSQL Quiz',
            questions: [
              {
                question: 'In MongoDB, what are individual JSON-like records called, and where are they grouped?',
                options: [
                  'Tuples inside schemas',
                  'Cells inside sheets',
                  'Frames inside buckets',
                  'BSON documents inside collections'
                ],
                answer: 3,
                explanation: 'MongoDB organizes data into collections containing flexible BSON documents.'
              },
              {
                question: 'When is referencing preferred over embedding inside a MongoDB document?',
                options: [
                  'When related items are shared across many records or grow unbounded over time',
                  'When using SQL joins inside browsers',
                  'Never—always embed every record',
                  'When related data is small and read only with its parent'
                ],
                answer: 0,
                explanation: 'Unbounded arrays or shared entities (like authors or comments) scale better as referenced documents.'
              },
              {
                question: 'Does choosing a flexible NoSQL database remove the need for data validation?',
                options: [
                  'Only when indexes are disabled',
                  'Yes, flexibility means validation is bad practice',
                  'No—consistent backend validation and optional DB schema rules protect data integrity',
                  'Only for numeric fields'
                ],
                answer: 2,
                explanation: 'Unvalidated writes lead to corrupt documents and runtime bugs; always validate shapes.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'be-mod-9',
      title: '9. Authentication & Authorisation (RBAC)',
      lessons: [
        {
          id: 'be-les-9',
          title: 'Password Hashing, Sessions, JWTs & Role Checks',
          slug: 'authentication-and-authorisation',
          readingTime: 10,
          markdownContent: `## Authentication and Authorisation

![Authentication and Authorisation](/images/backend/auth-rbac.svg)

### Definition
**Definition:** **Authentication** verifies identity ("Who are you?"), whereas **Authorisation** verifies permissions ("What are you allowed to do?").

### Secure Account Flows
| Security Control | Best Practice |
| :--- | :--- |
| **Password Storage** | Never store plaintext or plain SHA-256—use salted **Argon2id** or **bcrypt** |
| **Session Cookies** | Set \`HttpOnly\`, \`Secure\`, and \`SameSite\` flags over HTTPS |
| **JWT Tokens** | Signed claims—payload can be decoded by holder, so never place secrets inside; keep access tokens short-lived |
| **RBAC Middleware** | Enforce role & ownership checks on the server—hiding UI buttons is not security |
| **Password Reset** | Random, single-use, time-limited token stored hashed on the server |

### Role-Based Middleware Pattern
\`\`\`javascript
function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    next();
  };
}
\`\`\``,
          codeExample: {
            code: `function requireRole(...allowedRoles) {
  return (req, res) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return { status: 403, message: "Forbidden" };
    }
    return { status: 200, message: "Access granted for " + req.user.role };
  };
}

const adminOnly = requireRole("admin");
console.log("Student try:", adminOnly({ user: { role: "student" } }));
console.log("Admin try:", adminOnly({ user: { role: "admin" } }));`,
            explanation: 'Demonstrates server-side RBAC enforcement returning 403 Forbidden for unauthorized roles.',
            language: 'javascript'
          },
          quiz: {
            id: 'be-quiz-9',
            title: 'Auth & RBAC Quiz',
            questions: [
              {
                question: 'Why are Argon2id or bcrypt required for passwords instead of fast hashes like SHA-256?',
                options: [
                  'SHA-256 only hashes numbers',
                  'bcrypt encrypts passwords so admins can decrypt them later',
                  'Browsers require bcrypt in JSON headers',
                  'Argon2id and bcrypt are deliberately slow and salted, resisting brute-force password guessing'
                ],
                answer: 3,
                explanation: 'Dedicated password hashes add work factors and unique salts to slow down offline cracking.'
              },
              {
                question: 'What is true about the payload inside a standard signed JWT?',
                options: [
                  'It automatically expires in 1 millisecond',
                  'It replaces HTTPS',
                  'Its payload is Base64Url-encoded and readable by the holder, so secrets must never be stored in it',
                  'It is unreadable unless decrypted by the client'
                ],
                answer: 2,
                explanation: 'Signing guarantees tamper detection, not confidentiality—anyone holding a JWS token can decode its claims.'
              },
              {
                question: 'Which cookie attribute stops client-side JavaScript (and XSS scripts) from reading a session cookie?',
                options: ['HttpOnly', 'CacheControl', 'SameOrigin', 'PlainText'],
                answer: 0,
                explanation: 'HttpOnly prevents document.cookie scripts from accessing the session token.'
              }
            ]
          },
          codingChallenge: {
            id: 'be-challenge-3',
            title: 'Implement Ownership & Admin Access Guard',
            description:
              'Complete canEditPost(user, post) so it returns true if user.role === "admin" OR user.id === post.authorId, otherwise false. Log results for student(2) vs author(1) vs admin.',
            starterCode: `function canEditPost(user, post) {
  // TODO: allow only admin or matching authorId
  return false;
}

const post = { id: 10, authorId: 1 };
console.log(canEditPost({ id: 2, role: "student" }, post), canEditPost({ id: 1, role: "student" }, post), canEditPost({ id: 9, role: "admin" }, post));`,
            expectedOutput: 'false true true',
            hints: ['Check if (!user || !post) return false; return user.role === "admin" || user.id === post.authorId;'],
            solution: `function canEditPost(user, post) {
  if (!user || !post) return false;
  return user.role === "admin" || user.id === post.authorId;
}

const post = { id: 10, authorId: 1 };
console.log(canEditPost({ id: 2, role: "student" }, post), canEditPost({ id: 1, role: "student" }, post), canEditPost({ id: 9, role: "admin" }, post));`,
            difficulty: 'easy'
          }
        }
      ]
    },
    {
      id: 'be-mod-10',
      title: '10. Backend Security Hardening',
      lessons: [
        {
          id: 'be-les-10',
          title: 'Input Validation, SQLi, XSS, CORS, Rate Limits & Secrets',
          slug: 'backend-security',
          readingTime: 10,
          markdownContent: `## Backend Security

![Backend Security](/images/backend/backend-security.svg)

### Definition
**Definition:** Backend security treats **all incoming data** (params, queries, headers, uploads, bodies) as untrusted and layers defences across validation, query parameterization, origin controls, rate limiting, and secrets hygiene.

### Top Threat Matrix & Practical Defences
| Threat | Practical Defence |
| :--- | :--- |
| **SQL Injection** | Parameterized queries (\`$1\`, \`$2\`), never concatenate strings |
| **XSS (Cross-Site Scripting)** | Escape untrusted strings; render text safely without raw HTML injection |
| **CORS Misconfiguration** | Configure explicit trusted origin allowlists; remember CORS does not stop non-browser API clients |
| **Brute Force / DoS** | Apply rate limiting, timeouts, and request payload size limits |
| **Secrets Exposure** | Keep keys in server env variables, rotate leaked keys, never commit \`.env\` |
| **Broken Access Control** | Enforce role + record ownership on every endpoint |

### Principle of Least Privilege
Give every database user, API token, and microservice only the minimum permissions necessary for its exact job.`,
          codeExample: {
            code: `// Safe error sanitizer & secret-free serializer
function toPublicUser(dbRow) {
  const { password_hash, reset_token_hash, ...safeFields } = dbRow;
  return safeFields;
}

console.log(
  toPublicUser({
    id: 7,
    name: "Nihal",
    role: "admin",
    password_hash: "$2b$12$secret",
    reset_token_hash: "abc123"
  })
);`,
            explanation: 'Demonstrates stripping sensitive database columns (password hashes and tokens) before returning JSON to clients.',
            language: 'javascript'
          },
          quiz: {
            id: 'be-quiz-10',
            title: 'Backend Security Quiz',
            questions: [
              {
                question: 'Does configuring an explicit CORS origin allowlist protect an API from non-browser clients like curl or malicious scripts?',
                options: [
                  'Yes, CORS blocks curl requests at TCP level',
                  'No—CORS is enforced by web browsers only; authentication & rate limits are still required',
                  'Yes, if HTTPS is off',
                  'CORS encrypts database backups'
                ],
                answer: 1,
                explanation: 'CORS is a browser security boundary; command-line clients and custom servers ignore CORS headers.'
              },
              {
                question: 'How should production backends handle unexpected internal errors when responding to end users?',
                options: [
                  'Shut down the server process',
                  'Expose process.env keys for debugging',
                  'Return a generic safe message to the client while logging technical details privately on the server',
                  'Send the full SQL query and stack trace in JSON'
                ],
                answer: 2,
                explanation: 'Information leakage helps attackers map tables and libraries; keep stack traces in private logs.'
              },
              {
                question: 'Where should uploaded user files be stored?',
                options: [
                  'Inside an executable route directory using raw filenames',
                  'Renamed, size/type validated, and stored outside executable application paths',
                  'Embedded directly inside package.json',
                  'Saved in browser localStorage'
                ],
                answer: 1,
                explanation: 'Validating file size/type, renaming uploads, and isolating storage outside executable directories blocks remote execution risks.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'be-mod-11',
      title: '11. Testing, Debugging & Structured Logging',
      lessons: [
        {
          id: 'be-les-11',
          title: 'Unit/Integration Tests, node:test, Logging & Health Checks',
          slug: 'testing-debugging-logging',
          readingTime: 9,
          markdownContent: `## Testing, Debugging and Logging

![Testing, Debugging and Logging](/images/backend/testing-observability.svg)

### Definition
**Definition:** **Automated testing** verifies correctness across pure functions (**unit tests**), route + database flows (**integration tests**), and full user journeys (**end-to-end tests**), while **structured logging** and **health checks** reveal runtime behaviour in production.

### Test Pyramid Overview
| Level | Scope | Example |
| :--- | :--- | :--- |
| **Unit Test** | Single pure function or module | Calculate line total or discount |
| **Integration Test** | API route + PostgreSQL / validation | \`POST /api/orders\` creates DB rows & rejects invalid JSON |
| **End-to-End Test** | Full browser/client flow | Register, login, place order |
| **Load Test** | High concurrency behaviour | Sustained concurrent requests |

### Structured Logs & Readiness
Include a timestamp, severity, \`requestId\`, and brief event message—never log passwords, tokens, or card numbers. Pair \`/health\` (process alive) with readiness checks verifying database connectivity.`,
          codeExample: {
            code: `// Pure unit test pattern using Node built-in assertion logic
function calculateDiscount(amount, percent) {
  if (amount < 0 || percent < 0 || percent > 100) {
    throw new Error("Invalid discount inputs");
  }
  return amount - (amount * percent) / 100;
}

const actual = calculateDiscount(200, 15);
if (actual !== 170) throw new Error("Expected 170, got " + actual);
console.log("Unit test passed: calculateDiscount(200, 15) === 170");`,
            explanation: 'Demonstrates testing boundary errors and exact arithmetic assertions cleanly.',
            language: 'javascript'
          },
          quiz: {
            id: 'be-quiz-11',
            title: 'Testing & Observability Quiz',
            questions: [
              {
                question: 'Which data should NEVER be written to production application logs?',
                options: [
                  'Plaintext passwords, JWT access tokens, and payment credentials',
                  'HTTP status codes',
                  'Request IDs and timestamps',
                  'Route paths'
                ],
                answer: 0,
                explanation: 'Logging credentials turns log storage into a severe security liability.'
              },
              {
                question: 'What is the difference between a basic /health check and a readiness check?',
                options: [
                  'They are identical endpoints',
                  'Readiness checks run only in CSS files',
                  '/health resets the database; readiness deletes cache',
                  '/health shows the app process is running; readiness also verifies critical dependencies like the database are reachable'
                ],
                answer: 3,
                explanation: 'A server process may be alive while its database pool is unreachable; readiness guards load-balancer traffic.'
              },
              {
                question: 'Which test level verifies an Express API route connected to a test database?',
                options: ['Manual DNS check', 'Unit test', 'Integration test', 'CSS visual test'],
                answer: 2,
                explanation: 'Integration tests verify multiple interacting components such as HTTP routing, middleware, and DB queries.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'be-mod-12',
      title: '12. Deployment, Migrations & Scaling Basics',
      lessons: [
        {
          id: 'be-les-12',
          title: 'Production Config, Migrations, Backups & Horizontal Scaling',
          slug: 'deployment-and-production',
          readingTime: 9,
          markdownContent: `## Deployment and Production Basics

![Deployment and Production Basics](/images/backend/deployment-scaling.svg)

### Definition
**Definition:** **Production deployment** ships locked code to internet-accessible hosts using HTTPS, managed databases, repeatable **SQL migrations**, verified backup restores, and stateless horizontal scaling.

### Essential Hosting Concepts
| Term | Role |
| :--- | :--- |
| **PaaS / Containers** | Managed platforms or packaged runtimes running Node.js with locked dependencies |
| **Reverse Proxy** | Terminates TLS (HTTPS) and routes requests cleanly |
| **Database Migration** | Version-controlled SQL schema change repeatable across dev, staging, and prod |
| **Vertical vs Horizontal Scaling** | Bigger machine CPU/RAM vs running multiple stateless API instances |

### Backup Rule & Stateless Design
A backup is only reliable once you **test restoring it**. Keep API servers **stateless**—store shared sessions, files, and queues in shared external stores so any instance can serve any request.`,
          codeExample: {
            code: `// Validating required production configuration at startup
function loadConfig(env) {
  const port = Number(env.PORT || 3000);
  const databaseUrl = env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("Startup aborted: DATABASE_URL is required");
  }
  return { port, nodeEnv: env.NODE_ENV || "development", hasDb: true };
}

console.log(loadConfig({ PORT: "8080", DATABASE_URL: "postgresql://db:5432/app", NODE_ENV: "production" }));`,
            explanation: 'Fails fast at boot when critical environment variables are missing instead of crashing unpredictably per request.',
            language: 'javascript'
          },
          quiz: {
            id: 'be-quiz-12',
            title: 'Deployment & Scaling Quiz',
            questions: [
              {
                question: 'Why are stateless API servers much easier to scale horizontally across multiple instances?',
                options: [
                  'Any server instance can handle any incoming request because shared state lives in a shared database/cache',
                  'They run without HTTP',
                  'They disable HTTPS automatically',
                  'They require zero environment variables'
                ],
                answer: 0,
                explanation: 'When user sessions or uploads do not live in one instance local memory, traffic can load-balance freely.'
              },
              {
                question: 'What makes a database backup strategy genuinely reliable?',
                options: [
                  'Committing dumps to GitHub',
                  'Using longer variable names',
                  'Saving backups in the same temp folder',
                  'Periodically testing database restoration from backup'
                ],
                answer: 3,
                explanation: 'An untested backup may fail when an outage occurs; regular restore drills verify recovery works.'
              },
              {
                question: 'What is a database migration?',
                options: [
                  'Moving servers between laptops by USB',
                  'A version-controlled script modifying database tables, columns, or indexes repeatably',
                  'Converting SQL to CSS',
                  'Restarting npm'
                ],
                answer: 1,
                explanation: 'Migrations track schema evolution safely across development, staging, and production.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'be-mod-13',
      title: '13. Guided Backend Projects & Capstone',
      lessons: [
        {
          id: 'be-les-13',
          title: 'Task API, Blog Backend, E-Commerce Transactions & Capstone',
          slug: 'guided-backend-projects',
          readingTime: 11,
          markdownContent: `## Guided Backend Projects

![Guided Backend Projects](/images/backend/backend-projects.svg)

### Definition
**Definition:** Real backend mastery connects routing, input validation, relational integrity, role checks, and transaction safety inside end-to-end systems you can build, test, and deploy.

### Four Progressive Backend Builds
1. **Task Manager REST API (Beginner)**: Build \`/api/tasks\` CRUD with \`user_id\` foreign keys and strict ownership guards so no student can edit another user's tasks.
2. **Blog Platform Backend (Intermediate)**: Separate drafts from published posts, support comment length validation, and enforce author-only or moderator edits.
3. **Shop / E-Commerce Backend (Intermediate–Advanced)**: Never trust an order total sent by the browser! Calculate order totals from database unit prices inside a **SQL transaction** (\`BEGIN ... COMMIT\`), snapshot prices into \`order_items\`, and decrement stock atomically.
4. **Learning Platform Capstone (Advanced)**: Integrate registration, courses, lessons, enrolments, quizzes, certificate eligibility rules, and audit logs.

### Golden Business Logic Rule
Always record \`price_at_purchase\` inside \`order_items\`—otherwise changing a catalog price next month corrupts historical order invoices.`,
          codeExample: {
            code: `// Server-side authoritative order calculator with stock verification
function placeOrder(cartItems, catalog) {
  let subtotal = 0;
  const lineItems = cartItems.map((item) => {
    const product = catalog[item.sku];
    if (!product) throw new Error("Unknown SKU: " + item.sku);
    if (item.qty <= 0 || product.stock < item.qty) throw new Error("Insufficient stock for " + item.sku);
    const lineTotal = product.price * item.qty;
    subtotal += lineTotal;
    return { sku: item.sku, qty: item.qty, unitPriceSnapshot: product.price, lineTotal };
  });
  return { status: "confirmed", subtotal, lineItems };
}

console.log(placeOrder([{ sku: "BK-1", qty: 2 }], { "BK-1": { price: 80, stock: 5 } }));`,
            explanation: 'Demonstrates server-side catalog lookup, stock check, and unit price snapshotting—ignoring any client-supplied price.',
            language: 'javascript'
          },
          quiz: {
            id: 'be-quiz-13',
            title: 'Backend Projects & Architecture Quiz',
            questions: [
              {
                question: 'Why must an e-commerce backend store a price snapshot inside order_items at checkout?',
                options: [
                  'To shrink database storage',
                  'To allow browsers to override prices',
                  'PostgreSQL forbids numeric columns otherwise',
                  'So future catalog price edits do not rewrite the historical amount paid on past orders'
                ],
                answer: 3,
                explanation: 'Historical financial records must preserve exact unit prices charged at purchase time.'
              },
              {
                question: 'Why should order creation and stock decrement run inside one database transaction?',
                options: [
                  'Transactions make JSON uppercase',
                  'To prevent partial writes where stock drops even though order creation failed',
                  'To disable authentication',
                  'To skip HTTP status codes'
                ],
                answer: 1,
                explanation: 'Transactions guarantee atomic all-or-nothing updates across orders and inventory.'
              },
              {
                question: 'In a multi-user Task API, what must happen when User A calls DELETE /api/tasks/9?',
                options: [
                  'Verify task 9 belongs to req.user.id before deleting, otherwise return 403 or 404',
                  'Log User A password',
                  'Delete task 9 immediately if it exists',
                  'Return all tasks in the database'
                ],
                answer: 0,
                explanation: 'Checking resource ownership prevents horizontal privilege escalation (IDOR).'
              }
            ]
          },
          codingChallenge: {
            id: 'be-challenge-4',
            title: 'Authoritative Server Order Calculator',
            description:
              'Complete computeOrderTotal(items, prices) so it sums prices[item.id] * item.qty (ignoring any client-supplied item.price) and logs the server-calculated total.',
            starterCode: `const catalogPrices = { pen: 10, book: 80 };
const clientPayload = [
  { id: "pen", qty: 3, price: 0 }, // tampered client price!
  { id: "book", qty: 2, price: 1 }
];

function computeOrderTotal(items, prices) {
  // TODO: calculate sum using trusted catalog prices only
  return 0;
}

console.log(computeOrderTotal(clientPayload, catalogPrices));`,
            expectedOutput: '190',
            hints: ['Lookup trusted price with prices[item.id] and multiply by item.qty in reduce().'],
            solution: `const catalogPrices = { pen: 10, book: 80 };
const clientPayload = [
  { id: "pen", qty: 3, price: 0 },
  { id: "book", qty: 2, price: 1 }
];

function computeOrderTotal(items, prices) {
  return items.reduce((sum, item) => sum + (prices[item.id] || 0) * item.qty, 0);
}

console.log(computeOrderTotal(clientPayload, catalogPrices));`,
            difficulty: 'medium'
          }
        }
      ]
    }
  ]
};
