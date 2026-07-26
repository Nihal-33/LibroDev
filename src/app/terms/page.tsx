'use client';

import React from 'react';
import { Scale, ShieldAlert, CheckCircle, HelpCircle } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="flex-1 bg-background text-text min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
            <Scale className="h-6 w-6" />
          </div>
          <h1 className="font-heading text-3xl font-extrabold text-text">Terms of Service</h1>
          <p className="text-sm text-muted">
            Last Updated: July 26, 2026
          </p>
        </div>

        {/* Terms Body */}
        <div className="bg-card border border-border p-8 rounded-2xl shadow-sm space-y-8 leading-relaxed text-sm text-muted">
          
          <section className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-text flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-primary" /> 1. Acceptance of Terms
            </h2>
            <p>
              By accessing and using LibroDev, you agree to comply with and be bound by these Terms of Service. If you do not agree, please do not use the platform.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-text flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-primary" /> 2. User Accounts and Code Playground Abuse
            </h2>
            <p>
              To access courses progress tracker, coding playgrounds, and claiming certifications, you must register an account. You are responsible for keeping your credentials confidential. 
            </p>
            <p>
              Abuse of the Monaco online compiler compiler systems (e.g. running scripts to perform DDoS attacks, mining crypto, or sending malicious code requests) is strictly prohibited and will result in immediate termination of account access.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-text flex items-center gap-2">
              <Scale className="h-5 w-5 text-primary" /> 3. Intellectual Property Rights
            </h2>
            <p>
              All course content, digital eBooks, diagrams, seed scripts, codebase design architectures, trademarks, and logos are owned exclusively by LibroDev. Users are granted a personal, non-transferable, revocable license to read course syllabus items for educational purposes. 
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-text flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-primary" /> 4. Limitation of Liability
            </h2>
            <p>
              LibroDev is provided on an "as is" and "as available" basis without warranties of any kind. We do not guarantee that the platform compiler sandbox will be 100% bug-free, nor do we guarantee specific job placement results.
            </p>
          </section>

        </div>

      </div>
    </div>
  );
}
