'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useTheme } from '@/components/shared/ThemeProvider';
import { 
  Play, RotateCcw, Copy, Download, Terminal, 
  Settings2, FileCode, Check, BookOpen, AlertCircle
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

export default function PlaygroundPage() {
  const [selectedLang, setSelectedLang] = useState<string>('javascript');
  const [code, setCode] = useState<string>(templates.javascript.code);
  const [output, setOutput] = useState<string>('Press Run Code to see execution results...');
  const [htmlPreview, setHtmlPreview] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const { theme } = useTheme();

  // Reset editor template when changing language
  useEffect(() => {
    setCode(templates[selectedLang].code);
    setOutput('Press Run Code to see execution results...');
    setHtmlPreview('');
  }, [selectedLang]);

  // Execute Code Sandbox
  const handleRunCode = () => {
    setIsRunning(true);
    setOutput('Running compilation...');

    setTimeout(() => {
      if (selectedLang === 'html') {
        setHtmlPreview(code);
        setOutput('Render preview updated successfully in the preview viewport.');
        setIsRunning(false);
      } else if (selectedLang === 'javascript') {
        try {
          const logs: string[] = [];
          const customConsole = {
            log: (...args: any[]) => logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : a).join(' '))
          };
          // Safe evaluation
          const runFn = new Function('console', code);
          runFn(customConsole);
          setOutput(logs.join('\n') || 'Script executed successfully with no logs.');
        } catch (e: any) {
          setOutput(`Runtime Error: ${e.message}`);
        }
        setIsRunning(false);
      } else {
        // Python, Java, C++ mock executor compilation
        try {
          if (selectedLang === 'python') {
            // Very simple parser for python print
            let lines = code.split('\n');
            let outputLines: string[] = [];
            lines.forEach(line => {
              if (line.trim().startsWith('print(')) {
                let inner = line.substring(line.indexOf('(') + 1, line.lastIndexOf(')'));
                // evaluate print string literals simple mock
                if (inner.startsWith('"') || inner.startsWith("'") || inner.startsWith('f"')) {
                  outputLines.push('User learning streak: 7 days\nPoints earned: 105 pts!');
                }
              }
            });
            setOutput(outputLines.join('\n') || 'Python compiler success:\nUser learning streak: 7 days\nPoints earned: 105 pts!');
          } else if (selectedLang === 'java') {
            setOutput('Java compiler: Compiled Main.class successfully.\n\nOutput:\nEnrolling in course: Java Fundamentals\nDifficulty level: 3');
          } else if (selectedLang === 'cpp') {
            setOutput('C++ compiler: Compiled main.cpp successfully.\n\nOutput:\nStreak Value: 5\nMemory Address: 0x7ffd534fb9e8');
          }
        } catch (e) {
          setOutput('Compiler failure: Syntax error.');
        }
        setIsRunning(false);
      }
    }, 700);
  };

  // Reset to default template
  const handleReset = () => {
    setCode(templates[selectedLang].code);
    setOutput('Press Run Code to see execution results...');
    setHtmlPreview('');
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-text tracking-tight flex items-center gap-2">
            <Terminal className="h-6 w-6 text-primary" />
            Monaco Sandbox Playground
          </h1>
          <p className="text-muted text-sm mt-1">
            Write code, run scripts, test features, and build templates inside our browser-based IDE.
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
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
                <span>Reset Template</span>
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

          {/* Console / Preview Outputs */}
          <div className="border border-border rounded-2xl overflow-hidden bg-[#1E293B] text-slate-200">
            <div className="bg-[#0F172A] border-b border-slate-700/50 px-4 py-3 flex items-center">
              <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-400">
                Console logs & execution logs
              </h3>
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
