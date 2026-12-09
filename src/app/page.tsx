'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Award,
  Zap,
  ShieldCheck,
  Terminal,
  Play,
  ChevronDown,
  Layers,
  Clock,
  Sparkles,
  BookOpenCheck,
  Trophy,
  Lightbulb,
  Image as ImageIcon,
  Download
} from 'lucide-react';
import { coursesData } from '@/lib/courses-data';
import { playgroundChallenges } from '@/lib/playground-challenges';
import { executeCodeSnippet } from '@/lib/code-runner';

type HeroLangKey = 'javascript' | 'python' | 'cpp' | 'solidity';

const HERO_SNIPPETS: Record<
  HeroLangKey,
  { label: string; filename: string; code: string; badge: string }
> = {
  javascript: {
    label: 'JavaScript',
    filename: 'es6-modules.js',
    badge: 'ES6+ Live Runtime',
    code: `const tracks = ["HTML5", "CSS3", "ES6+", "Python", "C++", "Java", "Blockchain"];
const summary = {
  platform: "LibroDev",
  courses: tracks.length + 1,
  challenges: 48,
  status: "Ready to Code"
};
console.log("Welcome to " + summary.platform + "!");
console.log(JSON.stringify(summary));`
  },
  python: {
    label: 'Python 3',
    filename: 'comprehensions.py',
    badge: '16-Module Track',
    code: `topics = ["Loops", "Functions", "OOP", "Comprehensions"]
squares = [n * n for n in range(1, 5)]
print("LibroDev Python 3 Sandbox")
print(squares)`
  },
  cpp: {
    label: 'C++17',
    filename: 'pointers_stl.cpp',
    badge: '14-Module Track',
    code: `#include <iostream>
using namespace std;

int main() {
    int score = 95;
    cout << "LibroDev C++ Compiler Ready!" << endl;
    cout << "Benchmark Score: " << score << endl;
    return 0;
}`
  },
  solidity: {
    label: 'Solidity',
    filename: 'SmartVault.sol',
    badge: 'Blockchain & Web3',
    code: `pragma solidity ^0.8.20;

contract CertificateRegistry {
    string public platform = "LibroDev Web3";
    uint256 public verifiedCount = 48;
}`
  }
};

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [heroLang, setHeroLang] = useState<HeroLangKey>('javascript');
  const [codeSnippet, setCodeSnippet] = useState<string>(HERO_SNIPPETS.javascript.code);
  const [consoleOutput, setConsoleOutput] = useState<string>(
    'Click "Run Code" to test JavaScript, Python, C++, or Solidity live...'
  );
  const [outputError, setOutputError] = useState<boolean>(false);

  const publishedCourses = useMemo(
    () => coursesData.filter((course) => course.status === 'published'),
    []
  );
  const upcomingCourses = useMemo(
    () => coursesData.filter((course) => course.status === 'coming-soon'),
    []
  );

  const totalModules = useMemo(
    () => publishedCourses.reduce((acc, course) => acc + course.modules.length, 0),
    [publishedCourses]
  );

  const challengesPerCourse = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const challenge of playgroundChallenges) {
      counts[challenge.courseSlug] = (counts[challenge.courseSlug] || 0) + 1;
    }
    return counts;
  }, []);

  const handleSelectHeroLang = (lang: HeroLangKey) => {
    setHeroLang(lang);
    setCodeSnippet(HERO_SNIPPETS[lang].code);
    setOutputError(false);
    setConsoleOutput(`Loaded ${HERO_SNIPPETS[lang].label} starter snippet. Click "Run Code".`);
  };

  const runCode = () => {
    const result = executeCodeSnippet(heroLang, codeSnippet);
    setConsoleOutput(result.output);
    setOutputError(result.isError);
  };

  const stats = [
    {
      label: `${totalModules} Interactive Modules`,
      value: `${publishedCourses.length} Courses`,
      icon: BookOpen,
      color: 'text-primary'
    },
    {
      label: 'Easy, Medium & Hard',
      value: `${playgroundChallenges.length} Challenges`,
      icon: Trophy,
      color: 'text-blue-500'
    },
    {
      label: 'HTML, CSS, JS, Py, Java, C++, Sol',
      value: '7 Runtimes',
      icon: Code2,
      color: 'text-emerald-500'
    },
    {
      label: 'QR Verified & Downloadable',
      value: 'Free PDF Certs',
      icon: Award,
      color: 'text-amber-500'
    }
  ];

  const features = [
    {
      title: 'Structured Digital eBooks',
      description:
        'Clean, Kindle-style partitioned lessons featuring clear Definition blocks, Core Concept takeaways, comparison tables, and syntax references.',
      icon: BookOpenCheck
    },
    {
      title: 'Dedicated Module Diagrams',
      description:
        'Master complex topics visually with custom SVG architecture diagrams across Blockchain, Python, C++, Java, JavaScript, HTML, CSS, and AngularJS.',
      icon: ImageIcon
    },
    {
      title: '48 Tiered Coding Challenges',
      description:
        'Practice 6 challenges per course graded across Easy, Medium, and Hard difficulty with instant Show Hint toggles and automated verification.',
      icon: Lightbulb
    },
    {
      title: 'Multi-Language Monaco IDE',
      description:
        'Powered by the VS Code editor engine. Execute JavaScript (ES6+), live HTML/CSS previews, Python 3, Java, C++, and Solidity in your browser.',
      icon: Terminal
    },
    {
      title: 'Topic Quizzes & Final Exams',
      description:
        'Reinforce every chapter with instant MCQ feedback and test complete mastery with 50-question certification exams.',
      icon: Zap
    },
    {
      title: '1-Click PDF Certificates',
      description:
        'Pass any course exam with 70% or higher to unlock a downloadable PDF certificate backed by cryptographic verification IDs.',
      icon: Download
    }
  ];

  const faqItems = [
    {
      question: 'Which programming courses are currently live on LibroDev?',
      answer:
        'All 8 core courses are published and free to read: Introduction to HTML (14 modules), Styling Webpages with CSS (15 modules), Modern JavaScript ES6+ (12 modules), AngularJS Foundations (17 modules), Python Programming (16 modules), Java Fundamentals (15 modules), C++ Essentials (14 modules), and Blockchain Technology (14 modules).'
    },
    {
      question: 'How do the 48 Coding Challenges and Hints work?',
      answer:
        'Each of the 8 published courses includes 6 dedicated challenges in the Coding Playground—2 Easy, 2 Medium, and 2 Hard. You can filter by course or difficulty, open the Show Hint box when stuck, write your solution in the Monaco editor, and click Run Code for immediate pass/fail feedback.'
    },
    {
      question: 'Can I download my course certificate as a PDF?',
      answer:
        'Yes. Once you complete a course and pass its exam with at least 70%, you can generate and download a formatted PDF certificate directly to your device, or use Print / Save along with a public verification link.'
    },
    {
      question: 'Do I need to install Python, Java, C++, or Solidity locally?',
      answer:
        'No local setup is required. Both inline lesson editors and the full Playground execute JavaScript, live HTML/CSS previews, Python, Java, C++, and Solidity contracts right inside your browser.'
    }
  ];

  const getDifficultyBadgeStyle = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
      case 'intermediate':
        return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
      case 'advanced':
        return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20';
      default:
        return 'bg-primary/10 text-primary border-primary/20';
    }
  };

  return (
    <div className="overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 bg-gradient-to-b from-background via-background to-card">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {publishedCourses.length} Courses · {totalModules} Modules ·{' '}
                  {playgroundChallenges.length} Challenges
                </span>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-text leading-[1.08]">
                Master Code with <span className="text-primary">Interactive Digital Books</span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-muted font-normal max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Structured module-by-module eBooks with dedicated visual diagrams, a 7-runtime browser compiler, 48 Easy/Medium/Hard challenges with hints, and downloadable PDF certificates.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-2.5 text-xs font-medium text-muted">
                <span className="px-3 py-1 rounded-full bg-card border border-border">
                  Blockchain &amp; Solidity
                </span>
                <span className="px-3 py-1 rounded-full bg-card border border-border">
                  Python 3 (16 Modules)
                </span>
                <span className="px-3 py-1 rounded-full bg-card border border-border">
                  Java &amp; C++
                </span>
                <span className="px-3 py-1 rounded-full bg-card border border-border">
                  HTML, CSS, JS &amp; AngularJS
                </span>
              </div>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-transparent text-base font-semibold rounded-xl text-white bg-primary hover:bg-primary-hover shadow-lg hover:shadow-xl transition-all gap-2"
                >
                  Explore All {publishedCourses.length} Courses
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  href="/playground"
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-border text-base font-semibold rounded-xl text-text bg-card hover:bg-black/5 dark:hover:bg-white/5 transition-colors gap-2"
                >
                  <Code2 className="h-5 w-5 text-primary" />
                  Solve {playgroundChallenges.length} Challenges
                </Link>
              </div>
            </div>

            {/* Right Interactive Multi-Language Mockup */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-lg lg:max-w-none rounded-2xl border border-border shadow-2xl overflow-hidden bg-[#1E293B] text-slate-200">
                {/* Terminal Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#0F172A] border-b border-slate-700/50">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-danger block" />
                    <span className="w-3 h-3 rounded-full bg-warning block" />
                    <span className="w-3 h-3 rounded-full bg-success block" />
                    <span className="ml-2 text-xs text-slate-400 font-mono hidden sm:inline">
                      {HERO_SNIPPETS[heroLang].filename}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {(Object.keys(HERO_SNIPPETS) as HeroLangKey[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleSelectHeroLang(key)}
                        className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors ${
                          heroLang === key
                            ? 'bg-primary text-white'
                            : 'text-slate-400 hover:text-white hover:bg-slate-800'
                        }`}
                      >
                        {HERO_SNIPPETS[key].label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Editor Content */}
                <div className="p-4 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto min-h-[188px]">
                  <div className="flex items-center justify-between mb-2 text-[11px] text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                      Live Sandbox Preview
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-emerald-300 font-semibold">
                      {HERO_SNIPPETS[heroLang].badge}
                    </span>
                  </div>
                  <textarea
                    value={codeSnippet}
                    onChange={(e) => setCodeSnippet(e.target.value)}
                    spellCheck={false}
                    aria-label="Interactive code sample"
                    className="w-full bg-transparent text-emerald-400 outline-none resize-none font-mono focus:ring-0 border-0 p-0 overflow-y-auto"
                    rows={7}
                  />
                </div>

                {/* Console Output Bar */}
                <div className="bg-[#0F172A] p-4 border-t border-slate-700/50">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                      Console Output
                    </span>
                    <div className="flex items-center gap-3">
                      <Link
                        href="/playground"
                        className="text-xs text-emerald-400 hover:text-emerald-300 font-medium"
                      >
                        Full IDE &rarr;
                      </Link>
                      <button
                        type="button"
                        onClick={runCode}
                        className="inline-flex items-center gap-1.5 text-xs bg-primary hover:bg-primary-hover text-white px-3.5 py-1.5 rounded-lg font-bold transition-all"
                      >
                        <Play className="h-3 w-3 fill-white" />
                        Run Code
                      </button>
                    </div>
                  </div>
                  <pre
                    className={`text-xs font-mono p-3 rounded border overflow-x-auto whitespace-pre-wrap min-h-[56px] ${
                      outputError
                        ? 'text-rose-300 bg-rose-950/40 border-rose-800/60'
                        : 'text-slate-200 bg-slate-900/70 border-slate-800/80'
                    }`}
                  >
                    {consoleOutput}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="py-12 border-t border-b border-border bg-card transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center space-y-2">
                  <div className="inline-flex items-center justify-center p-3 bg-primary/5 rounded-xl mb-1">
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-text tracking-tight font-heading">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-muted font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. UPDATED COURSE CATALOG PREVIEW */}
      <section className="py-20 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <h2 className="text-xs font-bold text-primary uppercase tracking-widest">
                Updated Curriculum ({publishedCourses.length} Live Tracks)
              </h2>
              <p className="font-heading text-3xl sm:text-4xl font-extrabold text-text tracking-tight">
                Interactive Books for Modern Developers
              </p>
              <p className="text-muted text-base sm:text-lg">
                Every course combines cleanly partitioned theory, topic-dedicated visual diagrams, inline code runners, and 6 hands-on Playground challenges.
              </p>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline shrink-0"
            >
              View Full Course Catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {publishedCourses.map((course) => {
              const challengeCount = challengesPerCourse[course.slug] || 0;
              return (
                <div
                  key={course.id}
                  className="bg-card rounded-2xl border border-border hover:border-primary/40 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between p-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider rounded-full border ${getDifficultyBadgeStyle(
                          course.difficulty
                        )}`}
                      >
                        {course.difficulty}
                      </span>
                      <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
                        {challengeCount} Challenges
                      </span>
                    </div>

                    <div>
                      <h3 className="font-heading text-lg font-bold text-text leading-snug mb-2">
                        {course.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted line-clamp-3 leading-relaxed">
                        {course.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 mt-5 border-t border-border/70 space-y-4">
                    <div className="flex items-center justify-between text-xs text-muted font-medium">
                      <span className="inline-flex items-center gap-1.5">
                        <Layers className="h-3.5 w-3.5 text-primary" />
                        {course.modules.length} Modules
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-primary" />
                        {course.estimatedHours} hrs
                      </span>
                    </div>

                    <Link
                      href={`/courses/${course.slug}`}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors"
                    >
                      Open Course eBook
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {upcomingCourses.length > 0 && (
            <div className="mt-10 p-5 rounded-2xl border border-border bg-card flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-text">Next Up on the Roadmap</p>
                  <p className="text-xs text-muted">
                    Coming soon to LibroDev alongside the 8 published books.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {upcomingCourses.map((course) => (
                  <span
                    key={course.id}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-background border border-border text-muted"
                  >
                    {course.title} &middot; Coming Soon
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. PLATFORM FEATURES */}
      <section className="py-20 md:py-24 bg-card border-t border-b border-border transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold text-primary uppercase tracking-widest">
              Built For Active Mastery
            </h2>
            <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-text tracking-tight">
              Everything upgraded for hands-on learning.
            </p>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              Cleanly formatted theory, topic-specific diagrams, multi-language browser execution, and verifiable certificates—all in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-background hover:bg-background/80 p-8 rounded-2xl border border-border hover:border-primary/30 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="h-12 w-12 bg-primary/10 group-hover:bg-primary/15 rounded-xl text-primary flex items-center justify-center transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-heading text-text font-bold text-lg">{feature.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. METHODOLOGY ROADMAP */}
      <section className="py-20 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold text-primary uppercase tracking-widest">How It Works</h2>
            <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-text tracking-tight">
              Your Roadmap to Certification
            </p>
            <p className="text-muted text-lg">
              Follow our structured curriculum workflow from reading partitioned modules to earning verified PDF credentials.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-border -translate-x-1/2 pointer-events-none" />

            <div className="space-y-12">
              {/* Step 1 */}
              <div className="relative flex flex-col md:flex-row items-start md:items-center">
                <div className="absolute left-4 md:left-1/2 h-8 w-8 rounded-full border-4 border-background bg-primary text-white flex items-center justify-center font-bold text-xs -translate-x-1/2 z-10 shadow">
                  1
                </div>
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 md:text-right">
                  <div className="bg-card p-6 rounded-xl border border-border inline-block text-left shadow-sm">
                    <h4 className="font-heading text-text font-bold text-md mb-2">
                      Read Partitioned eBooks &amp; Diagrams
                    </h4>
                    <p className="text-sm text-muted">
                      Study neatly sectioned definitions, comparison tables, code blocks, and topic-dedicated diagrams across {totalModules} modules.
                    </p>
                  </div>
                </div>
                <div className="w-full md:w-1/2" />
              </div>

              {/* Step 2 */}
              <div className="relative flex flex-col md:flex-row items-start md:items-center">
                <div className="absolute left-4 md:left-1/2 h-8 w-8 rounded-full border-4 border-background bg-primary text-white flex items-center justify-center font-bold text-xs -translate-x-1/2 z-10 shadow">
                  2
                </div>
                <div className="w-full md:w-1/2 hidden md:block" />
                <div className="w-full md:w-1/2 pl-12 md:pl-12">
                  <div className="bg-card p-6 rounded-xl border border-border inline-block shadow-sm">
                    <h4 className="font-heading text-text font-bold text-md mb-2">
                      Solve Easy, Medium &amp; Hard Challenges
                    </h4>
                    <p className="text-sm text-muted">
                      Practice {playgroundChallenges.length} curated coding challenges in the Playground with Show Hint guidance and live compiler feedback.
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative flex flex-col md:flex-row items-start md:items-center">
                <div className="absolute left-4 md:left-1/2 h-8 w-8 rounded-full border-4 border-background bg-primary text-white flex items-center justify-center font-bold text-xs -translate-x-1/2 z-10 shadow">
                  3
                </div>
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 md:text-right">
                  <div className="bg-card p-6 rounded-xl border border-border inline-block text-left shadow-sm">
                    <h4 className="font-heading text-text font-bold text-md mb-2">
                      Pass Quizzes &amp; Build Projects
                    </h4>
                    <p className="text-sm text-muted">
                      Validate chapter mastery with interactive MCQs and apply your skills across guided course milestones.
                    </p>
                  </div>
                </div>
                <div className="w-full md:w-1/2" />
              </div>

              {/* Step 4 */}
              <div className="relative flex flex-col md:flex-row items-start md:items-center">
                <div className="absolute left-4 md:left-1/2 h-8 w-8 rounded-full border-4 border-background bg-primary text-white flex items-center justify-center font-bold text-xs -translate-x-1/2 z-10 shadow">
                  4
                </div>
                <div className="w-full md:w-1/2 hidden md:block" />
                <div className="w-full md:w-1/2 pl-12 md:pl-12">
                  <div className="bg-card p-6 rounded-xl border border-border inline-block shadow-sm">
                    <h4 className="font-heading text-text font-bold text-md mb-2">
                      Download Your PDF Certificate
                    </h4>
                    <p className="text-sm text-muted">
                      Score 70% or higher on the course exam to unlock and download a cryptographically verifiable PDF certificate in one click.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQs SECTION */}
      <section className="py-20 md:py-24 bg-card border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-xs font-bold text-primary uppercase tracking-widest">Questions</h2>
            <p className="font-heading text-3xl sm:text-4xl font-extrabold text-text tracking-tight">
              Frequently Asked Questions
            </p>
          </div>

          <div className="space-y-4">
            {faqItems.map((item, idx) => (
              <div
                key={item.question}
                className="bg-background border border-border rounded-xl overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full px-6 py-5 flex justify-between items-center text-left font-semibold text-text hover:text-primary transition-colors focus:outline-none"
                >
                  <span className="font-heading">{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-muted shrink-0 ml-4 transition-transform duration-300 ${
                      activeFaq === idx ? 'transform rotate-180 text-primary' : ''
                    }`}
                  />
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    activeFaq === idx
                      ? 'max-h-60 opacity-100 border-t border-border/50'
                      : 'max-h-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <p className="px-6 py-5 text-sm text-muted leading-relaxed">{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-hover text-white relative">
        <div className="absolute inset-0 bg-black/5" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Ready to learn, code, and get certified?
          </h2>
          <p className="text-emerald-100 text-lg md:text-xl max-w-2xl mx-auto font-light">
            Start reading any of our {publishedCourses.length} structured courses or jump straight into {playgroundChallenges.length} Easy, Medium, and Hard coding challenges.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-emerald-50 text-primary font-bold rounded-xl shadow-lg transition-all gap-2"
            >
              Sign Up For Free
              <ArrowRight className="h-5 w-5 text-primary" />
            </Link>
            <Link
              href="/playground"
              className="inline-flex items-center justify-center px-8 py-4 border border-white/30 hover:border-white/60 text-white font-bold rounded-xl hover:bg-white/10 transition-all"
            >
              Open Coding Playground
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
