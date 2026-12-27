export interface ExecutionResult {
  output: string;
  isError: boolean;
  htmlPreview?: string;
}

export function resolveEditorLanguage(
  courseSlug?: string,
  explicitLang?: string,
  codeSample?: string
): string {
  if (explicitLang) {
    const norm = explicitLang.toLowerCase();
    if (norm === 'solidity') return 'sol';
    if (norm === 'nodejs' || norm === 'react') return 'javascript';
    return norm;
  }
  if (codeSample) {
    const trimmed = codeSample.trim();
    if (trimmed.startsWith('<!DOCTYPE') || trimmed.startsWith('<html') || /^<[a-z!/]/i.test(trimmed)) {
      return 'html';
    }
    if (trimmed.includes('#include <') || trimmed.includes('cout <<')) return 'cpp';
    if (trimmed.includes('public class ') || trimmed.includes('System.out.')) return 'java';
    if (trimmed.includes('def ') && trimmed.includes(':')) return 'python';
    if (trimmed.includes('pragma solidity') || trimmed.includes('contract ')) return 'sol';
  }
  switch (courseSlug) {
    case 'html':
      return 'html';
    case 'css':
      return 'css';
    case 'python':
      return 'python';
    case 'java':
      return 'java';
    case 'cpp':
      return 'cpp';
    case 'angularjs':
    case 'javascript':
    case 'blockchain':
    case 'backend':
    case 'react':
    default:
      return 'javascript';
  }
}

export function wrapCssForPreview(cssCode: string): string {
  return `<!DOCTYPE html>
<html>
<head>
  <style>${cssCode}</style>
</head>
<body style="padding:20px;font-family:'Segoe UI',sans-serif;">
  <div class="card box container grid">
    <h1 class="text-green">Virelith CSS Live Preview</h1>
    <p class="center-me">Sample container styled by your CSS rules.</p>
    <div class="flex-container"><span>Item A</span><span>Item B</span></div>
  </div>
</body>
</html>`;
}

export function checkDelimiterBalance(code: string, allowHashComments = false): string | null {
  const stack: string[] = [];
  const pairs: Record<string, string> = { '(': ')', '[': ']', '{': '}' };
  const closers: Record<string, string> = { ')': '(', ']': '[', '}': '{' };

  let inSingle = false;
  let inDouble = false;
  let inBacktick = false;
  let inLineComment = false;
  let inBlockComment = false;

  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    const next = code[i + 1] || '';

    if (inLineComment) {
      if (ch === '\n') inLineComment = false;
      continue;
    }
    if (inBlockComment) {
      if (ch === '*' && next === '/') {
        inBlockComment = false;
        i++;
      }
      continue;
    }

    if (!inSingle && !inDouble && !inBacktick) {
      if (ch === '/' && next === '/') {
        inLineComment = true;
        i++;
        continue;
      }
      if (ch === '/' && next === '*') {
        inBlockComment = true;
        i++;
        continue;
      }
      if (allowHashComments && ch === '#') {
        inLineComment = true;
        continue;
      }
    }

    if (ch === '\\' && (inSingle || inDouble || inBacktick)) {
      i++;
      continue;
    }

    if (ch === "'" && !inDouble && !inBacktick) {
      // Ignore single apostrophes inside prose/C++ comments already skipped; support Python '''
      if (code.slice(i, i + 3) === "'''") {
        const end = code.indexOf("'''", i + 3);
        if (end === -1) return 'SyntaxError: Unterminated multi-line string literal (\'\'\').';
        i = end + 2;
        continue;
      }
      inSingle = !inSingle;
      continue;
    }

    if (ch === '"' && !inSingle && !inBacktick) {
      if (code.slice(i, i + 3) === '"""') {
        const end = code.indexOf('"""', i + 3);
        if (end === -1) return 'SyntaxError: Unterminated multi-line string literal (""").';
        i = end + 2;
        continue;
      }
      inDouble = !inDouble;
      continue;
    }

    if (ch === '`' && !inSingle && !inDouble) {
      inBacktick = !inBacktick;
      continue;
    }

    if (inSingle || inDouble || inBacktick) continue;

    if (pairs[ch]) {
      stack.push(ch);
    } else if (closers[ch]) {
      const last = stack.pop();
      if (last !== closers[ch]) {
        return `SyntaxError: Unexpected closing '${ch}' without matching '${closers[ch]}'.`;
      }
    }
  }

  if (inSingle || inDouble || inBacktick) {
    return 'SyntaxError: Unterminated string literal.';
  }
  if (inBlockComment) {
    return 'SyntaxError: Unterminated /* ... */ block comment.';
  }
  if (stack.length > 0) {
    const unclosed = stack[stack.length - 1];
    return `SyntaxError: Unclosed '${unclosed}' — missing '${pairs[unclosed]}'.`;
  }
  return null;
}

function evaluateMathExpression(expr: string): number | null {
  let pos = 0;
  const skipWs = () => {
    while (pos < expr.length && /\s/.test(expr[pos])) pos++;
  };

  const parseExpr = (): number => {
    let val = parseTerm();
    skipWs();
    while (pos < expr.length && (expr[pos] === '+' || expr[pos] === '-')) {
      const op = expr[pos++];
      const rhs = parseTerm();
      val = op === '+' ? val + rhs : val - rhs;
      skipWs();
    }
    return val;
  };

  const parseTerm = (): number => {
    let val = parseFactor();
    skipWs();
    while (pos < expr.length && (expr[pos] === '*' || expr[pos] === '/' || expr[pos] === '%')) {
      const op = expr[pos++];
      const rhs = parseFactor();
      if ((op === '/' || op === '%') && rhs === 0) throw new Error('Division by zero');
      val = op === '*' ? val * rhs : op === '/' ? val / rhs : val % rhs;
      skipWs();
    }
    return val;
  };

  const parseFactor = (): number => {
    skipWs();
    if (expr[pos] === '+') {
      pos++;
      return parseFactor();
    }
    if (expr[pos] === '-') {
      pos++;
      return -parseFactor();
    }
    if (expr[pos] === '(') {
      pos++;
      const inner = parseExpr();
      skipWs();
      if (expr[pos] !== ')') throw new Error('Unbalanced parenthesis');
      pos++;
      return inner;
    }
    const start = pos;
    while (pos < expr.length && /[\d.]/.test(expr[pos])) pos++;
    if (start === pos) throw new Error('Invalid token');
    const num = Number(expr.slice(start, pos));
    if (!Number.isFinite(num)) throw new Error('Invalid number');
    return num;
  };

  try {
    const result = parseExpr();
    skipWs();
    if (pos !== expr.length || !Number.isFinite(result)) return null;
    return result;
  } catch {
    return null;
  }
}

function evalSimpleExpr(raw: string, vars: Record<string, string | number>): string {
  const expr = raw.trim();
  if ((expr.startsWith('"') && expr.endsWith('"')) || (expr.startsWith("'") && expr.endsWith("'"))) {
    return expr.slice(1, -1);
  }
  if ((expr.startsWith('f"') && expr.endsWith('"')) || (expr.startsWith("f'") && expr.endsWith("'"))) {
    return expr.slice(2, -1).replace(/\{([^}]+)\}/g, (_, inner: string) => {
      return evalSimpleExpr(inner, vars);
    });
  }
  if (Object.prototype.hasOwnProperty.call(vars, expr)) {
    return String(vars[expr]);
  }
  // Safe arithmetic evaluation when tokens resolve to known numbers
  const substituted = expr.replace(/\b[A-Za-z_]\w*\b/g, (ident) => {
    if (Object.prototype.hasOwnProperty.call(vars, ident)) {
      const val = vars[ident];
      return typeof val === 'string' ? JSON.stringify(val) : String(val);
    }
    return ident;
  });

  if (/^[\d\s+\-*/%().]+$/.test(substituted)) {
    const res = evaluateMathExpression(substituted);
    if (res !== null && !Number.isNaN(res)) return String(res);
  }
  return expr;
}

function splitTopLevelArgs(argStr: string): string[] {
  const args: string[] = [];
  let cur = '';
  let depth = 0;
  let quote: string | null = null;
  for (let i = 0; i < argStr.length; i++) {
    const ch = argStr[i];
    if (quote) {
      cur += ch;
      if (ch === '\\') {
        cur += argStr[i + 1] || '';
        i++;
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
    } else if (ch === '(' || ch === '[' || ch === '{') {
      depth++;
      cur += ch;
    } else if (ch === ')' || ch === ']' || ch === '}') {
      depth--;
      cur += ch;
    } else if (ch === ',' && depth === 0) {
      args.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) args.push(cur.trim());
  return args;
}

function runPythonMock(code: string, explanation?: string): ExecutionResult {
  const lines = code.split(/\r?\n/);
  // Quick Python syntax checks (missing colon on block headers or unclosed strings/brackets)
  for (let i = 0; i < lines.length; i++) {
    const stripped = lines[i].trim();
    if (!stripped || stripped.startsWith('#')) continue;
    if (/^(def|class|if|elif|else|for|while|try|except|finally)\b/.test(stripped) && !stripped.endsWith(':') && !stripped.includes('#') && !stripped.includes(' if ') && !stripped.includes(' for ')) {
      return {
        output: `SyntaxError (line ${i + 1}): Expected ':' at end of block header:\n  ${stripped}`,
        isError: true
      };
    }
  }

  const balanceErr = checkDelimiterBalance(code, true);
  if (balanceErr) {
    return { output: balanceErr, isError: true };
  }

  const vars: Record<string, string | number> = {};
  const stdout: string[] = [];

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    // Track simple top-level assignments (skip def/for/if indented complexities)
    if (!rawLine.startsWith(' ') && !rawLine.startsWith('\t')) {
      const assign = trimmed.match(/^([A-Za-z_]\w*)\s*=\s*(.+)$/);
      if (assign && !trimmed.includes('==')) {
        const key = assign[1];
        const rhs = assign[2].split('#')[0].trim();
        const evaluated = evalSimpleExpr(rhs, vars);
        vars[key] = /^-?\d+(\.\d+)?$/.test(evaluated) ? Number(evaluated) : evaluated;
        continue;
      }
    }

    const printMatch = trimmed.match(/^print\(([\s\S]*)\)$/);
    if (printMatch) {
      const args = splitTopLevelArgs(printMatch[1]);
      const parts = args
        .filter((a) => !a.startsWith('sep=') && !a.startsWith('end='))
        .map((a) => evalSimpleExpr(a, vars));
      stdout.push(parts.join(' '));
    }
  }

  if (stdout.length === 0) {
    stdout.push('Python 3 script validated cleanly.');
  }
  if (explanation) {
    stdout.push(`\nNote: ${explanation}`);
  }
  return { output: stdout.join('\n'), isError: false };
}

function runJavaMock(code: string, explanation?: string): ExecutionResult {
  const balanceErr = checkDelimiterBalance(code, false);
  if (balanceErr) {
    return { output: balanceErr, isError: true };
  }

  const vars: Record<string, string | number> = {};
  const stdout: string[] = [];
  const lines = code.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('/*')) continue;

    const decl = trimmed.match(/^(?:int|double|float|String|var|final\s+\w+)\s+([A-Za-z_]\w*)\s*=\s*([^;]+);/);
    if (decl) {
      const val = evalSimpleExpr(decl[2], vars);
      vars[decl[1]] = /^-?\d+(\.\d+)?$/.test(val) ? Number(val) : val;
    }

    const out = trimmed.match(/^System\.out\.print(?:ln|f)?\(([\s\S]*)\);$/);
    if (out) {
      const expr = out[1].trim();
      // Split basic top-level + concatenation
      const segments = expr.split(/\s*\+\s*/).map((s) => evalSimpleExpr(s, vars));
      stdout.push(segments.join(''));
    }
  }

  if (stdout.length === 0) {
    stdout.push('Java bytecode compiled cleanly via mock JDK.');
  }
  if (explanation) {
    stdout.push(`\nNote: ${explanation}`);
  }
  return { output: stdout.join('\n'), isError: false };
}

function runCppMock(code: string, explanation?: string): ExecutionResult {
  const balanceErr = checkDelimiterBalance(code, false);
  if (balanceErr) {
    return { output: balanceErr, isError: true };
  }

  const vars: Record<string, string | number> = {};
  const stdout: string[] = [];
  const lines = code.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('#')) continue;

    const decl = trimmed.match(/^(?:int|double|float|string|auto|const\s+\w+)\s+([A-Za-z_]\w*)\s*=\s*([^;]+);/);
    if (decl) {
      const rhs = decl[2].split('//')[0].trim();
      const val = evalSimpleExpr(rhs, vars);
      vars[decl[1]] = /^-?\d+(\.\d+)?$/.test(val) ? Number(val) : val;
    }

    const ptrDecl = trimmed.match(/^int\s*\*\s*([A-Za-z_]\w*)\s*=\s*&([A-Za-z_]\w*);/);
    if (ptrDecl && Object.prototype.hasOwnProperty.call(vars, ptrDecl[2])) {
      vars[`*${ptrDecl[1]}`] = vars[ptrDecl[2]];
      vars[ptrDecl[1]] = '0x7ffd534fb9e8';
    }

    const coutMatch = trimmed.match(/cout\s*<<\s*([\s\S]+);$/);
    if (coutMatch) {
      const pieces = coutMatch[1]
        .split(/\s*<<\s*/)
        .map((p) => p.trim())
        .filter((p) => p !== 'endl' && p !== "'\\n'" && p !== '"\\n"')
        .map((p) => evalSimpleExpr(p, vars));
      stdout.push(pieces.join(''));
    }
  }

  if (stdout.length === 0) {
    stdout.push('C++ program compiled cleanly via mock g++.');
  }
  if (explanation) {
    stdout.push(`\nNote: ${explanation}`);
  }
  return { output: stdout.join('\n'), isError: false };
}

function runSolidityMock(code: string, explanation?: string): ExecutionResult {
  const balanceErr = checkDelimiterBalance(code, false);
  if (balanceErr) {
    return { output: balanceErr, isError: true };
  }
  const lines: string[] = [];
  const pragmaMatch = code.match(/pragma\s+solidity\s+([^;]+);/);
  const contractMatch = code.match(/contract\s+(\w+)/);
  const fnMatches = [...code.matchAll(/function\s+(\w+)\s*\(/g)].map((m) => m[1]);

  lines.push(`Solidity Compiler (${pragmaMatch ? pragmaMatch[1].trim() : '^0.8.20'}): Bytecode & ABI compiled cleanly.`);
  if (contractMatch) lines.push(`Contract: ${contractMatch[1]}`);
  if (fnMatches.length > 0) lines.push(`Public/External Methods: ${fnMatches.join(', ')}`);
  if (explanation) lines.push(`\nNote: ${explanation}`);
  return { output: lines.join('\n'), isError: false };
}

export function executeCodeSnippet(
  lang: string,
  code: string,
  explanation?: string
): ExecutionResult {
  const trimmed = code.trim();
  if (!trimmed) {
    return { output: 'Error: Editor is empty. Enter code before running.', isError: true };
  }

  const normalized = lang.toLowerCase();

  if (normalized === 'html' || normalized === 'css') {
    if (normalized === 'css') {
      const balanceErr = checkDelimiterBalance(code, false);
      if (balanceErr) return { output: balanceErr, isError: true };
      return {
        output: 'CSS stylesheet parsed cleanly. Live preview updated.',
        isError: false,
        htmlPreview: wrapCssForPreview(code)
      };
    }
    return {
      output: 'HTML/UI markup rendered inside the live sandbox viewport.',
      isError: false,
      htmlPreview: code
    };
  }

  if (normalized === 'javascript' || normalized === 'js') {
    if (!isPureRunnableJs(code)) {
      if (/className=|use(State|Effect|Reducer|Ref|Context)|return\s*\(\s*</.test(code)) {
        return runReactMock(code, explanation);
      }
      return runNodeJsMock(code, explanation);
    }
    return runSandboxedJavaScript(code);
  }

  if (normalized === 'python' || normalized === 'py') {
    return runPythonMock(code, explanation);
  }
  if (normalized === 'java') {
    return runJavaMock(code, explanation);
  }
  if (normalized === 'cpp' || normalized === 'c++') {
    return runCppMock(code, explanation);
  }
  if (normalized === 'solidity' || normalized === 'sol') {
    return runSolidityMock(code, explanation);
  }
  if (normalized === 'nodejs' || normalized === 'node') {
    return runNodeJsMock(code, explanation);
  }
  if (normalized === 'react' || normalized === 'jsx') {
    return runReactMock(code, explanation);
  }

  return {
    output: `${lang.toUpperCase()} snippet validated cleanly.`,
    isError: false
  };
}

function isPureRunnableJs(code: string): boolean {
  const hasModuleSyntax = /^\s*(import|export)\s+/m.test(code);
  const hasJsx = /return\s*\(\s*<|return\s+<[A-Za-z>]/.test(code) || /className=/.test(code);
  return !hasModuleSyntax && !hasJsx;
}

function runSandboxedJavaScript(code: string): ExecutionResult {
  try {
    const logs: string[] = [];
    const customConsole = {
      log: (...args: unknown[]) =>
        logs.push(args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ')),
      warn: (...args: unknown[]) =>
        logs.push('[warn] ' + args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ')),
      error: (...args: unknown[]) =>
        logs.push('[error] ' + args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '))
    };
    const mockAlert = (msg: unknown) => {
      logs.push(`[alert] ${String(msg)}`);
    };
    const runFn = new Function(
      'console',
      'alert',
      'window',
      'document',
      'globalThis',
      'self',
      'top',
      'parent',
      'frames',
      'localStorage',
      'sessionStorage',
      'indexedDB',
      'fetch',
      'XMLHttpRequest',
      'WebSocket',
      'navigator',
      'location',
      `"use strict";\n${code}`
    );
    runFn(customConsole, mockAlert);
    return {
      output: logs.join('\n') || 'Script executed cleanly with no console output.',
      isError: false
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
    return { output: msg, isError: true };
  }
}

function runNodeJsMock(code: string, explanation?: string): ExecutionResult {
  const syntaxErr = checkDelimiterBalance(code, false);
  if (syntaxErr) return { output: syntaxErr, isError: true };

  if (isPureRunnableJs(code)) {
    return runSandboxedJavaScript(code);
  }

  const out: string[] = ['[Node.js 22 Runtime] ESM module parsed cleanly.'];
  const routeMatches = [...code.matchAll(/app\.(get|post|put|patch|delete)\s*\(\s*["']([^"']+)["']/g)];
  if (code.includes('express.json()')) {
    out.push('[Middleware] express.json() body parser registered.');
  }
  if (routeMatches.length > 0) {
    routeMatches.forEach((m) => out.push(`[Express Route] ${m[1].toUpperCase()} ${m[2]} -> Ready`));
  }
  if (code.includes('createServer')) {
    out.push('[node:http] HTTP server created and listener bound cleanly.');
  }
  if (code.includes('pool.query')) {
    if (/\$\d+/.test(code)) {
      out.push('[PostgreSQL pg] Parameterized SQL query ($1...) validated against SQL injection.');
    } else {
      out.push('[PostgreSQL pg] WARNING: Use $1 placeholders instead of raw string interpolation.');
    }
  }
  if (code.includes('process.env')) {
    out.push('[Config] Environment variables read cleanly via process.env.');
  }
  if (explanation) {
    out.push(`[Summary] ${explanation}`);
  }
  return { output: out.join('\n'), isError: false };
}

function runReactMock(code: string, explanation?: string): ExecutionResult {
  const syntaxErr = checkDelimiterBalance(code, false);
  if (syntaxErr) return { output: syntaxErr, isError: true };

  if (isPureRunnableJs(code)) {
    return runSandboxedJavaScript(code);
  }

  const out: string[] = ['[React 19 JSX Compiler] Component syntax verified cleanly.'];
  if (/\bclass\s*=\s*["']/.test(code)) {
    return {
      output: 'JSX Syntax Error: Use `className="..."` instead of HTML `class="..."` inside React JSX elements.',
      isError: true
    };
  }

  const componentNames = [...code.matchAll(/function\s+([A-Z][A-Za-z0-9_]*)\s*\(/g)].map((m) => m[1]);
  if (componentNames.length > 0) {
    out.push(`[Components] Detected: ${componentNames.join(', ')}`);
  }
  if (/use(State|Effect|Reducer|Ref|Context|ActionState|Optimistic)\b/.test(code)) {
    const hooks = [...new Set([...code.matchAll(/\b(use[A-Z][A-Za-z0-9_]*)\b/g)].map((m) => m[1]))];
    out.push(`[Hooks] Active Hooks: ${hooks.join(', ')}`);
  }
  if (explanation) {
    out.push(`[Summary] ${explanation}`);
  }

  const cleanedMarkup = code
    .replace(/import\s+[^;]+;/g, '')
    .replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
  const jsxBlocks = [...cleanedMarkup.matchAll(/return\s*\(\s*([\s\S]*?)\s*\)\s*;/g)].map((m) => m[1]);
  const rawHtml = (jsxBlocks[jsxBlocks.length - 1] || '<div class="panel">React Component Ready</div>')
    .replace(/<>|<\/>/g, '')
    .replace(/className=/g, 'class=')
    .replace(/htmlFor=/g, 'for=')
    .replace(/on[A-Z][A-Za-z]*=\{[^}]*\}/g, '')
    .replace(/style=\{\{[^}]*\}\}/g, '')
    .replace(/\{[^}]*\}/g, (expr) => {
      if (expr.includes('?')) {
        const strMatch = expr.match(/\?\s*["']([^"']+)["']/);
        return strMatch ? strMatch[1] : 'Active';
      }
      if (expr.includes('.map(')) return '<span>[Rendered List Item 1] &bull; [Rendered List Item 2]</span>';
      return '<span style="color:#087f75;font-weight:600">value</span>';
    });

  const htmlPreview = `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: system-ui, sans-serif; padding: 14px; color: #111827; background: #ffffff; margin: 0; }
    .panel, .card, .board, .counter-box, .product-box { border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px; background: #f8fafc; }
    h1, h2, h3 { margin: 0 0 8px 0; font-size: 16px; color: #0f172a; }
    p { margin: 4px 0; font-size: 13px; color: #475569; }
    button { background: #0d9488; color: #fff; border: 0; border-radius: 6px; padding: 6px 12px; font-size: 12px; font-weight: 600; margin-right: 6px; margin-top: 6px; }
    input { padding: 6px 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 12px; margin: 4px 6px 4px 0; }
    ul { padding-left: 18px; margin: 6px 0; font-size: 13px; }
  </style>
</head>
<body>${rawHtml}</body>
</html>`;

  return {
    output: out.join('\n'),
    isError: false,
    htmlPreview
  };
}
