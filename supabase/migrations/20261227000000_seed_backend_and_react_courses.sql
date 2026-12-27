-- =============================================================================
-- Virelith Migration: Seed Backend Development (Node.js & DBs) & React 19 Mastery
-- Safe, idempotent migration (NO TRUNCATE). Run in Supabase Dashboard SQL Editor.
-- =============================================================================

-- Course 9: Backend Development (Node.js & Databases) (backend)
INSERT INTO public.courses (id, title, slug, description, thumbnail, difficulty, estimated_hours, "order", status) VALUES ('a0e0a0e0-0000-0000-0000-000000000009', 'Backend Development (Node.js & Databases)', 'backend', 'Master server-side engineering end-to-end: HTTP foundations, modern async JavaScript, Node.js, Express middleware, REST APIs, PostgreSQL, MongoDB, authentication, security, testing, and deployment.', 'Backend', 'intermediate', 26, 9, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, thumbnail = EXCLUDED.thumbnail, difficulty = EXCLUDED.difficulty, estimated_hours = EXCLUDED.estimated_hours, "order" = EXCLUDED."order", status = EXCLUDED.status;
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('be-mod-1', (SELECT id FROM public.courses WHERE slug = 'backend' LIMIT 1), '1. Understanding Backend Development', 1) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('be-les-1', 'be-mod-1', 'Client-Server Architecture & Request Lifecycle', 'understanding-backend-development', '## Understanding Backend Development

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
5. **HTTP Response**: The server replies with a meaningful status code (e.g., `200 OK`, `201 Created`) and response payload.

### Core Terms to Master
- **API**: A defined contract allowing two software systems to exchange data cleanly.
- **Endpoint**: A specific URL path paired with an HTTP method (e.g., `POST /api/orders`).
- **Environment**: Configuration context such as `development` or `production`.

### Practice Tasks
- Trace a food-delivery checkout from client tap → backend price check → database write → confirmation response.
- Separate five tasks belonging strictly to the backend (hashing, price totals, role checks) from frontend UI tasks.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('be-mod-2', (SELECT id FROM public.courses WHERE slug = 'backend' LIMIT 1), '2. Web & HTTP Foundations', 2) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('be-les-2', 'be-mod-2', 'URLs, HTTP Methods, Status Codes, JSON & HTTPS', 'web-http-foundations', '## Web and HTTP Foundations

![Web and HTTP Foundations](/images/backend/http-foundations.svg)

### Definition
**Definition:** **HTTP (Hypertext Transfer Protocol)** is the request-response protocol connecting clients and servers across the web. **HTTPS** wraps HTTP inside **TLS encryption** so data in transit cannot be read or tampered with.

### URL Anatomy
Consider `https://api.example.com/products/42?currency=INR`:
- **Scheme**: `https` (encrypted transport)
- **Host**: `api.example.com` (resolved via DNS)
- **Path**: `/products/42` (identifies resource)
- **Query Parameter**: `currency=INR` (filtering, sorting, pagination)

### HTTP Methods & Status Codes
| Method | Typical Purpose | Example |
| :--- | :--- | :--- |
| **GET** | Read resource(s) without modifying state | `GET /api/products` |
| **POST** | Create a new resource or trigger action | `POST /api/orders` |
| **PUT** | Replace an entire resource | `PUT /api/users/8` |
| **PATCH** | Update selected fields | `PATCH /api/users/8` |
| **DELETE** | Remove a resource | `DELETE /api/products/42` |

| Status Group | Key Examples |
| :--- | :--- |
| **2xx Success** | `200 OK`, `201 Created`, `204 No Content` |
| **3xx Redirect** | `301 Moved Permanently`, `304 Not Modified` |
| **4xx Client Error** | `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `409 Conflict`, `429 Too Many Requests` |
| **5xx Server Error** | `500 Internal Server Error`, `502 Bad Gateway`, `503 Service Unavailable` |

### Syntax & Example
Remember: `401 Unauthorized` means authentication is missing or invalid; `403 Forbidden` means your identity is known, but you lack permission for that action. HTTPS protects transport only—you still need parameterized SQL and strong server validation.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('be-mod-3', (SELECT id FROM public.courses WHERE slug = 'backend' LIMIT 1), '3. JavaScript Essentials for Backend', 3) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('be-les-3', 'be-mod-3', 'Modern JS, Arrays, Modules, Promises & Async/Await', 'javascript-essentials-backend', '## JavaScript Essentials for Backend

![JavaScript Essentials for Backend](/images/backend/js-async-essentials.svg)

### Definition
**Definition:** Backend Node.js relies heavily on block-scoped variables (`const`/`let`), array transformations (`map`, `filter`, `find`), ES Modules (`import`/`export`), error boundaries (`try/catch`), and **Promises with `async/await`** for non-blocking I/O.

### Async/Await & Promises
| Promise State | Meaning |
| :--- | :--- |
| **pending** | Asynchronous operation (DB query, file read, API call) is still running |
| **fulfilled** | Operation completed with a result value |
| **rejected** | Operation failed with an `Error` caught by `try/catch` |

### Core Patterns
```javascript
const { name, role } = user;              // Destructuring
const adminUser = { ...user, role: "admin" }; // Immutable spread update
const affordable = products.filter(p => p.price < 500);
```

### Syntax & Example
Always validate `response.ok` when calling external APIs with `fetch()`, because HTTP 404/500 responses do not automatically throw unless handled.', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('be-mod-4', (SELECT id FROM public.courses WHERE slug = 'backend' LIMIT 1), '4. Node.js Runtime & npm', 4) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('be-les-4', 'be-mod-4', 'V8 Runtime, package.json, Built-in Modules & .env Config', 'nodejs-runtime-npm', '## Node.js and npm

![Node.js and npm](/images/backend/nodejs-runtime.svg)

### Definition
**Definition:** **Node.js** is a server-side JavaScript runtime built on Chrome''s V8 engine that adds file I/O (`node:fs/promises`), HTTP networking (`node:http`), path utilities (`node:path`), and process environment access (`process.env`).

### Project Setup & package.json
```json
{
  "name": "backend-learning",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node src/server.js",
    "dev": "node --watch src/server.js"
  }
}
```
- **`package.json`**: Stores project metadata, scripts, and direct dependency ranges.
- **`package-lock.json`**: Locks the exact resolved dependency tree for reproducible installs across machines.
- **Environment Variables**: Never hardcode database URLs or secrets in source files—read `process.env.PORT` and keep `.env` out of Git.

### Practice Tasks
- Build a zero-dependency server with `createServer` from `node:http` returning JSON `{ message: "Hello from Node.js" }`.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('be-mod-5', (SELECT id FROM public.courses WHERE slug = 'backend' LIMIT 1), '5. Express.js Framework & Middleware', 5) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('be-les-5', 'be-mod-5', 'Routes, Route Params, Middleware & Layered Architecture', 'express-middleware-architecture', '## Express.js

![Express.js](/images/backend/express-middleware.svg)

### Definition
**Definition:** **Express** is a minimalist Node.js web framework that organizes HTTP routes, URL parameters (`req.params`), query strings (`req.query`), JSON bodies (`req.body` via `express.json()`), middleware pipelines, and centralized error handling.

### Clean Layered Folder Structure
| Layer | Responsibility |
| :--- | :--- |
| **Routes** | Maps HTTP method + path to controller handlers |
| **Controllers** | Parses `req`, validates shape, sends HTTP `res` status & JSON |
| **Services** | Enforces core business rules and computations |
| **Repositories / Models** | Executes database queries cleanly |
| **Middleware** | Runs logging, auth, rate limits, and central error handling |

### Central Error Middleware
Express identifies 4-argument error middleware `(err, req, res, next)` automatically. Never leak stack traces or internal SQL messages to public clients in production—log technical details privately and return a generic `500` message when appropriate.', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('be-mod-6', (SELECT id FROM public.courses WHERE slug = 'backend' LIMIT 1), '6. Designing & Building REST APIs', 6) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('be-les-6', 'be-mod-6', 'REST CRUD, Validation, Pagination & Response Shape', 'building-rest-apis', '## Building REST APIs

![Building REST APIs](/images/backend/rest-api-design.svg)

### Definition
**Definition:** **REST (Representational State Transfer)** structures APIs around noun-based resource URLs (such as `/api/products` and `/api/products/:id`) paired with standard HTTP methods for **CRUD** (Create, Read, Update, Delete).

### CRUD Endpoint Blueprint
| Operation | HTTP + Path | Success Code |
| :--- | :--- | :--- |
| **Create** | `POST /api/products` | `201 Created` |
| **Read List / One** | `GET /api/products` / `GET /api/products/:id` | `200 OK` / `404 Not Found` |
| **Update Partial** | `PATCH /api/products/:id` | `200 OK` |
| **Delete** | `DELETE /api/products/:id` | `204 No Content` |

### Production Essentials
- **Strict Server Validation**: Reject empty names, wrong types, or negative prices (`400 Bad Request`). Never trust browser-side checks alone.
- **Pagination & Sorting**: Calculate `offset = (page - 1) * limit` (or cursor pagination on high-write feeds) to avoid returning thousands of rows at once.
- **Consistent Envelope**: Return predictable `{ data, meta }` structures and strip internal secrets like `password_hash`.', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('be-mod-7', (SELECT id FROM public.courses WHERE slug = 'backend' LIMIT 1), '7. Relational Databases, SQL & PostgreSQL', 7) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('be-les-7', 'be-mod-7', 'Schemas, Foreign Keys, Joins, Indexes & ACID Transactions', 'sql-and-postgresql', '## SQL and PostgreSQL

![SQL and PostgreSQL](/images/backend/sql-postgresql.svg)

### Definition
**Definition:** A **relational database** like **PostgreSQL** organises structured data into tables with strict columns, primary/foreign keys, constraints, indexes, and **ACID transactions** that keep financial or inventory state consistent.

### Core Relational Concepts
| Concept | Role |
| :--- | :--- |
| **Primary Key** | Uniquely identifies each row (`BIGSERIAL PRIMARY KEY`) |
| **Foreign Key** | Enforces referential links between tables (`REFERENCES users(id)`) |
| **JOIN** | Combines related rows (`INNER JOIN`, `LEFT JOIN`) |
| **Index** | Speeds up `WHERE`, `JOIN`, and `ORDER BY` lookups |
| **ACID Transaction** | Groups queries into `BEGIN ... COMMIT` or `ROLLBACK` on failure |

### Example Schema & Parameterized Query
```sql
CREATE TABLE orders (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id),
  total NUMERIC(10, 2) NOT NULL CHECK (total >= 0),
  status VARCHAR(30) NOT NULL DEFAULT ''pending''
);
```
Always pass user values via parameterized placeholders (`$1`, `$2`) in `pg` `pool.query()`, never via string concatenation!', 11, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('be-mod-8', (SELECT id FROM public.courses WHERE slug = 'backend' LIMIT 1), '8. MongoDB & NoSQL Databases', 8) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('be-les-8', 'be-mod-8', 'Collections, BSON Documents, Embedding vs Referencing', 'mongodb-and-nosql', '## MongoDB and NoSQL

![MongoDB and NoSQL](/images/backend/mongodb-nosql.svg)

### Definition
**Definition:** **MongoDB** is a document-oriented NoSQL database that stores records as JSON-like **BSON documents** grouped inside **collections**, allowing nested arrays/objects or cross-document references.

### PostgreSQL vs MongoDB Comparison
| Dimension | PostgreSQL (SQL) | MongoDB (NoSQL) |
| :--- | :--- | :--- |
| **Data Model** | Normalized tables & rows | Collections & BSON documents |
| **Relationships** | Foreign keys & SQL `JOIN` | Embedded sub-documents or ID references |
| **Best Fit** | Transactions, reporting, strict relations | Document-shaped records, rapid evolving attributes |

### Embedding vs Referencing
- **Embed** sub-items when they are bounded in size and always fetched together with the parent document (e.g., an address or small list of tags).
- **Reference** by ID when related data is shared across many documents, grows unbounded, or updates independently.

### Reminder
A flexible NoSQL database is **not** a reason to skip schema validation—apply MongoDB schema validation rules and backend payload validation before `insertOne` or `updateOne`.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('be-mod-9', (SELECT id FROM public.courses WHERE slug = 'backend' LIMIT 1), '9. Authentication & Authorisation (RBAC)', 9) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('be-les-9', 'be-mod-9', 'Password Hashing, Sessions, JWTs & Role Checks', 'authentication-and-authorisation', '## Authentication and Authorisation

![Authentication and Authorisation](/images/backend/auth-rbac.svg)

### Definition
**Definition:** **Authentication** verifies identity ("Who are you?"), whereas **Authorisation** verifies permissions ("What are you allowed to do?").

### Secure Account Flows
| Security Control | Best Practice |
| :--- | :--- |
| **Password Storage** | Never store plaintext or plain SHA-256—use salted **Argon2id** or **bcrypt** |
| **Session Cookies** | Set `HttpOnly`, `Secure`, and `SameSite` flags over HTTPS |
| **JWT Tokens** | Signed claims—payload can be decoded by holder, so never place secrets inside; keep access tokens short-lived |
| **RBAC Middleware** | Enforce role & ownership checks on the server—hiding UI buttons is not security |
| **Password Reset** | Random, single-use, time-limited token stored hashed on the server |

### Role-Based Middleware Pattern
```javascript
function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    next();
  };
}
```', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('be-mod-10', (SELECT id FROM public.courses WHERE slug = 'backend' LIMIT 1), '10. Backend Security Hardening', 10) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('be-les-10', 'be-mod-10', 'Input Validation, SQLi, XSS, CORS, Rate Limits & Secrets', 'backend-security', '## Backend Security

![Backend Security](/images/backend/backend-security.svg)

### Definition
**Definition:** Backend security treats **all incoming data** (params, queries, headers, uploads, bodies) as untrusted and layers defences across validation, query parameterization, origin controls, rate limiting, and secrets hygiene.

### Top Threat Matrix & Practical Defences
| Threat | Practical Defence |
| :--- | :--- |
| **SQL Injection** | Parameterized queries (`$1`, `$2`), never concatenate strings |
| **XSS (Cross-Site Scripting)** | Escape untrusted strings; render text safely without raw HTML injection |
| **CORS Misconfiguration** | Configure explicit trusted origin allowlists; remember CORS does not stop non-browser API clients |
| **Brute Force / DoS** | Apply rate limiting, timeouts, and request payload size limits |
| **Secrets Exposure** | Keep keys in server env variables, rotate leaked keys, never commit `.env` |
| **Broken Access Control** | Enforce role + record ownership on every endpoint |

### Principle of Least Privilege
Give every database user, API token, and microservice only the minimum permissions necessary for its exact job.', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('be-mod-11', (SELECT id FROM public.courses WHERE slug = 'backend' LIMIT 1), '11. Testing, Debugging & Structured Logging', 11) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('be-les-11', 'be-mod-11', 'Unit/Integration Tests, node:test, Logging & Health Checks', 'testing-debugging-logging', '## Testing, Debugging and Logging

![Testing, Debugging and Logging](/images/backend/testing-observability.svg)

### Definition
**Definition:** **Automated testing** verifies correctness across pure functions (**unit tests**), route + database flows (**integration tests**), and full user journeys (**end-to-end tests**), while **structured logging** and **health checks** reveal runtime behaviour in production.

### Test Pyramid Overview
| Level | Scope | Example |
| :--- | :--- | :--- |
| **Unit Test** | Single pure function or module | Calculate line total or discount |
| **Integration Test** | API route + PostgreSQL / validation | `POST /api/orders` creates DB rows & rejects invalid JSON |
| **End-to-End Test** | Full browser/client flow | Register, login, place order |
| **Load Test** | High concurrency behaviour | Sustained concurrent requests |

### Structured Logs & Readiness
Include a timestamp, severity, `requestId`, and brief event message—never log passwords, tokens, or card numbers. Pair `/health` (process alive) with readiness checks verifying database connectivity.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('be-mod-12', (SELECT id FROM public.courses WHERE slug = 'backend' LIMIT 1), '12. Deployment, Migrations & Scaling Basics', 12) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('be-les-12', 'be-mod-12', 'Production Config, Migrations, Backups & Horizontal Scaling', 'deployment-and-production', '## Deployment and Production Basics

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
A backup is only reliable once you **test restoring it**. Keep API servers **stateless**—store shared sessions, files, and queues in shared external stores so any instance can serve any request.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('be-mod-13', (SELECT id FROM public.courses WHERE slug = 'backend' LIMIT 1), '13. Guided Backend Projects & Capstone', 13) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('be-les-13', 'be-mod-13', 'Task API, Blog Backend, E-Commerce Transactions & Capstone', 'guided-backend-projects', '## Guided Backend Projects

![Guided Backend Projects](/images/backend/backend-projects.svg)

### Definition
**Definition:** Real backend mastery connects routing, input validation, relational integrity, role checks, and transaction safety inside end-to-end systems you can build, test, and deploy.

### Four Progressive Backend Builds
1. **Task Manager REST API (Beginner)**: Build `/api/tasks` CRUD with `user_id` foreign keys and strict ownership guards so no student can edit another user''s tasks.
2. **Blog Platform Backend (Intermediate)**: Separate drafts from published posts, support comment length validation, and enforce author-only or moderator edits.
3. **Shop / E-Commerce Backend (Intermediate–Advanced)**: Never trust an order total sent by the browser! Calculate order totals from database unit prices inside a **SQL transaction** (`BEGIN ... COMMIT`), snapshot prices into `order_items`, and decrement stock atomically.
4. **Learning Platform Capstone (Advanced)**: Integrate registration, courses, lessons, enrolments, quizzes, certificate eligibility rules, and audit logs.

### Golden Business Logic Rule
Always record `price_at_purchase` inside `order_items`—otherwise changing a catalog price next month corrupts historical order invoices.', 11, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";

-- Course 10: React 19 Practical Mastery (react)
INSERT INTO public.courses (id, title, slug, description, thumbnail, difficulty, estimated_hours, "order", status) VALUES ('a0e0a0e0-0000-0000-0000-000000000010', 'React 19 Practical Mastery', 'react', 'Learn modern React 19 (through 19.3) from first JSX component to production apps: props, useState, events, lists, controlled forms, Hooks, useEffect, Context, useReducer, refs, routing, and a complete Task Manager capstone.', 'React', 'intermediate', 24, 10, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, thumbnail = EXCLUDED.thumbnail, difficulty = EXCLUDED.difficulty, estimated_hours = EXCLUDED.estimated_hours, "order" = EXCLUDED."order", status = EXCLUDED.status;
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('react-mod-1', (SELECT id FROM public.courses WHERE slug = 'react' LIMIT 1), '1. React at a Glance & Essential JavaScript', 1) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('react-les-1', 'react-mod-1', 'Declarative UI, Render Cycle & Core Modern JavaScript', 'react-at-a-glance', '## React at a Glance & Essential JavaScript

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
| **`const` & Arrow Functions** | Event handlers, callbacks, concise helper transforms |
| **Object Destructuring** | Cleanly unpacks props (`function Card({ title, level })`) |
| **`map()`, `filter()`, `find()`** | Render UI lists, delete items, and derive totals |
| **Spread Syntax `...`** | Create new arrays/objects cleanly without mutating state |
| **Promises & `async/await`** | Load remote API data and manage loading states |

### Library vs Framework
React itself focuses on UI rendering. A full production setup often pairs React with a framework or specialized libraries for routing, server rendering, data loading, and deployment.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('react-mod-2', (SELECT id FROM public.courses WHERE slug = 'react' LIMIT 1), '2. Vite Setup & Project Structure', 2) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('react-les-2', 'react-mod-2', 'Bootstrapping with Vite, main.jsx, createRoot & StrictMode', 'vite-setup-structure', '## Setting Up React with Vite & Project Structure

![Setting Up React with Vite & Project Structure](/images/react/react-vite-structure.svg)

### Definition
**Definition:** **Vite** is the lightweight modern build tool recommended for creating and practicing React apps locally. *(Note: Create React App is deprecated in modern React guidance.)*

### Quick Setup Commands
```bash
npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install
npm run dev
```

### Anatomy of a Vite React Workspace
| File / Folder | Purpose |
| :--- | :--- |
| **`index.html`** | HTML shell holding `<div id="root"></div>` |
| **`src/main.jsx`** | Mounts `<App />` via `createRoot(...).render(<StrictMode><App /></StrictMode>)` |
| **`src/App.jsx`** | Root component organizing your pages and UI sections |
| **`public/`** | Static assets served directly as-is |
| **`package.json`** | Dependencies and scripts (`dev`, `build`, `preview`) |

### StrictMode Note
`<StrictMode>` intentionally runs extra development checks (including Effect setup/cleanup cycles) to expose missing cleanups early—this double-invocation does not happen in production.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('react-mod-3', (SELECT id FROM public.courses WHERE slug = 'react' LIMIT 1), '3. JSX: Writing UI with JavaScript', 3) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('react-les-3', 'react-mod-3', 'JSX Rules, Fragments, Expressions & HTML vs JSX Differences', 'jsx-syntax', '## JSX: Writing UI with JavaScript

![JSX: Writing UI with JavaScript](/images/react/react-jsx-syntax.svg)

### Definition
**Definition:** **JSX** is a JavaScript syntax extension that lets you write familiar HTML-like UI markup directly inside JavaScript components so UI structure and component logic live together.

### HTML vs JSX Side-by-Side
| HTML | React JSX |
| :--- | :--- |
| `class="card"` | `className="card"` |
| `for="email"` | `htmlFor="email"` |
| `onclick="save()"` | `onClick={save}` |
| `<br>` / `<img src="a.png">` | `<br />` / `<img src="a.png" />` |
| `style="color: red"` | `style={{ color: "red" }}` |

### Five Golden JSX Rules
1. Return **one** parent element (wrap siblings in a `<div>` or a Fragment `<>...</>`).
2. Explicitly **close every tag** (`<input />`, `<img />`).
3. Use `className` and camelCase event props (`onClick`, `onChange`).
4. Embed JavaScript **expressions** inside `{...}` (e.g., `{isAvailable ? "In stock" : "Out of stock"}`).
5. Do not put raw `if` or `for` statements directly inside curly braces—compute values before `return` or use ternaries/`map()`.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('react-mod-4', (SELECT id FROM public.courses WHERE slug = 'react' LIMIT 1), '4. Components & Props Passing', 4) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('react-les-4', 'react-mod-4', 'Reusable Components, Destructured Props, children & Defaults', 'components-and-props', '## Components and Props

![Components and Props](/images/react/react-components-props.svg)

### Definition
**Definition:** A **component** is a capitalized JavaScript function returning UI. **Props** are read-only inputs passed from parent to child components, including nested markup passed automatically via the special **`children`** prop.

### Key Component Design Rules
- **Capitalize Component Names**: `<CourseCard />` tells React this is your component; lowercase tags like `<article>` are HTML elements.
- **Render with JSX, Don''t Call Directly**: Always write `<CourseCard />`, never `CourseCard()`, so React tracks Hooks and re-renders cleanly.
- **Props Are Read-Only**: Never mutate incoming `props`. Own changing values in state in the parent and pass callbacks down.
- **Use `children` & Default Values**: Wrap reusable panels with `{children}` and assign JS defaults right in destructuring: `({ label = "Continue" })`.

### Example
```jsx
function Panel({ title, children }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}
```', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('react-mod-5', (SELECT id FROM public.courses WHERE slug = 'react' LIMIT 1), '5. State & the useState Hook', 5) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('react-les-5', 'react-mod-5', 'useState, Functional Updaters & Immutable Arrays/Objects', 'state-and-usestate', '## State and the useState Hook

![State and the useState Hook](/images/react/react-usestate.svg)

### Definition
**Definition:** **State** is memory a component retains across renders. Calling `useState(initialValue)` returns `[value, setValue]`; calling `setValue` schedules a fresh render with the new value.

### Why Local Variables Aren''t Enough
Updating a regular `let count = 0` variable does not tell React to update the screen—only calling the state setter triggers a re-render.

### Rules & Patterns for State
| Scenario | Safe Pattern |
| :--- | :--- |
| **Depends on previous state** | `setCount(prev => prev + 1)` (functional updater) |
| **Update object property** | `setUser(prev => ({ ...prev, city: "Surat" }))` |
| **Add to array** | `setItems(prev => [...prev, "React"])` |
| **Remove from array** | `setItems(prev => prev.filter(x => x !== "CSS"))` |
| **Derived calculation** | Calculate during render (`price * qty`); do not duplicate into extra state! |

### Caution
Never mutate state directly via `items.push()` or `user.city = ...`—always supply a newly created array or object.', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('react-mod-6', (SELECT id FROM public.courses WHERE slug = 'react' LIMIT 1), '6. Handling Events, Conditional UI & Lists', 6) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('react-les-6', 'react-mod-6', 'Event Functions, Conditional Operators & Stable List Keys', 'events-conditions-lists', '## Handling Events, Conditional Rendering & Lists

![Handling Events, Conditional Rendering & Lists](/images/react/react-events-lists.svg)

### Definition
**Definition:** React attaches event listeners via camelCase props (`onClick`, `onSubmit`), displays conditional UI branches with JavaScript `if`, ternaries, or `&&`, and renders collections via `map()` with stable **`key`** props.

### Event Pitfall: Pass a Function, Don''t Call It!
```jsx
<button onClick={handleSave}>Save</button>      // Correct
<button onClick={() => select(id)}>Edit</button> // Correct (passes args)
<button onClick={handleSave()}>Save</button>    // BUG: runs immediately during render!
```

### Keys & Empty States
- **Why `key` Matters**: A unique stable `course.id` lets React match added, removed, or reordered DOM rows accurately. Avoid array `index` as key whenever items can be inserted, deleted, or reordered.
- **Empty States**: Show helpful text like *"No courses found"* when `items.length === 0` instead of leaving blank whitespace.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('react-mod-7', (SELECT id FROM public.courses WHERE slug = 'react' LIMIT 1), '7. Controlled Forms & Input Validation', 7) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('react-les-7', 'react-mod-7', 'Controlled Inputs, Multi-Field Handlers, Checkboxes & Validation', 'forms-and-validation', '## Forms and Input Handling

![Forms and Input Handling](/images/react/react-forms-validation.svg)

### Definition
**Definition:** In a **controlled input**, React state is the single source of truth: an input displays `value={state}` (or `checked={bool}` for checkboxes) and updates state on every `onChange` event.

### Input Bindings Cheat Sheet
| Control Type | Value Prop | Update Expression |
| :--- | :--- | :--- |
| **Text / Email Input** | `value={name}` | `e => setName(e.target.value)` |
| **Checkbox** | `checked={accepted}` | `e => setAccepted(e.target.checked)` |
| **Select Dropdown** | `value={level}` | `e => setLevel(e.target.value)` |
| **Multi-Field Form** | `name="email"` + `value={form.email}` | `setForm(p => ({ ...p, [name]: value }))` |

### Accessibility & Validation Habit
Always pair every input with a real `<label htmlFor="...">`—placeholder text is **not** a label. Use client validation for quick UX feedback, while enforcing important validation on the server as well.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('react-mod-8', (SELECT id FROM public.courses WHERE slug = 'react' LIMIT 1), '8. Hooks Rules & Custom Hooks', 8) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('react-les-8', 'react-mod-8', 'Rules of Hooks, Core Hooks Table & Reusable Custom Hooks', 'hooks-and-custom-hooks', '## Hooks: Rules and Everyday Use

![Hooks: Rules and Everyday Use](/images/react/react-hooks-custom.svg)

### Definition
**Definition:** **Hooks** are `use...` functions letting function components tap into React state, effects, refs, context, and transitions. A **custom Hook** (`useOnlineStatus`) extracts reusable stateful logic across components without duplicating UI.

### The Rules of Hooks (Mandatory)
1. Call Hooks **only at the top level** of a function component or custom Hook—never inside `if`, loops, nested functions, or event handlers.
2. Call Hooks in the **exact same order on every render** so React matches internal state slots reliably.
3. Only invoke Hooks from React function components or other custom Hooks.

### Everyday Hooks Overview
| Hook | Core Responsibility |
| :--- | :--- |
| `useState` / `useReducer` | Component state & action-driven state transitions |
| `useEffect` | Synchronize with external systems (timers, events, network) |
| `useContext` | Read shared ancestor Context values cleanly |
| `useRef` | Persist mutable non-visual values or DOM node handles |
| `useMemo` / `useCallback` | Cache expensive values or function identity when profiling justifies it |
| `useId` / `useTransition` | Accessible IDs and non-urgent UI transitions |', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('react-mod-9', (SELECT id FROM public.courses WHERE slug = 'react' LIMIT 1), '9. useEffect, Cleanup & API Fetching', 9) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('react-les-9', 'react-mod-9', 'Dependencies, Effect Cleanup & AbortController API Requests', 'useeffect-and-api-fetching', '## useEffect & API Fetching

![useEffect & API Fetching](/images/react/react-useeffect.svg)

### Definition
**Definition:** `useEffect` synchronizes a React component with something **outside React** (browser listeners, timers, subscriptions, or network requests). Always return a **cleanup function** to undo timers, listeners, or in-flight fetches on unmount or dependency changes.

### Dependency Array Behaviour
| Syntax | When Effect Runs |
| :--- | :--- |
| `useEffect(fn)` | After **every** committed render |
| `useEffect(fn, [])` | After **initial mount** (+ cleanup on unmount) |
| `useEffect(fn, [userId])` | On mount and whenever `userId` changes (cleans up previous effect first) |

### Fetching Data Safely with Three UI States
1. **Check `response.ok`**: `fetch()` does NOT reject on HTTP 404 or 500 errors!
2. **Cancel Stale Requests**: Use `AbortController` and return `() => controller.abort()`.
3. **Render Loading, Error, and Empty/Success States**: Never leave users staring at blank screens—and never put secret API keys in frontend React code!

### Golden Litmus Test
Before writing `useEffect`, ask: *"Am I synchronizing with something outside React?"* If you are just deriving `fullName` from state, calculate it during render instead!', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('react-mod-10', (SELECT id FROM public.courses WHERE slug = 'react' LIMIT 1), '10. Sharing State: Lifting State, Context & useReducer', 10) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('react-les-10', 'react-mod-10', 'Single Source of Truth, React 19 Context Syntax & Reducers', 'sharing-state-context-reducer', '## Sharing State: Lifting State, Context and Reducer

![Sharing State: Lifting State, Context and Reducer](/images/react/react-shared-state.svg)

### Definition
**Definition:** React scales shared data cleanly across three tiers: **lifting state up** to a shared parent, distributing global values via **Context** (without prop drilling), and coordinating multi-action updates via **`useReducer`**.

### Choosing the Right State Pattern
| Tool | When It Is the Best Fit |
| :--- | :--- |
| **Props** | Passing data to direct children or nearby siblings |
| **Lifted State** | Two sibling components need the same single source of truth |
| **Context** | Many deep descendants read shared app values (theme, auth user) |
| **useReducer** | Multiple related state transitions driven by named actions |

### React 19 Context Syntax
In React 19, you can render the Context object directly in JSX (`<ThemeContext value="dark">...</ThemeContext>`), while older projects may still use `<ThemeContext.Provider value="dark">`.', 9, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('react-mod-11', (SELECT id FROM public.courses WHERE slug = 'react' LIMIT 1), '11. Refs & Direct DOM Access (useRef)', 11) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('react-les-11', 'react-mod-11', 'Persistent Mutable Values, DOM Focus & State vs Ref', 'refs-and-dom', '## Refs and the DOM

![Refs and the DOM](/images/react/react-refs-apis.svg)

### Definition
**Definition:** `useRef(initialValue)` returns a persistent `{ current }` object preserved across renders. Mutating `ref.current` does **not** trigger a re-render, making refs ideal for imperative DOM actions (like focusing an input) or storing timer IDs.

### Common Valid Uses for `useRef`
- Focus, scroll, or measure a real browser DOM element (`inputRef.current?.focus()`).
- Track a mutable interval/timeout ID across renders without forcing extra UI draws.
- Bridge imperative third-party canvas, map, or chart widgets with React.

### Critical Rule: Refs vs State
Never use `useRef` as a replacement for `useState` when displaying visible values—changing `ref.current` leaves the screen unchanged until something else renders.', 7, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('react-mod-12', (SELECT id FROM public.courses WHERE slug = 'react' LIMIT 1), '12. Styling React & Client-Side Routing', 12) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('react-les-12', 'react-mod-12', 'CSS Approaches, Responsive Layouts & SPA Navigation', 'styling-and-routing', '## Styling React Applications & Routing

![Styling React Applications & Routing](/images/react/react-styling-routing.svg)

### Definition
**Definition:** React imposes no single CSS tool—regular CSS files, CSS Modules, and utility CSS all work seamlessly—while **Single-Page Application (SPA) routing** (e.g., React Router or framework routes) maps URLs like `/courses` to UI views without reloading the HTML page.

### Styling Options Compared
| Method | Strength |
| :--- | :--- |
| **Regular CSS + `className`** | Zero runtime setup; works cleanly with responsive Grid/Flex |
| **CSS Modules** | Scopes class names locally per component, avoiding collisions |
| **Utility CSS (e.g. Tailwind)** | Composes responsive spacing & color tokens quickly in JSX |
| **Inline `style={{ }}`** | Handy for dynamic pixel/color values calculated at runtime |

### Production Routing Deployment Tip
When hosting a client-routed Vite SPA statically, configure fallback rewrites so refreshing a deep URL like `/courses/react` still serves `index.html` instead of a 404.', 8, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('react-mod-13', (SELECT id FROM public.courses WHERE slug = 'react' LIMIT 1), '13. React 19 / 19.3 Features, Performance & Accessibility', 13) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('react-les-13', 'react-mod-13', 'Actions, useOptimistic, use(), React 19.3, Compiler & Profiling', 'react-19-and-performance', '## React 19 / 19.3 Features, Performance & Accessibility

![React 19 / 19.3 Features, Performance & Accessibility](/images/react/react-19-performance.svg)

### Definition
**Definition:** **React 19 (through 19.3)** streamlines async form submissions (**Actions**, `useActionState`, `useOptimistic`, `useFormStatus`), lets components pass **`ref` as a normal prop** without `forwardRef`, reads resources with **`use()`**, and pairs with **React 19.3 View Transitions**, **Fragment Refs**, and the **React Compiler**.

### React 19 & 19.3 Feature Highlights
| Feature | What It Simplifies |
| :--- | :--- |
| **Form Actions & `useActionState`** | Built-in async form handling + pending/result states |
| **`useOptimistic`** | Immediate UI feedback while async mutation completes |
| **`ref` as a normal prop** | Removes boilerplate `forwardRef` wrappers |
| **`use(promiseOrContext)`** | Reads Promises/Context flexibly where allowed by API rules |
| **React 19.3 View Transitions & Fragment Refs** | Smooth state transition animations and grouped fragment DOM refs |
| **React Compiler** | Build-time auto-memoization reducing manual `useMemo` / `useCallback` |

### Performance & Accessibility Habits
- **Measure First**: Profile with React DevTools before prematurely adding `useMemo`.
- **Keep State Local**: Lifting state higher than needed forces extra subtrees to re-render.
- **Accessible Semantics**: Prefer `<button>`, `<main>`, `<nav>`, keyboard focus indicators, connected `<label>`s, and never rely on colour alone.', 10, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
INSERT INTO public.modules (id, course_id, title, "order") VALUES ('react-mod-14', (SELECT id FROM public.courses WHERE slug = 'react' LIMIT 1), '14. Mini Capstone: Task Manager & Interview Prep', 14) ON CONFLICT (id) DO UPDATE SET course_id = EXCLUDED.course_id, title = EXCLUDED.title, "order" = EXCLUDED."order";
INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") VALUES ('react-les-14', 'react-mod-14', 'Complete Vite Task Manager Build, Testing & Revision Sheet', 'task-manager-capstone', '## Mini Project: Task Manager & Revision Sheet

![Mini Project: Task Manager & Revision Sheet](/images/react/react-capstone-review.svg)

### Definition
**Definition:** The **Task Manager capstone** integrates Vite setup, child components (`TaskItem`), controlled input state, immutable updates (`addTask`, `toggleTask`, `deleteTask`), stable `crypto.randomUUID()` keys, derived summary counts, and empty states into one complete app.

### Complete Architecture Flow
1. `title` state controls the `<input>` cleanly inside `onSubmit={addTask}`.
2. `addTask` trims whitespace, skips blank inputs, and appends `{ id: crypto.randomUUID(), title, done: false }`.
3. `toggleTask(id)` maps over `tasks` and flips `done` immutably for the matching `id`.
4. `deleteTask(id)` filters out the matching `id`.
5. `completedCount` is **derived during render** via `tasks.filter(t => t.done).length`.
6. Each row renders `<TaskItem key={task.id} ... />`, and an empty message displays when `tasks.length === 0`.

### Testing Checklist
Test **user-visible behaviour** with React Testing Library (does the added task text render? does toggling update completed count?) and end-to-end user journeys with Playwright.', 12, 1) ON CONFLICT (id) DO UPDATE SET module_id = EXCLUDED.module_id, title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";
