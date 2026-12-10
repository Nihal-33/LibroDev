'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from './ThemeProvider';
import { BookOpen, Code2, Sun, Moon, LayoutDashboard, User, LogOut, Menu, X, Shield } from 'lucide-react';
import VirelithLogo from './VirelithLogo';
import { createClient } from '@/lib/supabase/client';
import { ADMIN_AUTH_EVENT, ADMIN_USERNAME, clearAdminSession, getAdminSession, purgeLegacyAdminData } from '@/lib/admin-auth';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    let subscription: { unsubscribe: () => void } | null = null;

    const syncUser = async () => {
      purgeLegacyAdminData();
      const adminSess = getAdminSession();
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

      const { data } = supabase.auth.onAuthStateChange((_event: any, session: any) => {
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
    clearAdminSession();
    await supabase.auth.signOut();
    setUser(null);
    router.refresh();
    router.push('/');
  };

  const isAdminUser = user?.email === ADMIN_USERNAME;

  const navLinks = [
    { href: '/courses', label: 'Courses', icon: BookOpen },
    { href: '/playground', label: 'Playground', icon: Code2 },
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ...(isAdminUser ? [{ href: '/admin', label: 'Admin', icon: Shield }] : []),
  ];

  const isActive = (href: string) => pathname?.startsWith(href);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border glass transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center space-x-2 text-primary font-bold text-xl tracking-tight">
              <div className="p-1 bg-primary/5 rounded-xl flex items-center justify-center">
                <VirelithLogo className="h-8 w-8" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-heading text-text text-lg md:text-xl font-extrabold tracking-tight flex items-center gap-1.5">
                  <span className="text-[#2D68B8] dark:text-[#60A5FA]">VIRELITH</span>
                </span>
                <span className="hidden sm:block text-[9px] font-bold uppercase tracking-[0.14em] text-muted mt-0.5">
                  Institute of Technology &amp; Learning
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center space-x-1.5 text-sm font-medium transition-colors py-2 ${
                    isActive(link.href)
                      ? 'text-primary border-b-2 border-primary mt-[2px]'
                      : 'text-muted hover:text-text'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Controls (Auth, Theme, Mobile Toggle) */}
          <div className="flex items-center space-x-4">
            
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-muted hover:text-text hover:bg-black/5 dark:hover:bg-white/5 transition-colors focus:outline-none"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* User Auth Buttons */}
            {!loading && (
              <div className="hidden sm:flex items-center space-x-3">
                {user ? (
                  <div className="flex items-center space-x-4">
                    <Link
                      href={isAdminUser ? '/admin' : '/dashboard'}
                      className="flex items-center space-x-2 text-sm text-text font-medium hover:text-primary transition-colors"
                    >
                      {user.user_metadata?.avatar_url ? (
                        <img
                          src={user.user_metadata.avatar_url}
                          alt="Avatar"
                          className="h-8 w-8 rounded-full border border-primary/20"
                        />
                      ) : (
                        <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                          {user.email?.[0].toUpperCase()}
                        </div>
                      )}
                      <span className="hidden lg:inline">{user.user_metadata?.full_name || user.email}</span>
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="flex items-center space-x-1 text-sm text-muted hover:text-danger font-medium transition-colors"
                    >
                      <LogOut className="h-4 w-4" />
                      <span className="hidden md:inline">Sign Out</span>
                    </button>
                  </div>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="text-sm font-medium text-muted hover:text-text px-3 py-2 transition-colors"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/register"
                      className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-hover rounded-lg shadow-sm hover:shadow transition-all"
                    >
                      Start Free
                    </Link>
                  </>
                )}
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-muted hover:text-text hover:bg-black/5 dark:hover:bg-white/5 md:hidden transition-colors focus:outline-none"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-b border-border px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  isActive(link.href)
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted hover:bg-black/5 dark:hover:bg-white/5 hover:text-text'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{link.label}</span>
              </Link>
            );
          })}

          <div className="border-t border-border pt-4 mt-2">
            {user ? (
              <div className="space-y-2">
                <div className="flex items-center space-x-3 px-3 py-2">
                  <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                    {user.email?.[0].toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-text">{user.user_metadata?.full_name || 'Student'}</div>
                    <div className="text-xs text-muted">{user.email}</div>
                  </div>
                </div>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-base font-medium text-muted hover:bg-black/5 dark:hover:bg-white/5 hover:text-text"
                >
                  <User className="h-5 w-5" />
                  <span>My Profile</span>
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleSignOut();
                  }}
                  className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-base font-medium text-danger hover:bg-danger/10 text-left"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 px-3">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center px-4 py-2.5 border border-border text-sm font-medium text-muted hover:text-text rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-white bg-primary hover:bg-primary-hover rounded-lg transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
