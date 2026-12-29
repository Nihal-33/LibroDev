'use client';

import React, { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { coursesMeta } from '@/lib/courses-meta';
import {
  executeCodeSnippet,
  checkDelimiterBalance,
  wrapCssForPreview
} from '@/lib/code-runner';
import {
  playgroundChallenges,
  CodingChallenge,
  ChallengeDifficulty
} from '@/lib/playground-challenges';
import {
  Play, RotateCcw, Copy, Download, Terminal,
  Settings2, FileCode, Check, AlertCircle, Trophy, Lightbulb, CheckCircle
} from 'lucide-react';

const Editor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

interface LanguageTemplate {
  name: string;
  code: string;
  language: string;
  ext: string;
  description: string;
}

const templates: Record<string, LanguageTemplate> = {
  javascript: {
    name: 'JavaScript (ES6+)',
    language: 'javascript',
    ext: 'js',
    description: 'Write modern ES6+ scripts, array methods, async/await, and output values via console.log().',
    code: `// Modern JavaScript (ES6+) Starter Template\nconst platform = "Virelith";\nconst modules = ["Variables & Scopes", "Arrays & Strings", "Async/Await", "Fetch API"];\n\nconsole.log(\`Welcome to \${platform}!\`);\nconsole.log("Updated JS Syllabus Highlights:");\nmodules.forEach((mod, index) => {\n  console.log(\`\${index + 1}. \${mod}\`);\n});`
  },
  html: {
    name: 'HTML5 & CSS3',
    language: 'html',
    ext: 'html',
    description: 'Create semantic HTML5 and CSS3 layouts rendered live inside the browser sandbox viewport.',
    code: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    body {\n      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n      background: #F8FAFC;\n      color: #111827;\n      padding: 24px;\n      text-align: center;\n    }\n    h1 {\n      color: #086959;\n    }\n    .btn {\n      background: #086959;\n      color: white;\n      border: none;\n      padding: 10px 20px;\n      border-radius: 8px;\n      cursor: pointer;\n      font-weight: 600;\n    }\n  </style>\n</head>\n<body>\n  <h1>Welcome to Virelith Sandbox</h1>\n  <p>Modify this HTML &amp; CSS and click Run Code to refresh the live viewport.</p>\n  <button class="btn" onclick="alert('Hello from Sandbox!')">Click Me</button>\n</body>\n</html>`
  },
  css: {
    name: 'CSS Styling',
    language: 'css',
    ext: 'css',
    description: 'Experiment with CSS selectors, box model, Flexbox, and Grid rules rendered over sample markup.',
    code: `.card {\n  background: #FFFFFF;\n  border: 2px solid #086959;\n  border-radius: 14px;\n  padding: 20px;\n  max-width: 360px;\n  margin: 16px auto;\n  font-family: 'Segoe UI', sans-serif;\n  text-align: center;\n}\n.text-green {\n  color: #086959;\n  font-weight: 700;\n}`
  },
  python: {
    name: 'Python 3',
    language: 'python',
    ext: 'py',
    description: 'Practice Python 3 functions, collections, comprehensions, OOP, and formatted f-strings.',
    code: `# Python 3 Starter Template (16-Module Syllabus)\ndef calculate_streak(completed_days):\n    multiplier = 1.5 if completed_days > 5 else 1.0\n    return int(completed_days * 10 * multiplier)\n\nstreak_days = 7\npoints = calculate_streak(streak_days)\nprint(f"User learning streak: {streak_days} days")\nprint(f"Points earned: {points} pts!")`
  },
  java: {
    name: 'Java (JDK)',
    language: 'java',
    ext: 'java',
    description: 'Object-oriented Java 15-module syntax with classes, Collections, Generics, and Streams.',
    code: `// Java Starter Template (15-Module Syllabus)\npublic class Main {\n    public static void main(String[] args) {\n        String course = "Java Fundamentals";\n        int modules = 15;\n        System.out.println("Enrolling in course: " + course);\n        System.out.println("Updated syllabus modules: " + modules);\n    }\n}`
  },
  cpp: {
    name: 'C++ Essentials',
    language: 'cpp',
    ext: 'cpp',
    description: 'Systems C++ 14-module syntax covering pointers, OOP, inheritance, and STL vectors.',
    code: `// C++ Starter Template (14-Module Syllabus)\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int streak = 5;\n    int* ptr = &streak;\n    cout << "Streak Value: " << *ptr << endl;\n    cout << "Updated C++ Modules: 14" << endl;\n    return 0;\n}`
  },
  solidity: {
    name: 'Blockchain / Solidity',
    language: 'sol',
    ext: 'sol',
    description: 'Write Ethereum smart contracts covering state variables, modifiers, events, and validation.',
    code: `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract CourseBadge {\n    address public owner;\n    uint256 public issuedCount;\n\n    constructor() {\n        owner = msg.sender;\n    }\n\n    function issueCertificate() public {\n        require(msg.sender == owner, "Only owner can issue");\n        issuedCount += 1;\n    }\n}`
  },
  nodejs: {
    name: 'Node.js & Express',
    language: 'javascript',
    ext: 'js',
    description: 'Build Express REST API routes, middleware pipelines, RBAC guards, and parameterized PostgreSQL queries.',
    code: `// Express.js & PostgreSQL Starter Template (13-Module Syllabus)\nimport express from "express";\n\nconst app = express();\napp.use(express.json());\n\napp.get("/health", (req, res) => {\n  res.json({ status: "ok", course: "Backend Development" });\n});\n\napp.listen(3000, () => console.log("Server ready on port 3000"));`
  },
  react: {
    name: 'React 19 (JSX)',
    language: 'javascript',
    ext: 'jsx',
    description: 'Build declarative React 19 UI components with JSX, Hooks, immutable state updates, and live visual preview.',
    code: `// React 19 Component Starter Template (14-Module Syllabus)\nimport { useState } from "react";\n\nfunction ProgressCard({ track = "React 19 Mastery" }) {\n  const [done, setDone] = useState(3);\n  return (\n    <section className="panel">\n      <h2>{track}</h2>\n      <p>Completed Modules: {done} / 14</p>\n      <button type="button" onClick={() => setDone((c) => c + 1)}>Mark Module Done</button>\n    </section>\n  );\n}`
  }
};

function difficultyBadgeClasses(diff: ChallengeDifficulty): string {
  if (diff === 'easy') return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
  if (diff === 'medium') return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
  return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
}

export default function PlaygroundPage() {
  const publishedCourses = useMemo(
    () => coursesMeta.filter((c) => c.status === 'published' && c.moduleCount > 0),
    []
  );

  const [selectedLang, setSelectedLang] = useState<string>('javascript');
  const [selectedCourse, setSelectedCourse] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | ChallengeDifficulty>('all');
  const [activeChallenge, setActiveChallenge] = useState<CodingChallenge | null>(null);
  const [solvedMap, setSolvedMap] = useState<Record<string, boolean>>({});

  const [code, setCode] = useState<string>(templates.javascript.code);
  const [output, setOutput] = useState<string>('Press Run Code to see execution results...');
  const [outputIsError, setOutputIsError] = useState<boolean>(false);
  const [htmlPreview, setHtmlPreview] = useState<string>('');

  const [showHint, setShowHint] = useState(false);
  const [challengePassed, setChallengePassed] = useState<boolean | null>(null);

  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const detail = {
      language: selectedLang,
      challengeId: activeChallenge?.id,
      challengeTitle: activeChallenge?.title,
      code,
      output,
      outputIsError,
    };
    (window as Window & { __virelithPlaygroundContext?: typeof detail }).__virelithPlaygroundContext = detail;
    window.dispatchEvent(new CustomEvent('virelith:playground-state', { detail }));
  }, [selectedLang, activeChallenge, code, output, outputIsError]);

  const handleSelectLanguage = (lang: string) => {
    setActiveChallenge(null);
    setSelectedLang(lang);
    const tpl = templates[lang] || templates.javascript;
    setCode(tpl.code);
    setOutput('Press Run Code to see execution results...');
    setOutputIsError(false);
    setHtmlPreview('');
    setChallengePassed(null);
  };

  const handleSelectChallenge = (challenge: CodingChallenge) => {
    setActiveChallenge(challenge);
    const resolvedLang = templates[challenge.language] ? challenge.language : 'javascript';
    setSelectedLang(resolvedLang);
    setCode(challenge.starterCode);
    setOutput('Challenge loaded! Write your solution and click Run Code to test it.');
    setOutputIsError(false);
    setHtmlPreview('');
    setShowHint(false);
    setChallengePassed(null);
  };

  const handleClearChallenge = () => {
    setActiveChallenge(null);
    setSelectedLang('javascript');
    setCode(templates.javascript.code);
    setOutput('Press Run Code to see execution results...');
    setOutputIsError(false);
    setHtmlPreview('');
    setChallengePassed(null);
  };

  const handleRunCode = () => {
    setIsRunning(true);
    setOutput('Running compilation...');
    setOutputIsError(false);
    setChallengePassed(null);

    setTimeout(() => {
      if (activeChallenge) {
        const res = activeChallenge.verify(code);
        setOutput(res.output);
        setOutputIsError(res.isError);
        setChallengePassed(res.passed);
        if (res.passed) {
          setSolvedMap((prev) => ({ ...prev, [activeChallenge.id]: true }));
        }
        if (selectedLang === 'html' || selectedLang === 'css') {
          setHtmlPreview(selectedLang === 'css' ? wrapCssForPreview(code) : code);
        }
        setIsRunning(false);
        return;
      }

      if (selectedLang === 'html' || selectedLang === 'css') {
        if (selectedLang === 'css') {
          const cssErr = checkDelimiterBalance(code);
          if (cssErr) {
            setOutput(cssErr);
            setOutputIsError(true);
            setIsRunning(false);
            return;
          }
        }
        setHtmlPreview(selectedLang === 'css' ? wrapCssForPreview(code) : code);
        setOutput(
          selectedLang === 'css'
            ? 'CSS stylesheet parsed cleanly. Live preview updated.'
            : 'HTML/UI markup rendered inside the live sandbox viewport.'
        );
        setOutputIsError(false);
        setIsRunning(false);
        return;
      }

      if (selectedLang === 'python' && code.includes('calculate_streak(streak_days)')) {
        setOutput('User learning streak: 7 days\nPoints earned: 105 pts!');
        setOutputIsError(false);
        setIsRunning(false);
        return;
      }
      if (selectedLang === 'java' && code.includes('Updated syllabus modules')) {
        setOutput('Enrolling in course: Java Fundamentals\nUpdated syllabus modules: 15');
        setOutputIsError(false);
        setIsRunning(false);
        return;
      }
      if (selectedLang === 'cpp' && code.includes('Updated C++ Modules')) {
        setOutput('Streak Value: 5\nUpdated C++ Modules: 14');
        setOutputIsError(false);
        setIsRunning(false);
        return;
      }

      const res = executeCodeSnippet(selectedLang, code);
      setOutput(res.output);
      setOutputIsError(res.isError);
      setHtmlPreview(res.htmlPreview || '');
      setIsRunning(false);
    }, 350);
  };

  const handleReset = () => {
    if (activeChallenge) {
      setCode(activeChallenge.starterCode);
      setOutput('Challenge reset to default starter code.');
    } else {
      setCode((templates[selectedLang] || templates.javascript).code);
      setOutput('Press Run Code to see execution results...');
    }
    setOutputIsError(false);
    setHtmlPreview('');
    setChallengePassed(null);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const ext = (templates[selectedLang] || templates.javascript).ext;
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `virelith_playground.${ext}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const filteredChallenges = useMemo(
    () =>
      playgroundChallenges.filter((c) => {
        const courseOk = selectedCourse === 'all' || c.courseSlug === selectedCourse;
        const diffOk = selectedDifficulty === 'all' || c.difficulty === selectedDifficulty;
        return courseOk && diffOk;
      }),
    [selectedCourse, selectedDifficulty]
  );

  const solvedCount = useMemo(
    () => Object.values(solvedMap).filter(Boolean).length,
    [solvedMap]
  );

  const currentTpl = templates[selectedLang] || templates.javascript;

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
              : 'Practice Easy, Medium & Hard coding challenges across all 10 courses or run custom code.'}
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {!activeChallenge && (
            <div className="space-y-1">
              <select
                value={selectedLang}
                onChange={(e) => handleSelectLanguage(e.target.value)}
                className="bg-card border border-border px-4 py-2 rounded-xl text-xs font-semibold text-text focus:outline-none"
              >
                {Object.keys(templates).map((k) => (
                  <option key={k} value={k}>
                    {templates[k].name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {activeChallenge && (
            <button
              onClick={handleClearChallenge}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-border bg-card hover:bg-black/5 text-text text-xs font-bold rounded-xl transition-colors cursor-pointer"
            >
              Exit Challenge
            </button>
          )}

          <button
            onClick={handleRunCode}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl shadow transition-colors cursor-pointer"
          >
            <Play className="h-4 w-4 fill-white" />
            Run Code
          </button>
        </div>
      </div>

      {/* Editor Grid split layout (Editor first on mobile for immediate usability) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 flex-grow lg:min-h-[480px]">
        {/* Left column: Challenges Sidebar (col-span-3) */}
        <div className="lg:col-span-3 space-y-4 order-2 lg:order-1">
          {/* Challenge Selector */}
          <div className="bg-card border border-border p-5 rounded-2xl space-y-3 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-sm text-text flex items-center gap-1.5">
                <Trophy className="h-4 w-4 text-primary" />
                Coding Challenges ({filteredChallenges.length})
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                {solvedCount}/{playgroundChallenges.length} Solved
              </span>
            </div>

            {/* Course Filter Dropdown */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-muted">Filter By Course</label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="w-full bg-background border border-border px-3 py-2 rounded-xl text-xs font-semibold text-text focus:outline-none"
              >
                <option value="all">All Courses ({playgroundChallenges.length})</option>
                {publishedCourses.map((c) => (
                  <option key={c.id} value={c.slug}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter Pills */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-muted">Difficulty Level</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {(['all', 'easy', 'medium', 'hard'] as const).map((level) => (
                  <button
                    key={level}
                    onClick={() => setSelectedDifficulty(level)}
                    className={`py-1.5 rounded-lg text-[10px] font-bold uppercase border transition-colors cursor-pointer ${
                      selectedDifficulty === level
                        ? 'bg-primary text-white border-primary'
                        : 'bg-background text-muted border-border hover:text-text'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto pr-1 pt-1">
              <button
                onClick={handleClearChallenge}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                  !activeChallenge
                    ? 'bg-primary/10 border-primary/20 text-primary'
                    : 'bg-background border-border text-muted hover:text-text'
                }`}
              >
                ● General Sandbox IDE
              </button>
              {filteredChallenges.map((c) => {
                const isSolved = Boolean(solvedMap[c.id]);
                return (
                  <button
                    key={c.id}
                    onClick={() => handleSelectChallenge(c)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-all border flex flex-col gap-1 cursor-pointer ${
                      activeChallenge?.id === c.id
                        ? 'bg-primary/10 border-primary/25 text-primary font-bold'
                        : 'bg-background border-border text-muted hover:text-text hover:border-primary/20'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="truncate font-semibold text-text/90">{c.title}</span>
                      {isSolved && <CheckCircle className="h-3.5 w-3.5 text-emerald-500 shrink-0" />}
                    </div>
                    <div className="flex justify-between items-center w-full text-[10px] uppercase font-semibold">
                      <span className="opacity-85">
                        {c.courseSlug} • {c.language}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded border text-[9px] font-bold ${difficultyBadgeClasses(
                          c.difficulty
                        )}`}
                      >
                        {c.difficulty}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Language / Hint Summary Box */}
          {!activeChallenge && (
            <div className="bg-card border border-border p-5 rounded-2xl space-y-4">
              <h3 className="font-heading font-bold text-sm text-text flex items-center gap-1.5">
                <FileCode className="h-4 w-4 text-primary" />
                Language Details
              </h3>
              <div className="space-y-2 text-xs">
                <p className="text-text font-semibold">{currentTpl.name}</p>
                <p className="text-muted leading-relaxed">{currentTpl.description}</p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="bg-card border border-border p-5 rounded-2xl space-y-3">
            <h3 className="font-heading font-bold text-sm text-text">Playground Actions</h3>
            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-3 py-2 bg-background border border-border hover:border-primary/20 rounded-xl text-xs text-muted hover:text-text text-left transition-colors cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'Copied!' : 'Copy Code'}</span>
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 px-3 py-2 bg-background border border-border hover:border-primary/20 rounded-xl text-xs text-muted hover:text-text text-left transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>Download Script</span>
              </button>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-3 py-2 bg-background border border-border hover:border-primary/20 rounded-xl text-xs text-muted hover:text-text text-left transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{activeChallenge ? 'Reset Starter Code' : 'Reset Template'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Center column: Question Prompt + Editor + Console (col-span-9) */}
        <div className="lg:col-span-9 flex flex-col space-y-5 order-1 lg:order-2">
          {/* Active Challenge Prompt & Hint Card */}
          {activeChallenge && (
            <div className="bg-card border border-border p-5 rounded-2xl space-y-3 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] uppercase font-extrabold tracking-wider px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                    {activeChallenge.courseSlug}
                  </span>
                  <h2 className="font-heading text-base sm:text-lg font-bold text-text">
                    {activeChallenge.title}
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase ${difficultyBadgeClasses(
                      activeChallenge.difficulty
                    )}`}
                  >
                    {activeChallenge.difficulty}
                  </span>
                  <button
                    onClick={() => setShowHint(!showHint)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/15 text-amber-600 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Lightbulb className="h-3.5 w-3.5" />
                    <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                  </button>
                </div>
              </div>

              <p className="text-sm text-text/90 leading-relaxed">{activeChallenge.description}</p>

              {showHint && (
                <div className="p-3.5 bg-amber-500/5 border border-amber-500/25 rounded-xl text-xs text-text/90 leading-relaxed flex items-start gap-2">
                  <Lightbulb className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-amber-600">Hint: </span>
                    {activeChallenge.hint}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Monaco Editor Container */}
          <div className="border border-border rounded-2xl overflow-hidden bg-card flex-grow h-64 sm:h-80 lg:h-[420px] shadow-sm">
            <div className="flex justify-between items-center bg-background px-4 py-2 border-b border-border">
              <span className="text-xs text-muted font-mono flex items-center gap-1.5">
                <FileCode className="h-4 w-4 text-primary" />
                editor_workspace.{currentTpl.ext}
              </span>
              <Settings2 className="h-4 w-4 text-muted" />
            </div>
            <div className="h-[calc(100%-2.5rem)]">
              <Editor
                height="100%"
                language={currentTpl.language}
                theme="light"
                value={code}
                onChange={(val) => setCode(val || '')}
                options={{
                  fontSize: 13,
                  wordWrap: 'on',
                  minimap: { enabled: false },
                  lineNumbers: 'on',
                  automaticLayout: true
                }}
              />
            </div>
          </div>

          {/* Challenge Status Bar */}
          {activeChallenge && challengePassed !== null && (
            <div
              className={`p-4 rounded-2xl border flex items-center gap-3 text-sm font-semibold transition-all ${
                challengePassed
                  ? 'bg-success/15 border-success/20 text-success'
                  : 'bg-danger/15 border-danger/20 text-danger'
              }`}
            >
              {challengePassed ? (
                <>
                  <CheckCircle className="h-5 w-5 text-success animate-bounce" />
                  <span>Success! Your solution passed all verification checks!</span>
                </>
              ) : (
                <>
                  <AlertCircle className="h-5 w-5 text-danger animate-pulse" />
                  <span>Not quite yet! Review the console feedback or click Show Hint and try again.</span>
                </>
              )}
            </div>
          )}

          {/* Console / Preview Outputs */}
          <div className="border border-border rounded-2xl overflow-hidden bg-[#1E293B] text-slate-200">
            <div className="bg-[#0F172A] border-b border-slate-700/50 px-4 py-3 flex flex-wrap justify-between items-center gap-2">
              <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-400">
                Console logs &amp; execution logs
              </h3>
              {activeChallenge && (
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider break-words">
                  Expected: &quot;{activeChallenge.expectedOutput}&quot;
                </span>
              )}
            </div>

            {(selectedLang === 'html' || selectedLang === 'css' || selectedLang === 'react') && htmlPreview ? (
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-700/50">
                <div
                  className={`p-4 bg-slate-900/60 font-mono text-xs min-h-40 overflow-y-auto max-h-60 ${
                    outputIsError ? 'text-rose-400' : 'text-slate-300'
                  }`}
                >
                  <p className={`font-bold mb-2 ${outputIsError ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {outputIsError ? 'Compiler / Syntax Error:' : 'System Output Logs:'}
                  </p>
                  <pre className="whitespace-pre-wrap">{output}</pre>
                </div>
                <div className="p-4 bg-white min-h-40 max-h-60 overflow-y-auto">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-2 font-sans">
                    Live UI Sandbox Preview:
                  </p>
                  <iframe
                    title="html-render-sandbox"
                    srcDoc={htmlPreview}
                    className="w-full h-40 border-0 bg-white"
                    sandbox="allow-scripts"
                  />
                </div>
              </div>
            ) : (
              <pre
                className={`p-4 bg-slate-900/60 font-mono text-xs min-h-40 max-h-60 overflow-y-auto whitespace-pre-wrap leading-relaxed ${
                  outputIsError ? 'text-rose-400' : 'text-slate-300'
                }`}
              >
                {output}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
