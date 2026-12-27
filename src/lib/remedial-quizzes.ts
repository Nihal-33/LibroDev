import type { Course, Lesson } from './courses-data';

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

function q(
  question: string,
  correct: string,
  distractors: [string, string, string],
  ansIdx: 0 | 1 | 2 | 3,
  explanation: string
): QuizQuestion {
  const options = [...distractors];
  options.splice(ansIdx, 0, correct);
  return { question, options, answer: ansIdx, explanation };
}

const remedialPoolByLesson: Record<string, QuizQuestion[]> = {
  // ==================== 1. HTML (html-les-1..14) ====================
  'html-les-1': [
    q(
      'Who created the first specification of HTML in 1991 to share structured hypertext documents on the Web?',
      'Tim Berners-Lee at CERN',
      ['James Gosling at Sun Microsystems', 'Bjarne Stroustrup at Bell Labs', 'Brendan Eich at Netscape'],
      2,
      'Tim Berners-Lee designed HTML alongside HTTP at CERN in 1991.'
    ),
  ],
  'html-les-2': [
    q(
      'Which section of an HTML5 document contains page metadata, `<title>`, and stylesheet links rather than visible page copy?',
      '<head>',
      ['<body>', '<footer>', '<main>'],
      3,
      'The `<head>` element holds document metadata and titles, while visible UI renders inside `<body>`.'
    ),
  ],
  'html-les-3': [
    q(
      'Which attribute on `<form>` tells the browser which HTTP request method (`GET` or `POST`) to use on submission?',
      'method',
      ['placeholder', 'charset', 'readonly'],
      0,
      'The `method` attribute configures HTTP GET or POST submission targeting the `action` URL.'
    ),
  ],
  'html-les-4': [
    q(
      'Which HTML5 semantic tag specifically wraps primary site-wide navigation links for screen readers and search engines?',
      '<nav>',
      ['<div>', '<span>', '<br />'],
      1,
      '`<nav>` signals primary navigation landmarks to assistive technologies.'
    ),
  ],
  'html-les-5': [
    q(
      'Which attribute inside an anchor tag (`<a>`) specifies the destination URL of the hyperlink?',
      'href',
      ['src', 'action', 'rel'],
      2,
      'The `href` attribute holds the destination URL or fragment target for `<a>` links.'
    ),
  ],
  'html-les-6': [
    q(
      'Which attribute on `<img>` provides descriptive fallback text for screen readers and when an image fails to load?',
      'alt',
      ['href', 'poster', 'loop'],
      3,
      'Every informative `<img>` should supply meaningful `alt` text for accessibility.'
    ),
  ],
  'html-les-7': [
    q(
      'Which HTML tag defines a numbered ordered list where sequence matters?',
      '<ol>',
      ['<ul>', '<table>', '<dd>'],
      0,
      '`<ol>` renders ordered numbered items (`<li>`), whereas `<ul>` renders unordered bulleted lists.'
    ),
  ],
  'html-les-8': [
    q(
      'Which HTML element designates a column or row header cell inside a table (`<table>`)?',
      '<th>',
      ['<td>', '<tr>', '<caption>'],
      1,
      '`<th>` marks header cells with semantic meaning for assistive tools, while `<td>` marks data cells.'
    ),
  ],
  'html-les-9': [
    q(
      'Which `<meta>` tag ensures mobile browsers scale the page width cleanly to the device screen size?',
      '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
      ['<meta http-equiv="refresh" content="0">', '<meta charset="latin1">', '<meta name="author" content="none">'],
      2,
      'The viewport meta tag prevents mobile browsers from shrinking desktop layouts down.'
    ),
  ],
  'html-les-10': [
    q(
      'Which boolean attribute on `<audio>` or `<video>` instructs the browser to render built-in play/pause and volume UI?',
      'controls',
      ['autoplay', 'muted', 'preload'],
      3,
      'The `controls` attribute displays native accessible playback controls.'
    ),
  ],
  'html-les-11': [
    q(
      'Which attribute helps harden embedded `<iframe>` widgets by restricting script execution and top-level navigation?',
      'sandbox',
      ['poster', 'colspan', 'checked'],
      0,
      '`sandbox` applies strict browser capability restrictions inside embedded frames.'
    ),
  ],
  'html-les-12': [
    q(
      'Which JavaScript method on a `<canvas>` element retrieves its 2D drawing context (`fillRect`, paths, arcs)?',
      'canvas.getContext("2d")',
      ['canvas.getStyle("2d")', 'canvas.setSvg("2d")', 'canvas.innerHTML'],
      1,
      'Calling `getContext("2d")` exposes the scriptable 2D rendering API on `<canvas>`.'
    ),
  ],
  'html-les-13': [
    q(
      'Why do inline `<svg>` graphics stay razor-sharp when zoomed or resized on high-DPI displays?',
      'SVG defines scalable geometric vectors mathematically rather than fixed pixel grids',
      ['SVG converts shapes into compressed JPEG bitmaps', 'SVG limits width to 100px', 'SVG bypasses CSS colors'],
      2,
      'Vector primitives (`<circle>`, `<path>`, `<rect>`) scale infinitely without pixelation.'
    ),
  ],
  'html-les-14': [
    q(
      'How does `localStorage` differ from `sessionStorage` in the browser Web Storage API?',
      '`localStorage` persists across browser restarts, whereas `sessionStorage` clears when the tab/session closes',
      ['`sessionStorage` shares data across all unrelated domains', '`localStorage` stores unencrypted SQL tables', '`sessionStorage` is sent automatically on every image GET'],
      3,
      'Both store string key/value pairs per origin, differing in tab-session vs persistent lifetime.'
    ),
  ],

  // ==================== 2. CSS (css-les-1..15) ====================
  'css-les-1': [
    q(
      'Between inline styles, ID selectors (`#id`), and class selectors (`.card`), which CSS selector has higher specificity than a class selector?',
      'An ID selector (`#header`)',
      ['A universal selector (`*`)', 'An element tag selector (`p`)', 'An HTML comment'],
      1,
      'ID selectors carry `(0,1,0,0)` specificity compared to `(0,0,1,0)` for class selectors.'
    ),
  ],
  'css-les-2': [
    q(
      'Setting `box-sizing: border-box` causes declared CSS `width` and `height` to include which box model layers?',
      'Content, padding, and border together',
      ['Margin only', 'Content only while padding expands outward', 'Outline and shadow offsets'],
      2,
      'With `border-box`, padding and border fit inside the stated width/height rather than adding to it.'
    ),
  ],
  'css-les-3': [
    q(
      'In CSS Flexbox (`display: flex`), which property aligns child items along the main axis (horizontally in default `row` direction)?',
      'justify-content',
      ['align-items', 'border-collapse', 'z-index'],
      3,
      '`justify-content` controls spacing along the main axis; `align-items` aligns along the cross axis.'
    ),
  ],
  'css-les-4': [
    q(
      'In CSS Grid, what does `grid-template-columns: repeat(3, 1fr)` define?',
      'Three equal-width flexible columns sharing available container space',
      ['Three fixed 1px rows', 'Three overlapping fixed headers', 'A single scrolling column'],
      0,
      'The `fr` fractional unit distributes free track space proportionally across columns.'
    ),
  ],
  'css-les-5': [
    q(
      'Which CSS unit sets font or spacing size relative to the root `<html>` font size cleanly across nested components?',
      'rem',
      ['px', 'cm', 'deg'],
      1,
      '`rem` scales relative to the root `<html>` font size without compounding inside nested tags like `em`.'
    ),
  ],
  'css-les-6': [
    q(
      'What does the fourth parameter (`0.6`) control in `rgba(15, 23, 42, 0.6)`?',
      'Alpha transparency opacity (from `0` transparent to `1` opaque)',
      ['Border radius curvature', 'Font weight boldness', 'Animation delay seconds'],
      2,
      'RGBA adds an alpha channel controlling translucency from `0.0` to `1.0`.'
    ),
  ],
  'css-les-7': [
    q(
      'Which `position` value removes an element from normal document flow and anchors it relative to its nearest positioned ancestor (`position: relative`)?',
      'position: absolute',
      ['position: static', 'display: inline', 'float: none'],
      3,
      '`absolute` positions relative to the closest non-`static` ancestor (or initial containing block).'
    ),
  ],
  'css-les-8': [
    q(
      'Which CSS value on `overflow` adds scrollbars ONLY when inner content exceeds the container bounds?',
      'overflow: auto',
      ['overflow: visible', 'overflow: hidden', 'overflow: static'],
      0,
      '`auto` keeps clean edges when content fits and reveals scrollbars only upon overflow.'
    ),
  ],
  'css-les-9': [
    q(
      'After floating elements left or right, which property stops subsequent blocks from wrapping beside the float?',
      'clear: both',
      ['display: inline', 'letter-spacing: 2px', 'opacity: 0'],
      1,
      '`clear: both` moves an element below preceding left- or right-floated siblings.'
    ),
  ],
  'css-les-10': [
    q(
      'What does the child combinator `ul > li` match compared to `ul li`?',
      'Only direct `<li>` children of `<ul>`, not deeply nested sub-list `<li>` items',
      ['Every `<p>` anywhere after `<ul>`', 'Only the last `<li>` in the document', 'Only empty `<ul>` tags'],
      2,
      'The `>` combinator restricts matching strictly to direct children rather than arbitrary descendants.'
    ),
  ],
  'css-les-11': [
    q(
      'Which CSS pseudo-class activates specifically when a keyboard user navigates to an interactive control (useful for visible focus rings)?',
      ':focus-visible',
      ['::before', ':visited', ':first-line'],
      3,
      '`:focus-visible` targets keyboard/focus ring states cleanly for accessibility.'
    ),
  ],
  'css-les-12': [
    q(
      'When inserting decorative content via `::before` or `::after`, which CSS property is mandatory for the pseudo-element to render?',
      'content',
      ['placeholder', 'tabindex', 'colspan'],
      0,
      'Without a `content` property (even `""`), CSS `::before`/`::after` pseudo-elements are not generated.'
    ),
  ],
  'css-les-13': [
    q(
      'In `transition: background 0.3s ease`, what does `ease` specify?',
      'The timing curve controlling acceleration and deceleration during the transition',
      ['The background color hex code', 'The element grid column width', 'A browser print rule'],
      1,
      'Timing functions (`ease`, `linear`, `ease-in-out`) shape animation velocity over time.'
    ),
  ],
  'css-les-14': [
    q(
      'Which CSS at-rule applies layout overrides only when viewport width is `600px` or narrower?',
      '@media (max-width: 600px) { ... }',
      ['@import url("mobile.css");', '@keyframes narrow { ... }', ':root { --width: 600px; }'],
      2,
      'Responsive media queries conditionally apply CSS blocks at target screen dimensions.'
    ),
  ],
  'css-les-15': [
    q(
      'How do you reference a CSS custom property `--primary: #0d9488` declared on `:root`?',
      'color: var(--primary);',
      ['color: $primary;', 'color: get(--primary);', 'color: attr(primary);'],
      3,
      'The CSS `var(--token)` function reads custom property values dynamically at runtime.'
    ),
  ],

  // ==================== 3. JAVASCRIPT ====================
  'js-les-intro': [
    q(
      'Why is placing `<script defer src="app.js"></script>` inside `<head>` preferred in modern HTML pages?',
      'It downloads the script in parallel and waits until HTML parsing finishes before executing in order',
      ['It blocks rendering permanently until JavaScript finishes downloading', 'It disables `const` and `let`', 'It converts CSS into JSON'],
      0,
      '`defer` avoids render-blocking while ensuring the DOM exists when the script executes.'
    ),
  ],
  'js-les-1': [
    q(
      'What does strict equality `5 === "5"` evaluate to in JavaScript compared to `5 == "5"`?',
      '`false` because `===` checks both type and value without implicit coercion',
      ['`true` because JS strips quotes first', '`undefined` at runtime', 'A SyntaxError'],
      1,
      'Prefer `===` to prevent surprising loose-equality type coercion bugs.'
    ),
  ],
  'js-les-2': [
    q(
      'What happens inside a `switch` statement if you omit `break;` at the end of a matching `case` block?',
      'Execution falls through directly into the next `case` block regardless of its value',
      ['JavaScript automatically stops the entire page', 'The loop turns infinite', '`switch` throws a TypeError'],
      2,
      'Missing `break;` statements cause fall-through execution into subsequent `case` branches.'
    ),
  ],
  'js-les-functions': [
    q(
      'What is a **closure** in JavaScript?',
      'A function remembering and accessing variables from its outer lexical scope even after that outer function returned',
      ['A syntax error caused by missing braces', 'A built-in browser database API', 'A loop that executes zero times'],
      3,
      'Closures let inner functions capture private outer state cleanly.'
    ),
  ],
  'js-les-arrays-strings': [
    q(
      'Which array method returns a **new array** containing the transformed result of calling a function on every element without mutating the original array?',
      '.map()',
      ['.push()', '.splice()', '.sort()'],
      0,
      '`.map()` transforms each item immutably into a matching-length output array.'
    ),
  ],
  'js-les-objects': [
    q(
      'What does object destructuring `const { name, role = "student" } = user` do when `user.role` is `undefined`?',
      'Assigns `"student"` as the default fallback value to `role`',
      ['Mutates `user.name` to `"student"`', 'Throws a ReferenceError', 'Deletes all keys from `user`'],
      1,
      'Destructuring defaults provide safe fallback values cleanly when a property is `undefined`.'
    ),
  ],
  'js-les-dom': [
    q(
      'Why is setting `element.textContent = userInput` safer against XSS than `element.innerHTML = userInput`?',
      '`textContent` inserts plain text instead of parsing attacker-supplied HTML or `<script>` tags',
      ['`textContent` sends encrypted JSON to the backend', '`innerHTML` runs only in CSS files', '`textContent` removes whitespace permanently'],
      2,
      'Use `textContent` whenever displaying untrusted text to prevent DOM-based XSS.'
    ),
  ],
  'js-les-events': [
    q(
      'During DOM **event bubbling**, in which order do click handlers fire when clicking a `<button>` inside a `<div class="card">`?',
      'First on `<button>`, then bubbling upward to `<div class="card">` and ancestors unless stopped',
      ['First on `<html>`, stopping before `<button>`', 'Only on `<div class="card">`', 'Simultaneously in random order'],
      3,
      'Standard event listeners propagate from the innermost target element up through parent ancestors.'
    ),
  ],
  'js-les-3': [
    q(
      'Inside a derived ES6 subclass `class Admin extends User`, what must its `constructor` call before accessing `this`?',
      'super(...)',
      ['this.init()', 'Object.seal()', 'return null'],
      0,
      'JavaScript requires calling `super()` first to initialize base class fields before reading or setting `this`.'
    ),
  ],
  'js-les-4': [
    q(
      'Inside an `async function`, how do you cleanly catch errors thrown by an awaited Promise rejection?',
      'Wrap the `await` expression inside a `try { ... } catch (err) { ... }` block',
      ['Use a `for` loop without `break`', 'Replace `async` with `var`', 'Call `Promise.sleep()`'],
      1,
      '`try/catch` catches rejected Promises awaited inside `async` functions just like synchronous exceptions.'
    ),
  ],
  'js-les-browser-apis': [
    q(
      'Before passing raw JSON text from `localStorage.getItem("prefs")` into JavaScript objects, which function converts JSON strings back into an object?',
      'JSON.parse()',
      ['JSON.stringify()', 'Object.assign()', 'encodeURIComponent()'],
      2,
      '`JSON.stringify()` serializes objects to strings; `JSON.parse()` parses valid JSON strings back to objects.'
    ),
  ],
  'js-les-programs': [
    q(
      'In JavaScript, which operator checks whether an integer `n` has zero remainder when divided by `2` (`n % 2 === 0`)?',
      'Remainder / Modulo operator (`%`)',
      ['Exponentiation (`**`)', 'Bitwise OR (`|`)', 'Optional chaining (`?.`)'],
      3,
      'Evenness and divisibility checks use the `%` remainder operator.'
    ),
  ],
  'js-les-revision': [
    q(
      'When two promises can execute concurrently (`fetchUser()` and `fetchCourses()`), which helper runs them in parallel instead of waiting sequentially?',
      'Promise.all([fetchUser(), fetchCourses()])',
      ['setInterval()', 'Array.prototype.pop()', 'document.write()'],
      0,
      '`Promise.all()` avoids sequential `await` waterfalls by awaiting independent tasks concurrently.'
    ),
  ],

  // ==================== 4. ANGULARJS ====================
  'ng-les-1': [
    q(
      'Which AngularJS directive initializes the root HTML element controlled by an AngularJS module?',
      'ng-app',
      ['ng-src', 'ng-class-even', 'ng-href'],
      1,
      '`ng-app` bootstraps the AngularJS application module on the DOM container.'
    ),
  ],
  'ng-les-2': [
    q(
      'Which directive establishes two-way data binding between an HTML `<input>` value and a property on `$scope`?',
      'ng-model',
      ['ng-style', 'ng-cloak', 'ng-include'],
      2,
      '`ng-model` synchronizes view input changes immediately back to `$scope` and vice versa.'
    ),
  ],
  'ng-les-3': [
    q(
      'Which built-in AngularJS service performs asynchronous AJAX/HTTP requests and returns Promises?',
      '$http',
      ['$filter', '$animate', '$anchorScroll'],
      3,
      '`$http.get(...)` / `$http.post(...)` handles Ajax calls in AngularJS.'
    ),
  ],
  'ng-les-4': [
    q(
      'Which built-in AngularJS directive displays the active routed template view configured inside `$routeProvider`?',
      'ng-view',
      ['ng-disabled', 'ng-readonly', 'ng-trim'],
      0,
      '`ng-view` serves as the outlet container where `ngRoute` swaps matched view templates.'
    ),
  ],
  'angularjs-les-5': [
    q(
      'How do AngularJS template expressions (`{{ price | currency }}`) differ from raw `ng-bind` regarding initial page load flash?',
      '`ng-bind` avoids briefly flashing literal `{{ ... }}` brackets before AngularJS compiles the page',
      ['Expressions run SQL directly in CSS', '`ng-bind` deletes `$scope` on click', 'Expressions cannot read numbers'],
      1,
      '`ng-bind` sets `textContent` once AngularJS boots without showing raw `{{ }}` placeholders.'
    ),
  ],
  'angularjs-les-6': [
    q(
      'Inside `ng-repeat="user in users"`, how can you avoid duplicate-key errors if `users` contains identical primitive values?',
      'Add `track by $index` or a unique property like `track by user.id`',
      ['Remove `ng-app`', 'Replace arrays with booleans', 'Wrap in `<marquee>`'],
      2,
      '`track by` gives AngularJS unique item identity for efficient DOM reuse inside `ng-repeat`.'
    ),
  ],
  'angularjs-les-7': [
    q(
      'What is the key DOM difference between `ng-if` and `ng-show` when a condition becomes `false`?',
      '`ng-if` removes the element completely from the DOM, whereas `ng-show` keeps it in the DOM with `display: none`',
      ['`ng-show` reloads the server', '`ng-if` only hides CSS borders', 'They are aliases with zero difference'],
      3,
      '`ng-if` destroys/recreates child DOM and scope; `ng-show` toggles CSS visibility.'
    ),
  ],
  'angularjs-les-8': [
    q(
      'Which object can be passed into `ng-click="save($event)"` to inspect the native browser DOM event?',
      '$event',
      ['$http', '$route', '$cookies'],
      0,
      'AngularJS exposes `$event` inside event directives (`ng-click`, `ng-change`, `ng-keyup`).'
    ),
  ],
  'angularjs-les-9': [
    q(
      'In AngularJS form validation, which boolean property turns `true` once the user has modified an input field?',
      '$dirty',
      ['$pristine', '$digest', '$rootScope'],
      1,
      '`$dirty` indicates user interaction changed the field (`$pristine` is its opposite).'
    ),
  ],
  'angularjs-les-10': [
    q(
      'What lifecycle property do AngularJS `service()` and `factory()` instances share across controllers in one module?',
      'They are singletons instantiated once per application and shared via dependency injection',
      ['They recreate fresh copies on every keystroke', 'They execute only inside CSS files', 'They block `$http` calls'],
      2,
      'AngularJS services act as application-wide singletons holding shared state and helper APIs.'
    ),
  ],
  'angularjs-les-11': [
    q(
      'In a custom AngularJS directive definition object, what does `restrict: "E"` mean?',
      'The directive matches custom HTML **Element** tags like `<student-card></student-card>`',
      ['Restricts HTTP PUT methods', 'Encrypts HTML attributes', 'Disables Angular filters'],
      3,
      '`E` = Element, `A` = Attribute, `C` = Class in custom AngularJS directives.'
    ),
  ],
  'angularjs-les-12': [
    q(
      'Why does minifying AngularJS controller code break implicit injection unless array annotation (`["$scope", "$http", fn]`) or `$inject` is used?',
      'JS minifiers rename parameter identifiers (`$scope` → `a`), breaking AngularJS parameter-name lookup',
      ['Minifiers delete JavaScript comments', 'Controllers cannot accept two arguments', 'Browsers remove `$` signs'],
      0,
      'Explicit inline arrays or `$inject` preserve string service names safely across minification.'
    ),
  ],
  'angularjs-les-13': [
    q(
      'Why should polluting `$rootScope` with excessive variables be avoided in maintainable AngularJS apps?',
      'Global `$rootScope` state creates hidden coupling across controllers; prefer dedicated services instead',
      ['`$rootScope` limits values to 10 characters', '`$rootScope` clears on every click', 'Filters cannot read `$rootScope`'],
      1,
      'Shared state belongs in injectable services rather than global `$rootScope` properties.'
    ),
  ],
  'angularjs-les-14': [
    q(
      'When updating `$scope` inside a third-party `setTimeout` callback outside AngularJS, how do you notify the digest cycle cleanly?',
      'Call `$scope.$apply(...)` (or use AngularJS built-in `$timeout` service)',
      ['Call `window.reload()`', 'Set `ng-cloak`', 'Delete `$watch` handlers'],
      2,
      '`$timeout` or `$scope.$apply()` triggers AngularJS dirty-checking so the UI reflects external async updates.'
    ),
  ],
  'angularjs-les-15': [
    q(
      'How do `.component()` bindings (`bindings: { item: "<" }`) improve isolation over legacy controllers inheriting parent `$scope`?',
      'Components default to isolated scope and explicit one-way (`<`) / callback (`&`) inputs',
      ['Components disable HTML rendering', 'Components write CSS automatically', 'Components ignore `ng-app`'],
      3,
      'AngularJS 1.5+ `.component()` mirrors modern component architecture with isolated inputs and lifecycle hooks.'
    ),
  ],
  'angularjs-les-16': [
    q(
      'When can an AngularJS `.constant()` be injected that `.value()` cannot?',
      'Inside `.config()` blocks before services finish instantiating',
      ['Inside HTML `<style>` tags', 'Inside Node.js `fs` modules', 'Only inside filters'],
      0,
      '`.constant()` providers register early enough for `.config()` blocks like `$routeProvider` setup.'
    ),
  ],
  'angularjs-les-17': [
    q(
      'Which module and CSS class convention power enter/leave transitions automatically with `ng-repeat` or `ng-if`?',
      '`ngAnimate` applying `.ng-enter` / `.ng-leave` lifecycle classes',
      ['`ngSql` applying `.ng-table`', '`ngRoute` applying `.ng-url`', '`ngTouch` applying `.ng-hover`'],
      1,
      '`ngAnimate` coordinates CSS transitions/animations via predictable `.ng-enter` and `.ng-leave` hooks.'
    ),
  ],

  // ==================== 5. PYTHON (py-les-1..16) ====================
  'py-les-1': [
    q(
      'How does Python indicate which statements belong inside an `if` block, `for` loop, or `def` function?',
      'Consistent leading whitespace indentation (typically 4 spaces)',
      ['Curly braces `{ ... }`', 'Semicolons `;` at every line end', 'Uppercase keywords'],
      2,
      'Python enforces block structure via consistent indentation rather than curly braces.'
    ),
  ],
  'py-les-2': [
    q(
      'Which Python identifier is INVALID as a variable name?',
      '2nd_score (starts with a digit)',
      ['total_marks', '_private_flag', 'student2'],
      3,
      'Python identifiers must begin with a letter or underscore (`_`), never a digit.'
    ),
  ],
  'py-les-3': [
    q(
      'What is the data type returned by `int("42") + float("1.5")` in Python 3?',
      'float (`43.5`)',
      ['str (`"421.5"`)', 'bool (`True`)', 'NoneType'],
      0,
      'Adding `int` and `float` widens cleanly to a `float`.'
    ),
  ],
  'py-les-4': [
    q(
      'In Python 3, what is the difference between `7 / 2` and `7 // 2`?',
      '`7 / 2` returns float `3.5`, whereas `7 // 2` performs floor integer division returning `3`',
      ['Both return `3`', '`//` calculates exponentiation', '`/` raises ZeroDivisionError on odd numbers'],
      1,
      '`/` always produces float true division, while `//` computes floor division.'
    ),
  ],
  'py-les-5': [
    q(
      'What data type does Python built-in `input("Enter age: ")` ALWAYS return before casting?',
      'str (string)',
      ['int (integer)', 'float', 'list'],
      2,
      '`input()` always reads characters as a `str`; wrap with `int()` or `float()` when numeric math is needed.'
    ),
  ],
  'py-les-6': [
    q(
      'Which keyword introduced in Python 3.10 matches structural patterns cleanly across cases with a wildcard `_` fallback?',
      'match ... case',
      ['switch ... default', 'when ... otherwise', 'select ... option'],
      3,
      'Python 3.10+ provides `match subject:` with `case ...:` and `case _:` default wildcard.'
    ),
  ],
  'py-les-7': [
    q(
      'What integers does `range(1, 6)` yield in a Python `for i in range(1, 6):` loop?',
      '`1, 2, 3, 4, 5` (stop bound `6` is exclusive)',
      ['`1, 2, 3, 4, 5, 6`', '`0, 1, 2, 3, 4, 5`', '`6, 5, 4, 3, 2, 1`'],
      0,
      'In Python, `range(start, stop)` starts inclusively at `start` and stops right before `stop`.'
    ),
  ],
  'py-les-8': [
    q(
      'Given `word = "Virelith"`, what does slice `word[:4]` return?',
      '"Vire"',
      ['"Virel"', '"lith"', '"irel"'],
      1,
      'Slices take characters at indices `0, 1, 2, 3` (`stop = 4` is excluded).'
    ),
  ],
  'py-les-9': [
    q(
      'Which Python built-in collection guarantees unique unordered elements with fast membership (`in`) lookups and no duplicates?',
      'set',
      ['list', 'tuple', 'str'],
      2,
      'A `set` (`{1, 2, 3}`) deduplicates items automatically and supports O(1) average membership checks.'
    ),
  ],
  'py-les-10': [
    q(
      'Inside a Python function signature `def log_items(*args, **kwargs):`, what do `*args` and `**kwargs` receive?',
      'A tuple of positional arguments (`*args`) and a dictionary of keyword arguments (`**kwargs`)',
      ['Two integer pointers', 'HTML attributes and CSS styles', 'Two mutable global lists'],
      3,
      '`*args` collects arbitrary positional parameters into a tuple; `**kwargs` collects named keywords into a dict.'
    ),
  ],
  'py-les-11': [
    q(
      'When importing only `sqrt` from Python standard library module `math`, which syntax avoids prefixing `math.sqrt()`?',
      'from math import sqrt',
      ['require("math.sqrt")', 'include <math/sqrt>', 'import sqrt as math'],
      0,
      '`from module import symbol` binds `sqrt` directly in the current namespace.'
    ),
  ],
  'py-les-12': [
    q(
      'Why is `with open("data.txt", "r", encoding="utf-8") as f:` strongly preferred over bare `open()` + `.close()`?',
      'The context manager closes the file handle automatically even if an exception interrupts the block',
      ['It encrypts files using AES', 'It skips permission checks', 'It doubles file write speed via GPU'],
      1,
      '`with open(...)` guarantees clean resource disposal upon leaving the block.'
    ),
  ],
  'py-les-13': [
    q(
      'Inside a Python class, what does `self` refer to as the first parameter of an instance method like `def deposit(self, amount):`?',
      'The specific object instance on which the method is currently invoked',
      ['The parent base module file', 'A static global list', 'The Python compiler'],
      2,
      'Python passes the calling instance explicitly as `self` so methods read/update that object attributes.'
    ),
  ],
  'py-les-14': [
    q(
      'What does `[x * x for x in range(4) if x % 2 == 0]` evaluate to in Python?',
      '`[0, 4]`',
      ['`[0, 1, 4, 9]`', '`{0, 2, 4}`', '`[2, 4]`'],
      3,
      'Only `x = 0` and `x = 2` satisfy `x % 2 == 0`, yielding `[0*0, 2*2]` = `[0, 4]`.'
    ),
  ],
  'py-les-15': [
    q(
      'To determine whether a string `s` is a palindrome cleanly in Python slicing, which expression compares `s` to its reverse?',
      's == s[::-1]',
      ['s == s.sort()', 's == s[1:]', 's == len(s)'],
      0,
      'Negative step slicing `[::-1]` reverses sequences cleanly in one expression.'
    ),
  ],
  'py-les-16': [
    q(
      'What key advantage does a Python **generator function** using `yield` have over building a million-item list eagerly?',
      'It produces one item lazily at a time on demand, saving huge amounts of memory',
      ['It converts floats into tuples', 'It runs automatically across all CPU cores without threads', 'It forbids `for` loops'],
      1,
      '`yield` suspends function state and yields values incrementally without allocating a full list upfront.'
    ),
  ],

  // ==================== 6. JAVA (java-les-1..15) ====================
  'java-les-1': [
    q(
      'In Java’s compilation pipeline (`javac Main.java` → `java Main`), what does `javac` emit that the JVM executes cross-platform?',
      'Platform-independent bytecode inside `.class` files',
      ['Native Windows `.exe` machine instructions only', 'Browser JavaScript bundles', 'Raw ASCII HTML tables'],
      2,
      '`javac` compiles source to JVM bytecode (`.class`), enabling "Write Once, Run Anywhere".'
    ),
  ],
  'java-les-2': [
    q(
      'In Java, what does `int result = 5 / 2;` store?',
      '`2` (because dividing two `int` operands performs integer division truncating `.5`)',
      ['`2.5` automatically rounded up', '`3`', 'A compile-time exception'],
      3,
      'To preserve fractional decimals in Java division, cast at least one operand to `double` (`(double) 5 / 2`).'
    ),
  ],
  'java-les-3': [
    q(
      'Which `Scanner` method reads an entire line of spaces and text after clearing pending tokens rather than stopping at the first space?',
      'scanner.nextLine()',
      ['scanner.nextInt()', 'scanner.nextBoolean()', 'scanner.hasNext()'],
      0,
      '`next()` reads up to whitespace, whereas `nextLine()` reads until the end of the line.'
    ),
  ],
  'java-les-4': [
    q(
      'Which Java loop guarantees its body executes **at least once** even if the condition is initially `false`?',
      'do { ... } while (condition);',
      ['for (int i = 0; i < 0; i++)', 'while (false) { ... }', 'Enhanced for-each over empty array'],
      1,
      '`do-while` tests its loop condition at the bottom after running the body once.'
    ),
  ],
  'java-les-5': [
    q(
      'In Java, what defines valid **method overloading** inside a single class?',
      'Multiple methods sharing the same name with different parameter counts or parameter types',
      ['Changing only the return type with identical parameters', 'Using two classes with the same filename', 'Calling a private static variable'],
      2,
      'Overloaded methods must differ in parameter signature (arity, types, or order).'
    ),
  ],
  'java-les-6': [
    q(
      'Why should two Java `String` objects holding user input be compared with `a.equals(b)` instead of `a == b`?',
      '`.equals()` compares character contents, whereas `==` only compares object reference addresses',
      ['`==` converts Strings into integers', '`.equals()` ignores differences in string length', '`==` triggers NullPointerException on literals'],
      3,
      'Always use `.equals()` for semantic value equality across `String` objects in Java.'
    ),
  ],
  'java-les-7': [
    q(
      'How do Java classes implement strong **encapsulation** cleanly?',
      'Mark internal fields `private` and expose validated `public` getter/setter methods',
      ['Make every field `public static`', 'Remove constructors from classes', 'Store objects inside raw arrays'],
      0,
      'Private fields + validated methods protect object invariants from invalid external mutations.'
    ),
  ],
  'java-les-8': [
    q(
      'What does marking a Java variable or method `static` mean?',
      'It belongs to the class itself rather than requiring individual object instances',
      ['Its value mutates randomly', 'It prevents garbage collection errors', 'It overrides private modifiers in subclasses'],
      1,
      '`static` members are shared across the class and invoked via `ClassName.member`.'
    ),
  ],
  'java-les-9': [
    q(
      'Inside a subclass constructor or overridden method in Java, which keyword invokes the parent superclass constructor or implementation?',
      'super',
      ['final', 'abstract', 'package'],
      2,
      '`super(...)` invokes the parent constructor cleanly, and `super.method()` calls the overridden parent version.'
    ),
  ],
  'java-les-10': [
    q(
      'How many interfaces can a single Java class `implements` simultaneously (unlike single `extends` class inheritance)?',
      'Multiple comma-separated interfaces (e.g. `implements Printable, Serializable`)',
      ['Zero—classes cannot implement interfaces', 'At most one interface per package', 'Only static nested interfaces'],
      3,
      'Java avoids multiple class inheritance ambiguity while letting classes implement any number of interfaces.'
    ),
  ],
  'java-les-11': [
    q(
      'Which Java access modifier grants visibility strictly inside the same class and its subclasses (even across packages), hiding from unrelated external classes?',
      'protected',
      ['private', 'public', 'default'],
      0,
      '`protected` opens access to subclasses (including external packages) and package peers.'
    ),
  ],
  'java-les-12': [
    q(
      'Which Java construct closes streams/resources implementing `AutoCloseable` automatically at the end of a `try` block?',
      'try-with-resources: `try (FileWriter fw = new FileWriter(...)) { ... }`',
      ['bare `throw new Error()`', '`finally { return null; }` without closing', 'Static `catch` chaining'],
      1,
      'Try-with-resources reliably closes opened I/O resources even when exceptions occur.'
    ),
  ],
  'java-les-13': [
    q(
      'Which Java `Map` implementation provides O(1) average key-value lookup without preserving insertion order?',
      'HashMap<K, V>',
      ['ArrayList<T>', 'PriorityQueue<T>', 'HashSet<T>'],
      2,
      '`HashMap` maps unique keys to values with constant-time average `get`/`put` operations.'
    ),
  ],
  'java-les-14': [
    q(
      'Why must you call `thread.start()` rather than calling `thread.run()` directly in Java multithreading?',
      '`start()` asks the JVM to spawn a separate concurrent OS thread that then invokes `run()`; calling `run()` executes synchronously on the current thread',
      ['`run()` skips exception handlers', '`start()` compiles C++ binaries', '`run()` throws IllegalThreadStateException always'],
      3,
      'Direct `run()` calls run like normal single-threaded methods without creating parallel execution.'
    ),
  ],
  'java-les-15': [
    q(
      'How does `StringBuilder` improve Java loop performance when appending thousands of strings compared to `String +=`?',
      '`StringBuilder` mutates an internal buffer in place instead of allocating new immutable `String` objects on every concatenation',
      ['`StringBuilder` disables garbage collection', '`String +=` stores text on disk', '`StringBuilder` encrypts characters automatically'],
      0,
      'Avoid `O(n²)` string allocations inside loops by using `StringBuilder.append()`.'
    ),
  ],

  // ==================== 7. C++ (cpp-les-1..14) ====================
  'cpp-les-1': [
    q(
      'What does the preprocessor directive `#include <iostream>` supply in a C++ program?',
      'Standard console stream objects `std::cout`, `std::cin`, and `std::cerr`',
      ['Dynamic vector containers', 'File system streams (`ifstream`)', 'Regular expression engines'],
      1,
      '`<iostream>` brings in standard input/output stream declarations during preprocessing.'
    ),
  ],
  'cpp-les-2': [
    q(
      'Which modern C++ cast converts a numeric `int` safely to `double` at compile time (`static_cast<double>(a) / b`)?',
      'static_cast<double>(...)',
      ['reinterpret_cast<void*>', 'delete[]', 'sizeof()'],
      2,
      'Explicit `static_cast<double>` makes intentional numeric widening clear and type-checked.'
    ),
  ],
  'cpp-les-3': [
    q(
      'Which C++ stream operators correspond to outputting via `cout` vs reading input via `cin`?',
      '`<<` (insertion) with `cout` and `>>` (extraction) with `cin`',
      ['`>>` with `cout` and `<<` with `cin`', '`->` with both', '`::` with both'],
      3,
      '`cout << val` inserts data into output stream; `cin >> var` extracts formatted input.'
    ),
  ],
  'cpp-les-4': [
    q(
      'Inside a nested C++ loop, which jump statement exits only the innermost enclosing loop immediately?',
      'break',
      ['continue', 'return 1', 'goto end'],
      0,
      '`break` terminates the nearest enclosing loop or switch immediately (`continue` jumps to next iteration).'
    ),
  ],
  'cpp-les-5': [
    q(
      'When a C++ function takes a parameter by reference (`void swapVals(int& a, int& b)`), what happens inside the caller?',
      'Changes made to `a` and `b` directly modify the caller’s original variables with zero copying',
      ['Only copies are modified', 'Pointers turn null after return', 'C++ blocks modifying ints'],
      1,
      'Pass-by-reference aliases the caller variable cleanly while avoiding copy overhead.'
    ),
  ],
  'cpp-les-6': [
    q(
      'What special character terminates classic C-style character arrays (`char name[] = "C++";`) in memory?',
      'Null terminator `\\0`',
      ['Newline `\\n`', 'Dollar sign `$`', 'Space `" "`'],
      2,
      'C-strings rely on a trailing `\'\\0\'` sentinel byte to mark string end; prefer `std::string` in modern C++.'
    ),
  ],
  'cpp-les-7': [
    q(
      'In modern C++, why should uninitialized or cleared pointers use `nullptr` instead of `NULL` or `0`?',
      '`nullptr` has dedicated pointer-null type `std::nullptr_t`, preventing overload ambiguity with integer `0`',
      ['`nullptr` auto-frees heap arrays', '`0` causes linker failure', '`nullptr` converts pointers to doubles'],
      3,
      '`nullptr` is type-safe and resolves overloaded functions cleanly without integer coercion.'
    ),
  ],
  'cpp-les-8': [
    q(
      'In C++, what is the default member visibility inside a `class` when no access specifier (`public:` / `private:`) is written first?',
      'private (whereas `struct` defaults to `public`)',
      ['public', 'protected', 'static'],
      0,
      'Classes default to `private:` encapsulation; structs default to `public:`.'
    ),
  ],
  'cpp-les-9': [
    q(
      'What special C++ member function (`~ClassName()`) runs automatically when an object goes out of scope or is deleted?',
      'Destructor',
      ['Copy assignment operator', 'Inline template', 'Friend declaration'],
      1,
      'Destructors release resources cleanly (memory, file handles, locks) following RAII.'
    ),
  ],
  'cpp-les-10': [
    q(
      'When constructing a derived class instance `Dog` inheriting from `Animal`, in which order do constructors execute?',
      'Base class constructor (`Animal`) first, then Derived (`Dog`) constructor',
      ['Derived first, then Base', 'Random order', 'Destructors run before constructors'],
      2,
      'Base subobjects initialize first before the derived constructor body executes (destruction runs in reverse order).'
    ),
  ],
  'cpp-les-11': [
    q(
      'How do you turn a C++ base class `Shape` into an **abstract class** that cannot be instantiated directly?',
      'Declare at least one **pure virtual function** (`virtual double area() const = 0;`)',
      ['Mark its constructor `public`', 'Add `using namespace std;` inside class', 'Omit the semicolon after `}`'],
      3,
      'A `= 0` pure virtual method forces subclasses to override it and prevents instantiating `Shape` directly.'
    ),
  ],
  'cpp-les-12': [
    q(
      'Which `<fstream>` class is used specifically for **writing** output into a file (`ofstream out("log.txt");`)?',
      'std::ofstream',
      ['std::ifstream', 'std::sstream', 'std::istream'],
      0,
      '`ofstream` handles output file streams; `ifstream` reads input file streams.'
    ),
  ],
  'cpp-les-13': [
    q(
      'In C++ STL, which dynamic contiguous container supports O(1) random access via `[i]` and `.push_back()`, resizing automatically?',
      'std::vector<T>',
      ['std::set<T>', 'std::stack<T>', 'std::queue<T>'],
      1,
      '`std::vector` replaces fixed raw arrays with bounds-aware dynamic sizing and RAII cleanup.'
    ),
  ],
  'cpp-les-14': [
    q(
      'What does the **RAII** (Resource Acquisition Is Initialization) idiom prevent in C++ programs?',
      'Memory and file handle leaks, because stack objects release resources automatically inside their destructors',
      ['Syntax errors from missing `#include`', 'Compiler template warnings', 'Integer division rounding'],
      2,
      'Pairing resources with stack-scoped objects guarantees cleanup even when exceptions unwind the stack.'
    ),
  ],

  // ==================== 8. BLOCKCHAIN ====================
  'bc-les-1': [
    q(
      'Why does this curriculum advise tracing a concrete workflow step-by-step instead of treating blockchain as a black box?',
      'Understanding keys, hashing, blocks, and state transitions makes debugging smart contracts and security assumptions clear',
      ['To skip learning cryptography', 'So miners increase block rewards', 'To disable gas fees on Ethereum'],
      3,
      'Tracing real state changes clarifies cryptographic signatures, consensus, and execution costs.'
    ),
  ],
  'bc-les-2': [
    q(
      'How does tampering with one transaction inside Block #42 affect Blocks #43, #44, and onward?',
      'Altering Block #42 changes its hash, breaking the `previousHash` link of Block #43 and every subsequent block',
      ['Only Block #42 timestamp turns negative', 'Ethereum halves gas limits silently', 'Merkle roots ignore altered transactions'],
      0,
      'Chaining cryptographic hashes makes historical tampering immediately detectable across all downstream blocks.'
    ),
  ],
  'bc-les-3': [
    q(
      'What key role does a **Full Node** perform in a decentralized peer-to-peer blockchain network?',
      'Independently downloads and validates all blocks and transactions against consensus rules without trusting third parties',
      ['Prints paper wallets for users', 'Reverses confirmed Bitcoin payments on request', 'Hosts CSS stylesheets only'],
      1,
      'Full nodes enforce protocol validity locally across the P2P mesh.'
    ),
  ],
  'bc-les-4': [
    q(
      'Which data structure lets a light client verify that a specific transaction sits inside a block using only O(log n) sibling hashes?',
      'Merkle Tree (via a Merkle inclusion proof)',
      ['Singly linked SQL list', 'HTTP Cookie header', 'Browser DOM tree'],
      2,
      'Merkle proofs verify transaction inclusion compactly against the block header Merkle root.'
    ),
  ],
  'bc-les-5': [
    q(
      'What distinguishes a **Hard Fork** from a **Soft Fork** during blockchain protocol upgrades?',
      'A hard fork is backwards-incompatible so un-upgraded nodes reject new blocks, splitting history unless everyone upgrades',
      ['Soft forks delete the genesis block', 'Hard forks require zero software updates', 'Soft forks remove cryptographic hashes'],
      3,
      'Hard forks relax rules (non-upgraded nodes reject new blocks), while soft forks tighten rules backwards-compatibly.'
    ),
  ],
  'bc-les-6': [
    q(
      'How do **Proof of Stake (PoS)** networks deter validators from signing conflicting blocks or acting maliciously?',
      'Slashing destroys a portion of the validator’s staked cryptocurrency collateral',
      ['Deleting their HTML browser cache', 'Burning CPU electricity bills', 'Doubling transaction gas refunds'],
      0,
      'Economic slashing creates direct financial skin-in-the-game against equivocation or double-voting.'
    ),
  ],
  'bc-les-7': [
    q(
      'In Bitcoin’s **UTXO** model, if you own a single 1.0 BTC UTXO and pay 0.3 BTC to Bob, what happens to the remaining 0.7 BTC (minus fee)?',
      'The transaction creates a new UTXO returning the ~0.7 BTC change back to an address you control',
      ['0.7 BTC stays inside the old UTXO partially spent', 'Miners keep all 0.7 BTC automatically', 'The UTXO stays reusable indefinitely'],
      1,
      'UTXOs are consumed atomically in whole; any leftover amount must be routed explicitly to a change output.'
    ),
  ],
  'bc-les-8': [
    q(
      'Why does Ethereum require **gas** fees paid per EVM opcode executed in a transaction?',
      'To price computational/storage work, prioritize block space, and stop infinite loops from stalling every node on the network',
      ['To encrypt Solidity source files', 'To pay HTML DNS hosts', 'To bypass digital signatures'],
      2,
      'Gas metering limits resource abuse and ensures finite execution termination on shared world-state nodes.'
    ),
  ],
  'bc-les-9': [
    q(
      'In Solidity, which data location keyword should read-only external function array/string parameters use to minimize gas costs?',
      'calldata',
      ['storage', 'cookie', 'session'],
      3,
      '`calldata` avoids copying immutable external inputs into `memory`, saving gas.'
    ),
  ],
  'bc-les-10': [
    q(
      'What does the Solidity `view` function modifier promise regarding on-chain contract state?',
      'The function reads contract state variables without modifying any storage',
      ['It bypasses `require()` guards', 'It pays zero gas even in state writes', 'It sends ETH automatically'],
      0,
      '`view` guarantees read-only state access; `pure` neither reads nor modifies contract state.'
    ),
  ],
  'bc-les-11': [
    q(
      'Why do DApps typically store heavy images/PDF metadata on **IPFS** and record only the content CID hash on-chain?',
      'On-chain EVM storage (`SSTORE`) is vastly more expensive per byte than storing immutable IPFS CIDs',
      ['IPFS encrypts private wallet seed phrases', 'JSON cannot hold image URLs', 'Browsers cannot verify signatures otherwise'],
      1,
      'Content-addressed IPFS CIDs keep bulky payloads decentralized off-chain while anchoring integrity on-chain.'
    ),
  ],
  'bc-les-12': [
    q(
      'Which Ethereum token standard supports holding **both fungible and non-fungible (NFT)** asset types cleanly inside one contract (`batch` transfers included)?',
      'ERC-1155',
      ['ERC-20 only', 'HTTP-404', 'BIP-39'],
      2,
      'ERC-1155 unifies fungible items, semi-fungibles, and unique NFTs with gas-efficient batch operations.'
    ),
  ],
  'bc-les-13': [
    q(
      'In the **Checks-Effects-Interactions** pattern preventing Solidity reentrancy, when must `balances[msg.sender] = 0;` execute?',
      'BEFORE sending ETH via external `.call{value: ...}("")`',
      ['Inside the fallback `receive()` handler after transfer', 'Only during contract deployment', 'After an off-chain oracle updates'],
      3,
      'Updating internal balances *before* external calls neutralizes reentrant recursive withdrawals.'
    ),
  ],
  'bc-les-14': [
    q(
      'How does **Hyperledger Fabric** ensure private enterprise transactions stay confidential between specific consortium organizations rather than public to everyone?',
      'Through permissioned **Channels** and private data collections restricted to authorized member orgs',
      ['Via Proof-of-Work GPU mining', 'By exposing private keys in URLs', 'Via public Ethereum mempools'],
      0,
      'Fabric channels partition ledger visibility strictly to invited organizations with MSP identities.'
    ),
  ],
  'bc-les-15': [
    q(
      'Which local development toolkits are standard for compiling, unit-testing, and deploying Solidity contracts before touching mainnet?',
      'Hardhat or Foundry alongside local/public testnets (like Sepolia)',
      ['Excel Macros only', 'Photoshop Actions', 'HTML `<marquee>` tags'],
      1,
      'Hardhat and Foundry run fast local EVM tests, trace reverts, and simulate deployments safely.'
    ),
  ],
  'bc-les-16': [
    q(
      'When deploying a Certificate Verification DApp for your portfolio, what core check verifies authenticity without trusting a screenshot?',
      'Hashing or looking up the immutable Credential ID on-chain / signed verification endpoint via QR scan',
      ['Saving a static JPEG filename', 'Hiding the certificate button with CSS', 'Asking users to email screenshots manually'],
      2,
      'Verifiable hashes or signed credential records prevent forged PDF/image screenshots.'
    ),
  ],
  'bc-les-17': [
    q(
      'Why should real mainnet private keys or 12/24-word mnemonic phrases NEVER be pasted into `.env` files committed to Git or browser code?',
      'Anyone reading the repo or bundle gains immediate irreversible control to drain all funds on-chain',
      ['Git compresses mnemonics into binary', 'Browsers require uppercase hex only', 'Testnets ban seed phrases'],
      3,
      'Leaked private keys on public repos are swept by automated bots within seconds.'
    ),
  ],

  // ==================== 9. BACKEND (be-les-1..13) ====================
  'be-les-1': [
    q(
      'During the HTTP request lifecycle, which backend layer sits between route matching and final database persistence to parse JSON bodies or verify session identity?',
      'Middleware',
      ['Browser CSS engine', 'HTML Canvas', 'DNS Root Zone'],
      0,
      'Middleware functions intercept requests cleanly before controller business logic runs.'
    ),
  ],
  'be-les-2': [
    q(
      'Which HTTP method best describes partially updating ONLY a user’s `name` field without replacing the entire user object?',
      'PATCH',
      ['GET', 'HEAD', 'TRACE'],
      1,
      '`PATCH` applies partial field updates, while `PUT` replaces the full resource representation.'
    ),
  ],
  'be-les-3': [
    q(
      'Why do Node.js backends rely heavily on non-blocking `async/await` Promises for database queries and file reads?',
      'So Node’s single-threaded event loop can continue serving other incoming client requests while waiting on I/O',
      ['Because Node forbids `const` inside synchronous functions', 'To make CPU arithmetic run faster', 'To disable HTTP status codes'],
      2,
      'Non-blocking async I/O keeps Node highly concurrent under many simultaneous network requests.'
    ),
  ],
  'be-les-4': [
    q(
      'Which flag on `"dev": "node --watch src/server.js"` automatically restarts Node during local development when you save source edits?',
      '`--watch`',
      ['`--strict`', '`--minify`', '`--offline`'],
      3,
      'Modern Node.js natively includes `--watch` mode for fast dev reloads without extra third-party wrappers.'
    ),
  ],
  'be-les-5': [
    q(
      'Why should Express route files delegate complex pricing or inventory math to **Services** and SQL queries to **Repositories/Models**?',
      'Separation of concerns makes business rules testable independently of HTTP `req`/`res` objects and easier to maintain',
      ['Express rejects files longer than 10 lines', 'Middleware only works inside `services/`', 'Controllers cannot import `express.json()`'],
      0,
      'Modular routes → controllers → services → repositories keep API codeballs clean and unit-testable.'
    ),
  ],
  'be-les-6': [
    q(
      'What advantage does **cursor-based pagination** offer over simple `OFFSET` pagination on large, rapidly changing feeds?',
      'It avoids skipped or duplicated rows when new records are inserted between page requests and avoids slow large-offset scans',
      ['It lets browsers cache SQL passwords', 'It removes the need for primary keys', 'It always returns 1 row only'],
      1,
      'Cursor pagination anchors cleanly on the last seen sorted key/timestamp rather than shifting row offsets.'
    ),
  ],
  'be-les-7': [
    q(
      'Why should you add PostgreSQL indexes judiciously (`CREATE INDEX ...`) only on columns heavily used in `WHERE`, `JOIN`, or `ORDER BY`?',
      'Indexes speed up reads, but every extra index consumes storage and slows down `INSERT`/`UPDATE` writes',
      ['PostgreSQL forbids more than 1 index per table', 'Indexes delete duplicate foreign keys automatically', 'Indexes turn `TEXT` columns into integers'],
      2,
      'Index design balances query read speed against write amplification and storage overhead.'
    ),
  ],
  'be-les-8': [
    q(
      'Even though MongoDB stores flexible BSON documents without rigid SQL tables, what guards against corrupt or inconsistent fields being saved?',
      'Application-level payload validation combined with MongoDB collection schema validation rules',
      ['Disabling indexes completely', 'Turning off JSON parsing', 'Using HTML form placeholders alone'],
      3,
      'Flexible storage still requires strict server input validation and optional DB schema rules.'
    ),
  ],
  'be-les-9': [
    q(
      'Suppose the frontend hides the "Delete User" button for normal students, yet no `requireRole("admin")` check runs on `DELETE /api/users/:id`. Is the endpoint secure?',
      'No—anyone can call `DELETE /api/users/:id` directly with `curl` or DevTools; permissions must always be enforced on the backend',
      ['Yes, hidden React JSX buttons stop network calls globally', 'Yes, if HTTPS is active', 'Yes, as long as CORS allows localhost'],
      0,
      'Client UI hiding is UX convenience only; true authorization lives strictly on the server.'
    ),
  ],
  'be-les-10': [
    q(
      'What happens if a `.env` file containing `JWT_SECRET` and `DATABASE_URL` is accidentally committed to a public GitHub repository?',
      'Even if deleted in a later commit, the secret remains in Git history—you must immediately rotate all exposed credentials',
      ['Git encrypts `.env` automatically on push', 'Deleting it in the next commit erases all trace globally', 'Browsers hide `.env` history from search bots'],
      1,
      'Exposed secrets in Git history are compromised forever—rotate compromised secrets immediately and add `.env` to `.gitignore`.'
    ),
  ],
  'be-les-11': [
    q(
      'Including a unique `requestId` in every structured backend log entry primarily helps engineers do what during debugging?',
      'Correlate all log lines, DB queries, and error events belonging to one specific failing HTTP request under concurrent traffic',
      ['Speed up browser CSS transitions', 'Skip unit tests cleanly', 'Automatically restart PostgreSQL'],
      2,
      'Correlation/request IDs tie multi-step asynchronous logs back to the exact failing client request.'
    ),
  ],
  'be-les-12': [
    q(
      'If a horizontally scaled API stores user login sessions solely inside an in-memory Node `Map()` on Server A, what happens when the load balancer routes the next request to Server B?',
      'Server B lacks Server A’s local memory and treats the logged-in user as signed out; use shared session/token stores',
      ['Server B automatically copies Server A RAM', 'HTTPS merges both servers into one VM', 'Node clears cookies only on weekends'],
      3,
      'Horizontally scaled stateless API servers require shared external stores (PostgreSQL/Redis) for shared session state.'
    ),
  ],
  'be-les-13': [
    q(
      'In the Learning Platform Capstone API, which endpoints properly enforce that a student can only mark progress for *their own* account (`req.user.id`)?',
      'Scoped routes like `PUT /lessons/:id/progress` reading identity strictly from authenticated session/token `req.user.id` rather than trusting a body `userId`',
      ['Letting anyone submit `{ userId: 999 }` unauthenticated', 'Returning all users passwords from `/courses`', 'Using `GET` links to delete certificates'],
      0,
      'Deriving actor identity from verified server session tokens prevents spoofing progress or certificates for another user.'
    ),
  ],

  // ==================== 10. REACT (react-les-1..14) ====================
  'react-les-1': [
    q(
      'In React, which JavaScript array method is preferred when rendering a list of `<CourseCard />` elements from an array of course objects?',
      'courses.map(course => <CourseCard key={course.id} ... />)',
      ['courses.forEach(...)', 'courses.push(...)', 'courses.splice(...)'],
      1,
      '`.map()` returns a new array of JSX elements directly inside `{...}`, whereas `.forEach()` returns `undefined`.'
    ),
  ],
  'react-les-2': [
    q(
      'In a standard Vite + React project, which folder serves static assets directly as-is at `/` without bundling/renaming filenames?',
      'public/',
      ['node_modules/', 'dist/', '.git/'],
      2,
      'Files inside `public/` are copied cleanly to root URLs like `/images/logo.png`.'
    ),
  ],
  'react-les-3': [
    q(
      'Why cannot a raw JavaScript `if (...) { ... }` statement block be placed directly inside JSX `{ ... }` curly braces?',
      'JSX `{ ... }` accepts JavaScript **expressions** that evaluate to a value (such as ternaries `? :` or `&&`), not multi-line statements',
      ['JavaScript forbids `if` inside files ending in `.jsx`', 'Curly braces are reserved exclusively for CSS selectors', 'Vite strips all conditionals during build'],
      3,
      'Use ternaries (`cond ? A : B`), `&&`, or compute variables before `return` cleanly.'
    ),
  ],
  'react-les-4': [
    q(
      'How can a React component supply a sensible fallback value `"Continue"` when an optional `label` prop is omitted by the caller?',
      'Use ES6 parameter destructuring defaults: `function Button({ label = "Continue" })`',
      ['Mutate `props.label = "Continue"` inside render', 'Wrap `<Button>` in CSS `::after`', 'Call `setState("Continue")` inside `useEffect`'],
      0,
      'Default parameter values during destructuring cleanly cover omitted or `undefined` props.'
    ),
  ],
  'react-les-5': [
    q(
      'How should React state storing an object `{ name: "Asha", city: "Surat" }` update `city` to `"Vadodara"` immutably?',
      '`setUser(prev => ({ ...prev, city: "Vadodara" }))`',
      ['`user.city = "Vadodara"; setUser(user);`', '`setUser("Vadodara")`', '`delete user.city`'],
      1,
      'Spreading `...prev` into a fresh object preserves other fields while triggering a clean React re-render.'
    ),
  ],
  'react-les-6': [
    q(
      'Notice `{unreadCount && <Badge />}` when `unreadCount` is the number `0`: why can React accidentally render a literal `"0"` on screen?',
      'JavaScript `0 && <Badge />` evaluates to `0`, and React renders the number `0` (use `unreadCount > 0 && <Badge />` or a ternary)',
      ['Numbers throw TypeErrors inside JSX', 'Logical `&&` only works inside `useEffect`', '`0` converts into `undefined`'],
      2,
      'Convert numeric conditions into explicit booleans (`count > 0 && ...`) so `0` never leaks into the UI.'
    ),
  ],
  'react-les-7': [
    q(
      'Why does adding `type="button"` on non-submitting action buttons inside a `<form>` (like Delete or Cancel) prevent accidental bugs?',
      'Inside `<form>`, bare `<button>` defaults to `type="submit"`, which triggers form submission when clicked',
      ['`type="button"` hides the focus ring', '`type="button"` turns inputs uncontrolled', 'Browsers refuse CSS styling otherwise'],
      3,
      'Always mark non-submit buttons inside `<form>` explicitly as `type="button"`.'
    ),
  ],
  'react-les-8': [
    q(
      'What naming convention must every React custom Hook follow so React and ESLint recognize Hook rules cleanly?',
      'Begin with lowercase `use` followed by a capital letter (e.g. `useOnlineStatus`)',
      ['Begin with capital `Hook` (e.g. `HookOnline`)', 'End with `.effect`', 'Use snake_case starting with `_`'],
      0,
      'The `use...` naming convention lets the React Hooks linter verify top-level Hook call rules automatically.'
    ),
  ],
  'react-les-9': [
    q(
      'When fetching user records inside `useEffect(..., [userId])`, why must `userId` appear in the dependency array?',
      'So React cleans up the prior fetch and re-runs the Effect whenever `userId` changes to load the newly selected user',
      ['So React skips rendering the JSX component', 'To expose secret API keys to DevTools', 'Because `[]` blocks network traffic permanently'],
      1,
      'Reactive values read inside an Effect must be declared in its dependency array so the Effect stays synchronized.'
    ),
  ],
  'react-les-10': [
    q(
      'When is `useReducer` often cleaner than calling four separate `useState` setters inside one component?',
      'When multiple related state transitions depend on each other and map naturally to named action objects (`dispatch({ type: ... })`)',
      ['When rendering a single static `<h1>` tag', 'When storing a DOM input focus ref', 'When writing global CSS resets'],
      2,
      '`useReducer` centralizes multi-step state transition logic into one pure, easily testable reducer function.'
    ),
  ],
  'react-les-11': [
    q(
      'When `const timerIdRef = useRef(null)` stores a timer ID across renders, how do you read or update it?',
      'Access and assign `timerIdRef.current` directly inside event handlers or Effects',
      ['Call `setTimerIdRef(id)`', 'Pass `timerIdRef` inside JSX text `{timerIdRef}`', 'Spread `{ ...timerIdRef }` into props'],
      3,
      'Refs hold a mutable `.current` container preserved across renders.'
    ),
  ],
  'react-les-12': [
    q(
      'When building navigation inside a React Router SPA, why prefer `<Link to="/courses">` over raw `<a href="/courses">` for internal routes?',
      '`<Link>` updates the URL and swaps components cleanly on the client without triggering a full browser page reload',
      ['`<a href>` only supports HTTPS external sites', '`<Link>` resets all Context state on click', 'Browsers ban `<a>` tags inside React components'],
      0,
      '`<Link>` intercepts clicks smoothly for instant client-side SPA transitions.'
    ),
  ],
  'react-les-13': [
    q(
      'Which React 19 Hook displays immediate optimistic UI state (such as adding a pending message) while an async Action is still in flight?',
      'useOptimistic',
      ['useId', 'useDebugValue', 'useImperativeHandle'],
      1,
      '`useOptimistic` provides instant responsive feedback and automatically reconciles once the async Action finishes.'
    ),
  ],
  'react-les-14': [
    q(
      'In the Task Manager capstone, why is generating IDs with `crypto.randomUUID()` safer for React `key` props than using `tasks.length + 1`?',
      'Deleting an earlier task then adding a new one with `length + 1` produces duplicate IDs, whereas `crypto.randomUUID()` stays unique',
      ['Numbers cannot be serialized in JSON', '`crypto.randomUUID()` sorts tasks alphabetically', 'StrictMode deletes numeric IDs'],
      2,
      'Unique IDs eliminate duplicate-key collisions when items are added and deleted repeatedly.'
    ),
  ],
};

export function getNextSameModuleQuestion(
  course: Course,
  lesson: Lesson,
  alreadyShown: QuizQuestion[]
): QuizQuestion {
  const seenPrompts = new Set(alreadyShown.map((item) => item.question.trim().toLowerCase()));

  // 1. Check dedicated same-lesson remedial pool first
  const directPool = remedialPoolByLesson[lesson.id] || [];
  for (const candidate of directPool) {
    if (!seenPrompts.has(candidate.question.trim().toLowerCase())) {
      return candidate;
    }
  }

  // 2. Check sibling lessons within the same module if any exist
  const currentMod = course.modules.find((m) => m.lessons.some((l) => l.id === lesson.id));
  if (currentMod) {
    for (const sibling of currentMod.lessons) {
      if (sibling.id === lesson.id) continue;
      for (const candidate of sibling.quiz?.questions || []) {
        if (!seenPrompts.has(candidate.question.trim().toLowerCase())) {
          return candidate;
        }
      }
      for (const candidate of remedialPoolByLesson[sibling.id] || []) {
        if (!seenPrompts.has(candidate.question.trim().toLowerCase())) {
          return candidate;
        }
      }
    }
  }

  // 3. Fallback: second unique same-module concept question seeded safely
  const modLabel = currentMod ? currentMod.title : lesson.title;
  const targetIdx = (alreadyShown.length + lesson.id.length) % 4 as 0 | 1 | 2 | 3;
  return q(
    `Follow-up review for "${lesson.title}" (${modLabel}): What is the recommended approach before moving to the next module?`,
    `Verify the core rules of ${lesson.title}, avoid common syntax pitfalls, and test examples in the ${course.title} playground`,
    [
      `Skip module checks and modify unrelated ${course.title} configuration files blindly`,
      'Bypass validation completely and rely solely on client UI hiding',
      'Duplicate hardcoded constants across unrelated modules without testing'
    ],
    targetIdx,
    `Mastering ${lesson.title} (${modLabel}) ensures strong foundations before advancing across ${course.title}.`
  );
}
