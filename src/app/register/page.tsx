'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Mail, Lock, User, AlertCircle, ArrowRight } from 'lucide-react';
import VirelithLogo from '@/components/shared/VirelithLogo';
import { GithubIcon, GoogleIcon } from '@/components/shared/SocialIcons';

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
      // Wait for a few seconds then redirect to login or dashboard
      setTimeout(() => {
        router.push('/login');
      }, 3000);
    }
  };

  const handleOAuthSignIn = async (provider: 'google' | 'github') => {
    setError(null);
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setError(error.message);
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
            <span className="font-heading text-[#2D68B8] dark:text-[#60A5FA] text-lg md:text-xl font-extrabold tracking-tight">VIRELITH</span>
          </Link>
          <h2 className="font-heading text-2xl font-bold text-text tracking-tight">Create your free account</h2>
          <p className="text-sm text-muted">
            Join thousands of active developer learners.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-4 bg-danger/10 border border-danger/20 rounded-xl flex items-center gap-3 text-sm text-danger">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Success Alert */}
        {success && (
          <div className="p-4 bg-success/10 border border-success/20 rounded-xl text-sm text-success">
            Account created successfully! Please check your email for the confirmation link, or proceed to sign in. Redirecting...
          </div>
        )}

        {/* Registration Form */}
        <form onSubmit={handleSignUp} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-text" htmlFor="fullname">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
              <input
                id="fullname"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Doe"
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-text" htmlFor="email">Email address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-text" htmlFor="password">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 8 characters"
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || success}
            className="w-full flex items-center justify-center py-3 bg-primary hover:bg-primary-hover text-white rounded-xl font-semibold shadow-md transition-all gap-2 disabled:opacity-50"
          >
            {loading ? 'Creating Account...' : 'Get Started'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Separator */}
        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-border"></div>
          <span className="flex-shrink mx-4 text-muted text-xs uppercase tracking-wider font-semibold">Or register with</span>
          <div className="flex-grow border-t border-border"></div>
        </div>

        {/* OAuth Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => handleOAuthSignIn('google')}
            className="flex items-center justify-center py-2.5 border border-border bg-background rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors gap-2 text-sm font-medium"
          >
            <GoogleIcon className="h-4 w-4 text-muted" />
            Google
          </button>
          <button
            onClick={() => handleOAuthSignIn('github')}
            className="flex items-center justify-center py-2.5 border border-border bg-background rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors gap-2 text-sm font-medium"
          >
            <GithubIcon className="h-4 w-4 text-muted" />
            GitHub
          </button>
        </div>

        {/* Redirect to login */}
        <div className="text-center text-sm">
          <span className="text-muted">Already have an account? </span>
          <Link href="/login" className="text-primary hover:text-primary-hover font-semibold">
            Sign in
          </Link>
        </div>

      </div>
    </div>
  );
}
