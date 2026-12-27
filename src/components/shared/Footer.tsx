'use client';

import React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import VirelithLogo from './VirelithLogo';
import { GithubIcon, TwitterIcon, LinkedinIcon } from '@/components/shared/SocialIcons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = {
    courses: [
      { label: 'HTML & CSS', href: '/courses/html' },
      { label: 'JavaScript', href: '/courses/javascript' },
      { label: 'React 19', href: '/courses/react' },
      { label: 'Backend Dev', href: '/courses/backend' },
      { label: 'Python', href: '/courses/python' },
      { label: 'Java Essentials', href: '/courses/java' },
      { label: 'C++ Systems', href: '/courses/cpp' },
      { label: 'Blockchain', href: '/courses/blockchain' }
    ],
    platform: [
      { label: 'Coding Playground', href: '/playground' },
      { label: 'Certificates', href: '/dashboard' }
    ],
    company: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Course Rules & Terms', href: '/terms' }
    ]
  };

  return (
    <footer className="border-t border-border bg-card transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-10">
          
          {/* Logo & Description */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center space-x-2 text-primary font-bold text-xl">
              <div className="p-1 bg-primary/5 rounded-xl flex items-center justify-center">
                <VirelithLogo className="h-8 w-8" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-heading text-[#2D68B8] text-lg md:text-xl font-extrabold tracking-tight">
                  VIRELITH
                </span>
                <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted mt-0.5">
                  Institute of Technology &amp; Learning
                </span>
              </div>
            </Link>
            <p className="text-muted text-sm max-w-sm leading-relaxed">
              Building knowledge and creating futures by empowering students with practical tech skills, professional education, and innovative thinking.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com/Nihal-33"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-muted hover:text-text transition-colors"
              >
                <GithubIcon className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="text-muted hover:text-text transition-colors"
              >
                <TwitterIcon className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/nihal-jaiswal-0134573a8/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-muted hover:text-text transition-colors"
              >
                <LinkedinIcon className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Links Section 1 */}
          <div>
            <h3 className="font-heading text-text font-semibold text-sm uppercase tracking-wider mb-4">Courses</h3>
            <ul className="space-y-2">
              {links.courses.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-muted hover:text-primary text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Section 2 */}
          <div>
            <h3 className="font-heading text-text font-semibold text-sm uppercase tracking-wider mb-4">Platform</h3>
            <ul className="space-y-2">
              {links.platform.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-muted hover:text-primary text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Section 3 */}
          <div>
            <h3 className="font-heading text-text font-semibold text-sm uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-2">
              {links.company.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-muted hover:text-primary text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>&copy; {currentYear} Virelith — Institute of Technology &amp; Learning. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <Heart className="h-3 w-3 text-danger fill-danger" aria-hidden="true" />
            <span>Crafted with care by the Virelith Academic Team</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
