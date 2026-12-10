'use client';

import React from 'react';
import { Scale, ShieldAlert, CheckCircle, HelpCircle, Award, BookCheck } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="flex-1 bg-background text-text min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
            <Scale className="h-6 w-6" />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2D68B8] dark:text-[#60A5FA]">
            Virelith — Institute of Technology &amp; Learning
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-text">
            Digital Courses Rules, Regulations &amp; Terms of Service
          </h1>
          <p className="text-sm text-muted">
            Effective Policy — Updated December 2026
          </p>
        </div>

        {/* Terms & Regulations Body */}
        <div className="bg-card border border-border p-8 sm:p-10 rounded-2xl shadow-sm space-y-8 leading-relaxed text-sm text-muted">
          <section className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-text flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-primary shrink-0" /> 1. Institutional Governance &amp; Acceptance of Terms
            </h2>
            <p>
              By accessing, enrolling in, or completing any digital course on <strong className="text-text">Virelith — Institute of Technology &amp; Learning</strong> (&quot;Virelith&quot;), you agree to abide by these Digital Course Rules, Academic Regulations, and Terms of Service. If you do not accept these regulations, you must discontinue use of the platform.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-text flex items-center gap-2">
              <BookCheck className="h-5 w-5 text-primary shrink-0" /> 2. Digital Course Progression &amp; Completion Rules
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-text">Mandatory Enrollment:</strong> Learners must create a verified personal account and formally enroll in a course before tracking module completion or sitting for assessments.
              </li>
              <li>
                <strong className="text-text">100% Module Completion Requirement:</strong> Every module and lesson inside the selected digital course syllabus must be completed in full before the Final Certification Examination unlocks.
              </li>
              <li>
                <strong className="text-text">Academic Integrity:</strong> Automated bots, script-assisted completion bypassing, account sharing, or altering browser storage to falsify progress or examination scores strictly violates Virelith Academic Regulations and results in permanent credential revocation.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-text flex items-center gap-2">
              <Award className="h-5 w-5 text-primary shrink-0" /> 3. Final Examination &amp; Professional Certification Regulations
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-text">20-Mark Final Assessment:</strong> Each published course concludes with an official 20-question, 20-mark hard-level multiple-choice examination specific to that curriculum.
              </li>
              <li>
                <strong className="text-text">70% Minimum Passing Standard:</strong> Candidates must earn at least <strong className="text-text">70% (14 out of 20 marks)</strong> to qualify for and claim a Virelith Certificate of Professional Completion.
              </li>
              <li>
                <strong className="text-text">Credential Verification &amp; Authenticity:</strong> Every issued certificate carries a unique institutional credential ID and scannable verification record. Modifying PDF files, altering recipient names, or misrepresenting unverified credentials is strictly prohibited.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-text flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-primary shrink-0" /> 4. Code Playground &amp; Compiler Conduct
            </h2>
            <p>
              The Virelith Coding Playground and lesson code runners are intended strictly for educational compilation, practice challenges, and software prototyping. Executing denial-of-service loops, unauthorized network probing, cryptomining, or malicious payloads inside browser or editor sandboxes is prohibited and leads to immediate account suspension.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-text flex items-center gap-2">
              <Scale className="h-5 w-5 text-primary shrink-0" /> 5. Intellectual Property Rights
            </h2>
            <p>
              All structured eBooks, diagrams, source templates, 48 coding challenges, 160 examination questions, trademarks, and institutional marks—including <strong className="text-text">VIRELITH</strong> and <em>&quot;Building Knowledge. Creating Futures.&quot;</em>—are the exclusive intellectual property of Virelith Institute of Technology &amp; Learning. Learners receive a personal, non-transferable, non-commercial license for study purposes only.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-text flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-primary shrink-0" /> 6. Limitation of Liability
            </h2>
            <p>
              Virelith provides its digital courses, playgrounds, and certification verification tools on an &quot;as is&quot; and &quot;as available&quot; basis without express or implied warranties. While certificates verify completed coursework and exam mastery on Virelith, Virelith does not guarantee specific employment or third-party academic credit outcomes.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
