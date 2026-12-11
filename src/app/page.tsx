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
import VirelithLogo from '@/components/shared/VirelithLogo';

type HeroLangKey = 'javascript' | 'python' | 'cpp' | 'solidity';
type HeroTabKey = 'certificate' | 'sandbox';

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
  challenges: ${playgroundChallenges.length},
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
    uint256 public verifiedCount = ${playgroundChallenges.length};
}`
  }
};

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [heroTab, setHeroTab] = useState<HeroTabKey>('certificate');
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
      color: 'text-[#086959] dark:text-emerald-400'
    },
    {
      label: 'Easy, Medium & Hard',
      value: `${playgroundChallenges.length} Challenges`,
      icon: Trophy,
      color: 'text-[#2D68B8] dark:text-blue-400'
    },
    {
      label: 'HTML, CSS, JS, Py, Java, C++, Sol',
      value: '7 Runtimes',
      icon: Code2,
      color: 'text-emerald-600 dark:text-emerald-400'
    },
    {
      label: 'Live QR Scan + Signature',
      value: 'Verified Certs',
      icon: Award,
      color: 'text-amber-700 dark:text-amber-400'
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
      {/* 1. CERTIFICATE-THEMED HERO SECTION */}
      <section className="relative pt-10 pb-16 sm:pt-16 sm:pb-24 bg-gradient-to-b from-[#F4FBF8] via-background to-[#ECFDF5]/60 dark:from-[#0B141D] dark:via-background dark:to-card overflow-hidden">
        {/* Flowing Mint Certificate Wave SVG - Top Right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 180"
          className="pointer-events-none absolute top-0 right-0 w-72 sm:w-[480px] h-auto opacity-85 dark:opacity-15"
        >
          <path d="M420,0 L420,170 C310,130 220,120 110,40 C70,12 30,5 0,0 Z" fill="#ECFDF5" />
          <path d="M420,0 L420,120 C340,95 260,75 180,20 C150,5 120,2 95,0 Z" fill="#D1FAE5" opacity="0.7" />
          <path d="M420,140 C310,105 210,88 120,15" fill="none" stroke="#A7F3D0" strokeWidth="1.2" />
          <path d="M420,112 C330,82 240,65 160,8" fill="none" stroke="#A7F3D0" strokeWidth="0.9" />
        </svg>

        {/* Flowing Mint Certificate Wave SVG - Bottom Left */}
        <svg
          aria-hidden="true"
          viewBox="0 0 460 190"
          className="pointer-events-none absolute bottom-0 left-0 w-72 sm:w-[460px] h-auto opacity-80 dark:opacity-15"
        >
          <path d="M0,190 L0,20 C115,65 225,80 345,155 C385,178 425,186 460,190 Z" fill="#ECFDF5" />
          <path d="M0,190 L0,68 C95,105 185,120 275,172 C305,184 335,188 365,190 Z" fill="#D1FAE5" opacity="0.7" />
          <path d="M0,45 C120,88 220,105 335,176" fill="none" stroke="#A7F3D0" strokeWidth="1.2" />
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-card border border-emerald-200 dark:border-emerald-800/50 shadow-xs text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                <VirelithLogo className="h-4 w-4" />
                <span>
                  VIRELITH · Institute of Technology &amp; Learning
                </span>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-text leading-[1.08]">
                Building Knowledge. <span className="text-[#086959] dark:text-emerald-400">Creating Futures.</span>
              </h1>

              <p className="text-sm sm:text-lg text-muted font-normal max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Earn clean, QR-verified PDF certificates signed by Virelith Institute—backed by {publishedCourses.length} structured courses, {totalModules} visual modules, {playgroundChallenges.length} tiered coding challenges, and 20-mark hard exams.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-2 text-xs font-medium text-muted">
                <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 font-semibold">
                  Blockchain &amp; Solidity · ₹50 UPI
                </span>
                <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-card border border-emerald-200 dark:border-border text-text">
                  Python 3 · Free
                </span>
                <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-card border border-emerald-200 dark:border-border text-text">
                  Java &amp; C++ · Free
                </span>
                <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-card border border-emerald-200 dark:border-border text-text">
                  HTML, CSS, JS &amp; AngularJS · Free
                </span>
              </div>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3.5 pt-1">
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-transparent text-sm sm:text-base font-semibold rounded-xl text-white bg-[#086959] hover:bg-[#0A7C69] shadow-lg hover:shadow-xl transition-all gap-2"
                >
                  Explore All {publishedCourses.length} Courses
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  href="/playground"
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-emerald-200 dark:border-border text-sm sm:text-base font-semibold rounded-xl text-text bg-white/90 dark:bg-card hover:bg-emerald-50/70 dark:hover:bg-white/5 transition-colors gap-2 shadow-xs"
                >
                  <Code2 className="h-5 w-5 text-[#086959] dark:text-emerald-400" />
                  Solve {playgroundChallenges.length} Challenges
                </Link>
              </div>
            </div>

            {/* Right Interactive Certificate Theme & Live Sandbox Switcher */}
            <div className="lg:col-span-6 space-y-3">
              {/* Switcher Tabs */}
              <div className="flex justify-center lg:justify-end">
                <div className="inline-flex p-1 rounded-full bg-white/90 dark:bg-card border border-emerald-200 dark:border-border shadow-xs gap-1">
                  <button
                    type="button"
                    onClick={() => setHeroTab('certificate')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all inline-flex items-center gap-1.5 cursor-pointer ${
                      heroTab === 'certificate'
                        ? 'bg-[#086959] text-white shadow-xs'
                        : 'text-muted hover:text-text'
                    }`}
                  >
                    <Award className="h-3.5 w-3.5" />
                    <span>Executive Certificate</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroTab('sandbox')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all inline-flex items-center gap-1.5 cursor-pointer ${
                      heroTab === 'sandbox'
                        ? 'bg-[#086959] text-white shadow-xs'
                        : 'text-muted hover:text-text'
                    }`}
                  >
                    <Terminal className="h-3.5 w-3.5" />
                    <span>Live Code Sandbox</span>
                  </button>
                </div>
              </div>

              {heroTab === 'certificate' ? (
                /* CERTIFICATE THEME PREVIEW CARD */
                <div className="relative mx-auto max-w-lg lg:max-w-none bg-white text-slate-900 rounded-xl border border-emerald-200 shadow-2xl p-5 sm:p-8 overflow-hidden">
                  {/* Certificate Wave SVG Top Right */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 320 140"
                    className="pointer-events-none absolute top-0 right-0 w-44 sm:w-56 h-auto opacity-90"
                  >
                    <path d="M320,0 L320,130 C235,98 165,90 85,28 C52,8 22,4 0,0 Z" fill="#ECFDF5" />
                    <path d="M320,0 L320,90 C255,70 195,55 135,16 C112,4 90,1 70,0 Z" fill="#D1FAE5" opacity="0.7" />
                    <path d="M320,105 C235,78 160,65 92,12" fill="none" stroke="#A7F3D0" strokeWidth="1.1" />
                  </svg>

                  {/* Certificate Wave SVG Bottom Left */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 340 140"
                    className="pointer-events-none absolute bottom-0 left-0 w-48 sm:w-60 h-auto opacity-90"
                  >
                    <path d="M0,140 L0,16 C85,48 165,60 255,115 C285,132 315,138 340,140 Z" fill="#ECFDF5" />
                    <path d="M0,140 L0,52 C72,78 138,90 205,128 C228,136 250,139 272,140 Z" fill="#D1FAE5" opacity="0.7" />
                    <path d="M0,34 C90,65 165,78 250,130" fill="none" stroke="#A7F3D0" strokeWidth="1.1" />
                  </svg>

                  <div className="relative z-10 text-center space-y-4">
                    {/* Top Lockup */}
                    <div className="space-y-1">
                      <div className="inline-flex flex-wrap items-center justify-center gap-2">
                        <VirelithLogo className="h-7 w-7" />
                        <span className="font-heading text-sm sm:text-base font-extrabold tracking-wide text-[#2D68B8]">
                          VIRELITH
                        </span>
                        <span className="text-slate-300 hidden sm:inline">|</span>
                        <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.14em] text-amber-800 uppercase">
                          INSTITUTE OF TECHNOLOGY &amp; LEARNING
                        </span>
                      </div>
                      <p className="text-[10px] italic font-serif text-slate-500">
                        Building Knowledge. Creating Futures.
                      </p>
                    </div>

                    {/* Title & Recipient */}
                    <div className="py-2 sm:py-3 space-y-2.5">
                      <h2 className="font-serif text-lg sm:text-2xl tracking-wider text-slate-800">
                        CERTIFICATE OF COMPLETION
                      </h2>
                      <p className="text-[11px] text-slate-500">This credential is proudly awarded to</p>
                      <div className="max-w-xs mx-auto border-b border-slate-300 pb-1.5">
                        <span className="font-serif italic text-xl sm:text-2xl font-semibold text-[#086959]">
                          Your Name Here
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500">for successfully completing</p>
                      <p className="font-heading text-sm sm:text-base font-bold text-slate-900">
                        Blockchain Technology &amp; Core Tracks
                      </p>
                    </div>

                    {/* Bottom Symmetric Seal Row */}
                    <div className="pt-2 grid grid-cols-3 gap-3 items-end">
                      <div className="text-left">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/images/nihal-signature.png"
                          alt="Authorized Signature"
                          className="h-9 sm:h-11 w-auto object-contain mb-0.5"
                        />
                        <div className="border-t border-slate-300 pt-1">
                          <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-slate-600 block">
                            Authorized Signature
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-center">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-50 border-2 border-emerald-500 p-1 flex items-center justify-center shadow-xs">
                          <div className="w-full h-full rounded-full border border-[#086959] flex flex-col items-center justify-center">
                            <VirelithLogo className="h-5 w-5" />
                            <span className="text-[5.5px] font-extrabold text-[#086959] leading-none mt-0.5">
                              VERIFIED
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-end">
                        <div className="bg-white p-1.5 rounded-lg border border-emerald-200 shadow-xs text-center">
                          <QrCode className="h-9 w-9 sm:h-10 sm:w-10 text-[#086959] mx-auto" />
                          <span className="block text-[7.5px] font-bold uppercase tracking-wider text-[#086959] mt-0.5">
                            Scan Verify
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* INTERACTIVE SANDBOX PREVIEW CARD */
                <div className="relative mx-auto max-w-lg lg:max-w-none rounded-2xl border border-emerald-200 dark:border-border shadow-2xl overflow-hidden bg-[#1E293B] text-slate-200">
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
                          className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                            heroLang === key
                              ? 'bg-[#086959] text-white'
                              : 'text-slate-400 hover:text-white hover:bg-slate-800'
                          }`}
                        >
                          {HERO_SNIPPETS[key].label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto min-h-[176px]">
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
                      rows={6}
                    />
                  </div>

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
                          className="inline-flex items-center gap-1.5 text-xs bg-[#086959] hover:bg-[#0A7C69] text-white px-3.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer"
                        >
                          <Play className="h-3 w-3 fill-white" />
                          Run Code
                        </button>
                      </div>
                    </div>
                    <pre
                      className={`text-xs font-mono p-3 rounded border overflow-x-auto whitespace-pre-wrap min-h-[52px] ${
                        outputError
                          ? 'text-rose-300 bg-rose-950/40 border-rose-800/60'
                          : 'text-slate-200 bg-slate-900/70 border-slate-800/80'
                      }`}
                    >
                      {consoleOutput}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION (CERTIFICATE MINT STRIP) */}
      <section className="py-10 sm:py-12 border-t border-b border-emerald-200/80 dark:border-border bg-white dark:bg-card transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="text-center space-y-2 p-4 rounded-2xl bg-[#F4FBF8] dark:bg-background border border-emerald-100 dark:border-border"
                >
                  <div className="inline-flex items-center justify-center p-3 bg-white dark:bg-card rounded-xl border border-emerald-200/70 dark:border-border mb-1 shadow-xs">
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="text-xl sm:text-3xl font-extrabold text-text tracking-tight font-heading">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-muted font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CURATED LEARNING TRACKS */}
      <section className="py-16 sm:py-24 bg-[#FAFDFB] dark:bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#086959] dark:text-emerald-400 uppercase tracking-widest">
                <Layers className="h-3.5 w-3.5" />
                <span>Curated Engineering Tracks</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-text tracking-tight">
                Focused paths, verified outcomes.
              </h2>
              <p className="text-muted text-base sm:text-lg leading-relaxed">
                Eight structured digital books organized into three engineering disciplines—each leading to a 20-mark hard exam and a signed QR certificate.
              </p>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-emerald-200 dark:border-border bg-white dark:bg-card hover:border-[#086959]/50 text-sm font-semibold text-text hover:text-[#086959] transition-all shrink-0 shadow-xs"
            >
              Browse Full Catalog ({publishedCourses.length} Courses)
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {tracks.map((track) => {
              const Icon = track.icon;
              return (
                <Link
                  key={track.title}
                  href={track.href}
                  className="group relative bg-white dark:bg-card rounded-2xl border border-emerald-200/80 dark:border-border hover:border-[#086959]/50 p-6 sm:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#086959]/0 via-[#086959]/70 to-[#086959]/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="h-12 w-12 rounded-2xl bg-[#ECFDF5] dark:bg-primary/10 border border-emerald-200 dark:border-primary/20 text-[#086959] dark:text-emerald-400 flex items-center justify-center group-hover:bg-[#086959] group-hover:text-white transition-colors">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted bg-[#F8FAFC] dark:bg-background border border-border px-3 py-1 rounded-full">
                          {track.meta}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            track.accessBadge.includes('UPI')
                              ? 'bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/30'
                              : 'bg-emerald-500/10 text-[#086959] dark:text-emerald-300 border border-emerald-500/25'
                          }`}
                        >
                          {track.accessBadge}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-heading text-xl font-bold text-text group-hover:text-[#086959] dark:group-hover:text-emerald-400 transition-colors">
                        {track.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#086959] dark:text-emerald-400 tracking-wide">
                        {track.subtitle}
                      </p>
                      <p className="text-sm text-muted leading-relaxed pt-1">{track.summary}</p>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-emerald-100 dark:border-border/60 flex items-center justify-between text-xs font-semibold text-text group-hover:text-[#086959] dark:group-hover:text-emerald-400 transition-colors">
                    <span>Explore Track</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PLATFORM FEATURES & CREDENTIAL SPOTLIGHT */}
      <section className="py-16 sm:py-24 bg-white dark:bg-card border-t border-b border-emerald-200/80 dark:border-border transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
            <h2 className="text-xs font-bold text-[#086959] dark:text-emerald-400 uppercase tracking-widest">
              Built For Verified Mastery
            </h2>
            <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-text tracking-tight">
              Academic rigor meets hands-on practice.
            </p>
            <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto">
              Cleanly partitioned theory, visual topic diagrams, multi-language browser execution, and QR-verifiable certificates—all under one roof.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-[#FAFDFB] dark:bg-background p-6 sm:p-8 rounded-2xl border border-emerald-100 dark:border-border hover:border-[#086959]/40 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="h-12 w-12 bg-[#ECFDF5] dark:bg-primary/10 border border-emerald-200/70 dark:border-primary/20 rounded-xl text-[#086959] dark:text-emerald-400 flex items-center justify-center transition-colors">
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
          <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Signed QR Certificate Card */}
            <div className="relative rounded-2xl border border-emerald-200 dark:border-emerald-500/25 bg-gradient-to-br from-[#ECFDF5]/90 via-white to-white dark:from-emerald-500/5 dark:via-background dark:to-background p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-sm overflow-hidden">
              <div className="space-y-4 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 dark:bg-emerald-500/10 border border-emerald-300 dark:border-emerald-500/25 text-[#086959] dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Executive Credentials</span>
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-text">
                  Clean PDF Certificates with Live QR Verification
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  Every earned certificate carries the official Virelith crest, Nihal&apos;s authorized digital signature, a unique Credential ID, and a scannable QR link on{' '}
                  <span className="font-mono text-text font-medium">virelith-edu.vercel.app</span> that verifies across any phone or recruiter browser.
                </p>
                <ul className="space-y-2 text-xs text-muted">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#086959] dark:text-emerald-400 shrink-0" />
                    <span>Instant 1-click landscape PDF export ready for LinkedIn &amp; resumes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#086959] dark:text-emerald-400 shrink-0" />
                    <span>Signed cryptographic verification link works across all devices</span>
                  </li>
                </ul>
              </div>
              <div className="pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-emerald-200/70 dark:border-border/60 relative z-10">
                <span className="text-xs font-mono text-muted">virelith-edu.vercel.app/certificates/...</span>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#086959] dark:text-emerald-400 hover:underline transition-colors"
                >
                  Start Earning
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Blockchain UPI Pro Track Card */}
            <div className="rounded-2xl border border-amber-300/70 dark:border-amber-500/25 bg-gradient-to-br from-amber-50/90 via-white to-white dark:from-amber-500/5 dark:via-background dark:to-background p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-sm">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 dark:bg-amber-500/10 border border-amber-300 dark:border-amber-500/25 text-amber-800 dark:text-amber-300 text-xs font-bold uppercase tracking-wider">
                  <IndianRupee className="h-3.5 w-3.5" />
                  <span>New · Instant UPI Enrollment</span>
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-text">
                  Blockchain Technology Pro Track (₹50)
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  While 7 foundational programming courses remain 100% free, our complete 14-module Blockchain &amp; Solidity curriculum unlocks lifetime access and final exam eligibility for a one-time ₹50 UPI payment.
                </p>
                <ul className="space-y-2 text-xs text-muted">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
                    <span>Pay via any UPI app (GPay, PhonePe, Paytm) using QR or UPI ID</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
                    <span>Submit your 12-digit UTR number for instant enrollment &amp; exam access</span>
                  </li>
                </ul>
              </div>
              <div className="pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-amber-200/70 dark:border-border/60">
                <span className="text-xs font-semibold text-text">14 Modules · 6 Challenges · Verified Cert</span>
                <Link
                  href="/courses/blockchain"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#086959] dark:text-emerald-400 hover:underline transition-colors"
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
      <section className="py-16 sm:py-24 bg-[#FAFDFB] dark:bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
            <h2 className="text-xs font-bold text-[#086959] dark:text-emerald-400 uppercase tracking-widest">
              How It Works
            </h2>
            <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-text tracking-tight">
              Your Roadmap to Certification
            </p>
            <p className="text-muted text-base sm:text-lg">
              Follow our structured curriculum workflow from reading partitioned modules to earning verified QR credentials.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-emerald-200 dark:bg-border -translate-x-1/2 pointer-events-none" />

            <div className="space-y-10 sm:space-y-12">
              {/* Step 1 */}
              <div className="relative flex flex-col md:flex-row items-start md:items-center">
                <div className="absolute left-4 md:left-1/2 h-8 w-8 rounded-full border-4 border-background bg-[#086959] text-white flex items-center justify-center font-bold text-xs -translate-x-1/2 z-10 shadow">
                  1
                </div>
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 md:text-right">
                  <div className="bg-white dark:bg-card p-5 sm:p-6 rounded-xl border border-emerald-200/80 dark:border-border inline-block text-left shadow-sm">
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
                <div className="absolute left-4 md:left-1/2 h-8 w-8 rounded-full border-4 border-background bg-[#086959] text-white flex items-center justify-center font-bold text-xs -translate-x-1/2 z-10 shadow">
                  2
                </div>
                <div className="w-full md:w-1/2 hidden md:block" />
                <div className="w-full md:w-1/2 pl-12 md:pl-12">
                  <div className="bg-white dark:bg-card p-5 sm:p-6 rounded-xl border border-emerald-200/80 dark:border-border inline-block shadow-sm">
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
                <div className="absolute left-4 md:left-1/2 h-8 w-8 rounded-full border-4 border-background bg-[#086959] text-white flex items-center justify-center font-bold text-xs -translate-x-1/2 z-10 shadow">
                  3
                </div>
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 md:text-right">
                  <div className="bg-white dark:bg-card p-5 sm:p-6 rounded-xl border border-emerald-200/80 dark:border-border inline-block text-left shadow-sm">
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
                <div className="absolute left-4 md:left-1/2 h-8 w-8 rounded-full border-4 border-background bg-[#086959] text-white flex items-center justify-center font-bold text-xs -translate-x-1/2 z-10 shadow">
                  4
                </div>
                <div className="w-full md:w-1/2 hidden md:block" />
                <div className="w-full md:w-1/2 pl-12 md:pl-12">
                  <div className="bg-white dark:bg-card p-5 sm:p-6 rounded-xl border border-emerald-200/80 dark:border-border inline-block shadow-sm">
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
      <section className="py-16 sm:py-24 bg-white dark:bg-card border-t border-emerald-200/80 dark:border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 space-y-4">
            <h2 className="text-xs font-bold text-[#086959] dark:text-emerald-400 uppercase tracking-widest">
              Questions
            </h2>
            <p className="font-heading text-3xl sm:text-4xl font-extrabold text-text tracking-tight">
              Frequently Asked Questions
            </p>
          </div>

          <div className="space-y-4">
            {faqItems.map((item, idx) => (
              <div
                key={item.question}
                className="bg-[#FAFDFB] dark:bg-background border border-emerald-100 dark:border-border rounded-xl overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex justify-between items-center text-left font-semibold text-text hover:text-[#086959] dark:hover:text-emerald-400 transition-colors focus:outline-none cursor-pointer"
                >
                  <span className="font-heading text-sm sm:text-base">{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-muted shrink-0 ml-4 transition-transform duration-300 ${
                      activeFaq === idx ? 'transform rotate-180 text-[#086959]' : ''
                    }`}
                  />
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    activeFaq === idx
                      ? 'max-h-60 opacity-100 border-t border-emerald-100 dark:border-border/50'
                      : 'max-h-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <p className="px-5 sm:px-6 py-4 sm:py-5 text-sm text-muted leading-relaxed">{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION (CERTIFICATE EMERALD WAVE BANNER) */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-[#064E43] via-[#086959] to-[#0A7C69] text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6 sm:space-y-8">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Ready to learn, code, and earn your certificate?
          </h2>
          <p className="text-emerald-100 text-base sm:text-lg md:text-xl max-w-2xl mx-auto font-light">
            Start any of our 7 free courses or unlock the Blockchain &amp; Solidity track for ₹50—then prove your skills across {playgroundChallenges.length} challenges and 20-mark final exams.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-emerald-50 text-[#086959] font-bold rounded-xl shadow-lg transition-all gap-2"
            >
              Sign Up For Free
              <ArrowRight className="h-5 w-5 text-[#086959]" />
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
