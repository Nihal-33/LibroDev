'use client';

import React from 'react';
import Link from 'next/link';
import { GraduationCap, BookOpen, Terminal, Award, Sparkles, Code2, Users, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex-1 bg-background text-text min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Hero Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Interactive Learning Platform</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-text tracking-tight">
            Step-by-Step Programming with <span className="text-primary">LibroDev</span>
          </h1>
          <p className="text-muted text-base sm:text-lg leading-relaxed">
            LibroDev is a premium developer learning suite bridging the gap between digital eBooks, code playgrounds, and industry certification.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-card border border-border p-8 rounded-2xl shadow-sm space-y-4 hover:border-primary/45 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <BookOpen className="h-6 w-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-text">Syllabus eBooks</h3>
            <p className="text-sm text-muted leading-relaxed">
              Read cleanly structured guides containing deep definitions, interactive illustrations, and complete chapter lists mapping the path to mastery.
            </p>
          </div>

          <div className="bg-card border border-border p-8 rounded-2xl shadow-sm space-y-4 hover:border-primary/45 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
              <Terminal className="h-6 w-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-text">Code Compiler</h3>
            <p className="text-sm text-muted leading-relaxed">
              Test and compile your code on-the-fly. Run challenges, solve syntax puzzles, and experiment directly inside our integrated Monaco-powered editor.
            </p>
          </div>

          <div className="bg-card border border-border p-8 rounded-2xl shadow-sm space-y-4 hover:border-primary/45 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-text">Earn Credentials</h3>
            <p className="text-sm text-muted leading-relaxed">
              Validate your skills! Complete 100% of any course's curriculum to claim a unique verified certificate of achievement with a cryptographic ID.
            </p>
          </div>

        </div>

        {/* Platform Philosophy */}
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-sm flex flex-col md:flex-row items-center gap-8">
          <div className="space-y-4 md:w-3/5">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-text">Our Core Philosophy</h2>
            <p className="text-sm text-muted leading-relaxed">
              Traditional computer science learning is too disjointed. Students read resources, switch to editors, search for validation guides, and lose motivation. 
            </p>
            <p className="text-sm text-muted leading-relaxed">
              LibroDev unifies the journey. We compile eBooks, playgrounds, notes, bookmarks, and automated verification into a single context, making coding immersive and rewarding.
            </p>
            <div className="pt-2">
              <Link 
                href="/courses" 
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-bold rounded-xl shadow transition-colors"
              >
                <span>Browse Courses</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="md:w-2/5 flex justify-center">
            <div className="relative w-48 h-48 rounded-full bg-gradient-to-tr from-primary/10 to-blue-500/10 flex items-center justify-center">
              <Code2 className="h-24 w-24 text-primary/40 animate-pulse" />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
