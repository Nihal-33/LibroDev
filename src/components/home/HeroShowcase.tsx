'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Award, Terminal, Play, QrCode } from 'lucide-react';
import VirelithLogo from '@/components/shared/VirelithLogo';

type HeroLangKey = 'javascript' | 'python' | 'cpp' | 'solidity';
type HeroTabKey = 'certificate' | 'sandbox';

interface HeroShowcaseProps {
  courseCount: number;
  challengeCount: number;
}

export default function HeroShowcase({ courseCount, challengeCount }: HeroShowcaseProps) {
  const [heroTab, setHeroTab] = useState<HeroTabKey>('certificate');
  const [heroLang, setHeroLang] = useState<HeroLangKey>('javascript');

  const snippets: Record<
    HeroLangKey,
    { label: string; filename: string; code: string; badge: string }
  > = {
    javascript: {
      label: 'JavaScript',
      filename: 'es6-modules.js',
      badge: 'ES6+ Live Runtime',
      code: `const summary = {
  platform: "Virelith",
  courses: ${courseCount},
  challenges: ${challengeCount},
  status: "Ready to Code"
};
console.log("Welcome to " + summary.platform + "!");
console.log(JSON.stringify(summary));`,
    },
    python: {
      label: 'Python 3',
      filename: 'comprehensions.py',
      badge: 'Interactive Track',
      code: `topics = ["Loops", "Functions", "OOP", "Comprehensions"]
squares = [n * n for n in range(1, 5)]
print("Virelith Python 3 Sandbox")
print(squares)`,
    },
    cpp: {
      label: 'C++17',
      filename: 'pointers_stl.cpp',
      badge: 'Systems Track',
      code: `#include <iostream>
using namespace std;

int main() {
    int score = 95;
    cout << "Virelith C++ Compiler Ready!" << endl;
    cout << "Benchmark Score: " << score << endl;
    return 0;
}`,
    },
    solidity: {
      label: 'Solidity',
      filename: 'SmartVault.sol',
      badge: 'Blockchain & Web3',
      code: `pragma solidity ^0.8.20;

contract CertificateRegistry {
    string public platform = "Virelith Web3";
    uint256 public verifiedCount = ${challengeCount};
}`,
    },
  };

  const [codeSnippet, setCodeSnippet] = useState<string>(snippets.javascript.code);
  const [consoleOutput, setConsoleOutput] = useState<string>(
    'Click "Run Code" to test JavaScript, Python, C++, or Solidity live...'
  );
  const [outputError, setOutputError] = useState<boolean>(false);
  const [running, setRunning] = useState<boolean>(false);

  const handleSelectHeroLang = (lang: HeroLangKey) => {
    setHeroLang(lang);
    setCodeSnippet(snippets[lang].code);
    setOutputError(false);
    setConsoleOutput(`Loaded ${snippets[lang].label} starter snippet. Click "Run Code".`);
  };

  const runCode = async () => {
    setRunning(true);
    try {
      const { executeCodeSnippet } = await import('@/lib/code-runner');
      const result = executeCodeSnippet(heroLang, codeSnippet);
      setConsoleOutput(result.output);
      setOutputError(result.isError);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="lg:col-span-6 space-y-3">
      {/* Switcher Tabs */}
      <div className="flex justify-center lg:justify-end">
        <div className="inline-flex p-1 rounded-full bg-white/90 border border-emerald-200 shadow-xs gap-1">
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
        <div className="relative mx-auto max-w-lg lg:max-w-none bg-white text-slate-900 rounded-xl border border-emerald-200 shadow-2xl p-5 sm:p-8 overflow-hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 320 140"
            className="pointer-events-none absolute top-0 right-0 w-44 sm:w-56 h-auto opacity-90"
          >
            <path d="M320,0 L320,130 C235,98 165,90 85,28 C52,8 22,4 0,0 Z" fill="#ECFDF5" />
            <path d="M320,0 L320,90 C255,70 195,55 135,16 C112,4 90,1 70,0 Z" fill="#D1FAE5" opacity="0.7" />
            <path d="M320,105 C235,78 160,65 92,12" fill="none" stroke="#A7F3D0" strokeWidth="1.1" />
          </svg>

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

            <div className="pt-2 grid grid-cols-3 gap-2 sm:gap-3 items-end">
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

              <div className="flex flex-col items-center space-y-1">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-50 border-2 border-emerald-500 p-1 flex items-center justify-center shadow-xs">
                  <div className="w-full h-full rounded-full border border-[#086959] flex flex-col items-center justify-center">
                    <VirelithLogo className="h-5 w-5" />
                    <span className="text-[5.5px] font-extrabold text-[#086959] leading-none mt-0.5">
                      VERIFIED
                    </span>
                  </div>
                </div>
                <span className="text-[8px] sm:text-[9px] text-slate-600 font-medium">
                  Date of completion: <strong className="text-slate-900">Dec 2026</strong>
                </span>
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
        <div className="relative mx-auto max-w-lg lg:max-w-none rounded-2xl border border-emerald-200 shadow-2xl overflow-hidden bg-white text-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-emerald-50/70 border-b border-emerald-200">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-danger block" />
              <span className="w-3 h-3 rounded-full bg-warning block" />
              <span className="w-3 h-3 rounded-full bg-success block" />
              <span className="ml-2 text-xs text-slate-600 font-mono hidden sm:inline">
                {snippets[heroLang].filename}
              </span>
            </div>
            <div className="flex items-center gap-1">
              {(Object.keys(snippets) as HeroLangKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSelectHeroLang(key)}
                  className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                    heroLang === key
                      ? 'bg-[#086959] text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-emerald-100'
                  }`}
                >
                  {snippets[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto min-h-[176px] bg-slate-50/60">
            <div className="flex items-center justify-between mb-2 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5 text-[#086959]" />
                Live Sandbox Preview
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-100 text-[#086959] font-semibold">
                {snippets[heroLang].badge}
              </span>
            </div>
            <textarea
              value={codeSnippet}
              onChange={(e) => setCodeSnippet(e.target.value)}
              spellCheck={false}
              aria-label="Interactive code sample"
              className="w-full bg-transparent text-slate-800 outline-none resize-none font-mono focus:ring-0 border-0 p-0 overflow-y-auto"
              rows={6}
            />
          </div>

          <div className="bg-white p-4 border-t border-emerald-200">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                Console Output
              </span>
              <div className="flex items-center gap-3">
                <Link
                  href="/playground"
                  className="text-xs text-[#086959] hover:underline font-medium"
                >
                  Full IDE &rarr;
                </Link>
                <button
                  type="button"
                  disabled={running}
                  onClick={() => void runCode()}
                  className="inline-flex items-center gap-1.5 text-xs bg-[#086959] hover:bg-[#0A7C69] text-white px-3.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer disabled:opacity-60"
                >
                  <Play className="h-3 w-3 fill-white" />
                  {running ? 'Running...' : 'Run Code'}
                </button>
              </div>
            </div>
            <pre
              className={`text-xs font-mono p-3 rounded border overflow-x-auto whitespace-pre-wrap min-h-[52px] ${
                outputError
                  ? 'text-rose-700 bg-rose-50 border-rose-200'
                  : 'text-slate-800 bg-slate-50 border-slate-200'
              }`}
            >
              {consoleOutput}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
