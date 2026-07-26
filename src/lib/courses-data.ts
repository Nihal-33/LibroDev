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
