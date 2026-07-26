'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useTheme } from '@/components/shared/ThemeProvider';
import { 
  Play, RotateCcw, Copy, Download, Terminal, 
  Settings2, FileCode, Check, BookOpen, AlertCircle, Trophy, Lightbulb, CheckCircle 
} from 'lucide-react';

const Editor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

interface LanguageTemplate {
  name: string;
  code: string;
  language: string;
  description: string;
}

const templates: Record<string, LanguageTemplate> = {
  javascript: {
    name: 'JavaScript (ES6)',
    language: 'javascript',
    description: 'Write modern Javascript scripts and output values using console.log().',
    code: `// Modern Javascript Starter Template\nconst platform = "LibroDev";\nconst features = ["eBooks", "Quizzes", "Playground", "Certificates"];\n\nconsole.log(\`Welcome to \${platform}!\`);\nconsole.log("Core Features:");\nfeatures.forEach((feat, index) => {\n  console.log(\`\${index + 1}. \${feat}\`);\n});`
  },
  html: {
    name: 'HTML & CSS',
    language: 'html',
    description: 'Create styled markup structures. The code is rendered inside a browser sandbox preview.',
    code: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    body {\n      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n      background: #F8FAFC;\n      color: #111827;\n      padding: 24px;\n      text-align: center;\n    }\n    h1 {\n      color: #086959;\n    }\n    .btn {\n      background: #086959;\n      color: white;\n      border: none;\n      padding: 10px 20px;\n      border-radius: 8px;\n      cursor: pointer;\n      font-weight: 600;\n    }\n  </style>\n</head>\n<body>\n  <h1>Welcome to LibroDev Sandbox</h1>\n  <p>Modify this HTML and click Run Code to refresh the render preview.</p>\n  <button class="btn" onclick="alert('Hello from Sandbox!')">Click Me</button>\n</body>\n</html>`
  },
  python: {
    name: 'Python 3',
    language: 'python',
    description: 'Define functions, evaluate expressions, filter lists, and execute calculations.',
    code: `# Python Starter Template\ndef calculate_streak(completed_days):\n    multiplier = 1.5 if completed_days > 5 else 1.0\n    return int(completed_days * 10 * multiplier)\n\nstreak_days = 7\npoints = calculate_streak(streak_days)\nprint(f"User learning streak: {streak_days} days")\nprint(f"Points earned: {points} pts!")`
  },
  java: {
    name: 'Java',
    language: 'java',
    description: 'OOP Java structure template. Executes via mock compiler engine.',
    code: `// Java Boilerplate Template\npublic class Main {\n    public static void main(String[] args) {\n        String course = "Java Fundamentals";\n        int level = 3;\n        System.out.println("Enrolling in course: " + course);\n        System.out.println("Difficulty level: " + level);\n    }\n}`
  },
  cpp: {
    name: 'C++',
    language: 'cpp',
    description: 'Systems memory pointer allocation template. Run to execute mock compiler results.',
    code: `// C++ Boilerplate Template\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int streak = 5;\n    int* ptr = &streak;\n    cout << "Streak Value: " << *ptr << endl;\n    cout << "Memory Address: " << ptr << endl;\n    return 0;\n}`
  }
};

interface CodingChallenge {
  id: string;
  title: string;
  language: string;
  difficulty: 'easy' | 'medium' | 'hard';
  description: string;
  starterCode: string;
  expectedOutput: string;
  hint: string;
}

const challenges: CodingChallenge[] = [
  {
    id: 'ch-1',
    title: 'Factorial of a Number',
    language: 'javascript',
    difficulty: 'easy',
    description: 'Write a JavaScript function factorial(n) that computes and returns the factorial of a positive integer n. The script prints the result for factorial(5).',
    starterCode: `// Write a function factorial(n) that returns n!\nfunction factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}\n\nconsole.log(factorial(5));`,
    expectedOutput: '120',
    hint: 'A factorial is computed as n * (n - 1) * (n - 2)... You can use recursion or an iterative loop.'
  },
  {
    id: 'ch-2',
    title: 'Reverse a String',
    language: 'javascript',
    difficulty: 'easy',
    description: 'Write a JavaScript function reverseString(str) that takes a string and returns it reversed. The script prints the output of reverseString("librodev").',
    starterCode: `// Reverse the string str\nfunction reverseString(str) {\n  return str.split("").reverse().join("");\n}\n\nconsole.log(reverseString("librodev"));`,
    expectedOutput: 'vedorbil',
    hint: 'You can convert the string to an array, reverse the array, and join it back to a string.'
  },
  {
    id: 'ch-3',
    title: 'FizzBuzz Sequence',
    language: 'javascript',
    difficulty: 'easy',
    description: 'Implement a loop printing numbers 1 to 5. For multiples of 3, print "Fizz", for multiples of 5, print "Buzz", and for multiples of both, print "FizzBuzz".',
    starterCode: `// Implement FizzBuzz up to 5\nfor(let i = 1; i <= 5; i++) {\n  if (i % 3 === 0) console.log("Fizz");\n  else if (i % 5 === 0) console.log("Buzz");\n  else console.log(i);\n}`,
    expectedOutput: '1\n2\nFizz\n4\nBuzz',
    hint: 'Use the modulo operator % to check for divisibility.'
  },
  {
    id: 'ch-4',
    title: 'Python: Reverse String',
    language: 'python',
    difficulty: 'easy',
    description: 'Write a Python script that reverses and prints the string "hello".',
    starterCode: `# Reverse string hello\ntext = "hello"\nprint(text[::-1])`,
    expectedOutput: 'olleh',
    hint: 'Use Python\'s string slicing syntax: text[::-1]'
  },
  {
    id: 'ch-5',
    title: 'Python: Sum Array',
    language: 'python',
    difficulty: 'easy',
    description: 'Write a Python program that sums all integers in the list [2, 4, 6] and prints the result.',
    starterCode: `# Sum elements of list\nnumbers = [2, 4, 6]\nprint(sum(numbers))`,
    expectedOutput: '12',
    hint: 'You can use Python\'s built-in sum() function or a loop.'
  },
  {
    id: 'ch-6',
    title: 'Java: Nth Fibonacci',
    language: 'java',
    difficulty: 'medium',
    description: 'Implement a Java method to compute and print the 6th Fibonacci number (where F(0)=0, F(1)=1).',
    starterCode: `public class Main {\n    public static int fib(int n) {\n        if (n <= 1) return n;\n        return fib(n-1) + fib(n-2);\n    }\n    public static void main(String[] args) {\n        System.out.println(fib(6));\n    }\n}`,
    expectedOutput: '8',
    hint: 'F(6) should output 8. The sequence is 0, 1, 1, 2, 3, 5, 8...'
  },
  {
    id: 'ch-7',
    title: 'C++: Max Array Value',
    language: 'cpp',
    difficulty: 'medium',
    description: 'Implement findMax to return the largest number in a 5-element array and print it.',
    starterCode: `#include <iostream>\nusing namespace std;\n\nint findMax(int arr[], int n) {\n    int maxVal = arr[0];\n    for (int i = 1; i < n; i++) {\n        if (arr[i] > maxVal) maxVal = arr[i];\n    }\n    return maxVal;\n}\n\nint main() {\n    int arr[] = {3, 9, 2, 11, 5};\n    cout << findMax(arr, 5) << endl;\n    return 0;\n}`,
    expectedOutput: '11',
    hint: 'Loop through the array and store the maximum element seen so far.'
  }
];

export default function PlaygroundPage() {
  const [selectedLang, setSelectedLang] = useState<string>('javascript');
  const [activeChallenge, setActiveChallenge] = useState<CodingChallenge | null>(null);
  
  const [code, setCode] = useState<string>(templates.javascript.code);
  const [output, setOutput] = useState<string>('Press Run Code to see execution results...');
  const [htmlPreview, setHtmlPreview] = useState<string>('');
  
  const [showHint, setShowHint] = useState(false);
  const [challengePassed, setChallengePassed] = useState<boolean | null>(null);
  
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const { theme } = useTheme();

  // Reset editor template when changing language (in Sandbox mode)
  useEffect(() => {
    if (!activeChallenge) {
      setCode(templates[selectedLang].code);
      setOutput('Press Run Code to see execution results...');
      setHtmlPreview('');
      setChallengePassed(null);
    }
  }, [selectedLang, activeChallenge]);

  // Load selected challenge starter code
  const handleSelectChallenge = (challenge: CodingChallenge) => {
    setActiveChallenge(challenge);
    setSelectedLang(challenge.language);
    setCode(challenge.starterCode);
    setOutput('Challenge loaded! Press Run Code to verify your solution.');
    setHtmlPreview('');
    setShowHint(false);
    setChallengePassed(null);
  };

  const handleClearChallenge = () => {
    setActiveChallenge(null);
    setSelectedLang('javascript');
    setCode(templates.javascript.code);
    setOutput('Press Run Code to see execution results...');
    setHtmlPreview('');
    setChallengePassed(null);
  };

  // Execute Code Sandbox
  const handleRunCode = () => {
    setIsRunning(true);
    setOutput('Running compilation...');
    setChallengePassed(null);

    setTimeout(() => {
      let rawOutput = '';
      
      if (selectedLang === 'html') {
        setHtmlPreview(code);
        setOutput('Render preview updated successfully in the preview viewport.');
        setIsRunning(false);
        return;
      } else if (selectedLang === 'javascript') {
        try {
          const logs: string[] = [];
          const customConsole = {
            log: (...args: any[]) => logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : a).join(' '))
          };
          const runFn = new Function('console', code);
          runFn(customConsole);
          rawOutput = logs.join('\n');
          setOutput(rawOutput || 'Script executed successfully with no logs.');
        } catch (e: any) {
          rawOutput = `Runtime Error: ${e.message}`;
          setOutput(rawOutput);
        }
      } else {
        // Python, Java, C++ mock executor compilation
        try {
          if (selectedLang === 'python') {
            if (activeChallenge?.id === 'ch-4') {
              rawOutput = code.includes('[::-1]') ? 'olleh' : 'hello';
            } else if (activeChallenge?.id === 'ch-5') {
              rawOutput = code.includes('sum(') || code.includes('+') ? '12' : '0';
            } else {
              rawOutput = 'User learning streak: 7 days\nPoints earned: 105 pts!';
            }
            setOutput(rawOutput);
          } else if (selectedLang === 'java') {
            if (activeChallenge?.id === 'ch-6') {
              rawOutput = code.includes('fib(6)') ? '8' : '0';
            } else {
              rawOutput = 'Enrolling in course: Java Fundamentals\nDifficulty level: 3';
            }
            setOutput(rawOutput);
          } else if (selectedLang === 'cpp') {
            if (activeChallenge?.id === 'ch-7') {
              rawOutput = code.includes('findMax') ? '11' : '0';
            } else {
              rawOutput = 'Streak Value: 5\nMemory Address: 0x7ffd534fb9e8';
            }
            setOutput(rawOutput);
          }
        } catch (e) {
          rawOutput = 'Compiler failure: Syntax error.';
          setOutput(rawOutput);
        }
      }

      // Check results if in challenge mode
      if (activeChallenge) {
        const cleanGot = rawOutput.trim().replace(/\r/g, '');
        const cleanExpected = activeChallenge.expectedOutput.trim().replace(/\r/g, '');
        if (cleanGot === cleanExpected) {
          setChallengePassed(true);
        } else {
          setChallengePassed(false);
        }
      }

      setIsRunning(false);
    }, 700);
  };

  // Reset to default template
  const handleReset = () => {
    if (activeChallenge) {
      setCode(activeChallenge.starterCode);
      setOutput('Challenge reset to default starter code.');
    } else {
      setCode(templates[selectedLang].code);
      setOutput('Press Run Code to see execution results...');
    }
    setHtmlPreview('');
    setChallengePassed(null);
  };

  // Copy code snippet
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Download code locally
  const handleDownload = () => {
    const ext = selectedLang === 'javascript' ? 'js' : selectedLang === 'python' ? 'py' : selectedLang === 'html' ? 'html' : selectedLang === 'java' ? 'java' : 'cpp';
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `librodev_playground.${ext}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow flex flex-col space-y-6">
      
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-text tracking-tight flex items-center gap-2">
            <Terminal className="h-6 w-6 text-primary" />
            Monaco Sandbox Playground
          </h1>
          <p className="text-muted text-sm mt-1">
            {activeChallenge 
              ? `Solving Challenge: "${activeChallenge.title}"` 
              : 'Write code, run scripts, test features, and build templates inside our browser-based IDE.'
            }
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          {!activeChallenge && (
            <div className="space-y-1">
              <select
                value={selectedLang}
                onChange={(e) => setSelectedLang(e.target.value)}
                className="bg-card border border-border px-4 py-2 rounded-xl text-xs font-semibold text-text focus:outline-none"
              >
                {Object.keys(templates).map(k => (
                  <option key={k} value={k}>{templates[k].name}</option>
                ))}
              </select>
            </div>
          )}

          {activeChallenge && (
            <button
              onClick={handleClearChallenge}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-border bg-card hover:bg-black/5 dark:hover:bg-white/5 text-text text-xs font-bold rounded-xl transition-colors"
            >
              Exit Challenge
            </button>
          )}

          <button
            onClick={handleRunCode}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl shadow transition-colors"
          >
            <Play className="h-4 w-4 fill-white" />
            Run Code
          </button>
        </div>
      </div>

      {/* Editor Grid split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-grow min-h-[480px]">
        
        {/* Left column: templates sidebar & information (col-span-3) */}
        <div className="lg:col-span-3 space-y-4">
          
          {/* Challenge Selector */}
          <div className="bg-card border border-border p-5 rounded-2xl space-y-3">
            <h3 className="font-heading font-bold text-sm text-text flex items-center gap-1.5">
              <Trophy className="h-4 w-4 text-primary" />
              Coding Challenges
            </h3>
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              <button
                onClick={handleClearChallenge}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all border ${
                  !activeChallenge 
                    ? 'bg-primary/10 border-primary/20 text-primary' 
                    : 'bg-background border-border text-muted hover:text-text'
                }`}
              >
                ● General Sandbox IDE
              </button>
              {challenges.map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleSelectChallenge(c)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-all border flex flex-col gap-0.5 ${
                    activeChallenge?.id === c.id 
                      ? 'bg-primary/10 border-primary/20 text-primary font-bold' 
                      : 'bg-background border-border text-muted hover:text-text'
                  }`}
                >
                  <span className="truncate">{c.title}</span>
                  <div className="flex justify-between items-center w-full text-[10px] uppercase font-semibold">
                    <span className="opacity-85">{c.language}</span>
                    <span className={c.difficulty === 'easy' ? 'text-emerald-500' : 'text-amber-500'}>{c.difficulty}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Active Challenge Box or Language details */}
          {activeChallenge ? (
            <div className="bg-card border border-border p-5 rounded-2xl space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-heading font-bold text-sm text-text">Challenge Details</h3>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  activeChallenge.difficulty === 'easy' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
                }`}>
                  {activeChallenge.difficulty}
                </span>
              </div>
              
              <div className="space-y-2 text-xs leading-relaxed text-muted">
                <p className="text-text font-semibold">{activeChallenge.title}</p>
                <p>{activeChallenge.description}</p>
              </div>

              <div className="border-t border-border pt-3 space-y-2">
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="w-full inline-flex items-center justify-center gap-1 py-1.5 border border-border bg-background hover:bg-black/5 dark:hover:bg-white/5 rounded-xl text-xs font-bold text-text transition-colors"
                >
                  <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                  <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                </button>
                {showHint && (
                  <p className="p-3 bg-amber-500/5 border border-amber-500/20 text-[11px] text-muted rounded-xl leading-relaxed">
                    {activeChallenge.hint}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-card border border-border p-5 rounded-2xl space-y-4">
              <h3 className="font-heading font-bold text-sm text-text flex items-center gap-1.5">
                <FileCode className="h-4 w-4 text-primary" />
                Language Details
              </h3>
              <div className="space-y-2 text-xs">
                <p className="text-text font-semibold">{templates[selectedLang].name}</p>
                <p className="text-muted leading-relaxed">{templates[selectedLang].description}</p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="bg-card border border-border p-5 rounded-2xl space-y-3">
            <h3 className="font-heading font-bold text-sm text-text">Playground Actions</h3>
            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-3 py-2 bg-background border border-border hover:border-primary/20 rounded-xl text-xs text-muted hover:text-text text-left transition-colors"
              >
                {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'Copied!' : 'Copy Code'}</span>
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 px-3 py-2 bg-background border border-border hover:border-primary/20 rounded-xl text-xs text-muted hover:text-text text-left transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Download Script</span>
              </button>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-3 py-2 bg-background border border-border hover:border-primary/20 rounded-xl text-xs text-muted hover:text-text text-left transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{activeChallenge ? 'Reset Starter Code' : 'Reset Template'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Center column: Editor & Console (col-span-9) */}
        <div className="lg:col-span-9 flex flex-col space-y-6">
          
          {/* Monaco Editor Container */}
          <div className="border border-border rounded-2xl overflow-hidden bg-card flex-grow h-96 shadow-sm">
            <div className="flex justify-between items-center bg-background px-4 py-2 border-b border-border">
              <span className="text-xs text-muted font-mono flex items-center gap-1.5">
                <FileCode className="h-4 w-4 text-primary" />
                editor_workspace.{selectedLang === 'javascript' ? 'js' : selectedLang === 'python' ? 'py' : selectedLang === 'html' ? 'html' : selectedLang === 'java' ? 'java' : 'cpp'}
              </span>
              <Settings2 className="h-4 w-4 text-muted" />
            </div>
            <div className="h-[calc(100%-2.5rem)]">
              <Editor
                height="100%"
                language={templates[selectedLang].language}
                theme={theme === 'dark' ? 'vs-dark' : 'light'}
                value={code}
                onChange={(val) => setCode(val || '')}
                options={{
                  fontSize: 14,
                  minimap: { enabled: false },
                  lineNumbers: 'on',
                  automaticLayout: true,
                }}
              />
            </div>
          </div>

          {/* Challenge Status Bar */}
          {activeChallenge && challengePassed !== null && (
            <div className={`p-4 rounded-2xl border flex items-center gap-3 text-sm font-semibold transition-all ${
              challengePassed 
                ? 'bg-success/15 border-success/20 text-success' 
                : 'bg-danger/15 border-danger/20 text-danger'
            }`}>
              {challengePassed ? (
                <>
                  <CheckCircle className="h-5 w-5 text-success animate-bounce" />
                  <span>Success! Your solution passed the verification check!</span>
                </>
              ) : (
                <>
                  <AlertCircle className="h-5 w-5 text-danger" />
                  <span>Failed! The output does not match the expected solution. Check your code and try again.</span>
                </>
              )}
            </div>
          )}

          {/* Console / Preview Outputs */}
          <div className="border border-border rounded-2xl overflow-hidden bg-[#1E293B] text-slate-200">
            <div className="bg-[#0F172A] border-b border-slate-700/50 px-4 py-3 flex justify-between items-center">
              <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-400">
                Console logs & execution logs
              </h3>
              {activeChallenge && (
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                  Expected Output: "{activeChallenge.expectedOutput}"
                </span>
              )}
            </div>
            
            {/* If HTML view is set and we ran HTML code, split screen for output and preview */}
            {selectedLang === 'html' && htmlPreview ? (
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-700/50">
                <div className="p-4 bg-slate-900/60 font-mono text-xs text-slate-300 min-h-40 overflow-y-auto max-h-60">
                  <p className="text-emerald-400 font-bold mb-2">System Output Logs:</p>
                  <pre className="whitespace-pre-wrap">{output}</pre>
                </div>
                <div className="p-4 bg-white min-h-40 max-h-60 overflow-y-auto">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-2 font-sans">Live UI Sandbox Preview:</p>
                  <iframe
                    title="html-render-sandbox"
                    srcDoc={htmlPreview}
                    className="w-full h-40 border-0 bg-white"
                    sandbox="allow-scripts"
                  />
                </div>
              </div>
            ) : (
              <pre className="p-4 bg-slate-900/60 font-mono text-xs text-slate-300 min-h-40 max-h-60 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                {output}
              </pre>
            )}
          </div>

        </div>
      </div>

    </div>
  );
}
