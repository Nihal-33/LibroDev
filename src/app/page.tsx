import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Award,
  Zap,
  Terminal,
  Layers,
  Cpu,
  Globe,
  Blocks,
  BookOpenCheck,
  Trophy,
  Lightbulb,
  Image as ImageIcon,
  QrCode,
  IndianRupee,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { coursesMeta, PLAYGROUND_CHALLENGE_COUNT } from '@/lib/courses-meta';
import { getCoursePriceInr, isPaidCourse } from '@/lib/course-payments';
import VirelithLogo from '@/components/shared/VirelithLogo';
import HeroShowcase from '@/components/home/HeroShowcase';
import FaqAccordion from '@/components/home/FaqAccordion';

export default function Home() {
  const publishedCourses = coursesMeta.filter((course) => course.status === 'published');
  const totalModules = publishedCourses.reduce((acc, course) => acc + course.moduleCount, 0);
  const freeCourses = publishedCourses.filter((course) => !isPaidCourse(course.slug));
  const blockchainCourse = publishedCourses.find((course) => course.slug === 'blockchain');
  const blockchainPrice = getCoursePriceInr('blockchain') || 50;

  const countTrack = (slugs: string[]) => {
    const matched = publishedCourses.filter((c) => slugs.includes(c.slug));
    const modules = matched.reduce((acc, c) => acc + c.moduleCount, 0);
    return `${matched.length} ${matched.length === 1 ? 'Book' : 'Books'} · ${modules} Modules`;
  };

  const tracks = [
    {
      title: 'Frontend & Web Craft',
      subtitle: 'HTML5 · CSS3 · JavaScript ES6+ · React 19 · AngularJS',
      summary:
        'Build accessible semantic interfaces, responsive layouts, React 19 components & hooks, and structured frontends.',
      meta: countTrack(['html', 'css', 'javascript', 'react', 'angularjs']),
      accessBadge: 'Free Track',
      icon: Globe,
      href: '/courses/react',
    },
    {
      title: 'Core & Backend Engineering',
      subtitle: 'Node.js & Express · PostgreSQL · Python 3 · Java · C++17',
      summary:
        'Architect REST APIs, relational & NoSQL databases, RBAC security, STL & Collections, and production problem solving.',
      meta: countTrack(['backend', 'python', 'java', 'cpp']),
      accessBadge: 'Free Track',
      icon: Cpu,
      href: '/courses/backend',
    },
    {
      title: 'Web3 & Blockchain Systems',
      subtitle: 'Distributed Ledgers · Solidity · Smart Contracts',
      summary:
        'Explore cryptographic hashing, consensus, token standards, Hyperledger Fabric, and smart contract security.',
      meta: countTrack(['blockchain']),
      accessBadge: `₹${blockchainPrice} UPI Pro`,
      icon: Blocks,
      href: '/courses/blockchain',
    },
  ];

  const stats = [
    {
      label: `${totalModules} Interactive Modules`,
      value: `${publishedCourses.length} Courses`,
      icon: BookOpen,
      color: 'text-[#086959]',
    },
    {
      label: 'Easy, Medium & Hard',
      value: `${PLAYGROUND_CHALLENGE_COUNT} Challenges`,
      icon: Trophy,
      color: 'text-[#2D68B8]',
    },
    {
      label: 'HTML, CSS, JS, React, Node, Py, Java, C++, Sol',
      value: '9 Runtimes',
      icon: Code2,
      color: 'text-emerald-600',
    },
    {
      label: 'Live QR Scan + Signature',
      value: 'Verified Certs',
      icon: Award,
      color: 'text-amber-700',
    },
  ];

  const features = [
    {
      title: 'Structured eBooks',
      description:
        'Modular, step-by-step lessons featuring clear Definition blocks, Core Concept takeaways, comparison tables, and syntax references.',
      icon: BookOpenCheck,
    },
    {
      title: 'Dedicated Module Diagrams',
      description:
        'Master complex topics visually with custom SVG architecture diagrams across all published engineering tracks.',
      icon: ImageIcon,
    },
    {
      title: `${PLAYGROUND_CHALLENGE_COUNT} Tiered Coding Challenges`,
      description:
        'Practice curated challenges graded across Easy, Medium, and Hard difficulty with instant Show Hint toggles and automated verification.',
      icon: Lightbulb,
    },
    {
      title: 'Multi-Language Monaco IDE (Open Access)',
      description:
        'Open immediately without login. Practice JavaScript (ES6+), Node.js & Express, React 19 JSX previews, live HTML/CSS, Python 3, Java, C++, and Solidity in your browser.',
      icon: Terminal,
    },
    {
      title: 'Adaptive Quizzes & 20-Question Final Exams',
      description:
        'Pass any module quiz on your 1st attempt to advance straight to the next module, or answer a follow-up question from that same module—then qualify for the 20-question final exam (70% pass).',
      icon: Zap,
    },
    {
      title: 'QR-Verified Executive Certificates',
      description:
        'Claim an executive PDF certificate with the lead instructor\'s authorized digital signature, unique Credential ID, and cross-device QR verification.',
      icon: QrCode,
    },
  ];

  const faqItems = [
    {
      question: 'Which courses are free and how does Blockchain Pro access work?',
      answer: `Nine core tracks are free to read and practice: HTML, CSS, Modern JavaScript, React 19, AngularJS, Python, Java, C++, and Backend Development. ${blockchainCourse?.title || 'Blockchain Technology'} (${blockchainCourse?.moduleCount || 14} modules) is available for a one-time ₹${blockchainPrice} UPI enrollment with UTR verification.`,
    },
    {
      question: `How do the ${PLAYGROUND_CHALLENGE_COUNT} Coding Challenges and Playground access work?`,
      answer: `Anyone can open the Coding Playground directly—no login required—to code across 9 runtimes and practice all ${PLAYGROUND_CHALLENGE_COUNT} challenges (Easy, Medium, and Hard) with Show Hint support. You can also browse the full catalog of ${publishedCourses.length} courses before signing in to read lessons.`,
    },
    {
      question: 'How do adaptive module quizzes, 20-Mark Final Exams, and QR-verified PDF certificates work?',
      answer:
        'Get a module quiz right on your 1st attempt and you advance automatically to the next module; miss an answer and a follow-up question from that same module is added. Completing 100% of modules unlocks the 20-question Final Exam (70% pass requirement) and your signed QR-verified PDF certificate.',
    },
    {
      question: 'Do I need to install Python, Java, C++, Node.js, React, or Solidity locally?',
      answer:
        'No local setup is required. Both inline lesson editors and the open Coding Playground run JavaScript, Node.js/Express, React 19 JSX previews, HTML/CSS previews, Python, Java, C++, and Solidity directly in your browser.',
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* 1. CERTIFICATE-THEMED HERO SECTION */}
      <section className="relative pt-10 pb-16 sm:pt-16 sm:pb-24 bg-gradient-to-b from-[#F4FBF8] via-background to-[#ECFDF5]/60 overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 420 180"
          className="pointer-events-none absolute top-0 right-0 w-72 sm:w-[480px] h-auto opacity-85"
        >
          <path d="M420,0 L420,170 C310,130 220,120 110,40 C70,12 30,5 0,0 Z" fill="#ECFDF5" />
          <path d="M420,0 L420,120 C340,95 260,75 180,20 C150,5 120,2 95,0 Z" fill="#D1FAE5" opacity="0.7" />
          <path d="M420,140 C310,105 210,88 120,15" fill="none" stroke="#A7F3D0" strokeWidth="1.2" />
          <path d="M420,112 C330,82 240,65 160,8" fill="none" stroke="#A7F3D0" strokeWidth="0.9" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 460 190"
          className="pointer-events-none absolute bottom-0 left-0 w-72 sm:w-[460px] h-auto opacity-80"
        >
          <path d="M0,190 L0,20 C115,65 225,80 345,155 C385,178 425,186 460,190 Z" fill="#ECFDF5" />
          <path d="M0,190 L0,68 C95,105 185,120 275,172 C305,184 335,188 365,190 Z" fill="#D1FAE5" opacity="0.7" />
          <path d="M0,45 C120,88 220,105 335,176" fill="none" stroke="#A7F3D0" strokeWidth="1.2" />
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-emerald-200 shadow-xs text-[11px] font-bold uppercase tracking-wider text-amber-800">
                <VirelithLogo className="h-4 w-4" />
                <span>VIRELITH · Institute of Technology &amp; Learning</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-text leading-[1.08]">
                Building Knowledge. <span className="text-[#086959]">Creating Futures.</span>
              </h1>

              <p className="text-sm sm:text-lg text-muted font-normal max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Earn verified certificates signed by Virelith Institute. Master skills through {publishedCourses.length} structured courses, {totalModules} visual modules, {PLAYGROUND_CHALLENGE_COUNT} coding challenges, and comprehensive final exams.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-2 text-xs font-medium text-muted">
                <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-800 font-semibold">
                  Blockchain &amp; Solidity · ₹{blockchainPrice} UPI
                </span>
                <span className="px-3 py-1 rounded-full bg-white/90 border border-emerald-200 text-text">
                  {freeCourses.length} Core Tracks · Free
                </span>
              </div>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3.5 pt-1">
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-transparent text-sm sm:text-base font-semibold rounded-xl text-white bg-[#086959] hover:bg-[#0A7C69] shadow-lg hover:shadow-xl transition-all gap-2"
                >
                  Explore All {publishedCourses.length} Courses
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  href="/playground"
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-emerald-200 text-sm sm:text-base font-semibold rounded-xl text-text bg-white/90 hover:bg-emerald-50/70 transition-colors gap-2 shadow-xs"
                >
                  <Code2 className="h-5 w-5 text-[#086959]" />
                  Start Coding Challenges
                </Link>
              </div>
            </div>

            <HeroShowcase
              courseCount={publishedCourses.length}
              challengeCount={PLAYGROUND_CHALLENGE_COUNT}
            />
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="py-10 sm:py-12 border-t border-b border-emerald-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="text-center space-y-2 p-4 rounded-2xl bg-[#F4FBF8] border border-emerald-100"
                >
                  <div className="inline-flex items-center justify-center p-3 bg-white rounded-xl border border-emerald-200/70 mb-1 shadow-xs">
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="text-xl sm:text-3xl font-extrabold text-text tracking-tight font-heading">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-muted font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CURATED LEARNING TRACKS */}
      <section className="py-16 sm:py-24 bg-[#FAFDFB] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#086959] uppercase tracking-widest">
                <Layers className="h-3.5 w-3.5" />
                <span>Curated Engineering Tracks</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-text tracking-tight">
                Focused paths, verified outcomes.
              </h2>
              <p className="text-muted text-base sm:text-lg leading-relaxed">
                {publishedCourses.length} structured courses organized into three engineering disciplines, each concluding with a comprehensive final exam and a verified digital certificate.
              </p>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-text hover:bg-text/90 text-sm font-semibold text-white transition-all shrink-0 shadow-sm"
            >
              Browse Full Catalog ({publishedCourses.length} Books) &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {tracks.map((track) => {
              const Icon = track.icon;
              return (
                <Link
                  key={track.title}
                  href={track.href}
                  className="group relative bg-white rounded-2xl border border-emerald-200/80 hover:border-[#086959]/50 p-6 sm:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#086959]/0 via-[#086959]/70 to-[#086959]/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="h-12 w-12 rounded-2xl bg-[#ECFDF5] border border-emerald-200 text-[#086959] flex items-center justify-center group-hover:bg-[#086959] group-hover:text-white transition-colors">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted bg-[#F8FAFC] border border-border px-3 py-1 rounded-full">
                          {track.meta}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            track.accessBadge.includes('UPI')
                              ? 'bg-amber-500/10 text-amber-800 border border-amber-500/30'
                              : 'bg-emerald-500/10 text-[#086959] border border-emerald-500/25'
                          }`}
                        >
                          {track.accessBadge}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-heading text-xl font-bold text-text group-hover:text-[#086959] transition-colors">
                        {track.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#086959] tracking-wide">
                        {track.subtitle}
                      </p>
                      <p className="text-sm text-muted leading-relaxed pt-1">{track.summary}</p>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-emerald-100 flex items-center justify-between text-xs font-semibold text-text group-hover:text-[#086959] transition-colors">
                    <span>Explore Track</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PLATFORM FEATURES & CREDENTIAL SPOTLIGHT */}
      <section className="py-16 sm:py-24 bg-white border-t border-b border-emerald-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-14 space-y-4">
            <h2 className="text-xs font-bold text-[#086959] uppercase tracking-widest">
              Built For Verified Mastery
            </h2>
            <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-text tracking-tight text-balance">
              Academic rigor meets <span className="whitespace-nowrap">hands-on</span> practice.
            </p>
            <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto">
              Cleanly partitioned theory, visual topic diagrams, multi-language browser execution, and QR-verifiable certificates—all under one roof.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-[#FAFDFB] p-6 sm:p-8 rounded-2xl border border-emerald-100 hover:border-[#086959]/40 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="h-12 w-12 bg-[#ECFDF5] border border-emerald-200/70 rounded-xl text-[#086959] flex items-center justify-center transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-heading text-text font-bold text-lg">{feature.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            <div className="relative rounded-2xl border border-emerald-200 bg-gradient-to-br from-[#ECFDF5]/90 via-white to-white p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-sm overflow-hidden">
              <div className="space-y-4 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-emerald-300 text-[#086959] text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Executive Credentials</span>
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-text">
                  Clean PDF Certificates with Live QR Verification
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  Every earned certificate carries the official Virelith crest, Nihal&apos;s authorized digital signature, a unique Credential ID, and a scannable QR verification link.
                </p>
                <ul className="space-y-2 text-xs text-muted">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#086959] shrink-0" />
                    <span>Instant 1-click landscape PDF export ready for LinkedIn &amp; resumes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#086959] shrink-0" />
                    <span>Signed cryptographic verification link works across all devices</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 flex flex-wrap items-center justify-end gap-2 border-t border-emerald-200/70 relative z-10">
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#086959] hover:bg-[#0A7C69] text-sm font-semibold text-white shadow-sm transition-all"
                >
                  Get Certified
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-amber-300/70 bg-gradient-to-br from-amber-50/90 via-white to-white p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-sm">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-amber-300 text-amber-800 text-xs font-bold uppercase tracking-wider">
                  <IndianRupee className="h-3.5 w-3.5" />
                  <span>Instant UPI Enrollment</span>
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-text">
                  {blockchainCourse?.title || 'Blockchain Technology'} Pro Track (&#8377;{blockchainPrice})
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  While {freeCourses.length} foundational programming courses remain free, our {blockchainCourse?.moduleCount || 0}-module Blockchain &amp; Solidity curriculum unlocks lifetime access and final exam eligibility for &#8377;{blockchainPrice} via UPI.
                </p>
                <ul className="space-y-2 text-xs text-muted">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-600 shrink-0" />
                    <span>Pay via any UPI app (GPay, PhonePe, Paytm) using QR or UPI ID</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-600 shrink-0" />
                    <span>Submit your 12-digit UTR number for verified enrollment &amp; exam access</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-amber-200/70">
                <span className="text-xs font-semibold text-text">
                  {blockchainCourse?.moduleCount || 0} Modules · Verified Cert
                </span>
                <Link
                  href="/courses/blockchain"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#086959] hover:bg-[#0A7C69] text-sm font-semibold text-white shadow-sm transition-all"
                >
                  View Blockchain Track
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. METHODOLOGY ROADMAP */}
      <section className="py-16 sm:py-24 bg-[#FAFDFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
            <h2 className="text-xs font-bold text-[#086959] uppercase tracking-widest">
              How It Works
            </h2>
            <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-text tracking-tight">
              Your Roadmap to Certification
            </p>
            <p className="text-muted text-base sm:text-lg">
              Follow our structured curriculum workflow from reading partitioned modules to earning verified QR credentials.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-emerald-200 -translate-x-1/2 pointer-events-none" />

            <div className="space-y-10 sm:space-y-12">
              <div className="relative flex flex-col md:flex-row items-start md:items-center">
                <div className="absolute left-4 md:left-1/2 h-8 w-8 rounded-full border-4 border-background bg-[#086959] text-white flex items-center justify-center font-bold text-xs -translate-x-1/2 z-10 shadow">
                  1
                </div>
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 md:text-right">
                  <div className="bg-white p-5 sm:p-6 rounded-xl border border-emerald-200/80 inline-block text-left shadow-sm">
                    <h4 className="font-heading text-text font-bold text-md mb-2">
                      Read Interactive Guides &amp; Diagrams
                    </h4>
                    <p className="text-sm text-muted">
                      Study neatly sectioned definitions, comparison tables, code blocks, and topic-dedicated diagrams across {totalModules} modules.
                    </p>
                  </div>
                </div>
                <div className="w-full md:w-1/2" />
              </div>

              <div className="relative flex flex-col md:flex-row items-start md:items-center">
                <div className="absolute left-4 md:left-1/2 h-8 w-8 rounded-full border-4 border-background bg-[#086959] text-white flex items-center justify-center font-bold text-xs -translate-x-1/2 z-10 shadow">
                  2
                </div>
                <div className="w-full md:w-1/2 hidden md:block" />
                <div className="w-full md:w-1/2 pl-12 md:pl-12">
                  <div className="bg-white p-5 sm:p-6 rounded-xl border border-emerald-200/80 inline-block shadow-sm">
                    <h4 className="font-heading text-text font-bold text-md mb-2">
                      Solve Easy, Medium &amp; Hard Challenges
                    </h4>
                    <p className="text-sm text-muted">
                      Practice {PLAYGROUND_CHALLENGE_COUNT} curated coding challenges in the Playground with Show Hint guidance and live compiler feedback.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative flex flex-col md:flex-row items-start md:items-center">
                <div className="absolute left-4 md:left-1/2 h-8 w-8 rounded-full border-4 border-background bg-[#086959] text-white flex items-center justify-center font-bold text-xs -translate-x-1/2 z-10 shadow">
                  3
                </div>
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 md:text-right">
                  <div className="bg-white p-5 sm:p-6 rounded-xl border border-emerald-200/80 inline-block text-left shadow-sm">
                    <h4 className="font-heading text-text font-bold text-md mb-2">
                      Pass Quizzes &amp; 20-Mark Final Exam
                    </h4>
                    <p className="text-sm text-muted">
                      Answer module quizzes cleanly on your 1st attempt to jump right into the next chapter, then complete all modules to pass the 20-question Final Exam (70%+).
                    </p>
                  </div>
                </div>
                <div className="w-full md:w-1/2" />
              </div>

              <div className="relative flex flex-col md:flex-row items-start md:items-center">
                <div className="absolute left-4 md:left-1/2 h-8 w-8 rounded-full border-4 border-background bg-[#086959] text-white flex items-center justify-center font-bold text-xs -translate-x-1/2 z-10 shadow">
                  4
                </div>
                <div className="w-full md:w-1/2 hidden md:block" />
                <div className="w-full md:w-1/2 pl-12 md:pl-12">
                  <div className="bg-white p-5 sm:p-6 rounded-xl border border-emerald-200/80 inline-block shadow-sm">
                    <h4 className="font-heading text-text font-bold text-md mb-2">
                      Claim &amp; Verify Your Signed PDF Certificate
                    </h4>
                    <p className="text-sm text-muted">
                      Download your official PDF certificate with an instructor signature and a scannable QR verification code.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQs SECTION */}
      <section className="py-16 sm:py-24 bg-white border-t border-emerald-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 space-y-4">
            <h2 className="text-xs font-bold text-[#086959] uppercase tracking-widest">
              Questions
            </h2>
            <p className="font-heading text-3xl sm:text-4xl font-extrabold text-text tracking-tight">
              Frequently Asked Questions
            </p>
          </div>

          <FaqAccordion items={faqItems} />
        </div>
      </section>

      {/* 7. CALL TO ACTION */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-[#064E43] via-[#086959] to-[#0A7C69] text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6 sm:space-y-8">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Ready to learn, code, and earn your certificate?
          </h2>
          <p className="text-emerald-100 text-base sm:text-lg md:text-xl max-w-2xl mx-auto font-light">
            Start any of our {freeCourses.length} free courses or unlock {blockchainCourse?.title || 'Blockchain Technology'} for &#8377;{blockchainPrice}—then prove your skills across {PLAYGROUND_CHALLENGE_COUNT} challenges and 20-mark final exams.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-emerald-50 text-[#086959] font-bold rounded-xl shadow-lg transition-all gap-2"
            >
              Sign Up For Free
              <ArrowRight className="h-5 w-5 text-[#086959]" />
            </Link>
            <Link
              href="/playground"
              className="inline-flex items-center justify-center px-8 py-4 border border-white bg-white/15 hover:bg-white/25 text-white font-bold rounded-xl transition-all"
            >
              Open Coding Playground
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
