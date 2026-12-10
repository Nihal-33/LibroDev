'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { Mail, AlertCircle, CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';
import VirelithLogo from '@/components/shared/VirelithLogo';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const handleResetRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSent(false);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
      redirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
    });
    setLoading(false);

    if (resetError) {
      setError(resetError.message);
    } else {
      setSent(true);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-16 bg-gradient-to-b from-background to-card">
      <div className="w-full max-w-md space-y-8 bg-card border border-border p-8 rounded-2xl shadow-xl">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center space-x-2 text-primary font-bold text-xl">
            <div className="p-1 bg-primary/5 rounded-xl flex items-center justify-center">
              <VirelithLogo className="h-9 w-9" />
            </div>
            <span className="font-heading text-[#2D68B8] dark:text-[#60A5FA] text-lg md:text-xl font-extrabold tracking-tight">
              VIRELITH
            </span>
          </Link>
          <h2 className="font-heading text-2xl font-bold text-text tracking-tight">
            Reset your password
          </h2>
          <p className="text-sm text-muted">
            Enter your account email and we&apos;ll send you a secure sign-in recovery link.
          </p>
        </div>

        {error && (
          <div className="p-4 bg-danger/10 border border-danger/20 rounded-xl flex items-center gap-3 text-sm text-danger">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {sent && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/25 rounded-xl flex items-start gap-3 text-sm text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" />
            <span>
              If an account exists for <strong>{email.trim().toLowerCase()}</strong>, a recovery link has been sent.
            </span>
          </div>
        )}

        <form onSubmit={handleResetRequest} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-text" htmlFor="reset-email">
              Email address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
              <input
                id="reset-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center py-3 bg-primary hover:bg-primary-hover text-white rounded-xl font-semibold shadow-md transition-all gap-2 disabled:opacity-50"
          >
            {loading ? 'Sending Link...' : 'Send Recovery Link'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="text-center text-sm">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-primary hover:text-primary-hover font-semibold"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
