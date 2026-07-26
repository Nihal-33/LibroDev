'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  ArrowRight, BookOpen, Code2, Award, Zap, ShieldCheck, 
  Terminal, Play, CheckCircle, ChevronDown, Users, FileText, 
  Star, GraduationCap, Laptop, Sparkles, BookOpenCheck
} from 'lucide-react';

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [codeSnippet, setCodeSnippet] = useState('const user = {\n  name: "Developer",\n  learning: "HTML & CSS",\n  status: "Get Certified"\n};\nconsole.log(user);');
  const [consoleOutput, setConsoleOutput] = useState('Click Run Code to execute...');
  const [isRunning, setIsRunning] = useState(false);

  const runCode = () => {
    setIsRunning(true);
    setConsoleOutput('Compiling code...');
    setTimeout(() => {
      setConsoleOutput(JSON.stringify({
        name: "Developer",
        learning: "HTML & CSS",
        status: "Certified by LibroDev! 🎓"
      }, null, 2));
      setIsRunning(false);
    }, 800);
  };

  const stats = [
    { label: 'Active Learners', value: '15,000+', icon: Users, color: 'text-primary' },
    { label: 'Interactive Books', value: '7 Courses', icon: BookOpen, color: 'text-blue-500' },
    { label: 'Code Sandboxes', value: '100% Free', icon: Code2, color: 'text-emerald-500' },
    { label: 'Verified Certificates', value: '4,200+', icon: Award, color: 'text-amber-500' }
  ];

  const features = [
    {
      title: 'Notion-Style Digital Books',
      description: 'Clean, distraction-free reading layout with customizable font sizes, zoom, bookmarks, and integrated notes.',
      icon: BookOpenCheck,
    },
    {
      title: 'Monaco Code Editor',
      description: 'The same engine powering VS Code. Run HTML, CSS, JavaScript, and backend logic directly in your browser.',
      icon: Terminal,
    },
    {
      title: 'Bite-Sized Quizzes',
      description: 'Test your understanding immediately after each topic. Instant correct-answer explanations with no stress.',
      icon: Zap,
    },
    {
      title: 'Industry Certifications',
      description: 'Complete lessons, pass the 50-question course exam with >= 70%, and download a beautiful PDF certificate with a verifiable QR code.',
      icon: Award,
    },
    {
      title: 'Hands-on Projects',
      description: 'Build real-world projects with starter repos, step-by-step milestones, and GitHub deployment guides.',
      icon: Laptop,
    },
    {
      title: 'Interactive Diagrams',
      description: 'Understand tricky concepts like compilation, browser DOM, or pointers using live embedded Mermaid diagrams.',
      icon: Sparkles,
    }
  ];

  const faqItems = [
    {
      question: 'What makes LibroDev different from standard programming blogs?',
      answer: 'LibroDev is an active, structured learning platform. Instead of just reading text, every topic has an inline compiler sandbox, a practice quiz, and hands-on challenges. Our courses are fully curated books, not fragmented tutorials.'
    },
    {
      question: 'Are the certificates really free?',
      answer: 'Yes! Once you complete all chapters of a course and pass the final exam with 70% or more, our platform automatically generates a certified PDF with a unique ID and verification QR code. You can download and share it on LinkedIn for free.'
    },
    {
      question: 'Do I need to install anything on my computer?',
      answer: 'No. Everything is run entirely in the browser. You can write, test, and run HTML, CSS, JavaScript, Python, Java, and C++ code directly using our embedded Monaco Editor.'
    },
    {
      question: 'Can I learn on my mobile or tablet?',
      answer: 'Absolutely. The eBook reader is designed like a Kindle web interface, optimizing typography, layouts, and spacing so you can learn comfortably on any device.'
    }
  ];

  return (
    <div className="overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-20 pb-20 md:pt-28 md:pb-32 bg-gradient-to-b from-background via-background to-card">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Next-Gen Learning Platform</span>
              </div>
              
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-text leading-[1.1]">
                Master Programming with <span className="text-primary">Interactive Digital Books</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted font-normal max-w-xl mx-auto lg:mx-0">
                Learn. Practice. Build. Get Certified. Dive into code-along lessons, test your skills, and earn verified credentials—all inside one minimal, premium canvas.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4">
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-transparent text-base font-semibold rounded-xl text-white bg-primary hover:bg-primary-hover shadow-lg hover:shadow-xl transition-all gap-2"
                >
                  Start Learning Free
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  href="/playground"
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-border text-base font-semibold rounded-xl text-text bg-card hover:bg-black/5 dark:hover:bg-white/5 transition-colors gap-2"
                >
                  <Code2 className="h-5 w-5 text-primary" />
                  Try Playground
                </Link>
              </div>
            </div>

            {/* Right Interactive Mockup */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-lg lg:max-w-none rounded-2xl border border-border shadow-2xl overflow-hidden bg-[#1E293B] text-slate-200">
                {/* Terminal Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#0F172A] border-b border-slate-700/50">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-danger block" />
                    <span className="w-3 h-3 rounded-full bg-warning block" />
                    <span className="w-3 h-3 rounded-full bg-success block" />
                  </div>
                  <span className="text-xs text-slate-400 font-mono flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5" />
                    librodev-playground.js
                  </span>
                  <div className="w-12" />
                </div>
                
                {/* Editor Content */}
                <div className="p-4 font-mono text-sm leading-relaxed overflow-x-auto min-h-[160px]">
                  <textarea 
                    value={codeSnippet}
                    onChange={(e) => setCodeSnippet(e.target.value)}
                    className="w-full bg-transparent text-emerald-400 outline-none resize-none font-mono focus:ring-0 border-0 p-0 overflow-y-hidden"
                    rows={6}
                  />
                </div>

                {/* Console Output Bar */}
                <div className="bg-[#0F172A] p-4 border-t border-slate-700/50">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Console Output</span>
                    <button 
                      onClick={runCode}
                      disabled={isRunning}
                      className="inline-flex items-center gap-1 text-xs bg-primary hover:bg-primary-hover text-white px-3 py-1.5 rounded font-bold transition-all disabled:opacity-50"
                    >
                      <Play className="h-3 w-3 fill-white" />
                      Run Code
                    </button>
                  </div>
                  <pre className="text-xs font-mono text-slate-300 bg-slate-900/60 p-3 rounded border border-slate-800/80 overflow-x-auto whitespace-pre">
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
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="text-center space-y-2">
                  <div className="inline-flex items-center justify-center p-3 bg-primary/5 rounded-xl mb-1">
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-text tracking-tight font-heading">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-muted font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PLATFORM FEATURES */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold text-primary uppercase tracking-widest">Premium Features</h2>
            <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-text tracking-tight">
              Designed for visual, active programmers.
            </p>
            <p className="text-muted text-lg max-w-xl mx-auto">
              Skip static videos and endless lectures. Interact with the topics directly using built-in interactive tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-card hover:bg-card/80 p-8 rounded-2xl border border-border hover:border-primary/20 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="h-12 w-12 bg-primary/5 group-hover:bg-primary/10 rounded-xl text-primary flex items-center justify-center transition-colors">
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

      {/* 4. METHODOLOGY ROADMAP */}
      <section className="py-20 md:py-28 bg-card border-t border-b border-border transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold text-primary uppercase tracking-widest">How It Works</h2>
            <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-text tracking-tight">
              Your Roadmap to Certification
            </p>
            <p className="text-muted text-lg">
              Follow our simple, verified curriculum cycle to transition from a beginner to an industry-ready engineer.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Center Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-border -translate-x-1/2 pointer-events-none" />

            <div className="space-y-12">
              
              {/* Step 1 */}
              <div className="relative flex flex-col md:flex-row items-start md:items-center">
                <div className="absolute left-4 md:left-1/2 h-8 w-8 rounded-full border-4 border-card bg-primary text-white flex items-center justify-center font-bold text-xs -translate-x-1/2 z-10 shadow">
                  1
                </div>
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 md:text-right">
                  <div className="bg-background p-6 rounded-xl border border-border inline-block text-left shadow-sm">
                    <h4 className="font-heading text-text font-bold text-md mb-2">Read Structured eBooks</h4>
                    <p className="text-sm text-muted">Study comprehensive modules structured with clear theory, diagrams, and industry-grade interview questions.</p>
                  </div>
                </div>
                <div className="w-full md:w-1/2" />
              </div>

              {/* Step 2 */}
              <div className="relative flex flex-col md:flex-row items-start md:items-center">
                <div className="absolute left-4 md:left-1/2 h-8 w-8 rounded-full border-4 border-card bg-primary text-white flex items-center justify-center font-bold text-xs -translate-x-1/2 z-10 shadow">
                  2
                </div>
                <div className="w-full md:w-1/2 hidden md:block" />
                <div className="w-full md:w-1/2 pl-12 md:pl-12">
                  <div className="bg-background p-6 rounded-xl border border-border inline-block shadow-sm">
                    <h4 className="font-heading text-text font-bold text-md mb-2">Solve Live Challenges</h4>
                    <p className="text-sm text-muted">Solve coding exercises, debug real-world scripts, and get instant compiler feedback inside our VS-Code styled Monaco editor.</p>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative flex flex-col md:flex-row items-start md:items-center">
                <div className="absolute left-4 md:left-1/2 h-8 w-8 rounded-full border-4 border-card bg-primary text-white flex items-center justify-center font-bold text-xs -translate-x-1/2 z-10 shadow">
                  3
                </div>
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 md:text-right">
                  <div className="bg-background p-6 rounded-xl border border-border inline-block text-left shadow-sm">
                    <h4 className="font-heading text-text font-bold text-md mb-2">Build Milestones</h4>
                    <p className="text-sm text-muted">Put your skills together by coding capstone projects. Integrate with databases and deploy code live onto web servers.</p>
                  </div>
                </div>
                <div className="w-full md:w-1/2" />
              </div>

              {/* Step 4 */}
              <div className="relative flex flex-col md:flex-row items-start md:items-center">
                <div className="absolute left-4 md:left-1/2 h-8 w-8 rounded-full border-4 border-card bg-primary text-white flex items-center justify-center font-bold text-xs -translate-x-1/2 z-10 shadow">
                  4
                </div>
                <div className="w-full md:w-1/2 hidden md:block" />
                <div className="w-full md:w-1/2 pl-12 md:pl-12">
                  <div className="bg-background p-6 rounded-xl border border-border inline-block shadow-sm">
                    <h4 className="font-heading text-text font-bold text-md mb-2">Pass Exam & Get Certified</h4>
                    <p className="text-sm text-muted">Complete the comprehensive 50-question course exam. Score 70% or more to issue a verifiable, cryptographically secured certificate.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQs SECTION */}
      <section className="py-20 md:py-28 bg-background">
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
                key={idx} 
                className="bg-card border border-border rounded-xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full px-6 py-5 flex justify-between items-center text-left font-semibold text-text hover:text-primary transition-colors focus:outline-none"
                >
                  <span className="font-heading">{item.question}</span>
                  <ChevronDown 
                    className={`h-5 w-5 text-muted transition-transform duration-300 ${
                      activeFaq === idx ? 'transform rotate-180 text-primary' : ''
                    }`} 
                  />
                </button>
                <div 
                  className={`transition-all duration-300 ease-in-out ${
                    activeFaq === idx ? 'max-h-60 opacity-100 border-t border-border/50' : 'max-h-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <p className="px-6 py-5 text-sm text-muted leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-hover text-white relative">
        {/* Glow */}
        <div className="absolute inset-0 bg-black/5" />
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Ready to become a certified developer?
          </h2>
          <p className="text-emerald-100 text-lg md:text-xl max-w-xl mx-auto font-light">
            Join thousands of students learning modern software development using structured textbooks and hands-on coding sandboxes.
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
              href="/courses"
              className="inline-flex items-center justify-center px-8 py-4 border border-white/30 hover:border-white/60 text-white font-bold rounded-xl hover:bg-white/5 transition-all"
            >
              Browse Course eBook Catalog
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
