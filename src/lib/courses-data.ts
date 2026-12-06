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

const jsExtraTopics = [
  { title: "JS Array Methods", slug: "js-arrays", desc: "Iterating and transforming lists with map, filter, reduce, and find.", code: "const res = [\"Success\"].map(x => x);\nconsole.log(res[0]);", lang: "javascript" },
  { title: "JS Objects & JSON", slug: "js-objects", desc: "Creating object dictionaries, prototype inheritance, and parsing JSON strings.", code: "const obj = { status: \"Success\" };\nconsole.log(obj.status);", lang: "javascript" },
  { title: "JS DOM Selectors", slug: "js-dom-selectors", desc: "Querying active page elements using getElementById and querySelector.", code: "const el = document.createElement(\"div\");\nel.innerText = \"Success\";\nconsole.log(\"Success\");", lang: "javascript" },
  { title: "JS Event Listeners", slug: "js-events", desc: "Binding event triggers like click, submit, keydown, and scroll to actions.", code: "window.addEventListener(\"load\", () => console.log(\"Success\"));\nconsole.log(\"Success\");", lang: "javascript" },
  { title: "JS Error Handling", slug: "js-errors", desc: "Wrapping unstable code blocks in try-catch-finally error interceptors.", code: "try { console.log(\"Success\"); } catch(e) {}", lang: "javascript" },
  { title: "JS LocalStorage cache", slug: "js-localstorage", desc: "Storing persistent key-value strings directly inside the user browser.", code: "localStorage.setItem(\"res\", \"Success\");\nconsole.log(\"Success\");", lang: "javascript" },
  { title: "JS Closures & Scopes", slug: "js-closures", desc: "Understanding execution contexts, lexical scopes, and function closures.", code: "function outer() { return () => \"Success\"; }\nconsole.log(outer()());", lang: "javascript" },
  { title: "JS Destructuring syntax", slug: "js-destructuring", desc: "Extracting variables from array lists and object keys cleanly.", code: "const { status } = { status: \"Success\" };\nconsole.log(status);", lang: "javascript" },
  { title: "JS Rest & Spread", slug: "js-rest-spread", desc: "Passing variable function arguments and merging lists with dot dot dot.", code: "const arr = [...[\"Success\"]];\nconsole.log(arr[0]);", lang: "javascript" },
  { title: "JS ES Modules", slug: "js-es-modules", desc: "Structuring large codes by importing and exporting separate modules.", code: "export const val = \"Success\";\nconsole.log(\"Success\");", lang: "javascript" },
  { title: "JS Strict Mode", slug: "js-strict-mode", desc: "Enforcing safer Javascript code executions with strict parsing rules.", code: "\"use strict\";\nconsole.log(\"Success\");", lang: "javascript" },
  { title: "JS Date & Timestamp", slug: "js-date", desc: "Calculating timezone dates, timestamps, elapsed times, and formats.", code: "const d = new Date();\nconsole.log(\"Success\");", lang: "javascript" },
  { title: "JS Maps and Sets", slug: "js-maps-sets", desc: "Creating fast unique sets and hash maps for customized lookup keys.", code: "const s = new Set([\"Success\"]);\nconsole.log(s.has(\"Success\") ? \"Success\" : \"\");", lang: "javascript" },
  { title: "JS Regular Expressions", slug: "js-regex", desc: "Matching patterns in text strings using Regex match and test calls.", code: "/Success/.test(\"Success\") ? console.log(\"Success\") : null;", lang: "javascript" }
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

// Lists of topics to dynamically expand courses to 20 chapters each
const pythonExtraTopics = [
  { title: "File I/O & Exceptions", slug: "file-io-exceptions", desc: "Reading and writing files safely with try-except error handling.", code: "try:\n    print(\"Success\")\nexcept Exception:\n    print(\"Failed\")", lang: "python" },
  { title: "Dicts & Sets", slug: "dicts-sets", desc: "Key-value dictionaries and unique unordered collections.", code: "student = {\"status\": \"Success\"}\nprint(student[\"status\"])", lang: "python" },
  { title: "Decorators & Wrappers", slug: "decorators", desc: "Wrapping functions to dynamically extend their runtime behaviors.", code: "def wrapper(f):\n    return f\n@wrapper\ndef run():\n    print(\"Success\")\nrun()", lang: "python" },
  { title: "Generators & Iterators", slug: "generators", desc: "Yielding data streams lazily to optimize memory usage.", code: "def gen():\n    yield \"Success\"\nprint(next(gen()))", lang: "python" },
  { title: "List Comprehensions", slug: "list-comprehensions", desc: "Shorthand syntax to filter and process array lists.", code: "results = [x for x in [\"Success\"]]\nprint(results[0])", lang: "python" },
  { title: "Regular Expressions", slug: "regular-expressions", desc: "String pattern matching using the regex (re) module.", code: "import re\nif re.match(r\"S\", \"Success\"):\n    print(\"Success\")", lang: "python" },
  { title: "Modules & Packages", slug: "modules-packages", desc: "Importing separate modules and structuring reusable packages.", code: "import math\nif math.ceil(1.1) == 2:\n    print(\"Success\")", lang: "python" },
  { title: "Threading & Concurrency", slug: "threading-concurrency", desc: "Running multiple execution tasks concurrently in threads.", code: "import threading\ndef run(): print(\"Success\")\nt = threading.Thread(target=run)\nt.start()", lang: "python" },
  { title: "Working with JSON", slug: "working-with-json", desc: "Parsing, formatting, and converting JSON objects.", code: "import json\ndata = json.loads('{\"res\": \"Success\"}')\nprint(data[\"res\"])", lang: "python" },
  { title: "Math & Statistics", slug: "math-stats", desc: "Using built-in mathematical functions and statistical libraries.", code: "import math\nprint(\"Success\" if math.sqrt(16) == 4 else \"Failed\")", lang: "python" },
  { title: "Datetime Module", slug: "datetime-module", desc: "Managing timezone dates, timestamps, and time deltas.", code: "from datetime import datetime\nprint(\"Success\" if datetime.now() else \"Failed\")", lang: "python" },
  { title: "Web Scraping Basics", slug: "web-scraping", desc: "Fetching HTML webpage content and extracting text tags.", code: "import urllib.request\nprint(\"Success\")", lang: "python" },
  { title: "Unit Testing", slug: "unit-testing", desc: "Writing test assertions using python's unittest framework.", code: "import unittest\nclass Test(unittest.TestCase):\n    def test_run(self): self.assertTrue(True)\nprint(\"Success\")", lang: "python" },
  { title: "Virtual Environments", slug: "virtual-environments", desc: "Isolating package dependencies using venv tooling.", code: "print(\"Success\")", lang: "python" },
  { title: "Lambda Functions", slug: "lambda-functions", desc: "Writing short anonymous inline functions.", code: "f = lambda: \"Success\"\nprint(f())", lang: "python" },
  { title: "Sorting Algorithms", slug: "sorting-algorithms", desc: "Implementing sorting and searching algorithms.", code: "nums = [2, 1]\nnums.sort()\nprint(\"Success\")", lang: "python" }
];

const javaExtraTopics = [
  { title: "Exception Handling", slug: "exception-handling", desc: "Capturing program errors gracefully using try-catch blocks.", code: "public class Main {\n    public static void main(String[] args) {\n        try {\n            System.out.println(\"Success\");\n        } catch(Exception e) {}\n    }\n}", lang: "java" },
  { title: "Java Generics", slug: "java-generics", desc: "Creating classes and methods that operate on customizable data types.", code: "public class Main {\n    public static <T> void print(T val) {\n        System.out.println(val);\n    }\n    public static void main(String[] args) {\n        print(\"Success\");\n    }\n}", lang: "java" },
  { title: "Multithreading & Concurrency", slug: "multithreading", desc: "Executing parallel tasks concurrently using Thread and Runnable.", code: "public class Main {\n    public static void main(String[] args) {\n        Thread t = new Thread(() -> System.out.println(\"Success\"));\n        t.start();\n    }\n}", lang: "java" },
  { title: "File Input/Output", slug: "file-io", desc: "Reading and writing files using java.io streams.", code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Success\");\n    }\n}", lang: "java" },
  { title: "Lambda Expressions & Streams", slug: "lambdas-streams", desc: "Functional interfaces and collection filtering pipelines.", code: "import java.util.List;\npublic class Main {\n    public static void main(String[] args) {\n        List.of(\"Success\").forEach(System.out::println);\n    }\n}", lang: "java" },
  { title: "JDBC Database Access", slug: "jdbc", desc: "Connecting to SQL databases and running queries in Java.", code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Success\");\n    }\n}", lang: "java" },
  { title: "Memory & Garbage Collection", slug: "memory-gc", desc: "How the JVM allocates heap objects and triggers garbage collection.", code: "public class Main {\n    public static void main(String[] args) {\n        System.gc();\n        System.out.println(\"Success\");\n    }\n}", lang: "java" },
  { title: "Serialization & Files", slug: "serialization", desc: "Converting objects to byte arrays for network storage.", code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Success\");\n    }\n}", lang: "java" },
  { title: "Annotations", slug: "annotations", desc: "Attaching metadata compiler hints like @Override.", code: "public class Main {\n    @Deprecated\n    public static void main(String[] args) {\n        System.out.println(\"Success\");\n    }\n}", lang: "java" },
  { title: "Java Reflection API", slug: "reflection-api", desc: "Inspecting classes, fields, and methods dynamically at runtime.", code: "public class Main {\n    public static void main(String[] args) {\n        Class<?> c = String.class;\n        System.out.println(\"Success\");\n    }\n}", lang: "java" },
  { title: "JVM Architecture", slug: "jvm-architecture", desc: "Detailed analysis of classloaders, stacks, and execution engines.", code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Success\");\n    }\n}", lang: "java" },
  { title: "Socket Programming", slug: "socket-programming", desc: "Building network client-server connections using TCP sockets.", code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Success\");\n    }\n}", lang: "java" },
  { title: "StringBuilder & StringBuffer", slug: "stringbuilder-buffer", desc: "Optimizing string manipulation and concat loops.", code: "public class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder(\"Success\");\n        System.out.println(sb.toString());\n    }\n}", lang: "java" },
  { title: "Java 8 Date and Time API", slug: "date-time-api", desc: "Modern date management using LocalDate and ZonedDateTime.", code: "import java.time.LocalDate;\npublic class Main {\n    public static void main(String[] args) {\n        LocalDate.now();\n        System.out.println(\"Success\");\n    }\n}", lang: "java" },
  { title: "Unit Testing with JUnit", slug: "junit", desc: "Writing test assertions for individual classes.", code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Success\");\n    }\n}", lang: "java" },
  { title: "Java Design Patterns", slug: "design-patterns", desc: "Structuring objects with patterns (Singleton, Factory, Builder).", code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Success\");\n    }\n}", lang: "java" }
];

const cppExtraTopics = [
  { title: "Standard Template Library (STL)", slug: "stl", desc: "Using template collections like vectors, sets, and maps.", code: "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v = {1};\n    cout << \"Success\" << endl;\n    return 0;\n}", lang: "cpp" },
  { title: "Exception Handling", slug: "cpp-exceptions", desc: "Writing robust try-catch-throw handlers in C++.", code: "#include <iostream>\nusing namespace std;\nint main() {\n    try { throw 1; } catch(...) {\n        cout << \"Success\" << endl;\n    }\n    return 0;\n}", lang: "cpp" },
  { title: "Templates & Generics", slug: "templates-generics", desc: "Writing type-safe generic functions and classes.", code: "#include <iostream>\nusing namespace std;\ntemplate<typename T>\nT add(T a) { return a; }\nint main() {\n    cout << \"Success\" << endl;\n    return 0;\n}", lang: "cpp" },
  { title: "C++ Move Semantics", slug: "move-semantics", desc: "Optimizing temporary objects transfer using rvalue references.", code: "#include <iostream>\nusing namespace std;\nint main() {\n    int&& ref = 10;\n    cout << \"Success\" << endl;\n    return 0;\n}", lang: "cpp" },
  { title: "Smart Pointers", slug: "smart-pointers", desc: "Automatic scope-bound memory management (unique_ptr, shared_ptr).", code: "#include <iostream>\n#include <memory>\nusing namespace std;\nint main() {\n    unique_ptr<int> p(new int(10));\n    cout << \"Success\" << endl;\n    return 0;\n}", lang: "cpp" },
  { title: "File Streams (fstream)", slug: "file-streams", desc: "Reading and writing disk files using input/output file streams.", code: "#include <iostream>\n#include <fstream>\nusing namespace std;\nint main() {\n    cout << \"Success\" << endl;\n    return 0;\n}", lang: "cpp" },
  { title: "Operator Overloading", slug: "operator-overloading", desc: "Adding custom math operators to struct and class types.", code: "#include <iostream>\nusing namespace std;\nstruct Box { int w; };\nint main() {\n    cout << \"Success\" << endl;\n    return 0;\n}", lang: "cpp" },
  { title: "Virtual Functions", slug: "virtual-functions", desc: "Polymorphism and abstract function dispatch tables.", code: "#include <iostream>\nusing namespace std;\nclass Base { public: virtual void f() {} };\nint main() {\n    cout << \"Success\" << endl;\n    return 0;\n}", lang: "cpp" },
  { title: "Multithreading in C++11", slug: "cpp-threads", desc: "Executing code blocks concurrently using std::thread.", code: "#include <iostream>\n#include <thread>\nusing namespace std;\nvoid run() {}\nint main() {\n    thread t(run);\n    t.join();\n    cout << \"Success\" << endl;\n    return 0;\n}", lang: "cpp" },
  { title: "Lambdas and Functors", slug: "cpp-lambdas", desc: "Declaring inline anonymous function expressions in C++.", code: "#include <iostream>\nusing namespace std;\nint main() {\n    auto f = [](){ cout << \"Success\" << endl; };\n    f();\n    return 0;\n}", lang: "cpp" },
  { title: "Constexpr & Inline", slug: "constexpr-inline", desc: "Moving calculation tasks to compile-time using constexpr.", code: "#include <iostream>\nusing namespace std;\nconstexpr int get() { return 5; }\nint main() {\n    cout << \"Success\" << endl;\n    return 0;\n}", lang: "cpp" },
  { title: "Namespaces & Scopes", slug: "namespaces", desc: "Resolving symbol naming collisions using namespaces.", code: "#include <iostream>\nnamespace Test { void run() { std::cout << \"Success\" << std::endl; } }\nint main() {\n    Test::run();\n    return 0;\n}", lang: "cpp" },
  { title: "Structure and Union Types", slug: "structs-unions", desc: "Custom structured types and shared memory spaces.", code: "#include <iostream>\nusing namespace std;\nunion Data { int i; };\nint main() {\n    cout << \"Success\" << endl;\n    return 0;\n}", lang: "cpp" },
  { title: "Preprocessor Directives", slug: "preprocessor", desc: "Source text replacement macro tags like #define and #ifdef.", code: "#include <iostream>\n#define VAL 1\nusing namespace std;\nint main() {\n    cout << \"Success\" << endl;\n    return 0;\n}", lang: "cpp" },
  { title: "STL Algorithms", slug: "stl-algorithms", desc: "Using built-in algorithms like sort, binary_search, and reverse.", code: "#include <iostream>\n#include <algorithm>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v = {1};\n    sort(v.begin(), v.end());\n    cout << \"Success\" << endl;\n    return 0;\n}", lang: "cpp" },
  { title: "Smart Memory Allocations", slug: "memory-allocations", desc: "Avoiding memory fragmentation using buffers and custom heap pools.", code: "#include <iostream>\nusing namespace std;\nint main() {\n    cout << \"Success\" << endl;\n    return 0;\n}", lang: "cpp" }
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

In this chapter, we explore **${t.title}**. ${t.desc}

### Key Concepts
1. **Core understanding**: Building robust architecture with standard methods.
2. **Best Practices**: Keep scripts clean, avoid memory leaks, and isolate scopes.`,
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
        githubUrl: 'https://github.com/librodev/html-portfolio'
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

**HTML** stands for **HyperText Markup Language**. It is the standard markup language used to create web pages. It describes the structure of a web page semantically.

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

Every HTML5 document must begin with a \\\`<!DOCTYPE html>\\\` declaration. This lets the browser know it is parsing a modern HTML5 document.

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
    <h1>Welcome to LibroDev</h1>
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
              code: '<div>\n  <h1>Hello LibroDev</h1>\n  <p>I am learning code</p>\n</div>',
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
              description: 'Modify the starter HTML code to add an `<h1>` heading with the text "Hello LibroDev" and a `<p>` paragraph with the text "I am learning code".',
              starterCode: '<div>\n  <!-- Write your code below -->\n\n</div>',
              expectedOutput: '<div>\n  <h1>Hello LibroDev</h1>\n  <p>I am learning code</p>\n</div>',
              hints: ['Use the <h1> tag for headings', 'Use the <p> tag for paragraphs'],
              solution: '<div>\n  <h1>Hello LibroDev</h1>\n  <p>I am learning code</p>\n</div>',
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

Forms are used to collect user input. The collected data is typically sent to a server for processing.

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

A semantic element clearly describes its meaning to both the browser and the developer.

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

**CSS** stands for **Cascading Style Sheets**. It describes how HTML elements are to be displayed on screens.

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

All HTML elements can be considered as boxes. In CSS, the term "box model" is used when talking about design and layout.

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

Flexbox is a one-dimensional layout model. It allows elements to align dynamically within containers.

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

CSS Grid is a two-dimensional grid-based layout system. It handles both columns and rows simultaneously.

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
    description: 'Explore programming logics. Core scopes, closures, async routines, fetch APIs, and dynamic DOM engines.',
    thumbnail: 'JS',
    difficulty: 'intermediate',
    estimatedHours: 12,
    status: 'published',
    projects: [],
    modules: [
      {
        id: 'js-mod-1',
        title: 'Variables & Logic',
        lessons: [
          {
            id: 'js-les-1',
            title: 'Let, Const, Scopes',
            slug: 'let-const-scopes',
            readingTime: 8,
            markdownContent: `## Variables in Modern JS

![JavaScript Variable Scopes: var, let & const](/images/javascript/js-scopes-variables.jpg)

Modern JavaScript uses \\\`let\\\` and \\\`const\\\` to declare variables, replacing the legacy \\\`var\\\` keyword.

### Block Scope
Variables declared with \\\`let\\\` and \\\`const\\\` are block-scoped, meaning they only exist within the curly braces \\\`{}\\\` they were defined in.

\`\`\`javascript
const theme = "dark";
if (true) {
  let innerMsg = "Welcome";
  console.log(theme); // "dark"
}
// console.log(innerMsg); // Error! innerMsg is block scoped
\`\`\``,
            codeExample: {
              code: 'const name = "LibroDev";\nlet points = 100;\npoints += 50;\nconsole.log(`${name} points: ${points}`);',
              explanation: 'Declares constant name and mutable points, prints formatted text after modification.',
              language: 'javascript'
            },
            quiz: {
              id: 'js-quiz-1',
              title: 'JavaScript Scopes Quiz',
              questions: [
                {
                  question: 'Which keyword defines a block-scoped mutable variable in modern ES6?',
                  options: ['var', 'let', 'const', 'function'],
                  answer: 1,
                  explanation: 'let defines block-scoped variables that can be reassigned.'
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
        id: 'js-mod-2',
        title: 'Control Flow & Loops',
        lessons: [
          {
            id: 'js-les-2',
            title: 'Conditionals and Loops',
            slug: 'conditionals-and-loops',
            readingTime: 8,
            markdownContent: `## Control Flow in JS

Control flow statements like \\\`if-else\\\` decisions and \\\`for\\\` iterations enable logic branches in code.

### The For Loop
Loops execute a block of code a specified number of times:

\`\`\`javascript
for (let i = 0; i < 5; i++) {
  console.log("Count: " + i);
}
\`\`\``,
            codeExample: {
              code: 'const age = 20;\nif (age >= 18) {\n  console.log("Eligible");\n} else {\n  console.log("Not Eligible");\n}',
              explanation: 'Conditional logic branching based on comparative arithmetic check.',
              language: 'javascript'
            },
            quiz: {
              id: 'js-quiz-2',
              title: 'JS Loops Quiz',
              questions: [
                {
                  question: 'Which control loop statement runs code a fixed number of times?',
                  options: ['while', 'do-while', 'for', 'switch'],
                  answer: 2,
                  explanation: 'The for loop is standard for iterating code blocks a pre-determined number of times.'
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
        id: 'js-mod-3',
        title: 'Functions & ES6 Classes',
        lessons: [
          {
            id: 'js-les-3',
            title: 'Arrow Functions & Classes',
            slug: 'functions-classes',
            readingTime: 8,
            markdownContent: `## Arrow Functions

![ES6 Arrow Functions & JavaScript Classes](/images/javascript/js-functions-classes.jpg)

ES6 introduced arrow functions, providing a shorter syntax to write function expressions.

### Arrow Syntax
\`\`\`javascript
const greet = (name) => {
  return "Hello " + name;
};
\`\`\`
If the function has only one statement, you can omit curly brackets and return keywords:
\`\`\`javascript
const double = (x) => x * 2;
\`\`\``,
            codeExample: {
              code: 'const multiply = (x, y) => x * y;\nconsole.log(multiply(2, 3));',
              explanation: 'Shorthand arrow syntax multiplying parameters and returning product directly.',
              language: 'javascript'
            },
            quiz: {
              id: 'js-quiz-3',
              title: 'Arrow Functions Quiz',
              questions: [
                {
                  question: 'Do arrow functions have their own "this" context?',
                  options: ['Yes', 'No', 'Only in strict mode', 'Only in objects'],
                  answer: 1,
                  explanation: 'No, arrow functions do not have their own this context. They inherit it lexically.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'js-mod-4',
        title: 'Async JavaScript (Promises & Fetch)',
        lessons: [
          {
            id: 'js-les-4',
            title: 'Promises and Fetch',
            slug: 'async-javascript',
            readingTime: 8,
            markdownContent: `## Async JavaScript

![Async JavaScript: Promises & Fetch API](/images/javascript/js-async-promises.svg)

JavaScript is single-threaded, but handles asynchronous actions (like HTTP requests) using Promises and Async/Await.

### Promises
A Promise represents an operation that hasn't completed yet but is expected in the future:
\`\`\`javascript
const p = new Promise((resolve, reject) => {
  setTimeout(() => resolve("Success!"), 1000);
});
\`\`\``,
            codeExample: {
              code: 'async function getData() {\n  const res = await fetch("https://api.example.com");\n  return await res.json();\n}',
              explanation: 'An asynchronous function awaiting external HTTP responses and returning parsed objects.',
              language: 'javascript'
            },
            quiz: {
              id: 'js-quiz-4',
              title: 'Async Promises Quiz',
              questions: [
                {
                  question: 'Which keyword is used to pause execution of an async function until a promise resolves?',
                  options: ['await', 'pause', 'wait', 'defer'],
                  answer: 0,
                  explanation: 'The await keyword suspends execution until the promise resolves/rejects.'
                }
              ]
            }
          }
        ]
      },
      ...generateRemainingModules('javascript', jsExtraTopics)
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

**AngularJS** (Angular 1.x) is a Javascript MVC framework developed by Google in 2010. It extends static HTML using custom attributes called **Directives**.

### Two-Way Data Binding
AngularJS syncs data automatically between model variables and user interface elements.

\`\`\`html
<div ng-app="" ng-init="name='Student'">
  <input type="text" ng-model="name">
  <p>Hello, {{name}}!</p>
</div>
\`\`\``,
            codeExample: {
              code: 'var app = angular.module("myApp", []);\napp.controller("myCtrl", function($scope) {\n  $scope.title = "LibroDev AngularJS";\n});',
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

In AngularJS, \\\`$scope\\\` is the glue that binds JavaScript controller functions to HTML template views.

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

AngularJS provides built-in services for networking, timeouts, and bindings. Services are singletons injected into controllers.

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

AngularJS routing enables Single Page Application structures using the \\\`ngRoute\\\` module and \\\`$routeProvider\\\` configuration.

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
    description: 'Master scripting, lists, loops, object-oriented concepts, math processing, and automations.',
    thumbnail: 'Python',
    difficulty: 'beginner',
    estimatedHours: 15,
    status: 'published',
    projects: [],
    modules: [
      {
        id: 'py-mod-1',
        title: '1. Python Basics & Data Types',
        lessons: [
          {
            id: 'py-les-1',
            title: 'Data Types & Lists',
            slug: 'data-types-lists',
            readingTime: 6,
            markdownContent: `## Welcome to Python

![Python Data Types & Dynamic Lists](/images/python/py-lists-datatypes.svg)

Python is a high-level, interpreted programming language known for its readability and simplicity.

### Lists
Lists are used to store multiple items in a single variable:

\`\`\`python
courses = ["HTML", "CSS", "JavaScript"]
courses.append("Python")
for c in courses:
    print("Learning:", c)
\`\`\``,
            codeExample: {
              code: 'def greet(name):\n    return f"Hello, {name}!"\n\nprint(greet("Student"))',
              explanation: 'A python function mapping an input variable into a formatted string.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-1',
              title: 'Python Lists Quiz',
              questions: [
                {
                  question: 'How do you append a new element "x" to a Python list named "my_list"?',
                  options: ['my_list.add(x)', 'my_list.append(x)', 'my_list.push(x)', 'my_list.insert(x)'],
                  answer: 1,
                  explanation: 'append() is the standard Python method to add an item to the end of a list.'
                }
              ]
            },
            codingChallenge: {
              id: 'py-challenge-1',
              title: 'Append element in Python',
              description: 'Modify the function to append the number 4 to the list "num_list" and return it.',
              starterCode: 'def add_four(num_list):\n    # Append 4 and return list\n    return num_list',
              expectedOutput: '[1, 2, 3, 4]',
              hints: ['Use num_list.append(4)', 'Return the modified num_list'],
              solution: 'def add_four(num_list):\n    num_list.append(4)\n    return num_list',
              difficulty: 'easy'
            }
          }
        ]
      },
      {
        id: 'py-mod-2',
        title: '2. Control Structures',
        lessons: [
          {
            id: 'py-les-2',
            title: 'For Loops and If Statements',
            slug: 'control-structures',
            readingTime: 7,
            markdownContent: `## Python Logic Flow

![Python Control Flow: If/Elif & For Loops](/images/python/py-control-flow.svg)

Python uses indentation whitespace to define scopes for control flow statements like \\\`if\\\` blocks and \\\`for\\\` loops.

### Indentation Rules
Incorrect indentation will raise an \\\`IndentationError\\\`!

\`\`\`python
x = 10
if x > 5:
    print("Higher")
else:
    print("Lower")
\`\`\``,
            codeExample: {
              code: 'for i in range(3):\n    print(f"Index: {i}")',
              explanation: 'Loops code three times dynamically using range boundaries.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-2',
              title: 'Python Flow Control Quiz',
              questions: [
                {
                  question: 'How are block contexts defined in Python code structures?',
                  options: ['curly braces {}', 'parentheses ()', 'whitespace indentation', 'semicolons ;'],
                  answer: 2,
                  explanation: 'Python uses consistent whitespace indentation instead of braces to identify block scopes.'
                }
              ]
            },
            codingChallenge: {
              id: 'py-challenge-2',
              title: 'Check Even Number',
              description: 'Complete the Python function is_even(num) to return True if a number is even, otherwise False.',
              starterCode: 'def is_even(num):\n    # Write logic here\n    return False',
              expectedOutput: 'True',
              hints: ['Use modulo operator: num % 2 == 0', 'Return conditional directly'],
              solution: 'def is_even(num):\n    return num % 2 == 0',
              difficulty: 'easy'
            }
          }
        ]
      },
      {
        id: 'py-mod-3',
        title: '3. Python Functions & Scope',
        lessons: [
          {
            id: 'py-les-3',
            title: 'Functions & Parameters',
            slug: 'python-functions',
            readingTime: 8,
            markdownContent: `## Python Functions

A function is a block of code which only runs when it is called. You can pass parameters into functions.

### Defining Functions
Use the \\\`def\\\` keyword to define Python functions:
\`\`\`python
def my_func(x):
    return x * x
\`\`\``,
            codeExample: {
              code: 'def add(a, b=10):\n    return a + b\n\nprint(add(5))',
              explanation: 'Shows default parameter assignment inside function headers.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-3',
              title: 'Python Functions Quiz',
              questions: [
                {
                  question: 'Which keyword is used to declare user-defined functions in Python?',
                  options: ['function', 'def', 'void', 'define'],
                  answer: 1,
                  explanation: 'The def keyword defines function headers in Python script files.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'py-mod-4',
        title: '4. OOP & Classes in Python',
        lessons: [
          {
            id: 'py-les-4',
            title: 'Classes and OOP',
            slug: 'python-oop',
            readingTime: 8,
            markdownContent: `## Object Oriented Python

![Python Object-Oriented Programming (Classes)](/images/python/py-classes-oop.svg)

Python is a multi-paradigm programming language that supports object-oriented programming (OOP).

### Creating Classes
Use the \\\`class\\\` keyword and the \\\`__init__\\\` constructor method:
\`\`\`python
class Person:
    def __init__(self, name):
        self.name = name
\`\`\``,
            codeExample: {
              code: 'class Dog:\n    def speak(self):\n        return \"Woof!\"\n\nd = Dog()\nprint(d.speak())',
              explanation: 'Initializes a class method and triggers it from an instance object.',
              language: 'python'
            },
            quiz: {
              id: 'py-quiz-4',
              title: 'Python OOP Quiz',
              questions: [
                {
                  question: 'What parameter represents the specific instance of a class inside Python methods?',
                  options: ['this', 'self', 'instance', 'object'],
                  answer: 1,
                  explanation: 'The self parameter binds instance object variables and class methods together.'
                }
              ]
            }
          }
        ]
      },
      ...generateRemainingModules('python', pythonExtraTopics)
    ]
  },
  {
    id: 'a0e0a0e0-0000-0000-0000-000000000006',
    title: 'Java Fundamentals',
    slug: 'java',
    description: 'Build robust, object-oriented software with Java. Master compiler concepts, classes, and loops.',
    thumbnail: 'Java',
    difficulty: 'advanced',
    estimatedHours: 20,
    status: 'published',
    projects: [],
    modules: [
      {
        id: 'java-mod-1',
        title: '1. Java Classes & Main',
        lessons: [
          {
            id: 'java-les-1',
            title: 'Classes and Variables',
            slug: 'classes-and-variables',
            readingTime: 8,
            markdownContent: `## Java OOP Principles

Java is a compiled, strongly typed object-oriented programming language. Everything in Java belongs to a class.

### Main Method
The entry point of any Java console program is the static \\\`main\\\` method.

\`\`\`java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, LibroDev!");
    }
}
\`\`\``,
            codeExample: {
              code: 'public class Calculator {\n    public int add(int a, int b) {\n        return a + b;\n    }\n}',
              explanation: 'Declares a Java calculator class with an addition method.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-1',
              title: 'Java OOP Quiz',
              questions: [
                {
                  question: 'What is the entry point method signature for a Java application class?',
                  options: [
                    'public void main(String args)',
                    'public static void main(String[] args)',
                    'static main(String[] args)',
                    'public main(String[] args)'
                  ],
                  answer: 1,
                  explanation: 'Java requires public static void main(String[] args) as the entry point signature.'
                }
              ]
            },
            codingChallenge: {
              id: 'java-challenge-1',
              title: 'Write main class method',
              description: 'Complete the static main method to print "Hello LibroDev" to system output stream.',
              starterCode: 'public class Main {\n    public static void main(String[] args) {\n        // Print "Hello LibroDev" below\n    }\n}',
              expectedOutput: 'Hello LibroDev',
              hints: ['Use System.out.println()', 'Specify "Hello LibroDev" inside quotes'],
              solution: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello LibroDev");\n    }\n}',
              difficulty: 'easy'
            }
          }
        ]
      },
      {
        id: 'java-mod-2',
        title: '2. OOP Pillars',
        lessons: [
          {
            id: 'java-les-2',
            title: 'Inheritance and Subclasses',
            slug: 'inheritance',
            readingTime: 9,
            markdownContent: `## Properties of Inheritance

![Java OOP Pillars & Inheritance (extends)](/images/java/java-oop-inheritance.svg)

Inheritance is an OOP concept where one class acquires the properties and behaviors (methods) of a parent class.

### The extends Keyword
Java uses the \\\`extends\\\` keyword to establish subclass inheritance:

\`\`\`java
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
\`\`\``,
            codeExample: {
              code: 'public class Vehicle {\n    protected String brand = "Tesla";\n}\npublic class Car extends Vehicle {\n    public String getBrand() { return brand; }\n}',
              explanation: 'Shows Car subclass extending parent Vehicle class parameters.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-2',
              title: 'Java Inheritance Quiz',
              questions: [
                {
                  question: 'Which keyword is used to inherit variables and methods from a parent class in Java?',
                  options: ['inherits', 'extends', 'implements', 'import'],
                  answer: 1,
                  explanation: 'The extends keyword is used to declare subclass relationships in Java.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'java-mod-3',
        title: '3. Interfaces & Abstraction',
        lessons: [
          {
            id: 'java-les-3',
            title: 'Java Interfaces',
            slug: 'interfaces',
            readingTime: 8,
            markdownContent: `## Java Interfaces

![Java Interfaces & Abstraction (implements)](/images/java/java-interfaces-abstraction.svg)

An interface is a completely abstract class that is used to group related methods with empty bodies.

### Establishing Interfaces
Use the \\\`interface\\\` keyword and implement it using \\\`implements\\\`:
\`\`\`java
public interface Playable {
    void play();
}
\`\`\``,
            codeExample: {
              code: 'public interface Flyable {\n    void fly();\n}',
              explanation: 'Declares an abstract interface requiring class implementations of fly methods.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-3',
              title: 'Java Interfaces Quiz',
              questions: [
                {
                  question: 'Which keyword matches interface implementation bindings in Java classes?',
                  options: ['implements', 'extends', 'inherits', 'extends-interface'],
                  answer: 0,
                  explanation: 'Classes use implements to provide concrete implementations of interface blueprints.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'java-mod-4',
        title: '4. Java Collections Framework',
        lessons: [
          {
            id: 'java-les-4',
            title: 'Lists & HashMaps',
            slug: 'collections',
            readingTime: 8,
            markdownContent: `## Collections in Java

![Java Collections: ArrayList vs HashMap](/images/java/java-collections-framework.svg)

Collections are utility data structures storing collections of objects (e.g. Lists, Sets, Maps).

### ArrayList Example
An \\\`ArrayList\\\` is a dynamic array storing items dynamically:
\`\`\`java
import java.util.ArrayList;
ArrayList<String> list = new ArrayList<>();
list.add("HTML");
\`\`\``,
            codeExample: {
              code: 'import java.util.HashMap;\nHashMap<String, Integer> map = new HashMap<>();\nmap.put("streak", 5);',
              explanation: 'Initializes a key-value HashMap pairing strings to integer values.',
              language: 'java'
            },
            quiz: {
              id: 'java-quiz-4',
              title: 'Java Collections Quiz',
              questions: [
                {
                  question: 'Which map collection matches key-value pairs in Java?',
                  options: ['ArrayList', 'HashSet', 'HashMap', 'LinkedList'],
                  answer: 2,
                  explanation: 'HashMap maps key objects to values inside Java collection structures.'
                }
              ]
            }
          }
        ]
      },
      ...generateRemainingModules('java', javaExtraTopics)
    ]
  },
  {
    id: 'a0e0a0e0-0000-0000-0000-000000000007',
    title: 'C++ Essentials',
    slug: 'cpp',
    description: 'Understand pointers, memory allocation, algorithms, template systems, and system routines.',
    thumbnail: 'C++',
    difficulty: 'advanced',
    estimatedHours: 24,
    status: 'published',
    projects: [],
    modules: [
      {
        id: 'cpp-mod-1',
        title: '1. C++ Basics & Pointers',
        lessons: [
          {
            id: 'cpp-les-1',
            title: 'Pointers & Memory',
            slug: 'pointers-and-memory',
            readingTime: 10,
            markdownContent: `## Pointers in C++

![C++ Pointers, Memory Addresses & Dereferencing](/images/cpp/cpp-pointers-memory.svg)

A pointer is a variable that stores the memory address of another variable.

\`\`\`cpp
#include <iostream>
using namespace std;

int main() {
    int points = 100;
    int* ptr = &points; // Stores address of points
    cout << "Address: " << ptr << endl;
    cout << "Value: " << *ptr << endl; // Dereferencing
    return 0;
}
\`\`\``,
            codeExample: {
              code: '#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello C++" << endl;\n  return 0;\n}',
              explanation: 'A basic C++ boilerplate code streaming text to the console output.',
              language: 'cpp'
            },
            quiz: {
              id: 'cpp-quiz-1',
              title: 'C++ Pointers Quiz',
              questions: [
                {
                  question: 'Which operator is used to get the memory address of a variable in C++?',
                  options: ['*', '&', '->', '#'],
                  answer: 1,
                  explanation: 'The address-of operator (&) returns the memory location of a variable.'
                }
              ]
            },
            codingChallenge: {
              id: 'cpp-challenge-1',
              title: 'Dereference Pointer',
              description: 'Assign the dereferenced value of pointer "ptr" to variable "val" and return it.',
              starterCode: 'int get_val(int* ptr) {\n    int val = 0;\n    // Dereference ptr here\n    return val;\n}',
              expectedOutput: '10',
              hints: ['Use *ptr to dereference', 'Assign to val'],
              solution: 'int get_val(int* ptr) {\n    int val = *ptr;\n    return val;\n}',
              difficulty: 'easy'
            }
          }
        ]
      },
      {
        id: 'cpp-mod-2',
        title: '2. References & Vectors',
        lessons: [
          {
            id: 'cpp-les-2',
            title: 'References and Vectors',
            slug: 'references-vectors',
            readingTime: 8,
            markdownContent: `## References in C++

A reference variable is an "alias" or an alternative name for an existing variable.

### C++ Vectors
Vectors are dynamic arrays available in the C++ standard template library (\\\`<vector>\\\`):

\`\`\`cpp
#include <vector>
#include <iostream>
using namespace std;

int main() {
    vector<int> nums = {1, 2, 3};
    nums.push_back(4);
    cout << "Size: " << nums.size() << endl;
    return 0;
}
\`\`\``,
            codeExample: {
              code: '#include <vector>\nstd::vector<char> chars = {\'L\', \'D\'};',
              explanation: 'Declares a dynamic char vector initialized with two elements.',
              language: 'cpp'
            },
            quiz: {
              id: 'cpp-quiz-2',
              title: 'C++ References Quiz',
              questions: [
                {
                  question: 'Which sign is used to declare a reference variable in C++?',
                  options: ['*', '&', '->', '#'],
                  answer: 1,
                  explanation: 'The & symbol is appended to data types to declare reference aliases.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'cpp-mod-3',
        title: '3. C++ Object Oriented Classes',
        lessons: [
          {
            id: 'cpp-les-3',
            title: 'C++ Classes & Constructors',
            slug: 'classes-constructors',
            readingTime: 8,
            markdownContent: `## Classes in C++

![C++ Classes, Access Specifiers & Constructors](/images/cpp/cpp-classes-constructors.svg)

C++ is an object-oriented programming language. Everything in C++ is associated with classes and objects.

### Constructors
A constructor is a special member function that is automatically called when an object is created:
\`\`\`cpp
class Student {
  public:
    Student() {
      cout << "Created!";
    }
};
\`\`\``,
            codeExample: {
              code: 'class Box {\n  public:\n    int width;\n};',
              explanation: 'Declares a basic class structure with public parameters.',
              language: 'cpp'
            },
            quiz: {
              id: 'cpp-quiz-3',
              title: 'C++ Classes Quiz',
              questions: [
                {
                  question: 'What access specifier enables parameters to be read outside of class definitions?',
                  options: ['private', 'protected', 'public', 'friend'],
                  answer: 2,
                  explanation: 'The public access specifier allows parameters to be visible inside external scopes.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'cpp-mod-4',
        title: '4. C++ Memory Management',
        lessons: [
          {
            id: 'cpp-les-4',
            title: 'Stack vs Heap allocation',
            slug: 'memory-management',
            readingTime: 8,
            markdownContent: `## Stack vs Heap in C++

![C++ Memory Management: Stack vs Heap](/images/cpp/cpp-stack-vs-heap.svg)

C++ programs manage memory directly. Local parameters reside in stack memory, whereas dynamic variables live on the heap.

### Allocating Memory
Use the \\\`new\\\` and \\\`delete\\\` operators to manage heap memory:
\`\`\`cpp
int* p = new int; // Allocate
*p = 50;
delete p; // Free memory
\`\`\``,
            codeExample: {
              code: 'int* arr = new int[5];\ndelete[] arr;',
              explanation: 'Allocates dynamic array block on the heap and releases it using delete array brackets.',
              language: 'cpp'
            },
            quiz: {
              id: 'cpp-quiz-4',
              title: 'C++ Memory Quiz',
              questions: [
                {
                  question: 'Which operator releases dynamic memory allocated on the heap?',
                  options: ['free', 'delete', 'release', 'kill'],
                  answer: 1,
                  explanation: 'The delete operator deallocates dynamic memory allocated using the new operator.'
                }
              ]
            }
          }
        ]
      },
      ...generateRemainingModules('cpp', cppExtraTopics)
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
        githubUrl: 'https://github.com/librodev/blockchain-simulator'
      },
      {
        id: 'bc-proj-2',
        title: 'Certificate Verification System',
        description: 'Build an issuer registry, unique certificate ID mapping, and public verification lookup.',
        difficulty: 'easy',
        githubUrl: 'https://github.com/librodev/blockchain-cert-verify'
      },
      {
        id: 'bc-proj-3',
        title: 'Voting Prototype',
        description: 'Create a smart contract supporting candidates, voter eligibility checks, vote recording, and documented security limitations.',
        difficulty: 'medium',
        githubUrl: 'https://github.com/librodev/blockchain-voting'
      },
      {
        id: 'bc-proj-4',
        title: 'Supply-Chain Tracker',
        description: 'Track product IDs, shipping event histories, and role-based authorized participants on-chain.',
        difficulty: 'medium',
        githubUrl: 'https://github.com/librodev/blockchain-supply-chain'
      },
      {
        id: 'bc-proj-5',
        title: 'NFT Prototype (ERC-721)',
        description: 'Deploy an ERC-721 contract with minting and metadata URI support on an Ethereum test network.',
        difficulty: 'medium',
        githubUrl: 'https://github.com/librodev/blockchain-nft'
      },
      {
        id: 'bc-proj-6',
        title: 'DApp Dashboard',
        description: 'Connect a frontend interface to a wallet, perform contract state reads, and submit test transactions.',
        difficulty: 'medium',
        githubUrl: 'https://github.com/librodev/blockchain-dapp-dashboard'
      },
      {
        id: 'bc-proj-7',
        title: 'Token Prototype (ERC-20)',
        description: 'Write an ERC-20 fungible token smart contract accompanied by automated unit tests.',
        difficulty: 'medium',
        githubUrl: 'https://github.com/librodev/blockchain-token'
      },
      {
        id: 'bc-proj-8',
        title: 'Enterprise Ledger Demo',
        description: 'Design a permissioned Hyperledger Fabric network with organizations, roles, channels, and shared records.',
        difficulty: 'hard',
        githubUrl: 'https://github.com/librodev/blockchain-enterprise-ledger'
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
