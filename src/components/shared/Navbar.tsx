'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from './ThemeProvider';
import { BookOpen, Code2, Sun, Moon, LayoutDashboard, User, LogOut, Menu, X, Shield } from 'lucide-react';
import VirelithLogo from './VirelithLogo';
import { createClient } from '@/lib/supabase/client';
import {
  ADMIN_AUTH_EVENT,
  clearAdminSession,
  fetchAdminSession,
  getAdminSession,
  isAdminUser as checkIsAdminUser,
  purgeLegacyAdminData,
} from '@/lib/admin-auth';

interface NavUser {
  id: string;
  email?: string;
  user_metadata?: {
    full_name?: string;
    avatar_url?: string;
    role?: string;
  };
}

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<NavUser | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    let subscription: { unsubscribe: () => void } | null = null;

    const syncUser = async () => {
      purgeLegacyAdminData();
      const adminSess = await fetchAdminSession(true);
      if (adminSess?.user) {
        setUser(adminSess.user);
        setLoading(false);
        return;
      }
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);
      setLoading(false);
    };

    async function checkUser() {
      await syncUser();

      const { data } = supabase.auth.onAuthStateChange((_event: string, session: { user?: NavUser } | null) => {
        const adminSess = getAdminSession();
        setUser(adminSess?.user || session?.user || null);
      });
      subscription = data.subscription;
    }

    const handleAdminChange = () => {
      void syncUser();
    };

    window.addEventListener(ADMIN_AUTH_EVENT, handleAdminChange);
    void checkUser();

    return () => {
      subscription?.unsubscribe();
      window.removeEventListener(ADMIN_AUTH_EVENT, handleAdminChange);
    };
  }, [supabase]);

  const handleSignOut = async () => {
    await clearAdminSession();
    await supabase.auth.signOut();
    setUser(null);
    router.refresh();
    router.push('/');
  };

  const isAdminUser = checkIsAdminUser(user);

  const navLinks = [
    { href: '/courses', label: 'Courses', icon: BookOpen },
    { href: '/playground', label: 'Playground', icon: Code2 },
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ...(isAdminUser ? [{ href: '/admin', label: 'Admin', icon: Shield }] : []),
  ];

  const isActive = (href: string) => pathname?.startsWith(href);

  return (
    <header className="print:hidden sticky top-0 z-50 w-full px-3 sm:px-6 pt-3 pb-1 pointer-events-none">
      <nav className="pointer-events-auto max-w-5xl mx-auto rounded-full border border-border/80 bg-card/90 backdrop-blur-md shadow-lg shadow-black/5 dark:shadow-black/30 px-3 sm:px-5 transition-all duration-300">
        <div className="flex justify-between h-13 items-center gap-3">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2 text-primary font-bold tracking-tight">
              <div className="p-1 bg-primary/5 rounded-full flex items-center justify-center">
                <VirelithLogo className="h-7 w-7" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-heading text-sm sm:text-base font-extrabold tracking-tight text-[#2D68B8] dark:text-[#60A5FA]">
                  VIRELITH
                </span>
                <span className="hidden lg:block text-[7.5px] font-bold uppercase tracking-[0.14em] text-muted mt-0.5">
                  Institute of Tech &amp; Learning
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1 bg-background/60 border border-border/60 rounded-full p-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    isActive(link.href)
                      ? 'bg-primary text-white shadow-xs'
                      : 'text-muted hover:text-text hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Controls (Auth, Theme, Mobile Toggle) */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-full text-muted hover:text-text hover:bg-black/5 dark:hover:bg-white/5 transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* User Auth Buttons */}
            {!loading && (
              <div className="hidden md:flex items-center gap-2">
                {user ? (
                  <div className="flex items-center gap-2">
                    <Link
                      href={isAdminUser ? '/admin' : '/dashboard'}
                      className="flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-full bg-background/70 border border-border/70 text-xs text-text font-semibold hover:border-primary/40 transition-colors"
                    >
                      {user.user_metadata?.avatar_url ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={user.user_metadata.avatar_url}
                          alt="Avatar"
                          className="h-6 w-6 rounded-full border border-primary/20"
                        />
                      ) : (
                        <div className="h-6 w-6 rounded-full bg-primary/15 text-primary flex items-center justify-center text-[11px] font-bold">
                          {user.email?.[0].toUpperCase()}
                        </div>
                      )}
                      <span className="hidden lg:inline max-w-[130px] truncate">
                        {user.user_metadata?.full_name || user.email}
                      </span>
                    </Link>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs text-muted hover:text-danger hover:bg-danger/10 font-semibold transition-colors cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span className="hidden md:inline">Sign Out</span>
                    </button>
                  </div>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="text-xs font-semibold text-muted hover:text-text px-3 py-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/register"
                      className="inline-flex items-center justify-center px-4 py-1.5 text-xs font-bold text-white bg-primary hover:bg-primary-hover rounded-full shadow-xs transition-all"
                    >
                      Start Free
                    </Link>
                  </>
                )}
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-muted hover:text-text hover:bg-black/5 dark:hover:bg-white/5 md:hidden transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Floating Rounded Dropdown */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden mt-2 max-w-5xl mx-auto rounded-2xl border border-border bg-card/95 backdrop-blur-md shadow-xl px-4 py-3 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  isActive(link.href)
                    ? 'bg-primary text-white'
                    : 'text-muted hover:bg-black/5 dark:hover:bg-white/5 hover:text-text'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{link.label}</span>
              </Link>
            );
          })}

          <div className="border-t border-border pt-3 mt-2">
            {user ? (
              <div className="space-y-2">
                <div className="flex items-center gap-3 px-3 py-1.5">
                  <div className="h-9 w-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                    {user.email?.[0].toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-text truncate">
                      {user.user_metadata?.full_name || 'Student'}
                    </div>
                    <div className="text-xs text-muted truncate">{user.email}</div>
                  </div>
                </div>
                <Link
                  href={isAdminUser ? '/admin' : '/dashboard'}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-muted hover:bg-black/5 dark:hover:bg-white/5 hover:text-text"
                >
                  {isAdminUser ? <Shield className="h-4 w-4 text-primary" /> : <User className="h-4 w-4" />}
                  <span>{isAdminUser ? 'Admin Control Center' : 'My Profile'}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    void handleSignOut();
                  }}
                  className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-danger hover:bg-danger/10 text-left cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5 px-1">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center px-4 py-2 border border-border text-xs font-semibold text-muted hover:text-text rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold text-white bg-primary hover:bg-primary-hover rounded-full transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
