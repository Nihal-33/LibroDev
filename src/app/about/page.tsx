'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, Terminal, Award, Sparkles, Code2, ArrowRight, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex-1 bg-background text-text min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Hero Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Institute of Technology &amp; Learning</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-text tracking-tight">
            Building Knowledge. Creating Futures with{' '}
            <span className="text-[#2D68B8] dark:text-[#60A5FA]">VIRELITH</span>
          </h1>
          <p className="text-muted text-base sm:text-lg leading-relaxed">
            <strong>Virelith</strong> stands for a strong foundation for knowledge, innovation, and future technology—unifying interactive digital books, hands-on code playgrounds, and rigorous academic certifications.
          </p>
        </div>

        {/* Brand Vision Callout */}
        <div className="bg-card border border-border rounded-2xl p-8 text-center space-y-3 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2D68B8] dark:text-[#60A5FA]">
            Institutional Vision
          </p>
          <p className="font-heading text-xl sm:text-2xl font-bold text-text max-w-3xl mx-auto leading-snug">
            &ldquo;To empower students with practical technology skills, professional education and innovative thinking.&rdquo;
          </p>
          <p className="text-xs italic text-muted">
            Virelith — Institute of Technology &amp; Learning
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-card border border-border p-8 rounded-2xl shadow-sm space-y-4 hover:border-primary/45 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <BookOpen className="h-6 w-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-text">Structured Digital Books</h3>
            <p className="text-sm text-muted leading-relaxed">
              Study 8 comprehensive tracks featuring partitioned definitions, topic-dedicated architecture diagrams, syntax tables, and revision guides.
            </p>
          </div>

          <div className="bg-card border border-border p-8 rounded-2xl shadow-sm space-y-4 hover:border-primary/45 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
              <Terminal className="h-6 w-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-text">Interactive Code Playground</h3>
            <p className="text-sm text-muted leading-relaxed">
              Write and run JavaScript, HTML/CSS live previews, Python, Java, C++, and Solidity alongside 48 tiered Easy, Medium, and Hard challenges with hints.
            </p>
          </div>

          <div className="bg-card border border-border p-8 rounded-2xl shadow-sm space-y-4 hover:border-primary/45 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-text">Proctored Exam &amp; Credentials</h3>
            <p className="text-sm text-muted leading-relaxed">
              Complete 100% of a course&apos;s modules to unlock its 20-mark hard MCQ exam. Pass with 70% or higher to earn a verifiable PDF certificate.
            </p>
          </div>
        </div>

        {/* Platform Philosophy */}
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-sm flex flex-col md:flex-row items-center gap-8">
          <div className="space-y-4 md:w-3/5">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-text">
              Our Academic Philosophy
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Traditional computer science education is often fragmented across disconnected slides, static textbooks, and separate compilers.
            </p>
            <p className="text-sm text-muted leading-relaxed">
              Virelith brings structured theory, visual learning, coding sandboxes, personal study notes, and rigorous examination standards into one unified learning institute.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/courses"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-bold rounded-xl shadow transition-colors"
              >
                <span>Browse Courses</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/terms"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 border border-border hover:border-primary/40 text-text text-sm font-semibold rounded-xl transition-colors"
              >
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span>Course Rules &amp; Regulations</span>
              </Link>
            </div>
          </div>
          <div className="md:w-2/5 flex justify-center">
            <div className="relative w-48 h-48 rounded-full bg-gradient-to-tr from-[#2D68B8]/15 to-primary/15 flex items-center justify-center border border-border">
              <Code2 className="h-24 w-24 text-[#2D68B8]/50 dark:text-[#60A5FA]/50" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
