import { executeCodeSnippet, checkDelimiterBalance } from './code-runner';

export type ChallengeDifficulty = 'easy' | 'medium' | 'hard';

export interface CodingChallenge {
  id: string;
  courseSlug: string;
  title: string;
  language: 'html' | 'css' | 'javascript' | 'python' | 'java' | 'cpp' | 'solidity' | 'nodejs' | 'react';
  difficulty: ChallengeDifficulty;
  description: string;
  starterCode: string;
  expectedOutput: string;
  hint: string;
  verify: (code: string) => { passed: boolean; output: string; isError: boolean };
}

function norm(s: string): string {
  return s.replace(/\s+/g, '').toLowerCase();
}

function hasPlaceholder(code: string, starterCode: string): boolean {
  return code.trim() === starterCode.trim();
}

function verifyHtmlChallenge(
  code: string,
  starterCode: string,
  check: (c: string, n: string) => boolean,
  successOutput: string,
  failMessage: string
): { passed: boolean; output: string; isError: boolean } {
  if (hasPlaceholder(code, starterCode)) {
    return {
      passed: false,
      output: 'No changes detected yet. Edit the starter code and click Run Code.',
      isError: true
    };
  }
  const n = norm(code);
  const ok = check(code, n);
  return {
    passed: ok,
    output: ok ? successOutput : failMessage,
    isError: !ok
  };
}

function verifyJsChallenge(
  code: string,
  starterCode: string,
  testHarness: string,
  expectedTrimmed: string
): { passed: boolean; output: string; isError: boolean } {
  if (hasPlaceholder(code, starterCode)) {
    return {
      passed: false,
      output: 'No solution implemented yet. Replace the placeholder comment and click Run Code.',
      isError: true
    };
  }
  const combined = `${code}\n${testHarness}`;
  const res = executeCodeSnippet('javascript', combined);
  if (res.isError) {
    return { passed: false, output: res.output, isError: true };
  }
  const passed = res.output.trim() === expectedTrimmed;
  return {
    passed,
    output: res.output,
    isError: !passed
  };
}

function verifyCompiledChallenge(
  lang: 'python' | 'java' | 'cpp' | 'solidity' | 'nodejs' | 'react',
  code: string,
  starterCode: string,
  check: (c: string, compact: string) => boolean,
  successOutput: string,
  failHint: string
): { passed: boolean; output: string; isError: boolean } {
  if (hasPlaceholder(code, starterCode)) {
    return {
      passed: false,
      output: 'No solution implemented yet. Edit the starter code and click Run Code.',
      isError: true
    };
  }
  const syntaxErr = checkDelimiterBalance(code, lang === 'python');
  if (syntaxErr) {
    return { passed: false, output: syntaxErr, isError: true };
  }
  if (lang === 'python' && /\bpass\b/.test(code) && !code.includes('return')) {
    return {
      passed: false,
      output: 'Replace the `pass` placeholder with your Python implementation.',
      isError: true
    };
  }

  const execRes = executeCodeSnippet(lang, code);
  if (execRes.isError) {
    return { passed: false, output: execRes.output, isError: true };
  }

  const compact = norm(code);
  const ok = check(code, compact);
  return {
    passed: ok,
    output: ok ? successOutput : `${execRes.output}\n\n[Check Failed] ${failHint}`,
    isError: !ok
  };
}

export const playgroundChallenges: CodingChallenge[] = [
  // ==================== 1. HTML (2 Easy, 2 Medium, 2 Hard) ====================
  {
    id: 'html-1',
    courseSlug: 'html',
    title: 'Main Heading Element',
    language: 'html',
    difficulty: 'easy',
    description: 'Create a primary <h1> heading element containing the exact text "Hello World".',
    starterCode: `<!-- Write your code here: add <h1>Hello World</h1> -->\n`,
    expectedOutput: '<h1>Hello World</h1>',
    hint: 'Wrap "Hello World" inside opening <h1> and closing </h1> tags.',
    verify: (code) =>
      verifyHtmlChallenge(
        code,
        '<!-- Write your code here: add <h1>Hello World</h1> -->\n',
        (_, n) => n.includes('<h1>helloworld</h1>'),
        '<h1>Hello World</h1>',
        'Missing <h1>Hello World</h1> heading element.'
      )
  },
  {
    id: 'html-2',
    courseSlug: 'html',
    title: 'External Anchor Link',
    language: 'html',
    difficulty: 'easy',
    description: 'Create an <a> link pointing to "https://virelith.edu" with visible link text "Virelith".',
    starterCode: `<!-- Write your code here: add anchor tag -->\n`,
    expectedOutput: '<a href="https://virelith.edu">Virelith</a>',
    hint: 'Set href="https://virelith.edu" on <a> and close it with </a>.',
    verify: (code) =>
      verifyHtmlChallenge(
        code,
        '<!-- Write your code here: add anchor tag -->\n',
        (c) => /<a\s+[^>]*href=["']https:\/\/virelith\.edu["'][^>]*>\s*Virelith\s*<\/a>/i.test(c),
        '<a href="https://virelith.edu">Virelith</a>',
        'Ensure <a href="https://virelith.edu">Virelith</a> matches URL and text.'
      )
  },
  {
    id: 'html-3',
    courseSlug: 'html',
    title: 'Accessible Email Form Input',
    language: 'html',
    difficulty: 'medium',
    description: 'Build a <form> containing a <label> and a required <input type="email"> plus a submit <button>.',
    starterCode: `<form action="/subscribe" method="POST">\n  <!-- Write your code here: label, required email input, and submit button -->\n</form>`,
    expectedOutput: '<input type="email" required>',
    hint: 'Add <label for="email">Email</label>, <input id="email" type="email" required>, and <button type="submit">Join</button>.',
    verify: (code) =>
      verifyHtmlChallenge(
        code,
        `<form action="/subscribe" method="POST">\n  <!-- Write your code here: label, required email input, and submit button -->\n</form>`,
        (c, n) =>
          n.includes('<form') &&
          n.includes('<label') &&
          /type=["']email["']/i.test(c) &&
          n.includes('required') &&
          n.includes('<button'),
        'Form verified with <label>, required email <input>, and <button>.',
        'Include <label>, <input type="email" required>, and <button> inside <form>.'
      )
  },
  {
    id: 'html-4',
    courseSlug: 'html',
    title: 'Semantic Page Skeleton',
    language: 'html',
    difficulty: 'medium',
    description: 'Structure a semantic page using <header>, <nav>, <main>, <article>, and <footer> elements.',
    starterCode: `<!-- Write your code here: semantic HTML5 layout -->\n<div class="page">\n  \n</div>`,
    expectedOutput: '<header><nav></nav></header><main><article></article></main><footer></footer>',
    hint: 'Use HTML5 landmarks <header>, <nav>, <main>, <article>, and <footer> instead of generic <div> tags.',
    verify: (code) =>
      verifyHtmlChallenge(
        code,
        `<!-- Write your code here: semantic HTML5 layout -->\n<div class="page">\n  \n</div>`,
        (_, n) =>
          n.includes('<header') &&
          n.includes('<nav') &&
          n.includes('<main') &&
          n.includes('<article') &&
          n.includes('<footer'),
        'Semantic HTML5 landmarks verified!',
        'Make sure all five tags (<header>, <nav>, <main>, <article>, <footer>) are present.'
      )
  },
  {
    id: 'html-5',
    courseSlug: 'html',
    title: 'Structured Data Table',
    language: 'html',
    difficulty: 'hard',
    description: 'Build an accessible <table> with <thead> (2 <th> columns: Course, Modules) and <tbody> (at least 2 <tr> data rows with <td>).',
    starterCode: `<table>\n  <!-- Write your code here: thead + tbody rows -->\n</table>`,
    expectedOutput: '<table><thead><tr><th>Course</th><th>Modules</th></tr></thead><tbody>...</tbody></table>',
    hint: 'Include <thead><tr><th>...</th></tr></thead> followed by <tbody> with two <tr> rows containing <td> cells.',
    verify: (code) =>
      verifyHtmlChallenge(
        code,
        `<table>\n  <!-- Write your code here: thead + tbody rows -->\n</table>`,
        (c, n) =>
          n.includes('<table') &&
          n.includes('<thead') &&
          n.includes('<tbody') &&
          (c.match(/<th\b/gi) || []).length >= 2 &&
          (c.match(/<td\b/gi) || []).length >= 4,
        'Accessible <table> with <thead>, <th>, <tbody>, and multiple rows verified!',
        'Include <thead> with 2 <th> headers and <tbody> with at least 2 rows (4 <td> cells).'
      )
  },
  {
    id: 'html-6',
    courseSlug: 'html',
    title: 'HTML5 Audio & Figure Caption',
    language: 'html',
    difficulty: 'hard',
    description: 'Create a <figure> containing an <img> (with alt attribute), a <figcaption>, and an <audio controls> player.',
    starterCode: `<!-- Write your code here: figure + img + figcaption + audio controls -->\n`,
    expectedOutput: '<figure><img ...><figcaption>...</figcaption><audio controls></audio></figure>',
    hint: 'Nest <img src="cover.jpg" alt="Lesson Audio">, <figcaption>Track</figcaption>, and <audio controls src="intro.mp3"></audio> inside <figure>.',
    verify: (code) =>
      verifyHtmlChallenge(
        code,
        `<!-- Write your code here: figure + img + figcaption + audio controls -->\n`,
        (c, n) =>
          n.includes('<figure') &&
          /<img\b[^>]*alt=/i.test(c) &&
          n.includes('<figcaption') &&
          /<audio\b[^>]*controls/i.test(c),
        'Media <figure> with accessible <img>, <figcaption>, and <audio controls> verified!',
        'Include <figure>, <img alt="...">, <figcaption>, and <audio controls>.'
      )
  },

  // ==================== 2. CSS (2 Easy, 2 Medium, 2 Hard) ====================
  {
    id: 'css-1',
    courseSlug: 'css',
    title: 'Primary Emerald Heading Color',
    language: 'html',
    difficulty: 'easy',
    description: 'Style the <h1> element inside <style> so its text color is #086959.',
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    h1 {\n      /* Add your rule here: color #086959 */\n    }\n  </style>\n</head>\n<body>\n  <h1>Virelith Styling</h1>\n</body>\n</html>`,
    expectedOutput: 'color: #086959;',
    hint: 'Add `color: #086959;` inside the `h1 { ... }` block.',
    verify: (code) =>
      verifyHtmlChallenge(
        code,
        `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    h1 {\n      /* Add your rule here: color #086959 */\n    }\n  </style>\n</head>\n<body>\n  <h1>Virelith Styling</h1>\n</body>\n</html>`,
        (_, n) => n.includes('color:#086959;'),
        'color: #086959; applied!',
        'Set `color: #086959;` inside the `h1` selector.'
      )
  },
  {
    id: 'css-2',
    courseSlug: 'css',
    title: 'Card Box Model Spacing',
    language: 'html',
    difficulty: 'easy',
    description: 'Update `.card` with `padding: 20px;`, `margin: 16px;`, and `border-radius: 12px;`.',
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    .card {\n      border: 1px solid #cbd5e1;\n      /* Add your rule here */\n    }\n  </style>\n</head>\n<body>\n  <div class="card">Course Card</div>\n</body>\n</html>`,
    expectedOutput: 'padding: 20px; margin: 16px; border-radius: 12px;',
    hint: 'Set padding, margin, and border-radius properties inside `.card`.',
    verify: (code) =>
      verifyHtmlChallenge(
        code,
        `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    .card {\n      border: 1px solid #cbd5e1;\n      /* Add your rule here */\n    }\n  </style>\n</head>\n<body>\n  <div class="card">Course Card</div>\n</body>\n</html>`,
        (_, n) => n.includes('padding:20px;') && n.includes('margin:16px;') && n.includes('border-radius:12px;'),
        'Box model spacing & radius applied!',
        'Add `padding: 20px;`, `margin: 16px;`, and `border-radius: 12px;` to `.card`.'
      )
  },
  {
    id: 'css-3',
    courseSlug: 'css',
    title: 'Flexbox Centered Row',
    language: 'html',
    difficulty: 'medium',
    description: 'Make `.flex-box` a flex container that centers items horizontally (`justify-content: center;`) and vertically (`align-items: center;`) with `gap: 12px;`.',
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    .flex-box {\n      height: 120px;\n      border: 2px dashed #086959;\n      /* Add your rule here */\n    }\n  </style>\n</head>\n<body>\n  <div class="flex-box">\n    <span>Box 1</span>\n    <span>Box 2</span>\n  </div>\n</body>\n</html>`,
    expectedOutput: 'display: flex; justify-content: center; align-items: center;',
    hint: 'Set `display: flex;`, `justify-content: center;`, `align-items: center;`, and `gap: 12px;`.',
    verify: (code) =>
      verifyHtmlChallenge(
        code,
        `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    .flex-box {\n      height: 120px;\n      border: 2px dashed #086959;\n      /* Add your rule here */\n    }\n  </style>\n</head>\n<body>\n  <div class="flex-box">\n    <span>Box 1</span>\n    <span>Box 2</span>\n  </div>\n</body>\n</html>`,
        (_, n) =>
          n.includes('display:flex;') &&
          n.includes('justify-content:center;') &&
          n.includes('align-items:center;'),
        'Flexbox centering rules verified!',
        'Include `display: flex;`, `justify-content: center;`, and `align-items: center;`.'
      )
  },
  {
    id: 'css-4',
    courseSlug: 'css',
    title: '3-Column CSS Grid Layout',
    language: 'html',
    difficulty: 'medium',
    description: 'Configure `.grid` using `display: grid;`, `grid-template-columns: repeat(3, 1fr);`, and `gap: 16px;`.',
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    .grid {\n      /* Add your rule here */\n    }\n  </style>\n</head>\n<body>\n  <div class="grid">\n    <div>Col 1</div><div>Col 2</div><div>Col 3</div>\n  </div>\n</body>\n</html>`,
    expectedOutput: 'display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;',
    hint: 'Define `display: grid;`, `grid-template-columns: repeat(3, 1fr);` (or `1fr 1fr 1fr`), and `gap: 16px;`.',
    verify: (code) =>
      verifyHtmlChallenge(
        code,
        `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    .grid {\n      /* Add your rule here */\n    }\n  </style>\n</head>\n<body>\n  <div class="grid">\n    <div>Col 1</div><div>Col 2</div><div>Col 3</div>\n  </div>\n</body>\n</html>`,
        (_, n) =>
          n.includes('display:grid;') &&
          (n.includes('grid-template-columns:repeat(3,1fr)') || n.includes('grid-template-columns:1fr1fr1fr')) &&
          n.includes('gap:16px;'),
        '3-column CSS Grid layout verified!',
        'Ensure `.grid` uses `display: grid;`, 3 `1fr` columns, and `gap: 16px;`.'
      )
  },
  {
    id: 'css-5',
    courseSlug: 'css',
    title: 'CSS Custom Properties & Hover Transition',
    language: 'html',
    difficulty: 'hard',
    description: 'Declare `--brand: #086959;` in `:root`, apply `var(--brand)` on `.btn`, add `transition: background 0.3s ease;`, and define a `.btn:hover` rule.',
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    /* Add your rule here */\n    .btn {\n      color: white;\n      padding: 10px 18px;\n      border: none;\n    }\n  </style>\n</head>\n<body>\n  <button class="btn">Enroll</button>\n</body>\n</html>`,
    expectedOutput: ':root { --brand: #086959; } .btn { background: var(--brand); transition: ... } .btn:hover { ... }',
    hint: 'Define `:root { --brand: #086959; }`, use `background: var(--brand);` + `transition` inside `.btn`, and add `.btn:hover`.',
    verify: (code) =>
      verifyHtmlChallenge(
        code,
        `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    /* Add your rule here */\n    .btn {\n      color: white;\n      padding: 10px 18px;\n      border: none;\n    }\n  </style>\n</head>\n<body>\n  <button class="btn">Enroll</button>\n</body>\n</html>`,
        (_, n) =>
          n.includes(':root') &&
          n.includes('--brand:#086959') &&
          n.includes('var(--brand)') &&
          n.includes('transition:') &&
          n.includes('.btn:hover'),
        'CSS variables, transition, and hover state verified!',
        'Include `:root { --brand: #086959; }`, `var(--brand)`, `transition:`, and `.btn:hover`.'
      )
  },
  {
    id: 'css-6',
    courseSlug: 'css',
    title: 'Responsive Media Query Layout',
    language: 'html',
    difficulty: 'hard',
    description: 'Add a `@media (max-width: 600px)` rule that stacks `.layout` to `flex-direction: column;` and adjusts `font-size`.',
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    .layout { display: flex; gap: 16px; }\n    /* Add your rule here: @media (max-width: 600px) */\n  </style>\n</head>\n<body>\n  <div class="layout"><div>Sidebar</div><div>Content</div></div>\n</body>\n</html>`,
    expectedOutput: '@media (max-width: 600px) { .layout { flex-direction: column; } }',
    hint: 'Write `@media (max-width: 600px) { .layout { flex-direction: column; font-size: 14px; } }`.',
    verify: (code) =>
      verifyHtmlChallenge(
        code,
        `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    .layout { display: flex; gap: 16px; }\n    /* Add your rule here: @media (max-width: 600px) */\n  </style>\n</head>\n<body>\n  <div class="layout"><div>Sidebar</div><div>Content</div></div>\n</body>\n</html>`,
        (_, n) =>
          n.includes('@media(max-width:600px)') &&
          n.includes('flex-direction:column') &&
          n.includes('font-size:'),
        'Responsive `@media` breakpoint verified!',
        'Include `@media (max-width: 600px)` with `flex-direction: column;` and `font-size:`.'
      )
  },

  // ==================== 3. JAVASCRIPT (2 Easy, 2 Medium, 2 Hard) ====================
  {
    id: 'js-1',
    courseSlug: 'javascript',
    title: 'Factorial Calculator',
    language: 'javascript',
    difficulty: 'easy',
    description: 'Implement `factorial(n)` returning `n!` for positive integers (e.g. `factorial(5)` => `120`).',
    starterCode: `function factorial(n) {\n  // Write your code here\n}\n\nconsole.log(factorial(5));`,
    expectedOutput: '120',
    hint: 'If `n <= 1` return `1`, else return `n * factorial(n - 1)` (or use a loop).',
    verify: (code) =>
      verifyJsChallenge(
        code,
        `function factorial(n) {\n  // Write your code here\n}\n\nconsole.log(factorial(5));`,
        `console.log(factorial(0), factorial(5), factorial(6));`,
        '120\n1 120 720'
      )
  },
  {
    id: 'js-2',
    courseSlug: 'javascript',
    title: 'Sum Array with Reduce',
    language: 'javascript',
    difficulty: 'easy',
    description: 'Implement `sumArray(arr)` returning the sum of all numbers in `arr`.',
    starterCode: `function sumArray(arr) {\n  // Write your code here\n}\n\nconsole.log(sumArray([1, 2, 3, 4]));`,
    expectedOutput: '10',
    hint: 'Use `return arr.reduce((sum, val) => sum + val, 0);`.',
    verify: (code) =>
      verifyJsChallenge(
        code,
        `function sumArray(arr) {\n  // Write your code here\n}\n\nconsole.log(sumArray([1, 2, 3, 4]));`,
        `console.log(sumArray([]), sumArray([10, 20, 30]));`,
        '10\n0 60'
      )
  },
  {
    id: 'js-3',
    courseSlug: 'javascript',
    title: 'Count Vowels in String',
    language: 'javascript',
    difficulty: 'medium',
    description: 'Implement `countVowels(str)` returning the number of vowels (`a, e, i, o, u`, case-insensitive).',
    starterCode: `function countVowels(str) {\n  // Write your code here\n}\n\nconsole.log(countVowels("JavaScript"));`,
    expectedOutput: '3',
    hint: 'Convert to lowercase or match `[aeiou]/gi` and count matches.',
    verify: (code) =>
      verifyJsChallenge(
        code,
        `function countVowels(str) {\n  // Write your code here\n}\n\nconsole.log(countVowels("JavaScript"));`,
        `console.log(countVowels("AEIOU"), countVowels("rhythm"));`,
        '3\n5 0'
      )
  },
  {
    id: 'js-4',
    courseSlug: 'javascript',
    title: 'Remove Array Duplicates',
    language: 'javascript',
    difficulty: 'medium',
    description: 'Implement `uniqueValues(arr)` returning a new array with duplicate values removed, preserving first-seen order.',
    starterCode: `function uniqueValues(arr) {\n  // Write your code here\n}\n\nconsole.log(JSON.stringify(uniqueValues([1, 2, 2, 3, 1, 4])));`,
    expectedOutput: '[1,2,3,4]',
    hint: 'Use `return [...new Set(arr)];` cleanly in ES6.',
    verify: (code) =>
      verifyJsChallenge(
        code,
        `function uniqueValues(arr) {\n  // Write your code here\n}\n\nconsole.log(JSON.stringify(uniqueValues([1, 2, 2, 3, 1, 4])));`,
        `console.log(JSON.stringify(uniqueValues(["a", "b", "a"])));`,
        '[1,2,3,4]\n["a","b"]'
      )
  },
  {
    id: 'js-5',
    courseSlug: 'javascript',
    title: 'Two Sum Index Finder',
    language: 'javascript',
    difficulty: 'hard',
    description: 'Implement `twoSum(nums, target)` returning the `[i, j]` index pair of two distinct elements summing to `target`.',
    starterCode: `function twoSum(nums, target) {\n  // Write your code here\n}\n\nconsole.log(JSON.stringify(twoSum([2, 7, 11, 15], 9)));`,
    expectedOutput: '[0,1]',
    hint: 'Track seen numbers in a `Map` (`map.set(nums[i], i)`) and look up `target - nums[i]` in O(n) time.',
    verify: (code) =>
      verifyJsChallenge(
        code,
        `function twoSum(nums, target) {\n  // Write your code here\n}\n\nconsole.log(JSON.stringify(twoSum([2, 7, 11, 15], 9)));`,
        `console.log(JSON.stringify(twoSum([3, 2, 4], 6)));`,
        '[0,1]\n[1,2]'
      )
  },
  {
    id: 'js-6',
    courseSlug: 'javascript',
    title: 'Deep Array Flatten Utility',
    language: 'javascript',
    difficulty: 'hard',
    description: 'Implement `flattenDeep(arr)` to recursively flatten nested arrays of arbitrary depth without relying on `Array.prototype.flat`.',
    starterCode: `function flattenDeep(arr) {\n  // Write your code here\n}\n\nconsole.log(JSON.stringify(flattenDeep([1, [2, [3, 4]], 5])));`,
    expectedOutput: '[1,2,3,4,5]',
    hint: 'Iterate elements: if `Array.isArray(item)`, push `...flattenDeep(item)` into result, else push `item`.',
    verify: (code) => {
      if (code.includes('.flat(')) {
        return { passed: false, output: 'Avoid .flat(); implement recursive flattening.', isError: true };
      }
      return verifyJsChallenge(
        code,
        `function flattenDeep(arr) {\n  // Write your code here\n}\n\nconsole.log(JSON.stringify(flattenDeep([1, [2, [3, 4]], 5])));`,
        `console.log(JSON.stringify(flattenDeep([[10], [[20, 30]], 40])));`,
        '[1,2,3,4,5]\n[10,20,30,40]'
      );
    }
  },

  // ==================== 4. ANGULARJS (2 Easy, 2 Medium, 2 Hard) ====================
  {
    id: 'ng-1',
    courseSlug: 'angularjs',
    title: 'Two-Way Data Binding (ng-model)',
    language: 'html',
    difficulty: 'easy',
    description: 'Bind an `<input>` element to `studentName` using `ng-model="studentName"` inside the `ng-app` container.',
    starterCode: `<div ng-app="" ng-init="studentName='Student'">\n  <!-- Write your code here: add input with ng-model="studentName" -->\n  <p>Welcome, {{studentName}}</p>\n</div>`,
    expectedOutput: 'ng-model="studentName"',
    hint: 'Add `<input type="text" ng-model="studentName">` inside the `<div>`.',
    verify: (code) =>
      verifyHtmlChallenge(
        code,
        `<div ng-app="" ng-init="studentName='Student'">\n  <!-- Write your code here: add input with ng-model="studentName" -->\n  <p>Welcome, {{studentName}}</p>\n</div>`,
        (c) => /<input[^>]*ng-model=["']studentName["']/i.test(c),
        'ng-model="studentName" two-way binding verified!',
        'Add `<input type="text" ng-model="studentName">` inside the container.'
      )
  },
  {
    id: 'ng-2',
    courseSlug: 'angularjs',
    title: 'Render Items with ng-repeat',
    language: 'html',
    difficulty: 'easy',
    description: 'Use `ng-repeat="item in courses"` on an `<li>` element and output `{{item}}`.',
    starterCode: `<ul ng-app="" ng-init="courses=['HTML','CSS','AngularJS']">\n  <!-- Write your code here: li with ng-repeat="item in courses" -->\n</ul>`,
    expectedOutput: '<li ng-repeat="item in courses">{{item}}</li>',
    hint: 'Write `<li ng-repeat="item in courses">{{item}}</li>` inside `<ul>`.',
    verify: (code) =>
      verifyHtmlChallenge(
        code,
        `<ul ng-app="" ng-init="courses=['HTML','CSS','AngularJS']">\n  <!-- Write your code here: li with ng-repeat="item in courses" -->\n</ul>`,
        (c, n) => /<li[^>]*ng-repeat=["']item in courses["']/i.test(c) && n.includes('{{item}}'),
        'ng-repeat directive verified!',
        'Include `<li ng-repeat="item in courses">{{item}}</li>` inside `<ul>`.'
      )
  },
  {
    id: 'ng-3',
    courseSlug: 'angularjs',
    title: 'Click Event Counter Controller',
    language: 'javascript',
    difficulty: 'medium',
    description: 'Attach an `increment` method on `$scope` inside `CounterCtrl` that increments `$scope.count` by 1.',
    starterCode: `function CounterCtrl($scope) {\n  $scope.count = 0;\n  // Write your code here: define $scope.increment\n}\n\nconst scope = {};\nCounterCtrl(scope);\nscope.increment();\nscope.increment();\nconsole.log(scope.count);`,
    expectedOutput: '2',
    hint: 'Assign `$scope.increment = function() { $scope.count += 1; };`.',
    verify: (code) =>
      verifyJsChallenge(
        code,
        `function CounterCtrl($scope) {\n  $scope.count = 0;\n  // Write your code here: define $scope.increment\n}\n\nconst scope = {};\nCounterCtrl(scope);\nscope.increment();\nscope.increment();\nconsole.log(scope.count);`,
        `scope.increment(); console.log(scope.count);`,
        '2\n3'
      )
  },
  {
    id: 'ng-4',
    courseSlug: 'angularjs',
    title: 'Conditional Visibility (ng-show / ng-hide)',
    language: 'html',
    difficulty: 'medium',
    description: 'Add a toggle button with `ng-click="loggedIn = !loggedIn"` and a `<p>` element guarded with `ng-show="loggedIn"`.',
    starterCode: `<div ng-app="" ng-init="loggedIn=false">\n  <!-- Write your code here: toggle button and ng-show paragraph -->\n</div>`,
    expectedOutput: '<button ng-click="loggedIn = !loggedIn">Toggle</button><p ng-show="loggedIn">Active</p>',
    hint: 'Use `ng-click="loggedIn = !loggedIn"` on `<button>` and `ng-show="loggedIn"` on `<p>`.',
    verify: (code) =>
      verifyHtmlChallenge(
        code,
        `<div ng-app="" ng-init="loggedIn=false">\n  <!-- Write your code here: toggle button and ng-show paragraph -->\n</div>`,
        (_, n) => n.includes('ng-click=') && n.includes('ng-show="loggedIn"'.toLowerCase()),
        'Conditional ng-click and ng-show directives verified!',
        'Include both `ng-click` toggle button and `<p ng-show="loggedIn">...</p>`.'
      )
  },
  {
    id: 'ng-5',
    courseSlug: 'angularjs',
    title: 'Custom Reverse Filter Function',
    language: 'javascript',
    difficulty: 'hard',
    description: 'Implement `createReverseFilter()` returning an AngularJS filter function that reverses any input string.',
    starterCode: `function createReverseFilter() {\n  // Write your code here: return function(text) { ... }\n}\n\nconst reverseFilter = createReverseFilter();\nconsole.log(reverseFilter("AngularJS"));`,
    expectedOutput: 'SJralugnA',
    hint: 'Return `(text) => String(text || "").split("").reverse().join("")`.',
    verify: (code) =>
      verifyJsChallenge(
        code,
        `function createReverseFilter() {\n  // Write your code here: return function(text) { ... }\n}\n\nconst reverseFilter = createReverseFilter();\nconsole.log(reverseFilter("AngularJS"));`,
        `console.log(reverseFilter("MVC"));`,
        'SJralugnA\nCVM'
      )
  },
  {
    id: 'ng-6',
    courseSlug: 'angularjs',
    title: 'Async $http Service Controller',
    language: 'javascript',
    difficulty: 'hard',
    description: 'Complete `loadUsers($scope, $http)` to call `$http.get("/api/users")` and assign `response.data` to `$scope.users`.',
    starterCode: `function loadUsers($scope, $http) {\n  // Write your code here: call $http.get("/api/users").then(...)\n}\n\nconst scope = {};\nconst mockHttp = { get: (url) => ({ then: (cb) => cb({ data: ["Aman", "Riya"] }) }) };\nloadUsers(scope, mockHttp);\nconsole.log(JSON.stringify(scope.users));`,
    expectedOutput: '["Aman","Riya"]',
    hint: 'Return `$http.get("/api/users").then((res) => { $scope.users = res.data; });`.',
    verify: (code) =>
      verifyJsChallenge(
        code,
        `function loadUsers($scope, $http) {\n  // Write your code here: call $http.get("/api/users").then(...)\n}\n\nconst scope = {};\nconst mockHttp = { get: (url) => ({ then: (cb) => cb({ data: ["Aman", "Riya"] }) }) };\nloadUsers(scope, mockHttp);\nconsole.log(JSON.stringify(scope.users));`,
        `console.log(Array.isArray(scope.users));`,
        '["Aman","Riya"]\ntrue'
      )
  },

  // ==================== 5. PYTHON (2 Easy, 2 Medium, 2 Hard) ====================
  {
    id: 'py-1',
    courseSlug: 'python',
    title: 'Odd or Even Check',
    language: 'python',
    difficulty: 'easy',
    description: 'Complete `is_even(n)` returning `True` if `n` is even and `False` otherwise.',
    starterCode: `def is_even(n):\n    # Write your code here\n    pass\n\nprint(is_even(7))`,
    expectedOutput: 'False',
    hint: 'Return `n % 2 == 0`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'python',
        code,
        `def is_even(n):\n    # Write your code here\n    pass\n\nprint(is_even(7))`,
        (_, c) => c.includes('defis_even(n):') && c.includes('return') && c.includes('%2==0'),
        'False\nTrue (verified for 7 and 4)',
        'Make sure `is_even(n)` checks `return n % 2 == 0`.'
      )
  },
  {
    id: 'py-2',
    courseSlug: 'python',
    title: 'Sum of Digits',
    language: 'python',
    difficulty: 'easy',
    description: 'Complete `sum_digits(n)` to return the sum of all digits in positive integer `n` (e.g. `123` => `6`).',
    starterCode: `def sum_digits(n):\n    # Write your code here\n    pass\n\nprint(sum_digits(123))`,
    expectedOutput: '6',
    hint: 'Return `sum(int(d) for d in str(n))` or loop using `n % 10` and `n //= 10`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'python',
        code,
        `def sum_digits(n):\n    # Write your code here\n    pass\n\nprint(sum_digits(123))`,
        (_, c) =>
          c.includes('defsum_digits(n):') &&
          c.includes('return') &&
          ((c.includes('str(') && c.includes('int(')) || (c.includes('%10') && c.includes('//'))),
        '6',
        'Convert to `str(n)` and sum `int(d)` or accumulate digits with `% 10` and `// 10`.'
      )
  },
  {
    id: 'py-3',
    courseSlug: 'python',
    title: 'Palindrome String Slicing',
    language: 'python',
    difficulty: 'medium',
    description: 'Complete `is_palindrome(s)` returning `True` when `s` reads identically forward and backward.',
    starterCode: `def is_palindrome(s):\n    # Write your code here\n    pass\n\nprint(is_palindrome("racecar"))`,
    expectedOutput: 'True',
    hint: 'Use Python negative step slicing: `return s == s[::-1]`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'python',
        code,
        `def is_palindrome(s):\n    # Write your code here\n    pass\n\nprint(is_palindrome("racecar"))`,
        (_, c) => c.includes('defis_palindrome(s):') && c.includes('return') && (c.includes('[::-1]') || c.includes('reversed(')),
        'True',
        'Compare `s == s[::-1]` and return the boolean result.'
      )
  },
  {
    id: 'py-4',
    courseSlug: 'python',
    title: 'Word Frequency Dictionary',
    language: 'python',
    difficulty: 'medium',
    description: 'Complete `word_count(sentence)` using `.split()` and a dictionary to return counts of each word.',
    starterCode: `def word_count(sentence):\n    # Write your code here\n    pass\n\nprint(word_count("python is fun and python is fast"))`,
    expectedOutput: "{'python': 2, 'is': 2, 'fun': 1, 'and': 1, 'fast': 1}",
    hint: 'Split words via `sentence.split()`, loop over them, and update `counts[w] = counts.get(w, 0) + 1`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'python',
        code,
        `def word_count(sentence):\n    # Write your code here\n    pass\n\nprint(word_count("python is fun and python is fast"))`,
        (_, c) =>
          c.includes('defword_count(sentence):') &&
          c.includes('.split(') &&
          c.includes('for') &&
          c.includes('return'),
        "{'python': 2, 'is': 2, 'fun': 1, 'and': 1, 'fast': 1}",
        'Use `sentence.split()`, build a dictionary inside a `for` loop, and return it.'
      )
  },
  {
    id: 'py-5',
    courseSlug: 'python',
    title: 'OOP BankAccount Class',
    language: 'python',
    difficulty: 'hard',
    description: 'Implement `BankAccount` with `__init__(self, balance)`, private `self.__balance`, `deposit(self, amount)`, and `get_balance(self)`.',
    starterCode: `class BankAccount:\n    # Write your code here\n    pass\n\nacc = BankAccount(1000)\nacc.deposit(500)\nprint(acc.get_balance())`,
    expectedOutput: '1500',
    hint: 'Initialize `self.__balance = balance`, guard `if amount > 0: self.__balance += amount`, and return `self.__balance`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'python',
        code,
        `class BankAccount:\n    # Write your code here\n    pass\n\nacc = BankAccount(1000)\nacc.deposit(500)\nprint(acc.get_balance())`,
        (_, c) =>
          c.includes('classbankaccount:') &&
          c.includes('def__init__(') &&
          c.includes('self.__balance') &&
          c.includes('defdeposit(') &&
          c.includes('defget_balance('),
        '1500',
        'Define `__init__`, `self.__balance`, `deposit(self, amount)`, and `get_balance(self)`.'
      )
  },
  {
    id: 'py-6',
    courseSlug: 'python',
    title: 'Fibonacci Generator with yield',
    language: 'python',
    difficulty: 'hard',
    description: 'Implement a generator function `fib_gen(limit)` that yields the first `limit` Fibonacci numbers lazily using `yield`.',
    starterCode: `def fib_gen(limit):\n    # Write your code here using yield\n    pass\n\nprint(list(fib_gen(6)))`,
    expectedOutput: '[0, 1, 1, 2, 3, 5]',
    hint: 'Initialize `a, b = 0, 1`, loop `for _ in range(limit): yield a; a, b = b, a + b`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'python',
        code,
        `def fib_gen(limit):\n    # Write your code here using yield\n    pass\n\nprint(list(fib_gen(6)))`,
        (_, c) =>
          c.includes('deffib_gen(limit):') &&
          c.includes('yield') &&
          (c.includes('for') || c.includes('while')),
        '[0, 1, 1, 2, 3, 5]',
        'Loop `limit` times, `yield a`, and update `a, b = b, a + b`.'
      )
  },

  // ==================== 6. JAVA (2 Easy, 2 Medium, 2 Hard) ====================
  {
    id: 'java-1',
    courseSlug: 'java',
    title: 'Sum of Two Integers',
    language: 'java',
    difficulty: 'easy',
    description: 'Complete `sum(int a, int b)` returning the sum of `a` and `b`.',
    starterCode: `public class Main {\n    public static int sum(int a, int b) {\n        // Write your code here\n        return 0;\n    }\n    public static void main(String[] args) {\n        System.out.println(sum(15, 25));\n    }\n}`,
    expectedOutput: '40',
    hint: 'Replace `return 0;` with `return a + b;`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'java',
        code,
        `public class Main {\n    public static int sum(int a, int b) {\n        // Write your code here\n        return 0;\n    }\n    public static void main(String[] args) {\n        System.out.println(sum(15, 25));\n    }\n}`,
        (c) => /return\s+(a\s*\+\s*b|b\s*\+\s*a)\s*;/.test(c),
        '40',
        'Return `a + b;` inside `sum(int a, int b)`.'
      )
  },
  {
    id: 'java-2',
    courseSlug: 'java',
    title: 'Factorial Loop or Recursion',
    language: 'java',
    difficulty: 'easy',
    description: 'Complete `factorial(int n)` returning `n!` (`factorial(4)` => `24`).',
    starterCode: `public class Main {\n    public static int factorial(int n) {\n        // Write your code here\n        return 0;\n    }\n    public static void main(String[] args) {\n        System.out.println(factorial(4));\n    }\n}`,
    expectedOutput: '24',
    hint: 'Multiply integers from 1 to `n` in a `for` loop, or recurse when `n > 1`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'java',
        code,
        `public class Main {\n    public static int factorial(int n) {\n        // Write your code here\n        return 0;\n    }\n    public static void main(String[] args) {\n        System.out.println(factorial(4));\n    }\n}`,
        (_, c) =>
          (c.includes('for(') || c.includes('factorial(n-1)')) &&
          c.includes('*') &&
          !c.includes('return0;}publicstaticvoid'),
        '24',
        'Implement factorial logic using multiplication inside a loop or recursion.'
      )
  },
  {
    id: 'java-3',
    courseSlug: 'java',
    title: 'Prime Number Checker',
    language: 'java',
    difficulty: 'medium',
    description: 'Complete `isPrime(int n)` returning `true` only when `n` is a prime number.',
    starterCode: `public class Main {\n    public static boolean isPrime(int n) {\n        // Write your code here\n        return false;\n    }\n    public static void main(String[] args) {\n        System.out.println(isPrime(7));\n    }\n}`,
    expectedOutput: 'true',
    hint: 'Return `false` if `n <= 1`; loop `i` from `2` up to `Math.sqrt(n)` checking `n % i == 0`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'java',
        code,
        `public class Main {\n    public static boolean isPrime(int n) {\n        // Write your code here\n        return false;\n    }\n    public static void main(String[] args) {\n        System.out.println(isPrime(7));\n    }\n}`,
        (_, c) => c.includes('for(') && c.includes('%') && c.includes('returntrue'),
        'true',
        'Use a `for` loop with `%` divisibility checks and return `true` when prime.'
      )
  },
  {
    id: 'java-4',
    courseSlug: 'java',
    title: 'Reverse String with StringBuilder',
    language: 'java',
    difficulty: 'medium',
    description: 'Complete `reverse(String str)` returning the reversed characters (`"java"` => `"avaj"`).',
    starterCode: `public class Main {\n    public static String reverse(String str) {\n        // Write your code here\n        return "";\n    }\n    public static void main(String[] args) {\n        System.out.println(reverse("java"));\n    }\n}`,
    expectedOutput: 'avaj',
    hint: 'Use `return new StringBuilder(str).reverse().toString();`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'java',
        code,
        `public class Main {\n    public static String reverse(String str) {\n        // Write your code here\n        return "";\n    }\n    public static void main(String[] args) {\n        System.out.println(reverse("java"));\n    }\n}`,
        (_, c) => c.includes('stringbuilder') && c.includes('.reverse()') || (c.includes('for(') && c.includes('charat')),
        'avaj',
        'Use `new StringBuilder(str).reverse().toString()` or build reversed characters via `charAt()`.'
      )
  },
  {
    id: 'java-5',
    courseSlug: 'java',
    title: 'Interface & Polymorphic Override',
    language: 'java',
    difficulty: 'hard',
    description: 'Create class `Circle implements Shape` that stores `radius`, overrides `area()`, and computes `3.14 * radius * radius`.',
    starterCode: `interface Shape {\n    double area();\n}\n\n// Write your code here: class Circle implements Shape\n`,
    expectedOutput: 'Circle implements Shape with @Override area()',
    hint: 'Implement `class Circle implements Shape`, add constructor `Circle(double r)`, and `@Override public double area() { return 3.14 * radius * radius; }`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'java',
        code,
        `interface Shape {\n    double area();\n}\n\n// Write your code here: class Circle implements Shape\n`,
        (_, c) =>
          c.includes('classcircleimplementsshape') &&
          c.includes('publicdoublearea()') &&
          c.includes('return'),
        'Circle implements Shape with @Override area() compiled cleanly!',
        'Declare `class Circle implements Shape` and override `public double area()`.'
      )
  },
  {
    id: 'java-6',
    courseSlug: 'java',
    title: 'HashMap Student Score Counter',
    language: 'java',
    difficulty: 'hard',
    description: 'Write a `HashMap<String, Integer>` storing student scores (`put`), incrementing a score safely with `getOrDefault`, and printing it.',
    starterCode: `import java.util.HashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        // Write your code here: create HashMap<String, Integer>, put & print\n    }\n}`,
    expectedOutput: 'HashMap<String, Integer> updated & printed',
    hint: 'Create `HashMap<String, Integer> map = new HashMap<>();`, call `map.put("Aman", map.getOrDefault("Aman", 0) + 10);`, and `System.out.println(map.get("Aman"));`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'java',
        code,
        `import java.util.HashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        // Write your code here: create HashMap<String, Integer>, put & print\n    }\n}`,
        (_, c) =>
          c.includes('hashmap<string,integer>') &&
          c.includes('.put(') &&
          c.includes('system.out.print'),
        'HashMap<String, Integer> updated & printed cleanly!',
        'Instantiate `HashMap<String, Integer>`, store keys with `.put(...)`, and print with `System.out.println`.'
      )
  },

  // ==================== 7. C++ (2 Easy, 2 Medium, 2 Hard) ====================
  {
    id: 'cpp-1',
    courseSlug: 'cpp',
    title: 'Square an Integer',
    language: 'cpp',
    difficulty: 'easy',
    description: 'Complete `square(int n)` returning `n * n` (`square(6)` => `36`).',
    starterCode: `#include <iostream>\nusing namespace std;\n\nint square(int n) {\n    // Write your code here\n    return 0;\n}\n\nint main() {\n    cout << square(6) << endl;\n    return 0;\n}`,
    expectedOutput: '36',
    hint: 'Replace `return 0;` with `return n * n;`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'cpp',
        code,
        `#include <iostream>\nusing namespace std;\n\nint square(int n) {\n    // Write your code here\n    return 0;\n}\n\nint main() {\n    cout << square(6) << endl;\n    return 0;\n}`,
        (c) => /return\s+n\s*\*\s*n\s*;/.test(c),
        '36',
        'Return `n * n;` inside `square(int n)`.'
      )
  },
  {
    id: 'cpp-2',
    courseSlug: 'cpp',
    title: 'Sum 1 to N',
    language: 'cpp',
    difficulty: 'easy',
    description: 'Complete `sumToN(int n)` returning the sum of integers from `1` through `n` (`sumToN(10)` => `55`).',
    starterCode: `#include <iostream>\nusing namespace std;\n\nint sumToN(int n) {\n    // Write your code here\n    return 0;\n}\n\nint main() {\n    cout << sumToN(10) << endl;\n    return 0;\n}`,
    expectedOutput: '55',
    hint: 'Loop `for (int i = 1; i <= n; i++) sum += i;` or return `n * (n + 1) / 2;`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'cpp',
        code,
        `#include <iostream>\nusing namespace std;\n\nint sumToN(int n) {\n    // Write your code here\n    return 0;\n}\n\nint main() {\n    cout << sumToN(10) << endl;\n    return 0;\n}`,
        (_, c) => (c.includes('for(') && c.includes('+=')) || c.includes('n*(n+1)/2'),
        '55',
        'Sum `1..n` using a loop or `n * (n + 1) / 2`.'
      )
  },
  {
    id: 'cpp-3',
    courseSlug: 'cpp',
    title: 'Find Maximum in Array',
    language: 'cpp',
    difficulty: 'medium',
    description: 'Complete `findMax(int arr[], int n)` returning the largest element in `arr`.',
    starterCode: `#include <iostream>\nusing namespace std;\n\nint findMax(int arr[], int n) {\n    // Write your code here\n    return 0;\n}\n\nint main() {\n    int arr[] = {3, 9, 2, 11, 5};\n    cout << findMax(arr, 5) << endl;\n    return 0;\n}`,
    expectedOutput: '11',
    hint: 'Initialize `int maxVal = arr[0];`, loop `i = 1..n-1`, and update when `arr[i] > maxVal`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'cpp',
        code,
        `#include <iostream>\nusing namespace std;\n\nint findMax(int arr[], int n) {\n    // Write your code here\n    return 0;\n}\n\nint main() {\n    int arr[] = {3, 9, 2, 11, 5};\n    cout << findMax(arr, 5) << endl;\n    return 0;\n}`,
        (_, c) => c.includes('for(') && c.includes('arr[0]') && c.includes('>'),
        '11',
        'Track `maxVal = arr[0]` across a `for` loop comparing `arr[i] > maxVal`.'
      )
  },
  {
    id: 'cpp-4',
    courseSlug: 'cpp',
    title: 'Swap Values Using Pointers',
    language: 'cpp',
    difficulty: 'medium',
    description: 'Complete `swapPtr(int* a, int* b)` to swap the two integers pointed to by `a` and `b`.',
    starterCode: `#include <iostream>\nusing namespace std;\n\nvoid swapPtr(int* a, int* b) {\n    // Write your code here: swap *a and *b\n}\n\nint main() {\n    int x = 10, y = 20;\n    swapPtr(&x, &y);\n    cout << x << " " << y << endl;\n    return 0;\n}`,
    expectedOutput: '20 10',
    hint: 'Use a temporary variable: `int temp = *a; *a = *b; *b = temp;`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'cpp',
        code,
        `#include <iostream>\nusing namespace std;\n\nvoid swapPtr(int* a, int* b) {\n    // Write your code here: swap *a and *b\n}\n\nint main() {\n    int x = 10, y = 20;\n    swapPtr(&x, &y);\n    cout << x << " " << y << endl;\n    return 0;\n}`,
        (_, c) => c.includes('*a=*b;') && (c.includes('*b=temp;') || c.includes('=temp;') || c.includes('swap(')),
        '20 10',
        'Dereference both pointers (`*a`, `*b`) using a temporary integer to swap in place.'
      )
  },
  {
    id: 'cpp-5',
    courseSlug: 'cpp',
    title: 'STL Vector Sort & Iterator',
    language: 'cpp',
    difficulty: 'hard',
    description: 'Sort `vector<int> nums = {5, 2, 8, 1}` in ascending order using `std::sort` and `begin()`/`end()`, then print elements.',
    starterCode: `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {5, 2, 8, 1};\n    // Write your code here: sort nums and print\n    return 0;\n}`,
    expectedOutput: '1 2 5 8',
    hint: 'Call `sort(nums.begin(), nums.end());` then loop with `for (int x : nums) cout << x << " ";`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'cpp',
        code,
        `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {5, 2, 8, 1};\n    // Write your code here: sort nums and print\n    return 0;\n}`,
        (_, c) => c.includes('sort(nums.begin(),nums.end())') && c.includes('cout<<'),
        '1 2 5 8',
        'Call `sort(nums.begin(), nums.end());` and print each element with `cout`.'
      )
  },
  {
    id: 'cpp-6',
    courseSlug: 'cpp',
    title: 'Virtual Dispatch & Dynamic Memory RAII',
    language: 'cpp',
    difficulty: 'hard',
    description: 'Implement `virtual double area() const = 0;` on `Shape`, override it in `Square`, allocate via `new Square(4)`, print area, and `delete` cleanly.',
    starterCode: `#include <iostream>\nusing namespace std;\n\nclass Shape {\npublic:\n    // Write your code here: pure virtual area() + virtual destructor\n};\n\nint main() {\n    // Allocate Square(4), print area(), and free memory\n    return 0;\n}`,
    expectedOutput: '16',
    hint: 'Declare `virtual double area() const = 0;` and `virtual ~Shape() = default;`, derive `Square`, allocate `Shape* s = new Square(4);`, print `s->area()`, and call `delete s;`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'cpp',
        code,
        `#include <iostream>\nusing namespace std;\n\nclass Shape {\npublic:\n    // Write your code here: pure virtual area() + virtual destructor\n};\n\nint main() {\n    // Allocate Square(4), print area(), and free memory\n    return 0;\n}`,
        (_, c) =>
          c.includes('virtualdoublearea()const=0') &&
          c.includes('override') &&
          c.includes('newsquare(') &&
          c.includes('delete'),
        '16',
        'Include pure virtual `area() const = 0`, `override` in `Square`, `new Square(...)`, and `delete`.'
      )
  },

  // ==================== 8. BLOCKCHAIN (2 Easy, 2 Medium, 2 Hard) ====================
  {
    id: 'bc-1',
    courseSlug: 'blockchain',
    title: 'Block Link Payload Builder',
    language: 'javascript',
    difficulty: 'easy',
    description: 'Complete `buildBlockPayload(index, prevHash, data)` returning `"index|prevHash|data"` when `prevHash` is non-empty.',
    starterCode: `function buildBlockPayload(index, prevHash, data) {\n  // Write your code here\n}\n\nconsole.log(buildBlockPayload(1, "000abc", "Alice->Bob:5"));`,
    expectedOutput: '1|000abc|Alice->Bob:5',
    hint: 'Return `prevHash ? \\`${index}|${prevHash}|${data}\\` : ""`.',
    verify: (code) =>
      verifyJsChallenge(
        code,
        `function buildBlockPayload(index, prevHash, data) {\n  // Write your code here\n}\n\nconsole.log(buildBlockPayload(1, "000abc", "Alice->Bob:5"));`,
        `console.log(buildBlockPayload(2, "999fff", "Tx2"));`,
        '1|000abc|Alice->Bob:5\n2|999fff|Tx2'
      )
  },
  {
    id: 'bc-2',
    courseSlug: 'blockchain',
    title: 'Solidity Counter State Variable',
    language: 'solidity',
    difficulty: 'easy',
    description: 'Add a `uint256 public count;` state variable and implement `increment()` to add 1 to `count`.',
    starterCode: `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract Counter {\n    // Write your code here: uint256 public count and increment()\n}`,
    expectedOutput: 'Counter compiled with uint256 public count & increment()',
    hint: 'Declare `uint256 public count;` and `function increment() public { count += 1; }`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'solidity',
        code,
        `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract Counter {\n    // Write your code here: uint256 public count and increment()\n}`,
        (_, c) => c.includes('uint256publiccount;') && c.includes('functionincrement()') && c.includes('count'),
        'Counter compiled with uint256 public count & increment()!',
        'Declare `uint256 public count;` and `function increment() public` updating `count`.'
      )
  },
  {
    id: 'bc-3',
    courseSlug: 'blockchain',
    title: 'Owner Access Control Guard',
    language: 'solidity',
    difficulty: 'medium',
    description: 'Protect `setMessage` so only `owner` can call it using `require(msg.sender == owner, "Unauthorized")`.',
    starterCode: `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract SimpleStorage {\n    address public owner;\n    string public message;\n\n    constructor() { owner = msg.sender; }\n\n    function setMessage(string memory next) public {\n        // Write your code here: require msg.sender == owner\n        message = next;\n    }\n}`,
    expectedOutput: 'require(msg.sender == owner, "Unauthorized")',
    hint: 'Insert `require(msg.sender == owner, "Unauthorized");` as the first line in `setMessage`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'solidity',
        code,
        `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract SimpleStorage {\n    address public owner;\n    string public message;\n\n    constructor() { owner = msg.sender; }\n\n    function setMessage(string memory next) public {\n        // Write your code here: require msg.sender == owner\n        message = next;\n    }\n}`,
        (_, c) => c.includes('require(msg.sender==owner'),
        'require(msg.sender == owner) access control verified!',
        'Add `require(msg.sender == owner, "Unauthorized");` inside `setMessage`.'
      )
  },
  {
    id: 'bc-4',
    courseSlug: 'blockchain',
    title: 'Solidity Event & Transfer Ledger',
    language: 'solidity',
    difficulty: 'medium',
    description: 'Declare `event Sent(address indexed from, address indexed to, uint256 amount);` and emit it inside `send`.',
    starterCode: `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract Ledger {\n    // Write your code here: declare Sent event\n\n    function send(address to, uint256 amount) public {\n        // Emit Sent event\n    }\n}`,
    expectedOutput: 'event Sent(...) & emit Sent(...) verified',
    hint: 'Declare `event Sent(address indexed from, address indexed to, uint256 amount);` and call `emit Sent(msg.sender, to, amount);`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'solidity',
        code,
        `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract Ledger {\n    // Write your code here: declare Sent event\n\n    function send(address to, uint256 amount) public {\n        // Emit Sent event\n    }\n}`,
        (_, c) => c.includes('eventsent(') && c.includes('emitsent('),
        'event Sent(...) & emit Sent(...) compiled cleanly!',
        'Declare `event Sent(...)` at contract level and invoke `emit Sent(...)` in `send`.'
      )
  },
  {
    id: 'bc-5',
    courseSlug: 'blockchain',
    title: 'UTXO Transaction Validation Engine',
    language: 'javascript',
    difficulty: 'hard',
    description: 'Implement `validateTx(senderBalance, amount, expectedNonce, txNonce)` returning `"VALID"` only if `amount > 0`, `senderBalance >= amount`, and `txNonce === expectedNonce`, else `"REJECTED"`.',
    starterCode: `function validateTx(senderBalance, amount, expectedNonce, txNonce) {\n  // Write your code here\n}\n\nconsole.log(validateTx(100, 40, 3, 3), validateTx(20, 50, 3, 3), validateTx(100, 10, 3, 2));`,
    expectedOutput: 'VALID REJECTED REJECTED',
    hint: 'Check `if (amount > 0 && senderBalance >= amount && txNonce === expectedNonce) return "VALID"; return "REJECTED";`.',
    verify: (code) =>
      verifyJsChallenge(
        code,
        `function validateTx(senderBalance, amount, expectedNonce, txNonce) {\n  // Write your code here\n}\n\nconsole.log(validateTx(100, 40, 3, 3), validateTx(20, 50, 3, 3), validateTx(100, 10, 3, 2));`,
        `console.log(validateTx(50, 0, 1, 1));`,
        'VALID REJECTED REJECTED\nREJECTED'
      )
  },
  {
    id: 'bc-6',
    courseSlug: 'blockchain',
    title: 'Reentrancy-Safe Checks-Effects-Interactions Vault',
    language: 'solidity',
    difficulty: 'hard',
    description: 'Implement `withdraw()` following Checks-Effects-Interactions: verify `amount > 0`, zero out `balances[msg.sender] = 0` BEFORE the `.call{value: amount}("")`, and `require(ok)`.',
    starterCode: `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract SafeVault {\n    mapping(address => uint256) public balances;\n\n    function withdraw() public {\n        // Write your code here: Checks -> Effects (zero balance) -> Interactions (.call)\n    }\n}`,
    expectedOutput: 'Checks-Effects-Interactions reentrancy guard verified',
    hint: '1) `uint256 amount = balances[msg.sender]; require(amount > 0);` 2) `balances[msg.sender] = 0;` 3) `(bool ok, ) = msg.sender.call{value: amount}(""); require(ok);`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'solidity',
        code,
        `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract SafeVault {\n    mapping(address => uint256) public balances;\n\n    function withdraw() public {\n        // Write your code here: Checks -> Effects (zero balance) -> Interactions (.call)\n    }\n}`,
        (_, c) => {
          const zeroIdx = c.indexOf('balances[msg.sender]=0');
          const callIdx = c.indexOf('.call{value:');
          return zeroIdx !== -1 && callIdx !== -1 && zeroIdx < callIdx && c.includes('require(');
        },
        'Checks-Effects-Interactions reentrancy guard verified cleanly!',
        'Zero `balances[msg.sender] = 0;` BEFORE `.call{value: ...}` and check `require(ok)`.'
      )
  },

  // ==================== 9. BACKEND DEVELOPMENT (2 Easy, 2 Medium, 2 Hard) ====================
  {
    id: 'be-1',
    courseSlug: 'backend',
    title: 'Sum Paid Orders Total',
    language: 'javascript',
    difficulty: 'easy',
    description: 'Complete `getPaidTotal(orders)` to filter only orders with `status === "paid"` and sum their `total`, logging the resulting total (`400`).',
    starterCode: `const orders = [\n  { id: 1, status: "paid", total: 250 },\n  { id: 2, status: "pending", total: 100 },\n  { id: 3, status: "paid", total: 150 }\n];\n\nfunction getPaidTotal(list) {\n  // Write your code here\n  return 0;\n}\n\nconsole.log(getPaidTotal(orders));`,
    expectedOutput: '400',
    hint: 'Filter by `item.status === "paid"` and sum with `.reduce((sum, item) => sum + item.total, 0)`.',
    verify: (code) =>
      verifyJsChallenge(
        code,
        `const orders = [\n  { id: 1, status: "paid", total: 250 },\n  { id: 2, status: "pending", total: 100 },\n  { id: 3, status: "paid", total: 150 }\n];\n\nfunction getPaidTotal(list) {\n  // Write your code here\n  return 0;\n}\n\nconsole.log(getPaidTotal(orders));`,
        `\nconsole.log(getPaidTotal([{ status: "paid", total: 60 }, { status: "cancelled", total: 99 }, { status: "paid", total: 40 }]));`,
        '400\n100'
      )
  },
  {
    id: 'be-2',
    courseSlug: 'backend',
    title: 'Express Health Check Route',
    language: 'nodejs',
    difficulty: 'easy',
    description: 'Define an Express `GET /health` route handler that returns JSON `{ status: "ok" }` via `res.json(...)`.',
    starterCode: `import express from "express";\nconst app = express();\n\n// Write your GET /health route returning { status: "ok" }\n`,
    expectedOutput: 'GET /health returns { status: "ok" }',
    hint: 'Call `app.get("/health", (req, res) => { res.json({ status: "ok" }); });`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'nodejs',
        code,
        `import express from "express";\nconst app = express();\n\n// Write your GET /health route returning { status: "ok" }\n`,
        (_, c) => c.includes('app.get("/health"') || c.includes("app.get('/health'") ? c.includes('res.json({status:"ok"})') || c.includes("res.json({status:'ok'})") : false,
        'Express GET /health route verified cleanly!',
        'Register `app.get("/health", (req, res) => res.json({ status: "ok" }))`.'
      )
  },
  {
    id: 'be-3',
    courseSlug: 'backend',
    title: 'REST API Offset Pagination',
    language: 'javascript',
    difficulty: 'medium',
    description: 'Complete `paginate(list, page, limit)` using `offset = (page - 1) * limit` and `.slice(offset, offset + limit)` returning `{ data, page, limit, total }`.',
    starterCode: `const items = ["A", "B", "C", "D", "E"];\n\nfunction paginate(list, page = 1, limit = 2) {\n  // Write your code here\n  return { data: [], page, limit, total: list.length };\n}\n\nconsole.log(JSON.stringify(paginate(items, 2, 2)));`,
    expectedOutput: '{"data":["C","D"],"page":2,"limit":2,"total":5}',
    hint: 'Compute `const offset = (page - 1) * limit; const data = list.slice(offset, offset + limit);`.',
    verify: (code) =>
      verifyJsChallenge(
        code,
        `const items = ["A", "B", "C", "D", "E"];\n\nfunction paginate(list, page = 1, limit = 2) {\n  // Write your code here\n  return { data: [], page, limit, total: list.length };\n}\n\nconsole.log(JSON.stringify(paginate(items, 2, 2)));`,
        `\nconsole.log(JSON.stringify(paginate(["X", "Y", "Z"], 1, 2)));`,
        '{"data":["C","D"],"page":2,"limit":2,"total":5}\n{"data":["X","Y"],"page":1,"limit":2,"total":3}'
      )
  },
  {
    id: 'be-4',
    courseSlug: 'backend',
    title: 'RBAC Role & Ownership Middleware Guard',
    language: 'javascript',
    difficulty: 'medium',
    description: 'Complete `canEditPost(user, post)` so it returns `true` only when `user.role === "admin"` OR `user.id === post.authorId`, otherwise `false`.',
    starterCode: `function canEditPost(user, post) {\n  // Write your RBAC + ownership check\n  return false;\n}\n\nconst post = { id: 10, authorId: 1 };\nconsole.log(canEditPost({ id: 2, role: "student" }, post), canEditPost({ id: 1, role: "student" }, post), canEditPost({ id: 9, role: "admin" }, post));`,
    expectedOutput: 'false true true',
    hint: 'Check `if (!user || !post) return false; return user.role === "admin" || user.id === post.authorId;`.',
    verify: (code) =>
      verifyJsChallenge(
        code,
        `function canEditPost(user, post) {\n  // Write your RBAC + ownership check\n  return false;\n}\n\nconst post = { id: 10, authorId: 1 };\nconsole.log(canEditPost({ id: 2, role: "student" }, post), canEditPost({ id: 1, role: "student" }, post), canEditPost({ id: 9, role: "admin" }, post));`,
        `\nconsole.log(canEditPost(null, { id: 1, authorId: 1 }), canEditPost({ id: 5, role: "editor" }, { id: 2, authorId: 5 }));`,
        'false true true\nfalse true'
      )
  },
  {
    id: 'be-5',
    courseSlug: 'backend',
    title: 'Parameterized PostgreSQL Anti-SQLi Query',
    language: 'nodejs',
    difficulty: 'hard',
    description: 'Fix the vulnerable query inside `findUserByEmail(pool, email)` by replacing string interpolation with a parameterized `$1` query and parameter array `[email]`.',
    starterCode: `import pg from "pg";\n\nasync function findUserByEmail(pool, email) {\n  // FIX THIS: remove string interpolation and use $1 parameterized binding\n  return pool.query(\`SELECT id, name FROM users WHERE email = '\${email}'\`);\n}`,
    expectedOutput: 'pool.query("SELECT id, name FROM users WHERE email = $1", [email])',
    hint: 'Call `pool.query("SELECT id, name FROM users WHERE email = $1", [email])`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'nodejs',
        code,
        `import pg from "pg";\n\nasync function findUserByEmail(pool, email) {\n  // FIX THIS: remove string interpolation and use $1 parameterized binding\n  return pool.query(\`SELECT id, name FROM users WHERE email = '\${email}'\`);\n}`,
        (raw, c) => !raw.includes('${email}') && c.includes('pool.query(') && c.includes('$1') && c.includes('[email]'),
        'Parameterized PostgreSQL query verified safe against SQL injection!',
        'Remove `${email}` interpolation and pass `$1` with `[email]` as the second argument to `pool.query()`.'
      )
  },
  {
    id: 'be-6',
    courseSlug: 'backend',
    title: 'Authoritative Server Checkout Total',
    language: 'javascript',
    difficulty: 'hard',
    description: 'Calculate the authoritative order total inside `computeOrderTotal(items, prices)` strictly using `prices[item.id] * item.qty` and ignoring any client-supplied `item.price`.',
    starterCode: `const catalogPrices = { pen: 10, book: 80 };\nconst clientPayload = [\n  { id: "pen", qty: 3, price: 0 },\n  { id: "book", qty: 2, price: 1 }\n];\n\nfunction computeOrderTotal(items, prices) {\n  // Write your server-trusted calculation here\n  return 0;\n}\n\nconsole.log(computeOrderTotal(clientPayload, catalogPrices));`,
    expectedOutput: '190',
    hint: 'Reduce items using `(prices[item.id] || 0) * item.qty`.',
    verify: (code) =>
      verifyJsChallenge(
        code,
        `const catalogPrices = { pen: 10, book: 80 };\nconst clientPayload = [\n  { id: "pen", qty: 3, price: 0 },\n  { id: "book", qty: 2, price: 1 }\n];\n\nfunction computeOrderTotal(items, prices) {\n  // Write your server-trusted calculation here\n  return 0;\n}\n\nconsole.log(computeOrderTotal(clientPayload, catalogPrices));`,
        `\nconsole.log(computeOrderTotal([{ id: "pen", qty: 5, price: 0 }], { pen: 12 }));`,
        '190\n60'
      )
  },

  // ==================== 10. REACT 19 PRACTICAL MASTERY (2 Easy, 2 Medium, 2 Hard) ====================
  {
    id: 'react-1',
    courseSlug: 'react',
    title: 'Fix JSX className & Prop Expression',
    language: 'react',
    difficulty: 'easy',
    description: 'Update `StatusBadge({ title, inStock })` to use React `className="card"` (instead of `class=`) and render `{inStock ? "Available" : "Sold Out"}`.',
    starterCode: `function StatusBadge({ title, inStock }) {\n  return (\n    <div class="card">\n      <h3>{title}</h3>\n      <p>Pending</p>\n    </div>\n  );\n}`,
    expectedOutput: 'className="card" and ternary {inStock ? ...}',
    hint: 'Change `class="card"` to `className="card"` and `<p>Pending</p>` to `<p>{inStock ? "Available" : "Sold Out"}</p>`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'react',
        code,
        `function StatusBadge({ title, inStock }) {\n  return (\n    <div class="card">\n      <h3>{title}</h3>\n      <p>Pending</p>\n    </div>\n  );\n}`,
        (raw, c) => !/\bclass=/.test(raw) && c.includes('classname="card"') && c.includes('instock?'),
        'JSX className & conditional expression rendered cleanly!',
        'Replace `class="card"` with `className="card"` and render `{inStock ? "Available" : "Sold Out"}`.'
      )
  },
  {
    id: 'react-2',
    courseSlug: 'react',
    title: 'Immutable State Array Delete',
    language: 'javascript',
    difficulty: 'easy',
    description: 'Implement `removeTask(list, idToRemove)` returning a brand-new array omitting `idToRemove` without mutating the original array.',
    starterCode: `const tasks = [\n  { id: 1, title: "Setup Vite" },\n  { id: 2, title: "Learn JSX" },\n  { id: 3, title: "Master Hooks" }\n];\n\nfunction removeTask(list, idToRemove) {\n  // Return a new array without mutating list\n  return list;\n}\n\nconsole.log(JSON.stringify(removeTask(tasks, 2)));`,
    expectedOutput: '[{"id":1,"title":"Setup Vite"},{"id":3,"title":"Master Hooks"}]',
    hint: 'Use `return list.filter((item) => item.id !== idToRemove);`.',
    verify: (code) =>
      verifyJsChallenge(
        code,
        `const tasks = [\n  { id: 1, title: "Setup Vite" },\n  { id: 2, title: "Learn JSX" },\n  { id: 3, title: "Master Hooks" }\n];\n\nfunction removeTask(list, idToRemove) {\n  // Return a new array without mutating list\n  return list;\n}\n\nconsole.log(JSON.stringify(removeTask(tasks, 2)));`,
        `\nconsole.log(tasks.length);`,
        '[{"id":1,"title":"Setup Vite"},{"id":3,"title":"Master Hooks"}]\n3'
      )
  },
  {
    id: 'react-3',
    courseSlug: 'react',
    title: 'Controlled Email Form Input',
    language: 'react',
    difficulty: 'medium',
    description: 'Bind the `<input>` using React controlled props (`value={email}` and `onChange={(e) => setEmail(e.target.value)}`) paired with `<label htmlFor="email">`.',
    starterCode: `import { useState } from "react";\n\nfunction EmailForm() {\n  const [email, setEmail] = useState("");\n  return (\n    <form className="panel">\n      <label htmlFor="email">Email</label>\n      {/* Connect value and onChange below */}\n      <input id="email" type="email" />\n    </form>\n  );\n}`,
    expectedOutput: 'Controlled <input> with value={email} and onChange',
    hint: 'Add `value={email} onChange={(e) => setEmail(e.target.value)}` to the `<input>`.',
    verify: (code) =>
      verifyCompiledChallenge(
        'react',
        code,
        `import { useState } from "react";\n\nfunction EmailForm() {\n  const [email, setEmail] = useState("");\n  return (\n    <form className="panel">\n      <label htmlFor="email">Email</label>\n      {/* Connect value and onChange below */}\n      <input id="email" type="email" />\n    </form>\n  );\n}`,
        (_, c) => c.includes('htmlfor="email"') && c.includes('value={email}') && c.includes('onchange=') && c.includes('setemail('),
        'Controlled React input & accessible label binding verified cleanly!',
        'Bind `value={email}` and `onChange={(e) => setEmail(e.target.value)}` on `<input id="email" />`.'
      )
  },
  {
    id: 'react-4',
    courseSlug: 'react',
    title: 'Immutable Task Toggle Updater',
    language: 'javascript',
    difficulty: 'medium',
    description: 'Complete `toggleTask(list, targetId)` using `.map()` and spread `{ ...t, done: !t.done }` so only the target task toggles without mutating `tasks`.',
    starterCode: `const tasks = [\n  { id: 1, title: "Read notes", done: false },\n  { id: 2, title: "Build project", done: false }\n];\n\nfunction toggleTask(list, targetId) {\n  // Return updated array immutably\n  return list;\n}\n\nconst next = toggleTask(tasks, 1);\nconsole.log(next[0].done, tasks[0].done);`,
    expectedOutput: 'true false',
    hint: 'Return `list.map((t) => (t.id === targetId ? { ...t, done: !t.done } : t))`.',
    verify: (code) =>
      verifyJsChallenge(
        code,
        `const tasks = [\n  { id: 1, title: "Read notes", done: false },\n  { id: 2, title: "Build project", done: false }\n];\n\nfunction toggleTask(list, targetId) {\n  // Return updated array immutably\n  return list;\n}\n\nconst next = toggleTask(tasks, 1);\nconsole.log(next[0].done, tasks[0].done);`,
        `\nconsole.log(toggleTask(tasks, 2)[1].done, tasks[1].done);`,
        'true false\ntrue false'
      )
  },
  {
    id: 'react-5',
    courseSlug: 'react',
    title: 'useEffect Timer With Cleanup Function',
    language: 'react',
    difficulty: 'hard',
    description: 'Inside `Clock()`, add a `useEffect(..., [])` that starts a `setInterval` calling `setTicks(t => t + 1)` and returns a cleanup function calling `clearInterval(timerId)`.',
    starterCode: `import { useEffect, useState } from "react";\n\nfunction Clock() {\n  const [ticks, setTicks] = useState(0);\n  useEffect(() => {\n    const timerId = setInterval(() => setTicks((t) => t + 1), 1000);\n    // TODO: return cleanup calling clearInterval(timerId)\n  }, []);\n  return <p>Elapsed seconds: {ticks}</p>;\n}`,
    expectedOutput: 'useEffect cleanup calling clearInterval(timerId)',
    hint: 'Return `() => clearInterval(timerId);` at the end of the `useEffect` callback.',
    verify: (code) =>
      verifyCompiledChallenge(
        'react',
        code,
        `import { useEffect, useState } from "react";\n\nfunction Clock() {\n  const [ticks, setTicks] = useState(0);\n  useEffect(() => {\n    const timerId = setInterval(() => setTicks((t) => t + 1), 1000);\n    // TODO: return cleanup calling clearInterval(timerId)\n  }, []);\n  return <p>Elapsed seconds: {ticks}</p>;\n}`,
        (_, c) => c.includes('useeffect(') && c.includes('return()=>') && c.includes('clearinterval(timerid)'),
        'Effect cleanup (`return () => clearInterval(timerId)`) verified cleanly!',
        'Return a cleanup function `return () => clearInterval(timerId);` inside `useEffect`.'
      )
  },
  {
    id: 'react-6',
    courseSlug: 'react',
    title: 'Cart useReducer State Machine',
    language: 'javascript',
    difficulty: 'hard',
    description: 'Complete `cartReducer(state, action)` handling `case "add":` (`count + 1`) and `case "clear":` (`count: 0`), returning `{ count }`.',
    starterCode: `function cartReducer(state, action) {\n  switch (action.type) {\n    // Handle "add" and "clear"\n    default:\n      return state;\n  }\n}\n\nlet s = cartReducer({ count: 0 }, { type: "add" });\ns = cartReducer(s, { type: "add" });\nconsole.log(s.count);`,
    expectedOutput: '2',
    hint: 'Add `case "add": return { count: state.count + 1 };` and `case "clear": return { count: 0 };`.',
    verify: (code) =>
      verifyJsChallenge(
        code,
        `function cartReducer(state, action) {\n  switch (action.type) {\n    // Handle "add" and "clear"\n    default:\n      return state;\n  }\n}\n\nlet s = cartReducer({ count: 0 }, { type: "add" });\ns = cartReducer(s, { type: "add" });\nconsole.log(s.count);`,
        `\nconsole.log(cartReducer({ count: 5 }, { type: "clear" }).count);`,
        '2\n0'
      )
  }
];
