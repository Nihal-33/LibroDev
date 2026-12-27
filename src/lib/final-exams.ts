export {
  FINAL_EXAM_PASS_PERCENTAGE,
  FINAL_EXAM_TOTAL_MARKS,
  getSavedExamResult,
  saveExamResult,
} from './exam-storage';
export type { FinalExamResult } from './exam-storage';

export interface FinalExamQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  answer: number; // 0 = A, 1 = B, 2 = C, 3 = D
  explanation: string;
}

export interface CourseFinalExam {
  courseSlug: string;
  title: string;
  totalMarks: number;
  passingPercentage: number;
  questions: FinalExamQuestion[];
}

export const finalExamsByCourse: Record<string, CourseFinalExam> = {
  html: {
    courseSlug: 'html',
    title: 'Introduction to HTML — Final Certification Exam',
    totalMarks: 20,
    passingPercentage: 70,
    questions: [
      {
        id: 'html-fe-1',
        question: 'Which attribute pair prevents tabnabbing while still passing the HTTP Referer header when opening a third-party link in a new tab?',
        options: [
          'target="_new" referrerpolicy="strict-origin"',
          'target="_self" rel="noopener noreferrer"',
          'target="_blank" rel="noreferrer"',
          'target="_blank" rel="noopener"'
        ],
        answer: 3,
        explanation: 'rel="noopener" detaches window.opener to block reverse tabnabbing while still allowing Referer headers (unlike rel="noreferrer", which omits Referer).'
      },
      {
        id: 'html-fe-2',
        question: 'In HTML5 parsing, what happens when a <script> without async or defer is encountered in <head>?',
        options: [
          'The browser executes the script in a background Web Worker thread without blocking rendering',
          'The HTML parser pauses DOM construction, fetches (if external), executes the script immediately, then resumes parsing',
          'The HTML parser finishes the DOM, fires DOMContentLoaded, and executes the script last',
          'CSSOM construction is cancelled and deferred until window.onload'
        ],
        answer: 1,
        explanation: 'A standard blocking <script> halts HTML tokenization/tree construction until download and synchronous execution finish.'
      },
      {
        id: 'html-fe-3',
        question: 'What is the subtle semantic difference between <script defer> and <script async> for multiple external scripts?',
        options: [
          'defer only works on inline scripts whereas async works on module scripts',
          'Both delay execution until after the load event',
          'defer executes in document order just before DOMContentLoaded; async executes as soon as each download finishes',
          'async preserves document order during execution; defer executes out-of-order'
        ],
        answer: 2,
        explanation: 'Deferred scripts download in parallel without blocking parsing and execute sequentially right before DOMContentLoaded; async scripts run as soon as downloaded.'
      },
      {
        id: 'html-fe-4',
        question: 'On an <iframe sandbox> element, why is combining sandbox="allow-scripts allow-same-origin" dangerous when embedding untrusted third-party content?',
        options: [
          'It disables HTTPS certificate checks on the parent window',
          'The framed script can access window.parent and remove its own sandbox attribute',
          'Browsers refuse to render images inside frames with both tokens',
          'It automatically shares localStorage with cross-origin domains'
        ],
        answer: 1,
        explanation: 'If the framed page is on the same origin as the parent, allow-scripts + allow-same-origin lets it reach into the parent DOM and strip the sandbox attribute.'
      },
      {
        id: 'html-fe-5',
        question: 'Which ARIA and native HTML rule governs accessible labeling when both aria-labelledby and aria-label exist on the same element?',
        options: [
          'The browser concatenates both strings with a comma',
          'aria-label overrides aria-labelledby in the Accessibility Name Computation',
          'aria-labelledby takes highest precedence over aria-label and native <label>',
          'Neither applies if a title attribute is present'
        ],
        answer: 2,
        explanation: 'Per WAI-ARIA Accessible Name and Description Computation, aria-labelledby has higher precedence than aria-label.'
      },
      {
        id: 'html-fe-6',
        question: 'Which HTTP status/method behavior occurs when a <form method="post"> contains <button type="button"> inside it?',
        options: [
          'Clicking the button submits the form with URL-encoded query parameters',
          'Clicking the button does nothing unless a JavaScript listener handles it, because default type="submit" was overridden',
          'The browser throws an InvalidButtonTypeError at parse time',
          'Clicking the button resets all form inputs to defaultValue'
        ],
        answer: 1,
        explanation: '<button> defaults to type="submit" inside a form; explicitly setting type="button" disables implicit form submission.'
      },
      {
        id: 'html-fe-7',
        question: 'Why must a form uploading binary files via <input type="file"> specify enctype="multipart/form-data" instead of the default enctype?',
        options: [
          'Default URL-encoding cannot efficiently transmit raw binary byte streams and only sends the filename with GET/default encoding',
          'application/x-www-form-urlencoded strips all input names with underscores',
          'GET requests automatically switch to PUT when enctype is set',
          'multipart/form-data encrypts files using TLS before sending'
        ],
        answer: 0,
        explanation: 'multipart/form-data splits fields by boundary delimiters and transmits binary file payloads cleanly alongside POST.'
      },
      {
        id: 'html-fe-8',
        question: 'What happens if an author puts interactive content like <button> or <a> inside another <a> element in HTML5?',
        options: [
          'Nested interactive content violates the HTML content model; the parser splits/closes the outer <a> before starting the inner link',
          'It creates a valid composite anchor element',
          'Both click handlers bubble identically in every browser without parser repair',
          'HTML5 automatically wraps the inner link in a Shadow DOM slot'
        ],
        answer: 0,
        explanation: 'Interactive elements cannot nest inside <a> or <button>; the HTML5 tree builder implicitly closes the active formatting <a> element.'
      },
      {
        id: 'html-fe-9',
        question: 'In a responsive <picture> block with multiple <source> children and a fallback <img>, which element actually renders the visual box and handles alt text?',
        options: [
          'The first matching <source> element replaces <img> in the DOM',
          '<picture> renders directly using its own alt attribute',
          'The <img> child always owns the rendered box, alt text, and currentSrc selection',
          'The browser renders every <source> stacked using CSS z-index'
        ],
        answer: 2,
        explanation: '<picture> is a wrapper whose <source> candidates feed the selected URL into the mandatory <img> child, which provides dimensions and alt text.'
      },
      {
        id: 'html-fe-10',
        question: 'Which native attribute instructs the browser NOT to load an off-screen <img> or <iframe> until it nears the viewport?',
        options: [
          'fetchpriority="low"',
          'decoding="async"',
          'preload="metadata"',
          'loading="lazy"'
        ],
        answer: 3,
        explanation: 'loading="lazy" defers fetching below-the-fold images and iframes until the user scrolls near them.'
      },
      {
        id: 'html-fe-11',
        question: 'Which statement accurately describes the <template> element in the DOM?',
        options: [
          'It is only valid inside <head>',
          'Its children are hidden via display: none but still run inline scripts and load images immediately',
          'Its content resides in an inert DocumentFragment, so images do not load and scripts do not run until cloned into the live document',
          'It automatically binds two-way state from localStorage'
        ],
        answer: 2,
        explanation: 'A <template>\'s .content DocumentFragment is inert until explicitly cloned (e.g. importNode) and appended to the document.'
      },
      {
        id: 'html-fe-12',
        question: 'In HTML tables, what is the accessibility purpose of <th scope="colgroup"> over <th scope="col">?',
        options: [
          'It automatically freezes the header row while scrolling',
          'It prevents CSS border-collapse from merging cell borders',
          'It associates a spanning header cell across multiple columns grouped by a <colgroup> rather than a single column',
          'It sorts numeric table columns alphabetically'
        ],
        answer: 2,
        explanation: 'scope="colgroup" tells assistive technologies that the header labels the entire column group (often paired with colspan).'
      },
      {
        id: 'html-fe-13',
        question: 'What distinguishes localStorage from sessionStorage across browser tabs on the exact same origin?',
        options: [
          'Both automatically expire when HTTP cookies expire',
          'localStorage is shared across all tabs/windows of the same origin and persists after restart; sessionStorage is isolated to each top-level browsing context (tab)',
          'sessionStorage is shared across all open tabs of the same origin; localStorage is isolated per tab',
          'sessionStorage can store raw JavaScript functions without serialization'
        ],
        answer: 1,
        explanation: 'sessionStorage lives only for the lifetime of that specific tab/session, whereas localStorage persists and fires storage events across tabs of the same origin.'
      },
      {
        id: 'html-fe-14',
        question: 'Why does HTML5 specify <dialog>.showModal() separately from <dialog>.show()?',
        options: [
          'show() throws an exception unless a backdrop CSS rule exists',
          'showModal() automatically submits nested forms via fetch()',
          'show() blocks JavaScript execution like window.alert()',
          'showModal() places the dialog in the top layer with a ::backdrop and makes underlying page content inert'
        ],
        answer: 3,
        explanation: 'showModal() renders the dialog in the browser\'s top layer, traps/manages focus properly, renders ::backdrop, and marks the rest of the document inert.'
      },
      {
        id: 'html-fe-15',
        question: 'When drawing on an HTML5 <canvas>, why does changing canvas.style.width without updating canvas.width cause blurry graphics?',
        options: [
          'canvas.width only affects SVG elements, not <canvas>',
          'CSS dimensions reset the 2D context fillStyle to black',
          'The browser converts the canvas to a low-quality JPEG internally',
          'CSS stretches the fixed-resolution bitmap backing store instead of increasing the actual pixel coordinate buffer'
        ],
        answer: 3,
        explanation: 'The HTML width/height attributes define the bitmap pixel grid; CSS width/height merely scale that bitmap visually.'
      },
      {
        id: 'html-fe-16',
        question: 'Which native attribute on an <input> triggers a regular expression check during constraint validation, anchoring the whole value implicitly?',
        options: [
          'pattern="..."',
          'accept="..."',
          'inputmode="..."',
          'validate="..."'
        ],
        answer: 0,
        explanation: 'The pattern attribute compiles the expression with ^(?:...)$ (anchored to the full value) using the Unicode/v flag during form validation.'
      },
      {
        id: 'html-fe-17',
        question: 'Why should an author avoid placing an <h1> inside every nested <section> to simulate multiple top-level headings in modern HTML?',
        options: [
          'No major browser or screen reader implemented the HTML5 Document Outline algorithm, so nested <h1>s remain level-1 headings for assistive tech',
          'Search engines penalize pages that use <section> with headings',
          'Multiple <h1> tags disable CSS Grid layout',
          'Browsers refuse to render more than one <h1> per page'
        ],
        answer: 0,
        explanation: 'The theoretical HTML5 outline algorithm was never adopted by browsers/screen readers; nesting <h1> inside <section> flattens heading hierarchy in AT.'
      },
      {
        id: 'html-fe-18',
        question: 'Which <meta> directive protects users when an <a href> link leaves an HTTPS site to an HTTP site without leaking path/query strings?',
        options: [
          '<meta name="viewport" content="strict-origin">',
          '<meta name="referrer" content="strict-origin-when-cross-origin">',
          '<meta name="robots" content="noindex, nofollow">',
          '<meta http-equiv="refresh" content="0">'
        ],
        answer: 1,
        explanation: 'strict-origin-when-cross-origin sends full URL on same-origin, origin-only on cross-origin HTTPS, and omits referrer entirely on HTTPS->HTTP downgrades.'
      },
      {
        id: 'html-fe-19',
        question: 'What is the behavior of an SVG <use href="#icon-id" /> element regarding CSS styling from the host document?',
        options: [
          'Inline fill="currentColor" stops working inside <use>',
          '<use> converts vector paths into an HTML <canvas> bitmap',
          'All parent class selectors apply directly inside external SVG sprites',
          'Its cloned geometry lives in a closed Shadow Tree, so descendant selectors from the parent CSS cannot pierce inside to style nested shapes directly (only inherited styles/CSS variables pass through)'
        ],
        answer: 3,
        explanation: 'SVG <use> instantiates content in a shadow tree: CSS custom properties and inherited properties (like color) pass in, while structural selectors cannot target shadow children.'
      },
      {
        id: 'html-fe-20',
        question: 'Why does omitting <!DOCTYPE html> degrade modern CSS and layout behavior?',
        options: [
          'Browsers switch into Quirks Mode, emulating legacy IE5/Netscape box-sizing, table inheritance, and unit parsing bugs',
          'HTML forms can no longer send POST requests',
          'Flexbox and Grid become completely disabled',
          'JavaScript ES6 modules fail to parse without a DOCTYPE'
        ],
        answer: 0,
        explanation: 'Without <!DOCTYPE html>, browsers trigger Quirks Mode to stay compatible with 1990s pages, altering box-model sizing and CSS parsing rules.'
      }
    ]
  },

  css: {
    courseSlug: 'css',
    title: 'Styling Webpages with CSS — Final Certification Exam',
    totalMarks: 20,
    passingPercentage: 70,
    questions: [
      {
        id: 'css-fe-1',
        question: 'Given `#nav .item a:hover` vs `body #nav li.active a`, which wins on the same anchor element when hovered and active?',
        options: [
          '`body #nav li.active a` wins because it has 4 selectors total',
          'Inline HTML class order determines the winner',
          'They tie and whichever appears first wins',
          '`#nav .item a:hover` (1, 2, 1) wins over `body #nav li.active a` (1, 1, 3)'
        ],
        answer: 3,
        explanation: 'Specificity counts (IDs, classes/pseudo-classes/attributes, types/pseudo-elements): (1,2,1) beats (1,1,3) because class count 2 > 1.'
      },
      {
        id: 'css-fe-2',
        question: 'How does `:where(.card .btn)` affect specificity compared to `:is(.card .btn)`?',
        options: [
          ':where() takes the highest specificity inside its argument list; :is() has zero specificity',
          ':where() ignores pseudo-classes inside its selector list',
          ':where() always has (0,0,0) specificity; :is() adopts the specificity of its most specific argument',
          'Both always resolve to (0,1,0)'
        ],
        answer: 2,
        explanation: ':where() contributes 0 specificity regardless of arguments, making overrides trivial; :is() takes the max specificity of its selector arguments.'
      },
      {
        id: 'css-fe-3',
        question: 'Under what condition does `position: fixed` position an element relative to an ancestor instead of the viewport?',
        options: [
          'Only when z-index is negative',
          'Whenever the ancestor has overflow: hidden',
          'Whenever the ancestor uses display: flex',
          'Whenever an ancestor has a CSS transform, filter, perspective, or will-change: transform applied (creating a new containing block)'
        ],
        answer: 3,
        explanation: 'Transforms, filters, perspective, backdrop-filter, or contain: paint establish a containing block for fixed-position descendants.'
      },
      {
        id: 'css-fe-4',
        question: 'Why can two adjacent elements with `z-index: 9999` and `z-index: 2` still render with the `z-index: 2` sibling on top?',
        options: [
          'Negative margins invert stacking order',
          'z-index ignores values larger than 999',
          'The z-index: 9999 element lives inside a parent stacking context whose own z-index is lower than the sibling stacking context',
          'CSS Grid ignores z-index on child boxes'
        ],
        answer: 2,
        explanation: 'z-index is scoped strictly within its parent stacking context; an element cannot escape a lower parent stacking context (e.g. parent with opacity < 1 or transform).'
      },
      {
        id: 'css-fe-5',
        question: 'In CSS Flexbox, why can a flex child containing a long unbroken string or `<pre>` overflow its container even with `flex: 1`?',
        options: [
          'Because flex items default to `min-width: auto`, preventing them from shrinking below min-content unless `min-width: 0` or `overflow: hidden` is set',
          'Because `flex: 1` sets `flex-basis: 100%`',
          'Because flex-wrap defaults to wrap',
          'Because padding is excluded from border-box on flex items'
        ],
        answer: 0,
        explanation: 'Setting `min-width: 0` (or `min-height: 0` in column flex) overrides the automatic minimum size `auto` so flex-shrink can compress the item.'
      },
      {
        id: 'css-fe-6',
        question: 'What is the subtle difference between `grid-template-columns: repeat(3, 1fr)` and `repeat(3, minmax(0, 1fr))`?',
        options: [
          'minmax(0, 1fr) disables grid gap calculations',
          'There is no difference; 1fr always equals minmax(0, 1fr)',
          '1fr is shorthand for minmax(auto, 1fr), so wide content can stretch a 1fr column wider than equal thirds unless minmax(0, 1fr) is used',
          '1fr computes width from viewport height while minmax uses container width'
        ],
        answer: 2,
        explanation: '`1fr` respects a track\'s minimum content size (`minmax(auto, 1fr)`), whereas `minmax(0, 1fr)` forces equal distribution even with wide children.'
      },
      {
        id: 'css-fe-7',
        question: 'In CSS `@layer`, how does cascade precedence behave between unlayered styles and `@layer utilities { ... }`?',
        options: [
          '@layer utilities overrides inline style="" attributes',
          'Earlier declared layers always override later layers and unlayered styles',
          '!important rules inside an earlier layer lose to !important rules in a later layer',
          'Unlayered declarations always beat declarations inside any normal @layer regardless of selector specificity'
        ],
        answer: 3,
        explanation: 'In the Cascade Layers spec, unlayered rules have higher origin/layer priority than normal rules inside @layer (while !important reverses layer priority).'
      },
      {
        id: 'css-fe-8',
        question: 'Why does `margin-top` on a child block sometimes push the parent container down instead of creating space inside the parent?',
        options: [
          'Vertical margins collapse between parent and first child when there is no border, padding, inline content, or Block Formatting Context (BFC) separating them',
          'Flex containers automatically collapse all child margins',
          'Parent width: 100% forces margin inversion',
          'box-sizing: border-box moves child margins outside the parent'
        ],
        answer: 0,
        explanation: 'Margin collapsing combines adjacent parent-child margins unless blocked by padding, border, or establishing a BFC (e.g., `display: flow-root` or `overflow: hidden`).'
      },
      {
        id: 'css-fe-9',
        question: 'Which CSS value cleanly prevents margin collapse and contains floated children WITHOUT clipping shadows or scrollbars?',
        options: [
          'position: static',
          'display: flow-root',
          'overflow: hidden',
          'clear: both on the parent'
        ],
        answer: 1,
        explanation: '`display: flow-root` establishes a new Block Formatting Context cleanly with zero overflow-clipping side effects.'
      },
      {
        id: 'css-fe-10',
        question: 'When using CSS Custom Properties (`--accent`), what happens if a rule writes `color: var(--missing, var(--fallback, #10b981));` when `--accent` and `--fallback` are undefined?',
        options: [
          'The value becomes `unset` before checking the fallback',
          'CSS applies #10b981 because nested var() fallbacks are valid',
          'CSS custom properties cannot nest var() inside fallbacks',
          'The browser drops the entire declaration as a syntax error'
        ],
        answer: 1,
        explanation: 'Fallback values in var() can contain nested var() calls, resolving cleanly to `#10b981`.'
      },
      {
        id: 'css-fe-11',
        question: 'What happens at computed-value time if a valid CSS custom property `--size: 20px` is used in `font-weight: var(--size);`?',
        options: [
          'The browser throws a CSS parse error and falls back to the previous `font-weight` rule in the stylesheet',
          'It coerces 20px into font-weight 200',
          'The entire stylesheet fails to load',
          'The declaration becomes invalid at computed-value time (IACVT), resolving `font-weight` to its inherited or initial value (`normal`) rather than earlier cascade rules'
        ],
        answer: 3,
        explanation: 'Because var() substitutions happen after cascade winner selection, an invalid type makes the property IACVT and falls back to inherited/initial, NOT earlier rules.'
      },
      {
        id: 'css-fe-12',
        question: 'In responsive design, what distinguishes `@container (min-width: 500px)` from `@media (min-width: 500px)`?',
        options: [
          '@container queries the nearest ancestor with `container-type` instead of the browser viewport',
          '@container only measures device screen width ignoring browser zoom',
          '@container replaces all CSS keyframes',
          '@media queries specific grid tracks while @container measures font size'
        ],
        answer: 0,
        explanation: 'CSS Container Queries adapt a component based on the size of its designated containment ancestor (`container-type: inline-size`), making components portable.'
      },
      {
        id: 'css-fe-13',
        question: 'Which two CSS properties can animate smoothly on the compositor thread without triggering Layout or Paint?',
        options: [
          'margin-left and border-width',
          'transform and opacity',
          'width and height',
          'top and left'
        ],
        answer: 1,
        explanation: '`transform` and `opacity` can be offloaded to the GPU compositor layer, avoiding expensive layout reflows and repaints.'
      },
      {
        id: 'css-fe-14',
        question: 'In `repeat(auto-fill, minmax(220px, 1fr))` vs `repeat(auto-fit, minmax(220px, 1fr))` when only 2 items fit in a 1000px container:',
        options: [
          'auto-fit removes grid gaps completely',
          'Both behave identically whenever there are fewer items than columns',
          'auto-fill expands items to full width while auto-fit centers them with fixed margins',
          'auto-fit collapses empty trailing tracks to 0 so the 2 items expand to share the 1000px width; auto-fill preserves empty 220px tracks'
        ],
        answer: 3,
        explanation: 'auto-fit collapses empty repeated tracks after placement, letting the remaining items stretch; auto-fill retains the empty grid tracks.'
      },
      {
        id: 'css-fe-15',
        question: 'What does `aspect-ratio: 16 / 9;` do if BOTH explicit `width` and explicit `height` are also set on a non-replaced box?',
        options: [
          'aspect-ratio only works on <img> elements',
          'The browser crops the box with overflow: clip',
          'Explicit definite `width` and `height` take precedence, ignoring aspect-ratio unless at least one axis is `auto`',
          'aspect-ratio always overrides explicit height'
        ],
        answer: 2,
        explanation: 'aspect-ratio computes the missing dimension when at least one sizing axis is `auto`; if both are definite, aspect-ratio has no sizing effect.'
      },
      {
        id: 'css-fe-16',
        question: 'What is the purpose of `:focus-visible` compared to `:focus`?',
        options: [
          'It only fires on <input type="text">',
          'It applies focus rings when the user navigates via keyboard or assistive heuristics, suppressing intrusive outlines on casual mouse clicks',
          'It removes element tab order',
          'It matches hidden elements with visibility: hidden'
        ],
        answer: 1,
        explanation: ':focus-visible maintains strong keyboard accessibility outlines while avoiding distracting rings on pointer clicks for buttons/links.'
      },
      {
        id: 'css-fe-17',
        question: 'Which behavior describes `position: sticky; top: 16px;` inside a container that has `overflow: hidden;`?',
        options: [
          'The element sticks normally relative to the browser window',
          'overflow: hidden creates a scroll container at the ancestor level, preventing window-level sticking if that ancestor does not scroll',
          'top: 16px adds 16px of permanent margin',
          'Sticky positioning converts into position: absolute automatically'
        ],
        answer: 1,
        explanation: 'Sticky elements attach to their nearest scrolling ancestor (any ancestor with overflow hidden/auto/scroll/clip); overflow: hidden stops it from sticking to the page viewport.'
      },
      {
        id: 'css-fe-18',
        question: 'What does `backdrop-filter: blur(12px)` blur?',
        options: [
          'All sibling elements on the right half of the page',
          'Only nested <img> elements inside the element',
          'The area directly behind the element\'s semi-transparent background',
          'The foreground text and borders of the element itself'
        ],
        answer: 2,
        explanation: '`backdrop-filter` applies graphical effects like blur to the pixels behind an element (visible when background has alpha transparency), whereas `filter` blurs the element itself.'
      },
      {
        id: 'css-fe-19',
        question: 'Why does `100vh` sometimes cause bottom content to get cut off on mobile browsers, and what unit solves it?',
        options: [
          '100vh equals the largest viewport height ignoring dynamic browser toolbars; `100dvh` adapts dynamically as mobile address bars expand/collapse',
          '100vh omits padding; use 100%',
          'vw must replace vh on mobile screens',
          'Mobile Safari doubles 100vh in landscape mode; use 100vmin'
        ],
        answer: 0,
        explanation: 'Dynamic viewport units (`dvh`) adjust with mobile browser UI chrome, preventing fixed bottom bars or hero content from being clipped under toolbars.'
      },
      {
        id: 'css-fe-20',
        question: 'Given `.card:has(img.featured)`, how does the relational `:has()` pseudo-class operate?',
        options: [
          'It selects the parent `.card` element only if it contains a matching `img.featured` descendant',
          'It styles the `img.featured` child directly',
          'It only matches sibling elements after `.card`',
          'It requires JavaScript MutationObserver to re-evaluate'
        ],
        answer: 0,
        explanation: '`:has()` acts as a parent/previous-sibling selector: it matches `.card` conditional on the inner selector matching relative to `.card`.'
      }
    ]
  },

  javascript: {
    courseSlug: 'javascript',
    title: 'Modern JavaScript (ES6+) — Final Certification Exam',
    totalMarks: 20,
    passingPercentage: 70,
    questions: [
      {
        id: 'js-fe-1',
        question: 'What is the exact console output order of:\n`console.log(1); setTimeout(() => console.log(2), 0); Promise.resolve().then(() => console.log(3)); console.log(4);`',
        options: [
          '1, 4, 2, 3',
          '1, 4, 3, 2',
          '1, 2, 3, 4',
          '4, 1, 3, 2'
        ],
        answer: 1,
        explanation: 'Synchronous calls (1, 4) run first, then the Microtask Queue drains Promises (3) completely before the Macrotask Queue picks up setTimeout (2).'
      },
      {
        id: 'js-fe-2',
        question: 'What happens when accessing a `let` or `const` variable before its declaration line in the same block scope?',
        options: [
          'It evaluates to `null` in strict mode only',
          'It reads the value from the outer window scope instead',
          'It evaluates to `undefined` due to var-style hoisting',
          'It throws a `ReferenceError` because the binding is hoisted into the Temporal Dead Zone (TDZ) until initialized'
        ],
        answer: 3,
        explanation: 'let and const bindings are created on scope entry in an uninitialized TDZ state; reading them prior to their declaration throws a ReferenceError.'
      },
      {
        id: 'js-fe-3',
        question: 'What does `[1, 2, 3].map(parseInt)` return in JavaScript?',
        options: [
          '[1, NaN, NaN]',
          '[NaN, NaN, NaN]',
          '[1, 0, 1]',
          '[1, 2, 3]'
        ],
        answer: 0,
        explanation: 'map passes `(value, index, array)` to parseInt: `parseInt(1, 0)` -> 1, `parseInt(2, 1)` -> NaN (invalid radix 1), `parseInt(3, 2)` -> NaN (digit 3 invalid in base 2).'
      },
      {
        id: 'js-fe-4',
        question: 'Inside a classic loop `for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 10); }`, what logs and why?',
        options: [
          '0, 1, 2 because setTimeout snapshots primitives',
          '0, 0, 0 because closures freeze loop counters',
          '3, 3, 3 because `var` creates one function-scoped binding shared by all three callbacks',
          'undefined, undefined, undefined after loop termination'
        ],
        answer: 2,
        explanation: '`var` is function-scoped, not block-scoped; by the time callbacks run after the loop, the single `i` equals 3. Using `let` creates a fresh binding per iteration.'
      },
      {
        id: 'js-fe-5',
        question: 'What is `this` inside an arrow function defined inside an object method: `{ name: "JS", run() { return (() => this.name)(); } }`?',
        options: [
          'Lexically inherited from `run()`, so calling `obj.run()` resolves `this.name` to `"JS"`',
          'Throws TypeError because arrow functions cannot use `this`',
          'Always `undefined` in strict mode',
          'Always `window` / `globalThis`'
        ],
        answer: 0,
        explanation: 'Arrow functions have no own `this`; they close over the enclosing execution context (`run()`), whose `this` is `obj` when invoked as `obj.run()`.'
      },
      {
        id: 'js-fe-6',
        question: 'Which Promise combinator settles as soon as ANY input promise settles (whether fulfilled OR rejected), unlike `Promise.any`?',
        options: [
          'Promise.allSettled',
          'Promise.race',
          'Promise.resolve',
          'Promise.all'
        ],
        answer: 1,
        explanation: 'Promise.race mirrors the first settled promise (fulfillment OR rejection), whereas Promise.any waits for the first fulfilled promise.'
      },
      {
        id: 'js-fe-7',
        question: 'What does `await` inside an `async` function do to an unhandled rejected Promise if NOT wrapped in `try/catch`?',
        options: [
          'Silently converts the rejection into `undefined`',
          'Retries the awaited promise 3 times automatically',
          'Blocks all other browser events forever',
          'Returns a rejected Promise from the `async` function itself unless caught by caller `.catch()`'
        ],
        answer: 3,
        explanation: 'An uncaught `await rejectedPromise` aborts the async function execution and rejects the Promise returned by that async function.'
      },
      {
        id: 'js-fe-8',
        question: 'Why does `const clone = { ...original }` still cause bugs when mutating nested objects inside `clone`?',
        options: [
          'Spread syntax freezes nested properties with Object.freeze',
          'Spread converts objects to JSON strings losing prototypes',
          'Spread drops Symbol and nested array keys',
          'Object spread performs a shallow copy, so nested object references remain shared between `original` and `clone`'
        ],
        answer: 3,
        explanation: 'Shallow copy only duplicates top-level keys; nested objects/arrays share memory addresses unless deep-cloned (e.g., `structuredClone`).'
      },
      {
        id: 'js-fe-9',
        question: 'Why is `WeakMap` preferred over `Map` when caching metadata keyed by DOM nodes or object instances?',
        options: [
          'WeakMap keys are sortable in insertion order with `.forEach()`',
          'WeakMap holds weak references to object keys, allowing garbage collection when no other references exist and preventing memory leaks',
          'WeakMap automatically serializes DOM nodes to localStorage',
          'WeakMap supports primitive string keys faster than objects'
        ],
        answer: 1,
        explanation: 'WeakMap does not prevent its object keys from being garbage-collected once they become unreachable elsewhere in the application.'
      },
      {
        id: 'js-fe-10',
        question: 'What is the output of `console.log(0 ?? "fallback", 0 || "fallback")`?',
        options: [
          '0 "fallback"',
          '"fallback" "fallback"',
          '"fallback" 0',
          '0 0'
        ],
        answer: 0,
        explanation: 'Nullish coalescing `??` only falls back for `null` or `undefined` (preserving `0`), while logical OR `||` falls back for any falsy value (including `0`, `""`, `false`).'
      },
      {
        id: 'js-fe-11',
        question: 'When `class Dog extends Animal` defines a `constructor()`, what happens if you access `this` before calling `super()`?',
        options: [
          'JavaScript throws a `ReferenceError` because derived constructors defer `this` allocation until `super()` executes',
          'It creates `this` automatically with `Animal.prototype`',
          'It initializes `this` as `{}` and merges `super()` afterward',
          'It silently skips parent initialization'
        ],
        answer: 0,
        explanation: 'In ES6 derived classes, `this` remains uninitialized until `super()` invokes the base constructor and returns the instance.'
      },
      {
        id: 'js-fe-12',
        question: 'What happens to a `fetch("https://api.example.com/missing")` Promise when the server returns HTTP status `404` or `500`?',
        options: [
          'fetch() retries automatically until HTTP 200 arrives',
          'fetch() still resolves normally with `response.ok === false`; it only rejects on network failures or aborted requests',
          'response.json() returns `null` without parsing',
          'fetch() immediately rejects into `.catch()` on 4xx and 5xx HTTP statuses'
        ],
        answer: 1,
        explanation: 'fetch only rejects on network/CORS/abort failures; HTTP error status codes resolve and require checking `if (!response.ok)`.'
      },
      {
        id: 'js-fe-13',
        question: 'With event delegation on `<ul id="list">` containing `<li><button>Del</button></li>`, what is the difference between `event.target` and `event.currentTarget`?',
        options: [
          'event.currentTarget becomes null after `stopPropagation()`',
          'Both always point to `document.body`',
          'event.target is always `<ul>`; event.currentTarget is the `<button>`',
          'event.target is the deepest clicked element (`<button>`); event.currentTarget is the element the listener is attached to (`<ul>`)'
        ],
        answer: 3,
        explanation: '`target` identifies the originating clicked node, while `currentTarget` references the node currently handling the bubbled event.'
      },
      {
        id: 'js-fe-14',
        question: 'In JavaScript prototypes, what is the result of `Object.getPrototypeOf(Object.prototype)`?',
        options: [
          'Object',
          'null',
          'Function.prototype',
          'undefined'
        ],
        answer: 1,
        explanation: '`Object.prototype` sits at the root of the standard prototype chain, whose own `[[Prototype]]` is `null`.'
      },
      {
        id: 'js-fe-15',
        question: 'How does `const bound = fn.bind(objA); bound.call(objB);` resolve `this` inside a non-arrow function `fn`?',
        options: [
          'Throws TypeError on double binding',
          'objB overrides objA because `.call()` runs at invocation time',
          'objA stays bound because hard binding via `.bind()` cannot be overridden by `.call()` or `.apply()` (only `new`)',
          '`this` becomes `undefined`'
        ],
        answer: 2,
        explanation: '`.bind()` creates an exotic bound function whose `this` is permanently locked against `.call()` / `.apply()` (though `new` still wins).'
      },
      {
        id: 'js-fe-16',
        question: 'Which statement accurately describes `JSON.stringify({ a: undefined, b: () => 1, c: NaN, d: 4 })`?',
        options: [
          'Omits keys `a` and `b`, serializes `c` as `null`, producing `{"c":null,"d":4}`',
          'Throws a TypeError on functions',
          'Keeps all 4 keys using null placeholders',
          'Serializes `a` as `"undefined"` and `c` as `"NaN"`'
        ],
        answer: 0,
        explanation: 'JSON.stringify skips object properties whose values are `undefined`, functions, or Symbols, and converts `NaN`/`Infinity` to `null`.'
      },
      {
        id: 'js-fe-17',
        question: 'Why does `const sym = Symbol("id");` NOT show up in `for (const k in user)` or `Object.keys(user)`?',
        options: [
          'Symbols make the entire object non-configurable',
          'Symbols are automatically deleted after constructor exit',
          'Symbol-keyed properties are skipped by traditional string-key enumerators (`Object.keys`, `for...in`), requiring `Object.getOwnPropertySymbols()` or `Reflect.ownKeys()`',
          'Symbols only work on Map instances'
        ],
        answer: 2,
        explanation: 'Symbols create non-colliding property keys hidden from string-key enumeration APIs (`Object.keys`, `JSON.stringify`, `for...in`).'
      },
      {
        id: 'js-fe-18',
        question: 'In a generator function `function* gen() { yield 1; return 2; }`, what does `[...gen()]` produce?',
        options: [
          '[1, 2]',
          'Throws StopIterationError',
          '[1, undefined]',
          '[1]'
        ],
        answer: 3,
        explanation: 'Iteration constructs (`for...of`, spread `[...]`) stop as soon as `{ done: true }` is received, ignoring the final `return` value (`2`).'
      },
      {
        id: 'js-fe-19',
        question: 'What is the core difference between ES Modules (`import`/`export`) and CommonJS (`require`) regarding circular or updated bindings?',
        options: [
          'ES Modules export copied value snapshots; CommonJS exports live bindings',
          'CommonJS supports top-level `await`',
          'ES Modules are statically analyzed and export live read-only bindings; CommonJS executes dynamically and exports copied property values (with shared object references)',
          'ES Modules cannot run asynchronously'
        ],
        answer: 2,
        explanation: 'ESM imports stay live-linked to exports (reflecting subsequent mutations in the exporting module) and support static tree-shaking.'
      },
      {
        id: 'js-fe-20',
        question: 'What happens if you pass `signal: controller.signal` into `fetch()` and call `controller.abort()` while the response stream is in flight?',
        options: [
          'The request continues silently in the background without firing errors',
          'AbortController only cancels `setTimeout`',
          'fetch rejects with an `AbortError` (`DOMException`), allowing clean cancellation of stale async work',
          'The browser reloads the page automatically'
        ],
        answer: 2,
        explanation: 'Aborting an AbortSignal rejects the active `fetch()` promise with `AbortError` and aborts underlying network transfer.'
      }
    ]
  },

  angularjs: {
    courseSlug: 'angularjs',
    title: 'AngularJS Foundations — Final Certification Exam',
    totalMarks: 20,
    passingPercentage: 70,
    questions: [
      {
        id: 'ng-fe-1',
        question: 'Why does the AngularJS "Dot Rule" warn against binding `ng-model="username"` directly in a child scope (e.g. inside `ng-if` or `ng-repeat`)?',
        options: [
          'AngularJS strips dots from HTML template strings during compilation',
          'Primitives fail two-way validation unless prefixed with `$`',
          'Primitives trigger infinite `$digest` loops automatically',
          'Child scopes use prototypal inheritance: assigning to a primitive creates a shadowing property on the child scope instead of updating the parent controller\'s property'
        ],
        answer: 3,
        explanation: 'Prototypal lookup reads primitives from the parent, but writing `scope.username = ...` creates a local shadow on the child scope; binding to an object reference (`user.name`) mutates the parent object.'
      },
      {
        id: 'ng-fe-2',
        question: 'What is the difference between calling `scope.$apply()` and `scope.$digest()`?',
        options: [
          'They are identical aliases in AngularJS 1.x',
          '$digest runs watchers on `$rootScope` and all children; $apply only updates the current isolate scope',
          '$digest triggers browser XHR polling while $apply skips promises',
          '$apply evaluates an optional expression inside a try/catch (forwarding errors to `$exceptionHandler`) and triggers `$rootScope.$digest()`; `$digest()` checks only the current scope and its children'
        ],
        answer: 3,
        explanation: '`$apply()` triggers a full cycle from `$rootScope` upward/downward with exception handling, while `$digest()` runs locally on the scope where it is called and its descendants.'
      },
      {
        id: 'ng-fe-3',
        question: 'Which directive creates a brand new child scope and removes/recreates DOM elements rather than merely toggling CSS `display`?',
        options: [
          'ng-show',
          'ng-if',
          'ng-class',
          'ng-hide'
        ],
        answer: 1,
        explanation: '`ng-if` removes or recreates the DOM node and creates a child scope, whereas `ng-show`/`ng-hide` simply toggle `.ng-hide` CSS visibility.'
      },
      {
        id: 'ng-fe-4',
        question: 'In a custom directive\'s isolate `scope` object, what do the prefix symbols `@`, `=`, and `&` bind respectively?',
        options: [
          'All three perform deep equality watching on objects',
          '`@` event listener, `=` readonly array, `&` HTTP endpoint',
          '`@` one-way evaluated string attribute, `=` two-way data binding to a parent model, `&` parent expression/function execution binding',
          '`@` two-way object, `=` expression callback, `&` string attribute'
        ],
        answer: 2,
        explanation: '`@` binds interpolated strings, `=` binds two-way objects/models, and `&` wraps a parent expression callback callable with argument maps.'
      },
      {
        id: 'ng-fe-5',
        question: 'Which AngularJS dependency provider is the ONLY one configurable inside `module.config(...)` prior to the `run()` phase?',
        options: [
          '.provider() (via <name>Provider)',
          '.service()',
          '.factory()',
          '.value()'
        ],
        answer: 0,
        explanation: 'During the configuration phase, only Providers (and Constants) are injectable; `.provider()` exposes `$get` whose provider object is configurable inside `.config()`.'
      },
      {
        id: 'ng-fe-6',
        question: 'What distinguishes `.factory("Api", fn)` from `.service("Api", fn)` internally in AngularJS?',
        options: [
          'Both produce singletons, but `factory` invokes `fn()` and returns its return value, whereas `service` instantiates `fn` as a constructor using `new`',
          'factory only works inside directives',
          'service cannot inject `$http`',
          'factory creates a new instance on every injection; service is a singleton'
        ],
        answer: 0,
        explanation: 'All AngularJS services/factories are singletons per injector; `.service` calls `new constructorFn()`, while `.factory` returns whatever `factoryFn()` returns.'
      },
      {
        id: 'ng-fe-7',
        question: 'In a directive with both `compile` and `link` functions defined, what happens when AngularJS compiles the directive?',
        options: [
          'Both compile and link execute in strict sequence on every digest cycle',
          '`link` runs before `compile` for isolate scopes',
          'If `compile` is defined, `link` at the top level is ignored unless returned from `compile`',
          'AngularJS throws $compile:multilink error'
        ],
        answer: 2,
        explanation: 'A directive\'s `compile(tElement, tAttrs)` transforms template DOM once and returns the linking function(s); AngularJS ignores a separate `link` property when `compile` is provided.'
      },
      {
        id: 'ng-fe-8',
        question: 'Why does AngularJS throw `"$rootScope:inprog - $apply already in progress"` when calling `$scope.$apply()` synchronously inside a controller or ng-click handler?',
        options: [
          'Because two controllers cannot share `$rootScope`',
          'Because AngularJS has already entered the `$digest` phase for that event; calling nested `$apply()` directly collides with the active cycle',
          'Because `$timeout` must always be used for every scope mutation',
          'Because ng-click runs outside the AngularJS digest zone'
        ],
        answer: 1,
        explanation: 'Built-in directives (`ng-click`, `$http`, `$timeout`) already wrap execution in `$apply`; nesting `$apply()` synchronously throws `$rootScope:inprog` (use `$timeout` or `$evalAsync` if deferral is needed).'
      },
      {
        id: 'ng-fe-9',
        question: 'Compare `$scope.$watch(expr, fn, true)` vs `$scope.$watchCollection(expr, fn)` for large arrays of objects:',
        options: [
          '$watch(..., true) performs a deep structural clone and recursive comparison (expensive on large arrays), while `$watchCollection` shallow-checks array additions/removals/reordering',
          '$watchCollection watches every nested property recursively across all objects',
          'Both stop watching after the first change',
          '$watch(..., true) only compares string lengths'
        ],
        answer: 0,
        explanation: 'Deep watching (`objectEquality = true`) walks every nested property on every digest; `$watchCollection` tracks shallow membership changes much more cheaply.'
      },
      {
        id: 'ng-fe-10',
        question: 'How does `$timeout(fn, 0)` differ from native `setTimeout(fn, 0)` inside an AngularJS component?',
        options: [
          '`$timeout` wraps `fn` inside `$apply()` (triggering UI re-evaluation) and returns a cancelable AngularJS promise; native `setTimeout` leaves Angular unaware of model mutations',
          '`$timeout` pauses network requests until animations stop',
          'Native `setTimeout` triggers `$digest` automatically; `$timeout` does not',
          'There is no difference in AngularJS 1.5+'
        ],
        answer: 0,
        explanation: 'Mutating `$scope` inside raw `setTimeout` won\'t update DOM bindings until the next digest; `$timeout` integrates directly with `$apply` and `$q`.'
      },
      {
        id: 'ng-fe-11',
        question: 'What does one-time binding syntax `{{ ::user.fullName }}` do once `user.fullName` resolves to a defined (non-undefined) value?',
        options: [
          'Prevents child directives from reading `user`',
          'Stores the value permanently in `localStorage`',
          'Updates only on `ng-click` events',
          'Deregisters its internal watcher after the digest settles on a non-undefined value, reducing watcher count'
        ],
        answer: 3,
        explanation: 'One-time bindings (`::`) unwatch once evaluated to a defined value after stabilization, dramatically improving digest performance in large lists.'
      },
      {
        id: 'ng-fe-12',
        question: 'Why does AngularJS minification break `app.controller("MainCtrl", function($scope, $http) {})` unless array annotation or `$inject` is used?',
        options: [
          'Strict mode bans `$` characters in minified bundles',
          'Minifiers rename parameters (`$scope, $http` -> `a, b`), so `$injector` can no longer match parameter names to registered service names',
          'Controller names must match lowercase filenames',
          'Minifiers convert `function` declarations to arrow functions automatically'
        ],
        answer: 1,
        explanation: 'Implicit annotation relies on `fn.toString()` parameter names; explicit `["$scope", "$http", fn]` or `Ctrl.$inject = ["$scope", "$http"]` preserves dependency keys after minification.'
      },
      {
        id: 'ng-fe-13',
        question: 'In `ng-repeat="item in items track by item.id"`, why is `track by` critical for DOM performance when refreshing arrays from an API?',
        options: [
          'Without `track by`, `ng-repeat` fails if `items` has more than 10 elements',
          '`track by` caches HTTP GET responses in `$templateCache`',
          'Without `track by`, replacing objects with identical IDs forces AngularJS to destroy and recreate all DOM nodes and child scopes because default tracking uses `$$hashKey` object identity',
          '`track by` automatically sorts items ascending by `id`'
        ],
        answer: 2,
        explanation: 'Tracking by a stable ID lets AngularJS reuse existing DOM elements and scopes across fresh API array replacements.'
      },
      {
        id: 'ng-fe-14',
        question: 'What happens if two elements on the same AngularJS view both emit `$emit("auth:expired")` vs `$broadcast("auth:expired")`?',
        options: [
          '$emit sends events DOWN to child scopes; $broadcast sends events UP to `$rootScope`',
          '$emit dispatches UPWARD through parent scopes toward `$rootScope`; $broadcast dispatches DOWNWARD to all descendant child scopes',
          'Neither can be stopped via `event.stopPropagation()`',
          'Both travel horizontally to sibling scopes only'
        ],
        answer: 1,
        explanation: '`$scope.$emit` bubbles upward toward `$rootScope`, whereas `$scope.$broadcast` cascades downward to child scopes.'
      },
      {
        id: 'ng-fe-15',
        question: 'What is the purpose of `transclude: true` combined with `ng-transclude` in a custom directive?',
        options: [
          'To capture caller-authored inner HTML (evaluated in the parent/outer scope) and project it into the directive template\'s designated slot',
          'To translate directive templates into multiple languages automatically',
          'To bypass Content-Security-Policy headers when loading partials',
          'To defer HTTP interceptor execution'
        ],
        answer: 0,
        explanation: 'Transclusion preserves user-written inner markup in the directive\'s original scope and inserts it into `<ng-transclude>` inside an isolate-scope wrapper component.'
      },
      {
        id: 'ng-fe-16',
        question: 'How does `$httpProvider.interceptors` let you attach auth headers globally to every request?',
        options: [
          'By placing headers inside `app.constant()`',
          'By calling `$http.defaults.reset()` on every route change',
          'By pushing an interceptor factory implementing `request(config)` (and optionally `responseError`) onto `$httpProvider.interceptors` inside `module.config`',
          'By overriding `window.XMLHttpRequest.prototype.send` inside a controller'
        ],
        answer: 2,
        explanation: 'Interceptors registered on `$httpProvider.interceptors` hook cleanly into request preprocessing and response/error handling across all `$http` calls.'
      },
      {
        id: 'ng-fe-17',
        question: 'In AngularJS 1.5+, how do `bindings: { user: "<" }` in `.component()` differ from `=` in directives?',
        options: [
          '`<` restricts values to numeric integers strictly less than zero',
          '`<` only executes once during `$onDestroy`',
          '`<` forces deep two-way mutation back to `$rootScope`',
          '`<` establishes one-way input binding (parent-to-component updates) without adding an extra reverse watcher, aligning with component architecture'
        ],
        answer: 3,
        explanation: 'One-way binding (`<`) syncs changes from parent into the component without registering reverse watches on the parent expression, paired with `$onChanges`.'
      },
      {
        id: 'ng-fe-18',
        question: 'Which controller pattern avoids exposing `$scope` directly in views and reduces child-scope shadowing bugs in AngularJS?',
        options: [
          'Storing every model on `$window`',
          'Replacing controllers with global `var` statements',
          'controllerAs syntax (e.g., `MainCtrl as vm`) binding properties onto `this` (`vm`)',
          'Disabling `$watch` inside `app.run()`'
        ],
        answer: 2,
        explanation: '`controllerAs` binds controller properties to a named instance (`vm`), naturally fulfilling the Dot Rule and simplifying upgrades toward modern Angular.'
      },
      {
        id: 'ng-fe-19',
        question: 'In `$routeProvider` (ngRoute), what does the `resolve` map guarantee before a route controller instantiates?',
        options: [
          'All CSS stylesheets are downloaded asynchronously after rendering',
          'Every promise in `resolve` settles successfully first, injecting the resolved data directly into the controller (or triggering `$routeChangeError` on rejection)',
          'All form inputs are automatically reset',
          'Only static templates without controllers can load'
        ],
        answer: 1,
        explanation: '`resolve` delays route transition and controller creation until required async dependencies resolve.'
      },
      {
        id: 'ng-fe-20',
        question: 'What happens to a `$rootScope.$on(...)` listener registered inside a child controller if you forget to unsubscribe in `$scope.$on("$destroy", ...)`?',
        options: [
          'It switches to a one-time watcher automatically',
          'AngularJS automatically removes `$rootScope` listeners whenever any child scope is destroyed',
          'The browser throws a MemoryQuotaExceeded exception immediately',
          'The listener stays attached to `$rootScope` for the entire app lifetime, leaking the controller closure and child references'
        ],
        answer: 3,
        explanation: 'Listeners registered directly on `$rootScope` are NOT automatically cleaned up when a child controller\'s `$scope` is destroyed—calling the returned deregistration function in `$destroy` prevents leaks.'
      }
    ]
  },

  python: {
    courseSlug: 'python',
    title: 'Python Programming — Final Certification Exam',
    totalMarks: 20,
    passingPercentage: 70,
    questions: [
      {
        id: 'py-fe-1',
        question: 'What is printed by:\n`def add_item(x, items=[]):\n    items.append(x)\n    return items\nprint(add_item(1), add_item(2))`',
        options: [
          '`[1, 2] [1, 2]` because the default list `items=[]` is created once at function definition and mutated across calls',
          '`[1] [2]`',
          '`[1] []`',
          'TypeError: mutable default argument disallowed'
        ],
        answer: 0,
        explanation: 'Default argument objects are evaluated ONCE at `def` time; both calls mutate and return the exact same list object, so `print(add_item(1), add_item(2))` outputs `[1, 2] [1, 2]`.'
      },
      {
        id: 'py-fe-2',
        question: 'What does `funcs = [lambda: i for i in range(3)]; print([f() for f in funcs])` output?',
        options: [
          '`[0, 1, 2]`',
          'NameError: i is not defined',
          '`[2, 2, 2]` due to late-binding closure lookup on loop variable `i`',
          '`[0, 0, 0]`'
        ],
        answer: 2,
        explanation: 'Python closures look up free variables (`i`) when the lambda is CALLED, not defined—by which time `i` is `2`. Capture `lambda i=i: i` to bind eagerly.'
      },
      {
        id: 'py-fe-3',
        question: 'Why does `x = 256; y = 256; x is y` evaluate `True`, while `a = 1000; b = 1000; a is b` can evaluate `False` across separate evaluations?',
        options: [
          'CPython pre-allocates/interns small integers in `[-5, 256]`; `is` tests object identity (`id`), whereas `==` tests value equality',
          'Python compares integers by hash modulo 256',
          'Numbers above 256 overflow 8-bit ints into floats',
          '`is` coerces integers into strings first'
        ],
        answer: 0,
        explanation: '`is` checks pointer identity; CPython caches integers `-5..256`, so larger ints allocated separately are different objects with equal values (`==`).'
      },
      {
        id: 'py-fe-4',
        question: 'What happens if a function assigns `count += 1` without `global` or `nonlocal` when `count = 0` exists in the outer scope?',
        options: [
          'Python initializes local `count = 0` automatically before incrementing',
          'Python raises `UnboundLocalError` because any assignment in the function body marks `count` as local across the whole function',
          'It creates a tuple `(0, 1)`',
          'Python updates the outer `count` to 1'
        ],
        answer: 1,
        explanation: 'Assignment (`+=`) inside a function flags `count` as a local variable at compile time, so reading `count` before local assignment triggers `UnboundLocalError`.'
      },
      {
        id: 'py-fe-5',
        question: 'Given `a = [[1, 2]] * 3; a[0][0] = 99`, what is `a`?',
        options: [
          '`[[99, 2], [2, 2], [2, 2]]`',
          '`[[99, 2], [1, 2], [1, 2]]`',
          'Raises IndexError',
          '`[[99, 2], [99, 2], [99, 2]]`'
        ],
        answer: 3,
        explanation: 'Sequence multiplication `* 3` duplicates the *reference* to the same inner list three times, not deep copies.'
      },
      {
        id: 'py-fe-6',
        question: 'In Python multiple inheritance (`class D(B, C)` where both `B` and `C` inherit from `A`), which algorithm determines `D.mro()`?',
        options: [
          'Naive depth-first left-to-right traversal',
          'Breadth-first alphabetic sorting',
          'C3 Linearization, preserving local precedence order and monotonicity',
          'Random hash table resolution'
        ],
        answer: 2,
        explanation: 'Python 3 computes the Method Resolution Order (MRO) using C3 linearization so subclasses always precede superclasses and base order is respected.'
      },
      {
        id: 'py-fe-7',
        question: 'Why does CPU-bound multi-threaded Python code rarely scale across multiple CPU cores in standard CPython?',
        options: [
          'The Global Interpreter Lock (GIL) allows only one thread at a time to execute Python bytecode per process (use `multiprocessing` for CPU parallelism)',
          'Threads cannot read shared variables in Python',
          'CPython lacks OS thread support completely',
          'Python `threading` schedules threads alphabetically'
        ],
        answer: 0,
        explanation: 'The GIL serializes bytecode execution across threads in one CPython process (though I/O releases the GIL); CPU-bound parallelism uses `multiprocessing` or C extensions.'
      },
      {
        id: 'py-fe-8',
        question: 'What is the difference between `yield` and `return value` inside a generator function?',
        options: [
          '`yield` destroys local variables immediately',
          '`return value` yields one last element normally to `for` loops',
          'Generators cannot contain a `return` statement',
          '`yield` pauses and preserves stack state across `next()` calls; `return value` raises `StopIteration(value)` without yielding it to `for` loops'
        ],
        answer: 3,
        explanation: '`return expr` terminates the generator by attaching `expr` to `StopIteration.value` (captured by `yield from`, skipped by `for`).'
      },
      {
        id: 'py-fe-9',
        question: 'Why are `list` objects NOT usable as dictionary keys or `set` elements?',
        options: [
          'Lists exceed maximum key byte length',
          'Lists are mutable and define `__hash__ = None` (`TypeError: unhashable type`), because mutating a key would corrupt hash bucket lookup',
          'Dictionary keys must be strictly strings',
          'Lists have no `__len__` method'
        ],
        answer: 1,
        explanation: 'Hash table invariants require keys to have an immutable hash over their lifetime; mutable built-ins (`list`, `dict`, `set`) explicitly disable hashing.'
      },
      {
        id: 'py-fe-10',
        question: 'What does `with open("data.txt") as f:` guarantee even if an exception occurs inside the block?',
        options: [
          'It backs up the file automatically',
          'It suppresses all exceptions silently so the program never crashes',
          'The context manager protocol invokes `f.__exit__()` to flush and close the file handle deterministically',
          'It retries the failing code block twice'
        ],
        answer: 2,
        explanation: 'The `with` statement runs `__enter__` on entry and guarantees `__exit__` executes on normal exit or exception (re-raising unless `__exit__` returns `True`).'
      },
      {
        id: 'py-fe-11',
        question: 'When `t = (1, [2, 3]); t[1].append(4)` executes, what happens?',
        options: [
          'Succeeds (`t` becomes `(1, [2, 3, 4])`), because tuple immutability freezes the tuple\'s element *references*, not mutable objects pointed to by those slots',
          'Raises TypeError because tuples are immutable',
          'Succeeds and converts `t` into a `list`',
          'Fails unless `t[1]` is converted to a `set`'
        ],
        answer: 0,
        explanation: 'Tuples prevent rebinding indices (`t[1] = ...` fails), but calling mutating methods on an embedded mutable `list` modifies that list in place.'
      },
      {
        id: 'py-fe-12',
        question: 'In a decorator `@log_calls`, why is `@functools.wraps(func)` used on the inner wrapper function?',
        options: [
          'It forces the wrapped function to run asynchronously',
          'It caches return values automatically like `@lru_cache`',
          'It copies `__name__`, `__doc__`, `__annotations__`, and `__wrapped__` from `func` onto the wrapper instead of masking metadata with `"wrapper"`',
          'It makes the decorated function callable without parentheses'
        ],
        answer: 2,
        explanation: 'Without `@wraps(func)`, introspection tools, debuggers, and `help()` see the wrapper function\'s metadata instead of the target function.'
      },
      {
        id: 'py-fe-13',
        question: 'What happens in `try: ... except Exception: ... else: ... finally: ...` if NO exception is raised inside `try`?',
        options: [
          '`try` -> `except` -> `finally`',
          'SyntaxError: `else` cannot combine with `finally`',
          '`try` -> `finally` (`else` only runs on exception)',
          '`try` -> `else` -> `finally`'
        ],
        answer: 3,
        explanation: 'The `else` clause executes ONLY when `try` completes without raising an exception, followed always by `finally`.'
      },
      {
        id: 'py-fe-14',
        question: 'Why does `(x * 2 for x in range(10_000_000))` use $O(1)$ memory compared to `[x * 2 for x in range(10_000_000)]`?',
        options: [
          'Generator expressions compress integers on disk',
          'A generator expression evaluates items lazily one at a time on demand instead of materializing all 10 million integers in a list',
          'List comprehensions create a new thread per item',
          'Generator expressions discard odd indices'
        ],
        answer: 1,
        explanation: 'Parenthesized generator expressions yield elements lazily via the iterator protocol rather than allocating the entire collection up front.'
      },
      {
        id: 'py-fe-15',
        question: 'Which statement accurately describes `__str__` vs `__repr__` in a Python class?',
        options: [
          '`__str__` is called inside container displays like `print([obj])`',
          '`__repr__` provides an unambiguous developer/debug representation (and fallback for `str()` if `__str__` is missing); `__str__` targets readable user output',
          '`__str__` aims to be unambiguous for developers; `__repr__` is only used by `print()`',
          '`__repr__` must return JSON strictly'
        ],
        answer: 1,
        explanation: 'Containers like lists always format items using `__repr__`; if `__str__` is omitted, `str(obj)` falls back to `__repr__`.'
      },
      {
        id: 'py-fe-16',
        question: 'What does `def fn(a, b, /, c, *, d):` enforce at the call site?',
        options: [
          'a and b are keyword-only; d is positional-only',
          '`/` performs floor division on default arguments',
          'a and b are positional-only (before `/`), c can be positional or keyword, and d is keyword-only (after `*`)',
          'd must be unpacked from `**kwargs`'
        ],
        answer: 2,
        explanation: 'In Python 3.8+, parameters left of `/` are positional-only and parameters right of `*` are keyword-only.'
      },
      {
        id: 'py-fe-17',
        question: 'Why can `copy.copy(nested_dict)` cause unintended side effects when modifying nested lists inside the copy?',
        options: [
          'copy.copy creates a shallow copy sharing nested mutable container references; `copy.deepcopy` recursively clones nested objects',
          'deepcopy ignores tuples containing lists',
          'copy.copy reverses dictionary insertion order',
          'copy.copy deletes nested keys silently'
        ],
        answer: 0,
        explanation: 'Shallow copy only creates a new outer container; nested mutables still point to the original inner objects unless `copy.deepcopy()` is used.'
      },
      {
        id: 'py-fe-18',
        question: 'How does Python handle `super().__init__()` inside a cooperative multiple-inheritance diamond?',
        options: [
          'It calls ONLY the direct base class written first in parentheses, skipping the second parent',
          'It delegates dynamically to the next class in the runtime instance\'s MRO (`type(self).mro()`), calling each shared ancestor once',
          'It calls `object.__init__` first and works downward',
          'It executes parent constructors in parallel'
        ],
        answer: 1,
        explanation: '`super()` dispatches along the MRO of `self` rather than a hard-coded parent class, allowing each class in a diamond to initialize cleanly once.'
      },
      {
        id: 'py-fe-19',
        question: 'In a class using `@property`, what happens if you define `@score.setter` and store `self.score = value` inside that setter instead of `self._score = value`?',
        options: [
          'Python optimizes it into a private field automatically',
          'It skips validation and returns `None`',
          'It sets a class-level attribute instead of an instance attribute',
          'It triggers infinite `RecursionError` because `self.score = value` invokes the same setter repeatedly'
        ],
        answer: 3,
        explanation: 'Assigning `self.score` inside the `score` setter re-invokes the descriptor\'s `__set__`, recursing until `RecursionError`; store the backing value on `_score` or `__dict__`.'
      },
      {
        id: 'py-fe-20',
        question: 'Why does `isinstance(True, int)` evaluate to `True` in Python?',
        options: [
          'isinstance checks string names loosely',
          'Python converts booleans to integers before `isinstance` runs',
          'It only returns True in Python 2, not Python 3',
          '`bool` is a direct subclass of `int` (`True == 1`, `False == 0`)'
        ],
        answer: 3,
        explanation: 'In Python, `bool` subclasses `int` (`issubclass(bool, int)` is `True`), which is why `True + True == 2` and dict keys `{True: "a", 1: "b"}` collide.'
      }
    ]
  },

  java: {
    courseSlug: 'java',
    title: 'Java Fundamentals — Final Certification Exam',
    totalMarks: 20,
    passingPercentage: 70,
    questions: [
      {
        id: 'java-fe-1',
        question: 'What is printed by:\n`Integer a = 127, b = 127, c = 128, d = 128;\nSystem.out.println((a == b) + " " + (c == d));`',
        options: [
          '`true true`',
          '`false true`',
          '`true false`',
          '`false false`'
        ],
        answer: 2,
        explanation: 'The JVM `IntegerCache` caches boxed `Integer` objects for `-128..127`, so `a == b` shares references (`true`), while `128` allocates distinct objects (`false`).'
      },
      {
        id: 'java-fe-2',
        question: 'Given `String s1 = "Libro"; String s2 = new String("Libro");`, what is `(s1 == s2) + " " + (s1 == s2.intern())`?',
        options: [
          '`false true`',
          '`true true`',
          '`true false`',
          '`false false`'
        ],
        answer: 0,
        explanation: '`new String(...)` creates a distinct heap object (`s1 == s2` is `false`), while `s2.intern()` returns the canonical String Pool reference (`true`).'
      },
      {
        id: 'java-fe-3',
        question: 'If class `Parent` and subclass `Child` BOTH define `static void greet()`, what does `Parent p = new Child(); p.greet();` execute?',
        options: [
          'Compile error: static methods cannot share signatures in subclasses',
          'Child.greet() via runtime polymorphism',
          'Throws AbstractMethodError at runtime',
          'Parent.greet() because static methods are resolved at compile time by reference type (method hiding, not overriding)'
        ],
        answer: 3,
        explanation: 'Static methods are bound statically to the declared reference type (`Parent`), not dispatched virtually by the runtime object.'
      },
      {
        id: 'java-fe-4',
        question: 'What happens if a constructor in `Parent` calls an overridden non-final instance method `init()`, overridden in `Child` to read a field `int x = 10;`?',
        options: [
          'The compiler forbids calling non-final methods in constructors',
          'It prints `10` because `Child` fields initialize before `Parent` constructor',
          'During `Parent()` execution, `Child.init()` runs BEFORE `Child` field initializers execute, seeing default `0` (or `null` for objects)',
          'Parent.init() always runs instead during constructor execution'
        ],
        answer: 2,
        explanation: 'Superclass constructor runs before subclass instance field initializers; dynamic dispatch invokes `Child.init()` prematurely while `Child` fields still hold default zero/null values.'
      },
      {
        id: 'java-fe-5',
        question: 'Why must a class overriding `equals(Object o)` ALWAYS also override `hashCode()` when stored in `HashMap` or `HashSet`?',
        options: [
          'hashCode() encrypts equals() outputs for thread safety',
          'Otherwise Java refuses to compile the class',
          'HashSet ignores equals() whenever hashCode() is absent',
          'Two equal objects (`a.equals(b)`) MUST return identical `hashCode()` values; otherwise `HashMap` looks in different hash buckets and treats equal keys as distinct'
        ],
        answer: 3,
        explanation: 'HashMap locates a bucket via `hashCode()` first and only checks `equals()` within that bucket; inconsistent hash codes break lookups and uniqueness.'
      },
      {
        id: 'java-fe-6',
        question: 'In a Java `try (Resource r = new Resource()) { throw new IOException("main"); }` block where `r.close()` ALSO throws `RuntimeException("close")`, which exception surfaces to the caller?',
        options: [
          'Compile error unless close() throws no exceptions',
          'IOException("main") is thrown as the primary exception, and close() RuntimeException is attached via `getSuppressed()`',
          'The close() RuntimeException overwrites and hides IOException completely',
          'Both are ignored and try-with-resources returns null'
        ],
        answer: 1,
        explanation: 'Try-with-resources preserves the primary exception from the `try` body and attaches secondary exceptions thrown during `close()` as suppressed exceptions.'
      },
      {
        id: 'java-fe-7',
        question: 'Due to Java Generics type erasure, which statement is INVALID at compile time?',
        options: [
          'List<String> list = new ArrayList<>();',
          'if (obj instanceof ArrayList<?>) { ... }',
          'new T() or if (obj instanceof List<String>) inside generic code',
          'List<? extends Number> nums = new ArrayList<Integer>();'
        ],
        answer: 2,
        explanation: 'Because parameterized types (`List<String>`, `T`) are erased to raw/bound types at runtime, you cannot instantiate `new T()` or perform `instanceof List<String>`.'
      },
      {
        id: 'java-fe-8',
        question: 'Following the PECS rule (`Producer Extends, Consumer Super`), which wildcard signature lets a method `copyAll` safely ADD `Integer` items into a destination `List`?',
        options: [
          'List<? super Integer> dest',
          'List<?> dest',
          'List<Object> only (List<Number> cannot be passed directly)',
          'List<? extends Number> dest'
        ],
        answer: 0,
        explanation: 'A `List<? super Integer>` can hold `List<Integer>`, `List<Number>`, or `List<Object>`, allowing safe insertion of `Integer` instances.'
      },
      {
        id: 'java-fe-9',
        question: 'Why does marking a shared counter `volatile int count = 0;` NOT make `count++` thread-safe across multiple threads?',
        options: [
          'volatile disables CPU caches and causes compile errors on `++`',
          'volatile only works on `long` and `double`',
          'volatile locks the variable exclusively for Thread 1',
          '`volatile` guarantees visibility/ordering across threads, NOT atomicity—`count++` is a compound read-modify-write operation prone to race conditions (use `AtomicInteger` or `synchronized`)'
        ],
        answer: 3,
        explanation: '`count++` executes read, increment, and store as three separate steps; two threads can read the same stale value simultaneously despite `volatile`.'
      },
      {
        id: 'java-fe-10',
        question: 'Given `finally { return 2; }` after `try { return 1; }`, what does the method return?',
        options: [
          'Compile error: unreachable code in finally',
          '2 because `finally` intercepts normal and abrupt completion and overrides the return value',
          '3 (sum of both)',
          '1 because `try` returns first'
        ],
        answer: 1,
        explanation: 'A `return` inside `finally` overrides any pending return or thrown exception from `try`/`catch` (an anti-pattern to avoid in production code).'
      },
      {
        id: 'java-fe-11',
        question: 'In Java Collections, why does iterating with `for (String s : list) { if (s.equals("x")) list.remove(s); }` throw `ConcurrentModificationException`?',
        options: [
          'Enhanced `for` uses a fail-fast `Iterator` whose expected `modCount` mismatches the list\'s mutated `modCount` when removed directly instead of via `iterator.remove()`',
          'ArrayList does not support removing Strings',
          'Because enhanced for-loops use multiple background threads',
          'equals() mutates the array length'
        ],
        answer: 0,
        explanation: 'Modifying a structural fail-fast collection directly while an active Iterator walks it violates `modCount == expectedModCount`; use `Iterator.remove()` or `list.removeIf(...)`.'
      },
      {
        id: 'java-fe-12',
        question: 'What does `Stream.of(1, 2, 3).filter(n -> { System.out.print(n); return n > 1; });` print if NO terminal operation (`collect`, `forEach`, `count`) is called?',
        options: [
          'Throws IllegalStateException immediately',
          '23',
          'Nothing is printed, because intermediate stream operations like `filter` and `map` are lazy until a terminal operation runs',
          '123'
        ],
        answer: 2,
        explanation: 'Java Streams are lazily evaluated pipelines; without a terminal operation, no elements flow through `filter` or `map`.'
      },
      {
        id: 'java-fe-13',
        question: 'In Java exception hierarchies, what differentiates a Checked Exception (e.g. `IOException`) from an Unchecked Exception (e.g. `NullPointerException`)?',
        options: [
          'Checked exceptions (extending `Exception` but not `RuntimeException`) must be caught or declared via `throws` at compile time',
          'Unchecked exceptions cannot be caught by `try/catch`',
          'Checked exceptions allocate heap memory differently',
          'Checked exceptions inherit directly from `Error`'
        ],
        answer: 0,
        explanation: 'The compiler enforces catch-or-specify checks for checked exceptions (`Exception` subclasses outside `RuntimeException`), whereas `RuntimeException` and `Error` are unchecked.'
      },
      {
        id: 'java-fe-14',
        question: 'Which statement is TRUE about `StringBuilder` vs `StringBuffer`?',
        options: [
          'Both are immutable like `String`',
          'StringBuffer methods are synchronized for thread safety; StringBuilder is unsynchronized and faster for single-threaded usage',
          'StringBuffer is only available in Java 21+',
          'StringBuilder is thread-safe (synchronized) and slower; StringBuffer is unsynchronized'
        ],
        answer: 1,
        explanation: '`StringBuffer` carries `synchronized` method locks; `StringBuilder` omits locking overhead and is preferred inside local single-threaded string construction.'
      },
      {
        id: 'java-fe-15',
        question: 'Under Java method overloading, if both `void test(long x)` and `void test(Integer x)` exist and you call `test(5)`, which overload runs?',
        options: [
          'Compile error: ambiguous method call',
          '`test(Integer)` in Java 17+, `test(long)` in Java 8',
          '`test(Integer)` because boxing beats widening',
          '`test(long)` because primitive widening (`int -> long`) takes precedence over autoboxing (`int -> Integer`)'
        ],
        answer: 3,
        explanation: 'Java overload resolution prioritizes (1) exact match, (2) primitive widening, (3) boxing, and (4) varargs—so widening `int -> long` wins.'
      },
      {
        id: 'java-fe-16',
        question: 'In Java `interface` definitions (Java 9+), which combination of members is VALID?',
        options: [
          'Protected non-static blocks `{}`',
          '`public static final` constants, `default` methods, `static` methods, and `private` helper methods',
          'Instance mutable fields and protected constructors',
          'Final concrete methods that override `Object.toString()` via `default`'
        ],
        answer: 1,
        explanation: 'Modern interfaces permit constants, abstract/default/static methods, and private helper methods, but prohibit constructors and default overrides of `Object` methods.'
      },
      {
        id: 'java-fe-17',
        question: 'Why are `Arrays.asList("a", "b").add("c")` and `List.of("a", "b").add("c")` dangerous at runtime?',
        options: [
          '`Arrays.asList` grows dynamically while `List.of` returns `false`',
          'Both return `UnsupportedOperationException` on `.add()` because `Arrays.asList` is fixed-size backed by the array and `List.of` is strictly unmodifiable',
          'Neither compiles in Java 11+',
          'Both silently ignore `.add("c")`'
        ],
        answer: 1,
        explanation: '`Arrays.asList` wraps a fixed-length array (allowing `set` but throwing `UnsupportedOperationException` on `add`/`remove`), while `List.of` is completely immutable.'
      },
      {
        id: 'java-fe-18',
        question: 'When a class declares `record Point(int x, int y) {}` in modern Java, what is automatically generated?',
        options: [
          'Zero-argument mutable JavaBean constructors',
          'Public mutable setters `setX` and `setY`',
          'Private `final` fields, canonical constructor, accessor methods `x()` / `y()`, and value-based `equals`, `hashCode`, and `toString`',
          'Abstract inheritance capabilities so subclasses can `extends Point`'
        ],
        answer: 2,
        explanation: 'Java `record` classes are implicitly `final` shallowly immutable data carriers with generated canonical constructor, accessors, `equals`, `hashCode`, and `toString`.'
      },
      {
        id: 'java-fe-19',
        question: 'Which statement accurately differentiates `Thread.start()` from calling `Thread.run()` directly?',
        options: [
          '`run()` starts a daemon thread while `start()` blocks until completion',
          '`start()` can be called multiple times on the same `Thread` object',
          'Both spawn a new OS/platform thread cleanly',
          '`start()` allocates a new call stack and schedules concurrent execution of `run()`; calling `run()` directly executes synchronously on the current thread'
        ],
        answer: 3,
        explanation: 'Only `start()` instructs the JVM to create a new thread of execution; invoking `run()` directly behaves like an ordinary method call (and calling `start()` twice throws `IllegalThreadStateException`).'
      },
      {
        id: 'java-fe-20',
        question: 'Under what condition does `Comparable` (`compareTo`) differ from `Comparator` (`compare`)?',
        options: [
          '`Comparable` defines a class\'s single natural ordering (`java.lang`); `Comparator` (`java.util`) enables multiple external custom sorting strategies without modifying the target class',
          '`Comparable` cannot sort Strings',
          '`Comparable` defines external sorting orders outside the class; `Comparator` modifies the class directly',
          '`Comparator` only works on primitive `int[]` arrays'
        ],
        answer: 0,
        explanation: 'Implement `Comparable<T>` for natural self-comparison (`compareTo`), and supply `Comparator<T>` objects whenever you need alternate or external orderings.'
      }
    ]
  },

  cpp: {
    courseSlug: 'cpp',
    title: 'C++ Essentials — Final Certification Exam',
    totalMarks: 20,
    passingPercentage: 70,
    questions: [
      {
        id: 'cpp-fe-1',
        question: 'Why MUST a polymorphic base class with `virtual` functions declare a `virtual ~Base()` destructor when objects are deleted via `Base* ptr = new Derived(); delete ptr;`?',
        options: [
          'Without a virtual destructor, deleting through `Base*` produces Undefined Behavior and typically skips `~Derived()`, leaking derived resources',
          'It allows multiple destructors to overload each other by parameter count',
          'C++ refuses to compile inheritance hierarchies without `virtual ~Base()`',
          'It automatically converts raw pointers into `std::shared_ptr`'
        ],
        answer: 0,
        explanation: 'Without a virtual destructor, `delete ptr` statically resolves to `~Base()` only, causing undefined behavior and resource leaks in `Derived`.'
      },
      {
        id: 'cpp-fe-2',
        question: 'What happens when a `Derived` object is passed by value to `void process(Base b)`?',
        options: [
          'The compiler converts `Base b` into `Base& b` automatically',
          'Throws `std::bad_cast` at runtime',
          'Object slicing occurs: only the `Base` subobject is copy-constructed into `b`, stripping `Derived` members and resetting the vptr to `Base`',
          'Dynamic dispatch still invokes `Derived` virtual methods through `b`'
        ],
        answer: 2,
        explanation: 'Passing polymorphic types by value slices off the derived portion; preserve polymorphism by passing `const Base&` or smart pointers.'
      },
      {
        id: 'cpp-fe-3',
        question: 'What happens when calling a `virtual` function inside a `Base` class constructor?',
        options: [
          'It invokes `Base`\'s own version (or causes UB if pure virtual), because the `Derived` part has not yet been constructed and the object\'s dynamic type is currently `Base`',
          'It triggers a segmentation fault immediately on all virtual calls',
          'It dispatches dynamically to the most-derived `Derived` override',
          'C++ defers the virtual call until after `Derived` construction completes'
        ],
        answer: 0,
        explanation: 'During `Base()` construction (and `~Base()` destruction), the vptr points to `Base`\'s vtable; derived overrides are not called.'
      },
      {
        id: 'cpp-fe-4',
        question: 'Why does pushing elements into a `std::vector<int>` invalidate existing iterators, pointers, and references to its elements?',
        options: [
          'Calling `size()` resets `begin()` every time',
          'C++ vectors encrypt pointers after each write',
          '`std::vector` stores elements in disjoint heap nodes like `std::list`',
          'When `size() == capacity()`, `push_back` allocates a larger contiguous buffer, moves/copies elements, and frees the old buffer—leaving old pointers/iterators dangling'
        ],
        answer: 3,
        explanation: 'Reallocation moves the entire contiguous array to a new address, invalidating all prior pointers, references, and iterators.'
      },
      {
        id: 'cpp-fe-5',
        question: 'Which declaration represents a **constant pointer to mutable `int`** vs a **pointer to constant `int`**?',
        options: [
          '`const int* p` is a constant pointer; `int* const p` is pointer to const int',
          '`int* const p` is a constant pointer (cannot rebind `p`, can mutate `*p`); `const int* p` is a pointer to `const int` (can rebind `p`, cannot mutate `*p`)',
          'Both make both the pointer and pointee immutable',
          '`int const* const p` allows mutating `*p`'
        ],
        answer: 1,
        explanation: 'Read C++ pointer declarations right-to-left: `int* const p` = `p` is a `const` pointer to `int`; `const int* p` = `p` is a pointer to `int const`.'
      },
      {
        id: 'cpp-fe-6',
        question: 'What does `std::move(x)` actually do at runtime in C++11/17?',
        options: [
          'Deletes `x` after copying every byte',
          'Performs an unconditional compile-time cast (`static_cast<T&&>(x)`) to an rvalue reference, enabling a move constructor or move assignment operator if selected',
          'Forces `std::vector` to run on GPU memory',
          'Immediately transfers heap memory and zeroes out `x`'
        ],
        answer: 1,
        explanation: '`std::move` moves nothing by itself—it unconditionally casts an expression to an xvalue (`T&&`) so overload resolution prefers move operations.'
      },
      {
        id: 'cpp-fe-7',
        question: 'If Node A holds a `std::shared_ptr<Node>` to Node B AND Node B holds a `std::shared_ptr<Node>` back to Node A, what happens when external references drop to zero?',
        options: [
          'The runtime throws `std::logic_error`',
          'C++ runs a cycle-collecting garbage collector to free both',
          'Only Node A is destroyed',
          'Reference counts remain `1`, causing a permanent memory leak unless one back-pointer uses `std::weak_ptr`'
        ],
        answer: 3,
        explanation: 'Reference counting alone cannot break cyclic `shared_ptr` ownership; `std::weak_ptr` observes without incrementing the strong control-block refcount.'
      },
      {
        id: 'cpp-fe-8',
        question: 'Why does `int& badFunc() { int x = 42; return x; }` trigger Undefined Behavior?',
        options: [
          'References cannot bind to integer literals inside functions',
          'It returns a dangling reference to an automatic stack variable `x` whose lifetime ends when `badFunc` returns',
          'References require `new` allocation',
          '`return x` moves `x` into static storage'
        ],
        answer: 1,
        explanation: 'Local automatic variable `x` is popped off the stack on return; dereferencing the returned reference reads dead stack memory.'
      },
      {
        id: 'cpp-fe-9',
        question: 'According to the C++ Rule of Zero / Five, if a class explicitly manages a raw heap buffer via custom destructor `~Buffer()`, what else must it define or delete to avoid double-free crashes?',
        options: [
          'Copy constructor, copy assignment operator (and ideally move constructor & move assignment operator, or use RAII containers like `std::vector`/`std::unique_ptr`)',
          'Only `operator<<` for `std::cout`',
          'Only a default constructor',
          'A static `clone()` method only'
        ],
        answer: 0,
        explanation: 'Implicit default copy operations copy raw pointers shallowly, causing double `delete[]` when copies destruct—implement Rule of Five or apply Rule of Zero using smart pointers/containers.'
      },
      {
        id: 'cpp-fe-10',
        question: 'In template code, why is `std::make_unique<T>(args...)` preferred over `std::unique_ptr<T>(new T(args...))`?',
        options: [
          'It allocates objects on the stack instead of the heap',
          'It shares ownership like `shared_ptr`',
          'It avoids repeating `T`, keeps memory management inside RAII without naked `new`, and prevents leaks in pre-C++17 nested argument evaluation if another argument throws',
          '`new T()` is deprecated in C++17'
        ],
        answer: 2,
        explanation: '`std::make_unique` guarantees exception safety alongside clean, single-allocation-style ownership without exposing raw `new`.'
      },
      {
        id: 'cpp-fe-11',
        question: 'What happens if an exception leaves a function marked `noexcept`?',
        options: [
          'The exception converts silently into `return false`',
          'The caller catches it automatically as `std::runtime_error`',
          'The runtime immediately invokes `std::terminate()`, aborting the program rather than unwinding further',
          '`noexcept` acts purely as a comment with zero runtime effect'
        ],
        answer: 2,
        explanation: 'Violating a `noexcept` specification triggers `std::terminate()`. (Marking move constructors `noexcept` also lets `std::vector` move instead of copy during reallocation!)'
      },
      {
        id: 'cpp-fe-12',
        question: 'Why does `vector.emplace_back(a, b)` often outperform `vector.push_back(Item(a, b))`?',
        options: [
          '`emplace_back` prevents reallocation',
          '`emplace_back` forwards arguments directly to construct `Item` in-place inside the vector\'s storage without creating and moving/destroying a temporary `Item`',
          '`emplace_back` skips bounds checks on `operator[]`',
          '`push_back` triggers sorting after each insert'
        ],
        answer: 1,
        explanation: 'Perfect forwarding constructs the element directly in the vector\'s uninitialized memory slot, avoiding temporary construction/move.'
      },
      {
        id: 'cpp-fe-13',
        question: 'Compare `std::map<K, V>` and `std::unordered_map<K, V>` in C++ STL:',
        options: [
          'Both preserve exact insertion order',
          '`std::unordered_map` requires `operator<` on `K`',
          '`std::map` is a balanced BST (typically Red-Black tree) keeping keys sorted with $O(\\log n)$ operations; `std::unordered_map` uses hashing for $O(1)$ average lookup without key ordering',
          '`std::map` is a hash table with $O(1)$ average lookup; `std::unordered_map` is a Red-Black tree'
        ],
        answer: 2,
        explanation: '`std::map` guarantees sorted iteration via `<` in $O(\\log n)$; `std::unordered_map` trades ordering for average $O(1)$ hash lookups.'
      },
      {
        id: 'cpp-fe-14',
        question: 'What does declaring a member function `void print() const;` guarantee?',
        options: [
          'The implicit `this` pointer becomes `const ClassName*`, so the method can be called on `const` objects and cannot modify non-`mutable` data members',
          'The function executes at compile time like `consteval`',
          'The method cannot read private members',
          'The function can only return `const` primitives'
        ],
        answer: 0,
        explanation: 'Trailing `const` qualifies `*this` as read-only (save for `mutable` fields), enabling calls on `const` references (`const T&`).'
      },
      {
        id: 'cpp-fe-15',
        question: 'Given `virtual void draw() const override;` in a derived class, what bug does the `override` keyword catch at compile time?',
        options: [
          'Null pointer dereferences at runtime',
          'Accidental signature mismatches (e.g., forgetting `const` or mistyping parameter types) that would silently hide rather than override the base virtual method',
          'Memory leaks in destructors',
          'Infinite recursion in constructors'
        ],
        answer: 1,
        explanation: '`override` instructs the compiler to reject the declaration unless an exact matching `virtual` signature exists in a base class.'
      },
      {
        id: 'cpp-fe-16',
        question: 'What distinguishes `dynamic_cast<Derived*>(basePtr)` from `static_cast<Derived*>(basePtr)`?',
        options: [
          '`dynamic_cast` works on non-class `void*` types',
          '`static_cast` performs RTTI safety checks and returns `nullptr` on mismatch',
          '`static_cast` throws `std::bad_cast` on pointer casts',
          '`dynamic_cast` performs a runtime type check (requiring a polymorphic base with >=1 virtual function) and returns `nullptr` on invalid pointer downcasts; `static_cast` performs an unchecked compile-time cast'
        ],
        answer: 3,
        explanation: '`dynamic_cast` inspects RTTI safely at runtime (returning `nullptr` for pointers or throwing `std::bad_cast` for references), whereas unchecked `static_cast` downcasts are UB if wrong.'
      },
      {
        id: 'cpp-fe-17',
        question: 'What is the output of:\n`int a[4] = {10, 20, 30, 40}; int* p = a; cout << *(p + 2) << " " << 2[a];`',
        options: [
          '`30 30` — both pointer arithmetic `*(p + 2)` and array indexing `*(2 + a)` address the index-2 element',
          '`12 30`',
          'Throws ArrayIndexOutOfBoundsException',
          'Compile error: `2[a]` is invalid syntax'
        ],
        answer: 0,
        explanation: 'In C/C++, `a[i]` is strictly defined as `*(a + i)`, which is commutative: `2[a]` evaluates to `*(2 + a)` = `a[2]` = `30`.'
      },
      {
        id: 'cpp-fe-18',
        question: 'Why must function templates typically be defined directly in header (`.hpp`) files rather than only declared in `.hpp` and defined in a separate `.cpp`?',
        options: [
          'C++ forbids `.cpp` files from including `<iostream>`',
          'Headers execute faster than `.cpp` files',
          'Linkers delete template symbols automatically',
          'The compiler needs the full template definition at every instantiation translation unit to generate specialized code for concrete types (unless explicitly instantiated)'
        ],
        answer: 3,
        explanation: 'Templates are blueprints, not compiled functions; each `.cpp` file instantiating `T` must see the full template body during compilation.'
      },
      {
        id: 'cpp-fe-19',
        question: 'In a C++ lambda `[&count, factor](int x) { return (x + ++count) * factor; }`, why does `++count` compile while `++factor` would fail?',
        options: [
          'Value captures are stored in read-only `.rodata` global segments',
          'Integers cannot be incremented after capture by value',
          '`&` captures make `count` `static`',
          'Variables captured by reference (`&count`) can be modified inside the lambda body, while value captures (`factor`) are `const` unless the lambda is marked `mutable`'
        ],
        answer: 3,
        explanation: 'A lambda\'s generated `operator()` is `const` by default: mutating by-value copies requires `mutable`, whereas mutating referenced targets (`&count`) does not alter the reference itself.'
      },
      {
        id: 'cpp-fe-20',
        question: 'Why does the Erase-Remove idiom `v.erase(std::remove(v.begin(), v.end(), 0), v.end());` require BOTH `std::remove` and `v.erase`?',
        options: [
          '`std::remove` allocates a second vector',
          '`v.erase` only deletes the first occurrence',
          '`std::remove` operates only on iterator ranges (it cannot shrink container capacity/size), so it compacts non-matching elements forward and returns the new logical end iterator for `v.erase` to truncate',
          '`std::remove` sorts the vector before deleting zeroes'
        ],
        answer: 2,
        explanation: 'Generic STL algorithms operate on iterators without container ownership; `std::remove` shifts elements and returns the new tail, then `vector::erase` shrinks `size()`.'
      }
    ]
  },

  blockchain: {
    courseSlug: 'blockchain',
    title: 'Blockchain Technology — Final Certification Exam',
    totalMarks: 20,
    passingPercentage: 70,
    questions: [
      {
        id: 'bc-fe-1',
        question: 'Why can changing a single byte in Block #4 invalidate Block #5 through Block #N in a blockchain?',
        options: [
          'Changing Block #4 alters its cryptographic hash, which mismatches the `previousHash` field embedded inside Block #5\'s header and cascades through every subsequent block',
          'All nodes wipe their local databases if any block timestamp mismatches UTC',
          'Smart contracts store private keys inside Block #4',
          'TCP packets drop blocks whose hash changes'
        ],
        answer: 0,
        explanation: 'Each block header commits to the cryptographic hash of its predecessor; altering any historical block invalidates all downstream block hashes unless re-mined/re-signed.'
      },
      {
        id: 'bc-fe-2',
        question: 'How does a Merkle Tree enable SPV (light) clients to verify transaction inclusion in a block of $N$ transactions efficiently?',
        options: [
          'By hashing all user private keys together',
          'By requesting only the $O(\\log_2 N)$ sibling hashes (Merkle Proof) along the branch from the transaction leaf to the block header\'s Merkle Root',
          'By trusting a single centralized bank node',
          'By downloading every single transaction body in the block ($O(N)$)'
        ],
        answer: 1,
        explanation: 'A Merkle inclusion proof proves membership against the committed `merkleRoot` using only $\\log_2 N$ sibling hashes instead of downloading all $N$ transactions.'
      },
      {
        id: 'bc-fe-3',
        question: 'In Bitcoin\'s UTXO model vs Ethereum\'s Account model, how is a replay attack prevented when submitting transactions?',
        options: [
          'Bitcoin enforces integer nonces per address while Ethereum uses UTXOs',
          'Transactions expire automatically after 10 milliseconds',
          'Bitcoin prevents reuse because spent UTXOs are consumed once; Ethereum uses a strictly incrementing per-account `nonce` (plus EIP-155 `chainId`)',
          'Both rely solely on client-side browser cookies'
        ],
        answer: 2,
        explanation: 'Consumed UTXOs cannot be double-spent, whereas Ethereum enforces sequential account nonces and chain IDs inside ECDSA transaction signatures.'
      },
      {
        id: 'bc-fe-4',
        question: 'Why does a 51% Proof-of-Work majority attacker STILL fail to steal arbitrary coins from someone else\'s wallet?',
        options: [
          'Miners lose network bandwidth when exceeding 50% hash rate',
          'Full nodes ignore blocks mined faster than 10 minutes',
          '51% attacks require owning 100% of circulating ETH',
          'Hash power can censor transactions or double-spend the attacker\'s OWN recent payments via reorgs, but valid blocks cannot forge third-party ECDSA digital signatures without their private keys'
        ],
        answer: 3,
        explanation: 'Consensus majority lets an attacker reorganize recent blocks or censor txs, NOT bypass cryptographic ownership enforced by digital signatures.'
      },
      {
        id: 'bc-fe-5',
        question: 'In classical Byzantine Fault Tolerant (BFT) consensus (like PBFT or Tendermint/CometBFT), what is the minimum number of validators $n$ needed to tolerate $f$ malicious Byzantine nodes?',
        options: [
          '$n = f + 1$',
          '$n = 2f + 1$',
          '$n = 4f$',
          '$n = 3f + 1$'
        ],
        answer: 3,
        explanation: 'Asynchronous/partially-synchronous BFT safety + liveness requires $n \\ge 3f + 1$ nodes (so at most $< 1/3$ faulty validators).'
      },
      {
        id: 'bc-fe-6',
        question: 'How does the EVM identify `msg.sender` for an Ethereum transaction without receiving the sender\'s public key explicitly as a separate parameter?',
        options: [
          'The node recovers the signer\'s public key via ECDSA `(v, r, s)` signature recovery (`ecrecover`) against the serialized transaction hash and derives the last 20 bytes of `keccak256(pubkey)`',
          'Ethereum sends raw private keys encrypted inside calldata',
          'It reads the user\'s IP address from the RPC header',
          'The miner types in the sender address manually'
        ],
        answer: 0,
        explanation: 'ECDSA signatures allow recovering the exact signing public key from `(v, r, s)` + message hash, deriving `address = uint160(uint256(keccak256(pubKey)))`.'
      },
      {
        id: 'bc-fe-7',
        question: 'Why is the Checks-Effects-Interactions pattern essential when withdrawing ETH from a Solidity smart contract?',
        options: [
          'External calls in Solidity fail unless `require()` appears last',
          'Updating internal balance state ("Effects") BEFORE making external calls ("Interactions") prevents a malicious fallback/receive hook from re-entering `withdraw()` and draining funds repeatedly',
          'It prevents gas limits from exceeding 21,000 gas',
          'It reduces contract bytecode size by 50%'
        ],
        answer: 1,
        explanation: 'Reentrancy exploits external calls returning control back into the contract while stale state balances have not yet been decremented.'
      },
      {
        id: 'bc-fe-8',
        question: 'What critical risk arises when Contract A executes `target.delegatecall(data)` into an untrusted or mismatched Contract B?',
        options: [
          'Contract B runs in its own isolated storage and cannot affect Contract A',
          '`delegatecall` always fails unless both contracts share the same compiler version string',
          'Contract B\'s code executes inside Contract A\'s storage, `msg.sender`, and balance context—so misaligned storage slots or malicious `selfdestruct`/writes corrupt Contract A directly',
          '`delegatecall` sends Contract A\'s ETH to `block.coinbase` automatically'
        ],
        answer: 2,
        explanation: '`delegatecall` borrows the logic of `target` while mutating the CALLER\'s storage layout by slot index, making storage layout collisions and untrusted targets fatal.'
      },
      {
        id: 'bc-fe-9',
        question: 'Why should Solidity access-control checks ALWAYS verify `msg.sender == owner` rather than `tx.origin == owner`?',
        options: [
          'If the owner interacts with a malicious intermediary contract, `tx.origin` remains the owner\'s EOA across nested calls, letting the malicious contract phish/spoof authorization into your contract',
          '`msg.sender` tracks the original miner address',
          '`tx.origin` returns `address(0)` on mainnet',
          '`tx.origin` consumes more gas than `msg.sender`'
        ],
        answer: 0,
        explanation: '`tx.origin` tracks the original transaction initiator across the entire call chain, enabling phishing attacks; `msg.sender` identifies the immediate caller.'
      },
      {
        id: 'bc-fe-10',
        question: 'Rank the EVM data locations from LOWEST to HIGHEST gas cost for reading external function arguments that will NOT be modified:',
        options: [
          'calldata -> memory -> storage',
          'storage -> calldata -> memory',
          'memory -> calldata -> storage',
          'storage -> memory -> calldata'
        ],
        answer: 0,
        explanation: '`calldata` is read-only and cheapest (no copy needed), `memory` allocates and copies bytes per call, and persistent `storage` (`SLOAD`/`SSTORE`) is most expensive.'
      },
      {
        id: 'bc-fe-11',
        question: 'How many 256-bit EVM storage slots does this struct consume?\n`struct User { uint128 balance; uint64 lastSeen; address wallet; }`',
        options: [
          '5 slots due to ABI padding',
          '3 slots (one per field)',
          '2 slots (`uint128 + uint64` = 192 bits fit in Slot 0; 160-bit `address` doesn\'t fit in the remaining 64 bits so it starts Slot 1)',
          '1 slot because all 3 fit inside 256 bits'
        ],
        answer: 2,
        explanation: '128 + 64 = 192 bits fit in slot 0 (64 bits left); `address` needs 160 bits, so it wraps cleanly into slot 1 = 2 storage slots total.'
      },
      {
        id: 'bc-fe-12',
        question: 'Under EIP-1559 on Ethereum, what happens to the `baseFee` vs the `priorityFee` (tip) paid by a transaction?',
        options: [
          'Both go 100% to the block proposer/validator',
          'The `baseFee` is burned (destroyed) permanently, while the `priorityFee` goes to the validator proposing the block',
          'Both are locked inside the beacon deposit contract forever',
          'The `baseFee` is refunded to the sender after 6 confirmations'
        ],
        answer: 1,
        explanation: 'EIP-1559 dynamically adjusts and burns the protocol `baseFee`, eliminating first-price auction distortion while paying validators the priority tip.'
      },
      {
        id: 'bc-fe-13',
        question: 'In ERC-20 token integrations, why does calling `approve` followed by `transferFrom` allow dApp contracts to accept tokens cleanly compared to sending ETH?',
        options: [
          'ERC-20 contracts automatically notify receiving contracts via `receive()`',
          'ERC-20 bypasses EVM gas fees completely',
          '`approve` transfers token ownership immediately without `transferFrom`',
          'Tokens are ledger balances inside the ERC-20 contract—`approve` sets an allowance so the dApp contract can pull tokens atomically inside a single `transferFrom` execution'
        ],
        answer: 3,
        explanation: 'Standard ERC-20 `transfer()` emits no callback on the recipient contract; `approve` + `transferFrom` lets a contract pull and credit tokens atomically.'
      },
      {
        id: 'bc-fe-14',
        question: 'What changed in Solidity `>=0.8.0` regarding arithmetic (`uint256 a = 0; a - 1;`)?',
        options: [
          'All numbers are stored as floating-point IEEE 754',
          'Solidity 0.8 converts negative unsigned results into `int256`',
          'Checked arithmetic is built into the compiler by default, reverting on overflow/underflow unless explicitly wrapped inside an `unchecked { ... }` block',
          'Integers wrap silently modulo $2^{256}$ unless SafeMath is imported'
        ],
        answer: 2,
        explanation: 'Solidity 0.8+ automatically injects overflow/underflow revert checks (Panic error 0x11), saving SafeMath overhead unless `unchecked` is intentionally used.'
      },
      {
        id: 'bc-fe-15',
        question: 'How does Hyperledger Fabric\'s Execute-Order-Validate architecture differ fundamentally from Ethereum\'s Order-Execute model?',
        options: [
          'Ethereum never orders transactions into blocks',
          'Fabric requires Proof-of-Work miners to execute chaincode globally on every node',
          'Hyperledger Fabric uses Solidity exclusively on public mainnet',
          'Fabric simulates/endorses transactions on designated peers FIRST, orders signed read/write sets via an Ordering Service, then validates endorsement policies & MVCC conflicts before committing'
        ],
        answer: 3,
        explanation: 'Fabric avoids non-deterministic chaincode re-execution bottlenecks by endorsing first, ordering RW-sets, and checking MVCC version conflicts at commit.'
      },
      {
        id: 'bc-fe-16',
        question: 'Why is `uint256(keccak256(abi.encodePacked(block.timestamp, msg.sender))) % 100` insecure for high-stakes smart contract randomness?',
        options: [
          'EVM limits modulo `%` to prime numbers',
          'Validators/block builders observe `block.timestamp` and can manipulate, withhold, or front-run blocks (and attackers can revert transactions in a wrapper contract if the outcome loses)',
          '`keccak256` fails on numeric inputs',
          '`block.timestamp` updates only once per year'
        ],
        answer: 1,
        explanation: 'On-chain attributes are deterministic/visible to miners and smart contract callers; secure randomness uses commit-reveal or verifiable random functions (e.g. Chainlink VRF).'
      },
      {
        id: 'bc-fe-17',
        question: 'What is the fundamental security distinction between Optimistic Rollups and ZK-Rollups (Validity Rollups) for L2 finality on Ethereum?',
        options: [
          'Optimistic Rollups cannot run EVM smart contracts',
          'ZK-Rollups require 7-day withdrawal delays on all bridges',
          'Optimistic Rollups post zero data to L1; ZK-Rollups store private keys on L1',
          'Optimistic Rollups assume batches valid unless challenged via a Fraud Proof during a challenge window (~7 days); ZK-Rollups attach cryptographic Validity Proofs (SNARK/STARK) verified on L1 immediately'
        ],
        answer: 3,
        explanation: 'ZK-Rollups prove execution correctness upfront via succinct cryptographic proofs, avoiding the fraud-proof challenge delay required by Optimistic Rollups.'
      },
      {
        id: 'bc-fe-18',
        question: 'In Solidity `abi.encodePacked(stringA, stringB)` vs `abi.encode(stringA, stringB)`, why can `abi.encodePacked` create a hash collision vulnerability?',
        options: [
          '`abi.encodePacked` converts lowercase strings to uppercase',
          '`abi.encode` omits function selectors',
          '`abi.encodePacked` omits type lengths/padding for adjacent dynamic types, so `("ab", "c")` and `("a", "bc")` concatenate to identical `"abc"` bytes',
          '`abi.encode` truncates strings longer than 32 bytes'
        ],
        answer: 2,
        explanation: 'Tightly packing multiple variable-length types removes length delimiters, allowing shifted boundaries (`"ab"+"c"` vs `"a"+"bc"`) to collide under `keccak256`.'
      },
      {
        id: 'bc-fe-19',
        question: 'Why does a smart contract store an emitted event via `emit Transfer(...)` (`LOG` opcodes) instead of storing historical logs inside a `mapping` or array in contract storage?',
        options: [
          'Event logs cost a fraction of storage gas (`LOG` vs `SSTORE`) and are indexed efficiently for off-chain clients/UI listeners, even though contracts themselves cannot read past logs',
          'Event logs encrypt user balances automatically',
          'Storage arrays cannot hold `address` types',
          'Mappings lose entries after 1,000 blocks'
        ],
        answer: 0,
        explanation: 'EVM `LOG` entries live in transaction receipts (vastly cheaper than `SSTORE` persistent state), making them ideal for audit trails and off-chain indexing.'
      },
      {
        id: 'bc-fe-20',
        question: 'During a Proof-of-Stake Ethereum epoch under Casper FFG, when does a checkpoint block achieve economic "finality"?',
        options: [
          'Immediately as soon as 1 validator broadcasts a block',
          'Once a checkpoint is justified and then succeeded by another justified checkpoint with >= 2/3 of active staked ETH attesting (requiring >= 1/3 total stake slashed to revert)',
          'After 6 consecutive blocks regardless of attestations',
          'Whenever `gasLimit` reaches 30 million'
        ],
        answer: 1,
        explanation: 'Two supermajority (>= 2/3 stake) attestation rounds justify then finalize checkpoints, making conflicting chain history impossible without slashing >= 1/3 of all staked ETH.'
      }
    ]
  },

  backend: {
    courseSlug: 'backend',
    title: 'Backend Development (Node.js & Databases) — Final Certification Exam',
    totalMarks: 20,
    passingPercentage: 70,
    questions: [
      {
        id: 'be-fe-1',
        question: 'A client attempts to `DELETE /api/posts/44` while carrying a valid session cookie for a standard student account that does not own post 44. Which HTTP status code should the backend return?',
        options: [
          '401 Unauthorized',
          '409 Conflict',
          '403 Forbidden',
          '204 No Content'
        ],
        answer: 2,
        explanation: '401 applies when identity is missing or invalid; 403 Forbidden applies when an authenticated user lacks permission or ownership for the action.'
      },
      {
        id: 'be-fe-2',
        question: 'Why must a production Node.js backend still hash passwords with Argon2id/bcrypt and parameterize SQL even when served strictly over HTTPS?',
        options: [
          'HTTPS disables SQL triggers in PostgreSQL',
          'Browsers decrypt HTTPS cookies on disk',
          'TLS automatically hashes JSON request bodies with SHA-256',
          'HTTPS only encrypts data in transit between client and server; it does not defend against database breaches or SQL injection payloads'
        ],
        answer: 3,
        explanation: 'HTTPS prevents wire eavesdropping during transport, whereas input validation, parameterization, and slow salted password hashes defend server state.'
      },
      {
        id: 'be-fe-3',
        question: 'In Express middleware `(err, req, res, next)`, what happens if regular middleware receives a request for `/api/tasks` and neither sends a response nor invokes `next()`?',
        options: [
          'The request stalls indefinitely until client or proxy timeout',
          'Express retries the previous router handler',
          'Express sends 200 OK automatically after 100ms',
          'Node converts the middleware into a Promise rejection'
        ],
        answer: 0,
        explanation: 'Every middleware in Express must either terminate the HTTP lifecycle (`res.json`/`res.send`) or pass control onward via `next()`.'
      },
      {
        id: 'be-fe-4',
        question: 'When calling an external API inside `async function loadProfile()`, why is checking `if (!response.ok)` mandatory before calling `await response.json()`?',
        options: [
          '`response.ok` converts XML bodies into BSON',
          '`fetch()` resolves normally even on HTTP 404 or 500 status responses rather than throwing automatically',
          '`fetch()` drops query parameters without `response.ok`',
          '`JSON.parse` runs faster after checking `.ok`'
        ],
        answer: 1,
        explanation: '`fetch()` only rejects on network failures; application errors (4xx/5xx) require inspecting `response.ok`.'
      },
      {
        id: 'be-fe-5',
        question: 'Which pair of files distinguishes abstract semver version ranges and scripts from exact deterministic dependency resolution in an npm Node.js backend?',
        options: [
          '`package.json` and `package-lock.json`',
          '`server.js` and `README.md`',
          '`index.html` and `.gitignore`',
          '`.env` and `tsconfig.json`'
        ],
        answer: 0,
        explanation: '`package.json` specifies project scripts and version ranges, while `package-lock.json` locks the exact resolved dependency graph.'
      },
      {
        id: 'be-fe-6',
        question: 'For a REST collection endpoint receiving `GET /api/products?page=4&limit=15`, what offset skips the previous pages correctly?',
        options: [
          '15',
          '60',
          '30',
          '45'
        ],
        answer: 3,
        explanation: '`offset = (page - 1) * limit = (4 - 1) * 15 = 45` rows skipped before returning page 4.'
      },
      {
        id: 'be-fe-7',
        question: 'Which SQL clause filters groups *after* aggregation such as keeping only order statuses with `COUNT(*) >= 2`?',
        options: [
          'WHERE COUNT(*) >= 2',
          'HAVING COUNT(*) >= 2',
          'ORDER BY COUNT(*)',
          'DISTINCT COUNT(*)'
        ],
        answer: 1,
        explanation: '`WHERE` filters rows prior to grouping, whereas `HAVING` filters grouped aggregate buckets after `GROUP BY`.'
      },
      {
        id: 'be-fe-8',
        question: 'In PostgreSQL transactions (`BEGIN ... COMMIT`), if subtracting ₹500 from account #1 succeeds and adding ₹500 to account #2 raises a constraint error, which ACID guarantee requires `ROLLBACK` to undo the first write?',
        options: [
          'Sharding',
          'Normalization',
          'Atomicity',
          'Indexes'
        ],
        answer: 2,
        explanation: 'Atomicity ensures all statements inside a transaction either commit as a single indivisible unit or roll back together.'
      },
      {
        id: 'be-fe-9',
        question: 'When using `node-postgres` (`pg`), which pattern reliably eliminates SQL injection inside user lookup queries?',
        options: [
          'Passing SQL commands inside HTTP headers',
          '`pool.query(\`SELECT * FROM users WHERE email = "\${email}"\`)`',
          'Calling `email.replace(";", "")` manually before string concatenation',
          '`pool.query("SELECT id, name FROM users WHERE email = $1", [email])`'
        ],
        answer: 3,
        explanation: 'Parameterized placeholders (`$1`) transmit data strictly out-of-band from the SQL command syntax.'
      },
      {
        id: 'be-fe-10',
        question: 'In MongoDB document modeling, when should related data use **referencing** by ID rather than **embedding** inside a parent document?',
        options: [
          'Whenever the JSON object uses camelCase keys',
          'Only when storing a single boolean flag',
          'When related records grow unbounded over time or are shared/updated independently across many parents',
          'Whenever SQL foreign keys are absent'
        ],
        answer: 2,
        explanation: 'Unbounded growth (e.g., thousands of audit events or shared authors) hits document size limits and causes duplication if embedded.'
      },
      {
        id: 'be-fe-11',
        question: 'Why must private secrets or sensitive PII never be stored inside a standard signed JWT payload (`header.payload.signature`)?',
        options: [
          'Signed JWT headers require XML syntax',
          'Anyone holding the token can Base64Url-decode its payload cleanly; signatures verify integrity, not confidentiality',
          'JWTs truncate payloads to 8 bytes',
          'Browsers refuse cookies containing dots'
        ],
        answer: 1,
        explanation: 'JWS signatures stop tampering, but the claims payload is readable plaintext unless separately encrypted (JWE).'
      },
      {
        id: 'be-fe-12',
        question: 'Which three cookie attributes protect session identifiers against client JS theft, plaintext wire capture, and cross-site request forgery?',
        options: [
          '`HttpOnly`, `Secure`, `SameSite`',
          '`ReadOnly`, `Async`, `StrictHost`',
          '`Public`, `PlainText`, `CrossOrigin`',
          '`CacheControl`, `ETag`, `Referer`'
        ],
        answer: 0,
        explanation: '`HttpOnly` blocks JS access, `Secure` enforces HTTPS transport, and `SameSite` curbs cross-origin forged cookie submission.'
      },
      {
        id: 'be-fe-13',
        question: 'A backend relies on strict CORS `Access-Control-Allow-Origin: https://app.example.com`. Does that stop an attacker running `curl` or Python scripts against its admin endpoints?',
        options: [
          'Yes—TCP packets drop automatically without browser Origin headers',
          'No—CORS is enforced solely by browsers; non-browser HTTP clients ignore CORS completely',
          'Yes, when `express.json()` is enabled',
          'Only if PostgreSQL indexes exist'
        ],
        answer: 1,
        explanation: 'CORS governs cross-origin browser reads only; server authentication, RBAC, and rate limiting must guard every API route.'
      },
      {
        id: 'be-fe-14',
        question: 'When implementing a password reset workflow, how should the server generate and persist the reset token?',
        options: [
          'Include the user password in the reset email link',
          'Use the user numeric ID encoded in Base64',
          'Generate a high-entropy random, single-use, time-limited token and store only its cryptographic hash in the database',
          'Store a short 4-digit PIN directly in plaintext inside `users`'
        ],
        answer: 2,
        explanation: 'Hashing short-lived single-use reset tokens protects accounts even if database read access or backups leak.'
      },
      {
        id: 'be-fe-15',
        question: 'What key difference separates a `/health` endpoint from a `/ready` (readiness) endpoint in production services?',
        options: [
          'They return identical 304 responses',
          '`/ready` clears all SQL caches',
          '`/health` only runs in development mode',
          '`/health` confirms the process is alive; `/ready` verifies critical dependencies like PostgreSQL are reachable before accepting traffic'
        ],
        answer: 3,
        explanation: 'Load balancers use readiness probes to avoid routing requests to instances whose DB connection or config failed.'
      },
      {
        id: 'be-fe-16',
        question: 'In Node’s built-in `node:test` + integration testing suite, what characterizes an integration test rather than a unit test?',
        options: [
          'Testing multiple collaborating layers together—such as an HTTP route through validation middleware into PostgreSQL',
          'Testing a pure discount formula without dependencies',
          'Checking spelling in README.md',
          'Measuring CSS flex alignment'
        ],
        answer: 0,
        explanation: 'Integration tests verify end-to-end interactions between routing, middleware, serialization, and persistence layers.'
      },
      {
        id: 'be-fe-17',
        question: 'Why must an e-commerce backend snapshot `unit_price` inside `order_items` and compute order totals on the server inside a transaction?',
        options: [
          'To skip validating inventory stock levels',
          'So tampered browser prices are ignored AND later catalog price edits do not corrupt past order invoices',
          'To let clients choose discounts freely',
          'Because PostgreSQL disallows `JOIN` on `products`'
        ],
        answer: 1,
        explanation: 'Server-trusted catalog pricing blocks price tampering, while stored snapshots preserve historical receipts.'
      },
      {
        id: 'be-fe-18',
        question: 'Why do production deployment checklists emphasize configuring rate limiting using a shared store (e.g., Redis) across multiple horizontally scaled instances?',
        options: [
          'Shared stores replace TLS certificates',
          'Shared stores compress database tables',
          'Single-process in-memory counters reset independently per instance, letting attackers multiply allowed request bursts across replicas',
          'Node.js forbids `Map` objects in production'
        ],
        answer: 2,
        explanation: 'Distributed API instances need centralized counters so abuse throttling enforces global per-IP/user limits.'
      },
      {
        id: 'be-fe-19',
        question: 'What makes a scheduled PostgreSQL backup plan truly dependable before an incident strikes?',
        options: [
          'Periodically testing restoration into an isolated environment to confirm backups are valid and complete',
          'Committing compressed SQL dumps into the public Git repository',
          'Disabling foreign key constraints permanently',
          'Storing `.env` beside `migrations/`'
        ],
        answer: 0,
        explanation: 'A backup is unverified until restore procedures have been tested end-to-end.'
      },
      {
        id: 'be-fe-20',
        question: 'Why should structured production error handling return a generic 500 JSON message publicly while logging full error stacks privately?',
        options: [
          'Because JSON cannot serialize multiline strings',
          'So client browsers automatically retry failed logins',
          'To comply with HTTP 204 specs',
          'To avoid exposing table names, SQL queries, file paths, or dependency versions to potential attackers'
        ],
        answer: 3,
        explanation: 'Verbose stack traces reveal internal schema and runtime clues useful during reconnaissance.'
      }
    ]
  },

  react: {
    courseSlug: 'react',
    title: 'React 19 Practical Mastery — Final Certification Exam',
    totalMarks: 20,
    passingPercentage: 70,
    questions: [
      {
        id: 'react-fe-1',
        question: 'How does React synchronize screen UI cleanly when interactive application data changes?',
        options: [
          'Developers call `document.getElementById().innerText` directly inside event listeners',
          'React reloads the full `index.html` document from Vite on each click',
          'State automatically edits CSS stylesheets',
          'You update component state via its setter, React re-runs the component to compute new UI, diffs against the prior result, and commits minimal DOM updates'
        ],
        answer: 3,
        explanation: 'React declarative rendering computes UI from state and efficiently updates only changed DOM nodes.'
      },
      {
        id: 'react-fe-2',
        question: 'Why is Create React App omitted from modern React setup instructions in favor of tools like Vite or full-stack React frameworks?',
        options: [
          'Vite embeds PostgreSQL inside the browser',
          'Create React App does not support JSX expressions',
          'Create React App is deprecated, whereas Vite provides fast modern tooling for standalone SPAs and React frameworks power full-stack apps',
          'Create React App only supports Python'
        ],
        answer: 2,
        explanation: 'Modern React documentation marks Create React App deprecated and recommends Vite for simple local SPAs or React frameworks.'
      },
      {
        id: 'react-fe-3',
        question: 'In a React Vite project wrapped in `<StrictMode>`, why might a `useEffect` setup and cleanup log twice during local development?',
        options: [
          '`<StrictMode>` intentionally re-runs setup/cleanup once in development to expose missing Effect cleanups early',
          'The browser executes `main.jsx` on every scroll event',
          'Vite bundles two copies of React in production',
          'Arrow functions always run twice inside JSX'
        ],
        answer: 0,
        explanation: 'StrictMode runs extra dev-only checks so uncleaned listeners, timers, or subscriptions surface immediately.'
      },
      {
        id: 'react-fe-4',
        question: 'Which JSX attribute set fixes common HTML-to-JSX translation errors (`class`, `for`, `onclick`, inline `style`)?',
        options: [
          '`css="card"`, `target="id"`, `onClick="save()"`, `style="color:red"`',
          '`className="card"`, `htmlFor="id"`, `onClick={save}`, `style={{ color: "red" }}`',
          '`class="card"`, `htmlFor="id"`, `onclick={save()}`, `style=[color]`',
          '`styleName="card"`, `for="id"`, `onClick={save}`, `css={{ color: "red" }}`'
        ],
        answer: 1,
        explanation: 'JSX converts reserved words/attributes into `className`, `htmlFor`, camelCase function handlers, and style objects.'
      },
      {
        id: 'react-fe-5',
        question: 'What happens if you invoke a function component directly as `Greeting()` instead of rendering `<Greeting />` inside JSX?',
        options: [
          'React loses component boundary tracking, breaking Hook rules and independent re-renders',
          'Vite throws a CSS compilation error',
          'Props become deeply mutable',
          'Nothing changes; React hooks work identically'
        ],
        answer: 0,
        explanation: 'Rendering via JSX (`<Greeting />`) allows React to schedule renders and preserve isolated Hook state.'
      },
      {
        id: 'react-fe-6',
        question: 'When building a reusable `<Panel title="Notice"><p>Exam Friday</p></Panel>`, how does `Panel` render the nested `<p>` element cleanly?',
        options: [
          'Reading `props.innerHTML`',
          'Accepting and rendering the `children` prop inside its JSX wrapper',
          'Calling `document.querySelector("p")`',
          'Passing a second `useRef`'
        ],
        answer: 1,
        explanation: 'Any JSX placed between opening and closing tags is automatically supplied via `props.children`.'
      },
      {
        id: 'react-fe-7',
        question: 'Inside an event handler starting with `count === 0`, you call `setCount(count + 1); setCount(count + 1);` versus `setCount(c => c + 1); setCount(c => c + 1);`. What are the resulting next-render counts?',
        options: [
          '2 and 2',
          '0 and 1',
          '1 and 2 (snapshot variable stays `0` during current render, whereas updater callbacks receive queued state)',
          '2 and 3'
        ],
        answer: 2,
        explanation: '`count` stays fixed at its render snapshot (`0 + 1` twice = `1`), whereas functional updaters chain sequentially (`0 → 1 → 2`).'
      },
      {
        id: 'react-fe-8',
        question: 'Why does mutating React array state directly with `tasks.push(newItem); setTasks(tasks);` fail to update the UI reliably?',
        options: [
          '`useState` converts arrays into Sets',
          'React freezes `tasks` in CSS',
          'JavaScript arrays forbid `push()` inside modules',
          'The array reference stays identical (`Object.is(prev, tasks) === true`), so React sees no state change to re-render'
        ],
        answer: 3,
        explanation: 'React detects updates via reference comparison; create a new array (`[...prev, newItem]`) before calling the setter.'
      },
      {
        id: 'react-fe-9',
        question: 'In JSX, writing `<button onClick={handleDelete(item.id)}>Delete</button>` causes what subtle defect?',
        options: [
          '`handleDelete(item.id)` invokes immediately during rendering rather than waiting for user clicks',
          'React strips the button text',
          'Clicking the button does nothing',
          '`onClick` passes a boolean instead of an event'
        ],
        answer: 0,
        explanation: 'You must pass a function reference (`() => handleDelete(item.id)`), not the immediate return value of calling the function.'
      },
      {
        id: 'react-fe-10',
        question: 'Why should array `index` NOT be used as the React `key` on a task list that supports adding, deleting, or reordering items?',
        options: [
          'Numbers cause warnings in ESLint',
          'Array `.map()` hides indices when keys are numbers',
          '`crypto.randomUUID()` cannot generate strings',
          'Removing or inserting items shifts indices, mismatching component/DOM state (like checkboxes or inputs) with the wrong shifted item'
        ],
        answer: 3,
        explanation: 'Stable entity IDs preserve identity across insertions, deletions, and reorders.'
      },
      {
        id: 'react-fe-11',
        question: 'In the Vite Task Manager capstone, how should `completedCount` be derived from `tasks` state?',
        options: [
          'Store `completedCount` inside a ref',
          'Query checkbox DOM count inside `setTimeout`',
          'Calculate `const completedCount = tasks.filter(t => t.done).length` directly during component rendering',
          'Create a separate `completedCount` `useState(0)` updated inside `useEffect`'
        ],
        answer: 2,
        explanation: 'Calculating derived values during rendering avoids redundant state and stale sync bugs.'
      },
      {
        id: 'react-fe-12',
        question: 'Which pair of props makes an HTML `<input type="checkbox" />` a controlled React element?',
        options: [
          '`value` and `onChange`',
          '`checked` and `onChange` reading `e.target.checked`',
          '`defaultChecked` and `onClick`',
          '`selected` and `onInput`'
        ],
        answer: 1,
        explanation: 'Checkboxes bind boolean truth via `checked` rather than string `value`.'
      },
      {
        id: 'react-fe-13',
        question: 'Why must Hooks (`useState`, `useEffect`, etc.) NEVER be called conditionally inside an `if` block or loop?',
        options: [
          'Hooks throw syntax errors in ES2024',
          'Conditional hooks duplicate network fetches',
          'Hooks convert objects to strings inside branches',
          'React relies on Hooks running in the exact same top-level call order on every render to map state slots accurately'
        ],
        answer: 3,
        explanation: 'Changing the call sequence shifts React’s internal hook index list and corrupts component state.'
      },
      {
        id: 'react-fe-14',
        question: 'When loading remote API data inside `useEffect`, what pattern prevents race conditions or state-update errors if the component unmounts mid-request?',
        options: [
          'Store the fetch Promise inside `localStorage`',
          'Use `setInterval` inside JSX',
          'Pass an `AbortController.signal` to `fetch()` and return `() => controller.abort()` as the Effect cleanup function',
          'Remove the dependency array completely'
        ],
        answer: 2,
        explanation: 'Returning an Effect cleanup that aborts stale requests keeps unmounted/outdated fetches from updating state.'
      },
      {
        id: 'react-fe-15',
        question: 'When should you choose **Context** over **lifting state up + props**, and vice versa?',
        options: [
          'Always replace every prop with Context',
          'Use props/lifted state for nearby parent-child communication; use Context when many deeply nested descendants share values like theme or auth user',
          'Context only accepts numeric values',
          'Lifted state works only inside `useReducer`'
        ],
        answer: 1,
        explanation: 'Props keep nearby data flow explicit; Context avoids tedious prop-drilling across wide trees.'
      },
      {
        id: 'react-fe-16',
        question: 'How does `useRef` differ critically from `useState`?',
        options: [
          'Mutating `ref.current` does NOT trigger a component re-render, whereas calling a state setter schedules a new render',
          '`useRef` resets to `null` on every keystroke',
          '`useState` can only hold numbers',
          '`useRef` is deprecated in React 19'
        ],
        answer: 0,
        explanation: 'Refs preserve mutable handles (DOM elements, timer IDs) silently across renders without updating visual UI.'
      },
      {
        id: 'react-fe-17',
        question: 'In React 19, how can custom components expose an inner DOM `<input>` ref cleanly without wrapping in `forwardRef`?',
        options: [
          'Assign `document.activeElement` during render',
          'Use `StrictMode.ref`',
          'Accept `ref` directly as a regular destructured prop (`function Input({ ref, ...props })`)',
          'Call `useGlobalRef()`'
        ],
        answer: 2,
        explanation: 'React 19 promotes `ref` to a normal function component prop, simplifying wrapper APIs.'
      },
      {
        id: 'react-fe-18',
        question: 'What problem does the React Compiler (and React 19.3 ecosystem improvements) directly target?',
        options: [
          'Bypassing CORS policies in browsers',
          'Compiling PostgreSQL tables on the server',
          'Converting React JSX into PHP',
          'Automatically memoizing components and values at build time to prevent unnecessary re-renders without manual `useMemo`/`useCallback` everywhere'
        ],
        answer: 3,
        explanation: 'The React Compiler applies fine-grained automatic memoization during compilation.'
      },
      {
        id: 'react-fe-19',
        question: 'If a deployed Vite SPA using client-side routing loads `/` fine, why can hitting refresh on `/courses/react` return a 404 unless the host is configured?',
        options: [
          'React clears URL history on refresh',
          'The static host searches for a literal `/courses/react` file instead of serving the SPA shell `index.html` fallback',
          'CSS Modules rewrite URLs',
          'Vite excludes sub-routes from `dist/`'
        ],
        answer: 1,
        explanation: 'Client-side routers resolve subpaths inside `index.html`, so static servers need SPA fallback rewrites.'
      },
      {
        id: 'react-fe-20',
        question: 'Which accessibility checklist rule guarantees usable keyboard and screen-reader forms in React?',
        options: [
          'Pair every input with a connected `<label htmlFor="...">`, use semantic `<button type="submit">`, keep visible focus outlines, and never convey meaning via colour alone',
          'Disable `tabIndex` across forms',
          'Hide labels with `display: none`',
          'Rely solely on `placeholder` text and clickable `<div>` tags'
        ],
        answer: 0,
        explanation: 'Semantic controls, linked labels, visible focus indicators, and non-colour cues make forms accessible to all learners.'
      }
    ]
  }
};

export function getFinalExamForCourse(courseSlug: string): CourseFinalExam | undefined {
  return finalExamsByCourse[courseSlug];
}
