'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Award,
  Zap,
  Terminal,
  Play,
  ChevronDown,
  Layers,
  Cpu,
  Globe,
  Blocks,
  Sparkles,
  BookOpenCheck,
  Trophy,
  Lightbulb,
  Image as ImageIcon,
  QrCode,
  IndianRupee,
  ShieldCheck,
  CheckCircle2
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
  platform: "Virelith",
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
print("Virelith Python 3 Sandbox")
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
    cout << "Virelith C++ Compiler Ready!" << endl;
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
    string public platform = "Virelith Web3";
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

  const totalModules = useMemo(
    () => publishedCourses.reduce((acc, course) => acc + course.modules.length, 0),
    [publishedCourses]
  );

  const countTrack = (slugs: string[]) => {
    const matched = publishedCourses.filter((c) => slugs.includes(c.slug));
    const modules = matched.reduce((acc, c) => acc + c.modules.length, 0);
    return `${matched.length} ${matched.length === 1 ? 'Book' : 'Books'} · ${modules} Modules`;
  };

  const tracks = [
    {
      title: 'Frontend & Web Craft',
      subtitle: 'HTML5 · CSS3 · JavaScript ES6+ · AngularJS',
      summary:
        'Build accessible semantic interfaces, responsive layouts, reactive DOM applications, and structured MVC frontends.',
      meta: countTrack(['html', 'css', 'javascript', 'angularjs']),
      accessBadge: 'Free Track',
      icon: Globe,
      href: '/courses/javascript'
    },
    {
      title: 'Core & Systems Engineering',
      subtitle: 'Python 3 · Java Fundamentals · C++17',
      summary:
        'Master object-oriented architecture, STL & Collections, pointers, algorithms, and interview-ready problem solving.',
      meta: countTrack(['python', 'java', 'cpp']),
      accessBadge: 'Free Track',
      icon: Cpu,
      href: '/courses/python'
    },
    {
      title: 'Web3 & Blockchain Systems',
      subtitle: 'Distributed Ledgers · Solidity · Smart Contracts',
      summary:
        'Explore cryptographic hashing, consensus, token standards, Hyperledger Fabric, and smart contract security.',
      meta: countTrack(['blockchain']),
      accessBadge: '₹50 UPI Pro',
      icon: Blocks,
      href: '/courses/blockchain'
    }
  ];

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
      label: 'Live QR Scan + Signature',
      value: 'Verified Certs',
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
      title: `${playgroundChallenges.length} Tiered Coding Challenges`,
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
      title: '20-Mark Hard Final Exams',
      description:
        'Complete 100% of course modules to unlock a randomized 20-question hard MCQ examination—score 70% or higher to earn your credential.',
      icon: Zap
    },
    {
      title: 'QR-Verified Executive Certificates',
      description:
        'Claim an executive PDF certificate with Nihal’s authorized digital signature, unique Credential ID, and cross-device QR verification.',
      icon: QrCode
    }
  ];

  const faqItems = [
    {
      question: 'Which courses are free and how does Blockchain Pro access work?',
      answer:
        '7 core tracks are 100% free to read and practice: HTML, CSS, JavaScript ES6+, AngularJS, Python Programming, Java Fundamentals, and C++ Essentials. Blockchain Technology (14 modules) is our flagship Web3 specialization available for a one-time ₹50 enrollment via instant UPI QR and 12-digit UTR verification.'
    },
    {
      question: `How do the ${playgroundChallenges.length} Coding Challenges and Hints work?`,
      answer:
        'Each of the 8 published courses includes 6 dedicated challenges in the Coding Playground—2 Easy, 2 Medium, and 2 Hard. You can filter by course or difficulty, open the Show Hint box when stuck, write your solution in the Monaco editor, and click Run Code for immediate pass/fail feedback.'
    },
    {
      question: 'How do the 20-Mark Final Exam and QR-verified PDF certificates work?',
      answer:
        'Once you complete all modules in a course, you unlock a 20-question (20-mark) hard MCQ final exam. Scoring 70% or higher unlocks a clean, signed PDF certificate featuring a live QR code linked to virelith-edu.vercel.app that anyone can scan across devices to verify authenticity.'
    },
    {
      question: 'Do I need to install Python, Java, C++, or Solidity locally?',
      answer:
        'No local setup is required. Both inline lesson editors and the full Playground execute JavaScript, live HTML/CSS previews, Python, Java, C++, and Solidity contracts right inside your browser.'
    }
  ];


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
                  Virelith Institute · {publishedCourses.length} Courses · {totalModules} Modules
                </span>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-text leading-[1.08]">
                Building Knowledge. <span className="text-primary">Creating Futures.</span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-muted font-normal max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Interactive digital books with dedicated topic diagrams, a 7-runtime Monaco compiler, {playgroundChallenges.length} Easy/Medium/Hard challenges, 20-mark hard exams, and live QR-verified PDF certificates.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-2.5 text-xs font-medium text-muted">
                <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 font-semibold">
                  Blockchain &amp; Solidity · ₹50 UPI
                </span>
                <span className="px-3 py-1 rounded-full bg-card border border-border">
                  Python 3 · Free
                </span>
                <span className="px-3 py-1 rounded-full bg-card border border-border">
                  Java &amp; C++ · Free
                </span>
                <span className="px-3 py-1 rounded-full bg-card border border-border">
                  HTML, CSS, JS &amp; AngularJS · Free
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

      {/* 3. CURATED LEARNING TRACKS (PREMIUM OVERVIEW) */}
      <section className="py-20 md:py-28 bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest">
                <Layers className="h-3.5 w-3.5" />
                <span>Curated Engineering Tracks</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-text tracking-tight">
                Focused paths, zero noise.
              </h2>
              <p className="text-muted text-base sm:text-lg leading-relaxed">
                Eight structured digital books organized into three core engineering disciplines—ready inside the catalog whenever you want to dive deep.
              </p>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-border bg-card hover:border-primary/40 text-sm font-semibold text-text hover:text-primary transition-all shrink-0 shadow-sm"
            >
              Browse Full Catalog ({publishedCourses.length} Courses)
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tracks.map((track) => {
              const Icon = track.icon;
              return (
                <Link
                  key={track.title}
                  href={track.href}
                  className="group relative bg-card/80 backdrop-blur-sm rounded-2xl border border-border hover:border-primary/40 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/0 via-primary/60 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/15 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted bg-background border border-border px-3 py-1 rounded-full">
                          {track.meta}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            track.accessBadge.includes('UPI')
                              ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/30'
                              : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25'
                          }`}
                        >
                          {track.accessBadge}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-heading text-xl font-bold text-text group-hover:text-primary transition-colors">
                        {track.title}
                      </h3>
                      <p className="text-xs font-semibold text-primary/90 tracking-wide">
                        {track.subtitle}
                      </p>
                      <p className="text-sm text-muted leading-relaxed pt-1">
                        {track.summary}
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-text group-hover:text-primary transition-colors">
                    <span>Explore Track</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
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

          {/* 4B. WHAT'S NEW SPOTLIGHT: QR CERTIFICATES & BLOCKCHAIN UPI PRO */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Signed QR Certificate Card */}
            <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/5 via-background to-background p-8 flex flex-col justify-between gap-6 shadow-sm">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Executive Credentials</span>
                </div>
                <h3 className="font-heading text-2xl font-extrabold text-text">
                  Clean PDF Certificates with Live QR Verification
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  Every earned certificate carries the official Virelith crest, Nihal&apos;s authorized digital signature, a unique Credential ID, and a scannable QR link on{' '}
                  <span className="font-mono text-text font-medium">virelith-edu.vercel.app</span> that verifies across any phone or recruiter browser.
                </p>
                <ul className="space-y-2 text-xs text-muted">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>Instant 1-click landscape PDF export ready for LinkedIn &amp; resumes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>Signed cryptographic verification link works across all devices</span>
                  </li>
                </ul>
              </div>
              <div className="pt-2 flex items-center justify-between border-t border-border/60">
                <span className="text-xs font-mono text-muted">virelith-edu.vercel.app/certificates/...</span>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover transition-colors"
                >
                  Start Earning
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Blockchain UPI Pro Track Card */}
            <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-amber-500/5 via-background to-background p-8 flex flex-col justify-between gap-6 shadow-sm">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-300 text-xs font-bold uppercase tracking-wider">
                  <IndianRupee className="h-3.5 w-3.5" />
                  <span>New · Instant UPI Enrollment</span>
                </div>
                <h3 className="font-heading text-2xl font-extrabold text-text">
                  Blockchain Technology Pro Track (₹50)
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  While 7 foundational programming courses remain 100% free, our complete 14-module Blockchain &amp; Solidity curriculum unlocks lifetime access and final exam eligibility for a one-time ₹50 UPI payment.
                </p>
                <ul className="space-y-2 text-xs text-muted">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0" />
                    <span>Pay via any UPI app (GPay, PhonePe, Paytm) using QR or UPI ID</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0" />
                    <span>Submit your 12-digit UTR number for instant enrollment &amp; exam access</span>
                  </li>
                </ul>
              </div>
              <div className="pt-2 flex items-center justify-between border-t border-border/60">
                <span className="text-xs font-semibold text-text">14 Modules · 6 Challenges · Verified Cert</span>
                <Link
                  href="/courses/blockchain"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover transition-colors"
                >
                  View Blockchain Track
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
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
                      Pass Quizzes &amp; 20-Mark Hard Exam
                    </h4>
                    <p className="text-sm text-muted">
                      Complete 100% of modules to unlock the 20-question hard MCQ final exam and score 70% or higher to qualify.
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
                      Claim &amp; Verify Your Signed PDF Certificate
                    </h4>
                    <p className="text-sm text-muted">
                      Download your clean executive PDF certificate with Nihal&apos;s authorized signature and a scannable QR verification code.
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
            Ready to learn, code, and get QR-verified?
          </h2>
          <p className="text-emerald-100 text-lg md:text-xl max-w-2xl mx-auto font-light">
            Start any of our 7 free courses or unlock the Blockchain &amp; Solidity track for ₹50—then prove your skills across {playgroundChallenges.length} challenges and 20-mark final exams.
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
