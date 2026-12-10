'use client';

import React from 'react';
import { Shield, Eye, Lock, FileText, Globe } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="flex-1 bg-background text-text min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
            <Shield className="h-6 w-6" />
          </div>
          <h1 className="font-heading text-3xl font-extrabold text-text">Privacy Policy</h1>
          <p className="text-sm text-muted">
            Last Updated: July 26, 2026
          </p>
        </div>

        {/* Policy Body */}
        <div className="bg-card border border-border p-8 rounded-2xl shadow-sm space-y-8 leading-relaxed text-sm text-muted">
          
          <section className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-text flex items-center gap-2">
              <Eye className="h-5 w-5 text-primary" /> 1. Information We Collect
            </h2>
            <p>
              We collect information to provide a better learning experience for all students. This includes:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-text">Account Information:</strong> Your name, email address, password, and avatar when you sign up.
              </li>
              <li>
                <strong className="text-text">Study Metrics:</strong> Progress on eBook chapters, completed coding challenges, quizzes scores, claimed certificates, and local study notes.
              </li>
              <li>
                <strong className="text-text">System Logs:</strong> IP address, device specs, browser types, and timestamp parameters to prevent abuse of the online Monaco compiler sandboxes.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-text flex items-center gap-2">
              <Lock className="h-5 w-5 text-primary" /> 2. How We Protect Your Data
            </h2>
            <p>
              Security is a top priority at <strong className="text-text">Virelith — Institute of Technology &amp; Learning</strong>. We implement modern security practices to safeguard your academic and personal records:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Passwords are securely encrypted on the Supabase authentication server using PostgreSQL pgcrypto/bcrypt functions.</li>
              <li>Personal notes saved inside LocalStorage are private to your device browser runtime.</li>
              <li>Secure SSL/TLS layers protect all active client transmissions.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-text flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" /> 3. Data Retention and Deletion
            </h2>
            <p>
              We retain account data for as long as your account remains active. You have full control over your profile and can edit biography, social links, or request account termination at any time by contacting our support desk.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-text flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" /> 4. Updates to this Policy
            </h2>
            <p>
              We may update this Privacy Policy as our learning suite features expand. Updates are indicated by the revision date at the top of this page.
            </p>
          </section>

        </div>

      </div>
    </div>
  );
}
