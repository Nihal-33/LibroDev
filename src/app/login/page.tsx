'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import {
  fetchAdminSession,
  loginAdminWithCredentials,
  purgeLegacyAdminData,
} from '@/lib/admin-auth';
import { Mail, Lock, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import VirelithLogo from '@/components/shared/VirelithLogo';
import { GithubIcon, GoogleIcon } from '@/components/shared/SocialIcons';

function getSafeNextPath(rawNext: string | null): string {
  if (!rawNext) return '/dashboard';
  if (rawNext.startsWith('/') && !rawNext.startsWith('//')) {
    return rawNext;
  }
  return '/dashboard';
}

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlError = searchParams.get('error');
  const safeNext = getSafeNextPath(searchParams.get('next'));

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(urlError);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [needsConfirmationEmail, setNeedsConfirmationEmail] = useState<string | null>(null);
  const [resending, setResending] = useState(false);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setInfoMessage(null);
    setNeedsConfirmationEmail(null);
    purgeLegacyAdminData();

    const trimmedIdentifier = email.trim();
    if (!trimmedIdentifier || !password) {
      setError('Please enter your email/username and password.');
      setLoading(false);
      return;
    }

    // Admin username login (verified strictly server-side via HttpOnly cookie)
    if (!trimmedIdentifier.includes('.')) {
      const res = await loginAdminWithCredentials(trimmedIdentifier, password);
      if (!res.ok) {
        setError(res.error);
        setLoading(false);
        return;
      }

      router.refresh();
      router.push('/admin');
      return;
    }

    const cleanEmail = trimmedIdentifier.toLowerCase();
    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });

    if (signInError) {
      const msg = signInError.message || 'Sign in failed';
      if (msg.toLowerCase().includes('email not confirmed')) {
        setNeedsConfirmationEmail(cleanEmail);
        setError('Your email address is not confirmed yet. Check your inbox or resend the verification link below.');
      } else if (msg.toLowerCase().includes('invalid login credentials')) {
        setError('Invalid email or password. Please check your credentials and try again.');
      } else {
        setError(msg);
      }
      setLoading(false);
      return;
    }

    if (!data?.session) {
      setError('Sign in succeeded but no active session was created. Please try again.');
      setLoading(false);
      return;
    }

    // Best-effort sync of signed-in user record so Admin Users list always reflects active accounts
    try {
      const signedUser = data.session.user;
      const resolvedName =
        (typeof signedUser.user_metadata?.full_name === 'string' && signedUser.user_metadata.full_name) ||
        cleanEmail.split('@')[0] ||
        'Student';
      await supabase.from('users').upsert(
        {
          id: signedUser.id,
          email: signedUser.email || cleanEmail,
          full_name: resolvedName,
          role: 'student',
        },
        { onConflict: 'id' }
      );
      const cached = JSON.parse(localStorage.getItem('mock_users') || '[]') as Array<{
        id?: string;
        email?: string;
      }>;
      if (!cached.some((u) => u.id === signedUser.id || u.email === cleanEmail)) {
        cached.push({
          id: signedUser.id,
          email: signedUser.email || cleanEmail,
          full_name: resolvedName,
          role: 'student',
          streak: 0,
          total_points: 0,
          level: 1,
          created_at: new Date().toISOString(),
        } as { id?: string; email?: string });
        localStorage.setItem('mock_users', JSON.stringify(cached));
      }
    } catch {
      // Ignore non-fatal sync failures
    }

    // Check if the authenticated user holds admin privileges in Supabase
    const adminSess = await fetchAdminSession(true);
    router.refresh();
    if (adminSess?.user && safeNext === '/admin') {
      router.push('/admin');
    } else {
      router.push(safeNext === '/admin' ? '/dashboard' : safeNext);
    }
  };

  const handleResendConfirmation = async () => {
    if (!needsConfirmationEmail) return;
    setResending(true);
    setError(null);
    setInfoMessage(null);
    const { error: resendErr } = await supabase.auth.resend({
      type: 'signup',
      email: needsConfirmationEmail,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    setResending(false);
    if (resendErr) {
      setError(resendErr.message);
    } else {
      setInfoMessage(`Verification email resent to ${needsConfirmationEmail}.`);
    }
  };

  const handleOAuthSignIn = async (provider: 'google' | 'github') => {
    setError(null);
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(safeNext)}`,
      },
    });

    if (oauthError) {
      if (oauthError.message.toLowerCase().includes('provider is not enabled')) {
        setError(
          `${provider === 'google' ? 'Google' : 'GitHub'} sign-in is not enabled yet. Please sign in with your email and password.`
        );
      } else {
        setError(oauthError.message);
      }
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-16 bg-gradient-to-b from-background to-card">
      <div className="w-full max-w-md space-y-8 bg-card border border-border p-8 rounded-2xl shadow-xl transition-all">
        {/* Brand Header */}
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
            Sign in to your account
          </h2>
          <p className="text-sm text-muted">Start learning, practicing, and building today.</p>
        </div>

        {/* Info Alert */}
        {infoMessage && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/25 rounded-xl flex items-center gap-3 text-sm text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
            <span>{infoMessage}</span>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="p-4 bg-danger/10 border border-danger/20 rounded-xl space-y-2 text-sm text-danger">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              <span>{error}</span>
            </div>
            {needsConfirmationEmail && (
              <button
                type="button"
                onClick={handleResendConfirmation}
                disabled={resending}
                className="text-xs font-semibold underline hover:opacity-80 disabled:opacity-50"
              >
                {resending ? 'Sending confirmation link...' : 'Resend Confirmation Email'}
              </button>
            )}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSignIn} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-text" htmlFor="email">
              Email or Admin Username
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
              <input
                id="email"
                type="text"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com or admin username"
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-sm font-semibold text-text" htmlFor="password">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs text-primary hover:text-primary-hover font-medium"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
              <input
                id="password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center py-3 bg-primary hover:bg-primary-hover text-white rounded-xl font-semibold shadow-md transition-all gap-2 disabled:opacity-50"
          >
            {loading ? 'Signing In...' : 'Sign In'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Separator */}
        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-border"></div>
          <span className="flex-shrink mx-4 text-muted text-xs uppercase tracking-wider font-semibold">
            Or continue with
          </span>
          <div className="flex-grow border-t border-border"></div>
        </div>

        {/* OAuth Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => handleOAuthSignIn('google')}
            className="flex items-center justify-center py-2.5 border border-border bg-background rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors gap-2 text-sm font-medium"
          >
            <GoogleIcon className="h-4 w-4 text-muted" />
            Google
          </button>
          <button
            type="button"
            onClick={() => handleOAuthSignIn('github')}
            className="flex items-center justify-center py-2.5 border border-border bg-background rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors gap-2 text-sm font-medium"
          >
            <GithubIcon className="h-4 w-4 text-muted" />
            GitHub
          </button>
        </div>

        {/* Signup redirection */}
        <div className="text-center text-sm">
          <span className="text-muted">Don&apos;t have an account? </span>
          <Link href="/register" className="text-primary hover:text-primary-hover font-semibold">
            Sign up for free
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center px-4 py-16 text-sm text-muted">
          Loading sign-in form...
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
