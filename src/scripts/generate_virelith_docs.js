/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');
const { jsPDF } = require('jspdf');

const OUTPUT_DIR = path.resolve(__dirname, '..', '..', 'docs');
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Brand Palette matching Virelith Executive Certificate Theme
const COLORS = {
  emerald: [8, 105, 89],       // #086959
  emeraldDark: [6, 78, 67],    // #064E43
  mintSoft: [236, 253, 245],   // #ECFDF5
  mintMid: [209, 250, 229],    // #D1FAE5
  royalBlue: [45, 104, 184],   // #2D68B8
  amber: [180, 83, 9],         // #B45309
  amberBg: [255, 251, 235],    // #FFFBEB
  slate900: [15, 23, 42],      // #0F172A
  slate700: [51, 65, 85],      // #334155
  slate500: [100, 116, 139],   // #64748B
  slate200: [226, 232, 240],   // #E2E8F0
  slate100: [241, 245, 249],   // #F1F5F9
  bgLight: [248, 250, 252],    // #F8FAFC
  white: [255, 255, 255],
};

class DocBuilder {
  constructor(meta) {
    this.meta = meta;
    this.doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    this.pageW = 210;
    this.pageH = 297;
    this.marginL = 16;
    this.marginR = 16;
    this.contentW = this.pageW - this.marginL - this.marginR; // 178mm
    this.y = 30;
    this.drawCoverPage();
    this.newPage();
  }

  drawCoverPage() {
    const { doc } = this;
    // Outer double certificate frame
    doc.setDrawColor(...COLORS.emerald);
    doc.setLineWidth(0.9);
    doc.rect(8, 8, 194, 281);
    doc.setDrawColor(...COLORS.mintMid);
    doc.setLineWidth(0.4);
    doc.rect(11, 11, 188, 275);

    // Top mint corner accent band
    doc.setFillColor(...COLORS.mintSoft);
    doc.rect(11.5, 11.5, 187, 52, 'F');
    doc.setFillColor(...COLORS.emerald);
    doc.rect(8, 8, 194, 5, 'F');

    // Institute Lockup
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(...COLORS.royalBlue);
    doc.text('VIRELITH', 105, 31, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.amber);
    doc.text('INSTITUTE OF TECHNOLOGY & LEARNING', 105, 37.5, { align: 'center' });

    doc.setFont('times', 'italic');
    doc.setFontSize(10.5);
    doc.setTextColor(...COLORS.slate500);
    doc.text('Building Knowledge. Creating Futures.', 105, 45, { align: 'center' });

    // Gold/Emerald accent divider
    doc.setDrawColor(...COLORS.emerald);
    doc.setLineWidth(0.7);
    doc.line(55, 53, 155, 53);

    // Document Category Pill
    doc.setFillColor(...COLORS.emerald);
    doc.roundedRect(55, 76, 100, 9, 4.5, 4.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...COLORS.white);
    doc.text(this.meta.docCode.toUpperCase(), 105, 82, { align: 'center' });

    // Main Document Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(23);
    doc.setTextColor(...COLORS.slate900);
    const titleLines = doc.splitTextToSize(this.meta.title, 160);
    doc.text(titleLines, 105, 104, { align: 'center' });

    // Subtitle
    const afterTitleY = 104 + titleLines.length * 9.5 + 4;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(...COLORS.slate500);
    const subLines = doc.splitTextToSize(this.meta.subtitle, 152);
    doc.text(subLines, 105, afterTitleY, { align: 'center' });

    // Metadata Card
    const cardY = 165;
    doc.setFillColor(...COLORS.bgLight);
    doc.setDrawColor(...COLORS.slate200);
    doc.setLineWidth(0.4);
    doc.roundedRect(24, cardY, 162, 74, 3, 3, 'FD');

    doc.setFillColor(...COLORS.emerald);
    doc.rect(24, cardY, 3, 74, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...COLORS.emerald);
    doc.text('DOCUMENT CONTROL & SPECIFICATION METADATA', 33, cardY + 10);

    const rows = [
      ['Platform', 'Virelith — Institute of Technology & Learning'],
      ['Production URL', 'https://virelith-edu.vercel.app'],
      ['Repository', 'https://github.com/Nihal-33/LibroDev'],
      ['Version / Status', 'v2.2.0 — Production Release (Verified Build · 36 Routes)'],
      ['Architecture', 'Next.js 16.2.12 (App Router) + Supabase PostgreSQL + NVIDIA NIM AI'],
      ['Effective Date', 'December 30, 2026'],
    ];

    let ry = cardY + 20;
    rows.forEach(([k, v]) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(...COLORS.slate900);
      doc.text(`${k}:`, 33, ry);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...COLORS.slate700);
      doc.text(v, 72, ry);
      ry += 8.2;
    });

    // Bottom Seal Bar
    doc.setFillColor(...COLORS.emeraldDark);
    doc.rect(11.5, 266, 187, 19.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.white);
    doc.text('VIRELITH ENGINEERING & ARCHITECTURE SUITE  |  OFFICIAL DOCUMENTATION', 105, 277.5, {
      align: 'center',
    });
  }

  newPage() {
    this.doc.addPage();
    this.drawRunningHeaderFooter();
    this.y = 28;
  }

  drawRunningHeaderFooter() {
    const { doc } = this;
    doc.setDrawColor(...COLORS.slate200);
    doc.setLineWidth(0.3);
    doc.rect(8, 8, 194, 281);

    doc.setFillColor(...COLORS.emerald);
    doc.rect(8, 8, 194, 3, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.emerald);
    doc.text('VIRELITH — INSTITUTE OF TECHNOLOGY & LEARNING', 14, 17);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...COLORS.slate500);
    const rightTxt = this.meta.shortHeader.toUpperCase();
    doc.text(rightTxt, 196 - doc.getTextWidth(rightTxt), 17);

    doc.setDrawColor(...COLORS.slate200);
    doc.line(8, 20, 202, 20);
    doc.line(8, 280, 202, 280);
  }

  ensureSpace(neededMm) {
    if (this.y + neededMm > 272) {
      this.newPage();
    }
  }

  h1(text) {
    this.ensureSpace(16);
    const { doc } = this;
    this.y += 2;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(...COLORS.emerald);
    doc.text(text, this.marginL, this.y);
    doc.setDrawColor(...COLORS.mintMid);
    doc.setLineWidth(0.6);
    doc.line(this.marginL, this.y + 2, this.marginL + this.contentW, this.y + 2);
    this.y += 9;
  }

  h2(text) {
    this.ensureSpace(12);
    const { doc } = this;
    this.y += 1.5;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...COLORS.slate900);
    doc.text(text, this.marginL, this.y);
    this.y += 6.5;
  }

  p(text) {
    const { doc } = this;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(...COLORS.slate700);
    const lines = doc.splitTextToSize(text, this.contentW);
    this.ensureSpace(lines.length * 4.7 + 4);
    doc.text(lines, this.marginL, this.y);
    this.y += lines.length * 4.7 + 3;
  }

  bullet(label, text) {
    const { doc } = this;
    doc.setFontSize(9.5);
    const fullText = `${label}: ${text}`;
    const lines = doc.splitTextToSize(fullText, this.contentW - 6);
    this.ensureSpace(lines.length * 4.6 + 2.5);

    doc.setFillColor(...COLORS.emerald);
    doc.circle(this.marginL + 1.8, this.y - 1.2, 0.9, 'F');

    // Bold prefix on first line
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...COLORS.slate900);
    const prefix = `${label}: `;
    const prefixW = doc.getTextWidth(prefix);

    if (prefixW < this.contentW - 18) {
      doc.text(prefix, this.marginL + 5, this.y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...COLORS.slate700);
      const restX = this.marginL + 5 + prefixW + 1.2;
      const restLines = doc.splitTextToSize(text, this.contentW - (restX - this.marginL));
      doc.text(restLines[0] || '', restX, this.y);
      if (restLines.length > 1) {
        const remaining = restLines.slice(1).join(' ');
        const wrappedTail = doc.splitTextToSize(remaining, this.contentW - 5);
        doc.text(wrappedTail, this.marginL + 5, this.y + 4.6);
        this.y += (1 + wrappedTail.length) * 4.6 + 2;
      } else {
        this.y += 4.6 + 2;
      }
    } else {
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...COLORS.slate700);
      doc.text(lines, this.marginL + 5, this.y);
      this.y += lines.length * 4.6 + 2;
    }
  }

  callout(title, body, variant = 'emerald') {
    const { doc } = this;
    doc.setFontSize(9);
    const bodyLines = doc.splitTextToSize(body, this.contentW - 12);
    const boxH = 10 + bodyLines.length * 4.4 + 4;
    this.ensureSpace(boxH + 4);

    const bg = variant === 'amber' ? COLORS.amberBg : COLORS.mintSoft;
    const accent = variant === 'amber' ? COLORS.amber : COLORS.emerald;

    doc.setFillColor(...bg);
    doc.setDrawColor(...accent);
    doc.setLineWidth(0.3);
    doc.roundedRect(this.marginL, this.y, this.contentW, boxH, 2, 2, 'FD');
    doc.setFillColor(...accent);
    doc.rect(this.marginL, this.y, 2.2, boxH, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...accent);
    doc.text(title, this.marginL + 6, this.y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...COLORS.slate700);
    doc.text(bodyLines, this.marginL + 6, this.y + 11.5);

    this.y += boxH + 4.5;
  }

  codeBlock(lines) {
    const { doc } = this;
    const wrapped = [];
    doc.setFont('courier', 'normal');
    doc.setFontSize(8);
    lines.forEach((l) => {
      const sub = doc.splitTextToSize(l, this.contentW - 10);
      wrapped.push(...sub);
    });
    const boxH = wrapped.length * 4 + 6;
    this.ensureSpace(boxH + 4);

    doc.setFillColor(...COLORS.slate900);
    doc.roundedRect(this.marginL, this.y, this.contentW, boxH, 2, 2, 'F');
    doc.setFont('courier', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(167, 243, 208);
    doc.text(wrapped, this.marginL + 5, this.y + 5);
    this.y += boxH + 4;
  }

  table(headers, colWidths, rows) {
    const { doc } = this;
    const drawHeader = () => {
      doc.setFillColor(...COLORS.emerald);
      doc.rect(this.marginL, this.y, this.contentW, 7.5, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(...COLORS.white);
      let cx = this.marginL + 2.5;
      headers.forEach((h, idx) => {
        doc.text(h, cx, this.y + 5);
        cx += colWidths[idx];
      });
      this.y += 7.5;
    };

    this.ensureSpace(18);
    drawHeader();

    rows.forEach((row, rIdx) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      const cellLines = row.map((cell, idx) =>
        doc.splitTextToSize(String(cell), colWidths[idx] - 4.5)
      );
      const maxLines = Math.max(...cellLines.map((l) => l.length));
      const rowH = Math.max(7, maxLines * 4.1 + 3.2);

      if (this.y + rowH > 274) {
        this.newPage();
        drawHeader();
      }

      if (rIdx % 2 === 1) {
        doc.setFillColor(...COLORS.bgLight);
        doc.rect(this.marginL, this.y, this.contentW, rowH, 'F');
      }
      doc.setDrawColor(...COLORS.slate200);
      doc.setLineWidth(0.25);
      doc.rect(this.marginL, this.y, this.contentW, rowH);

      let cx = this.marginL + 2.5;
      cellLines.forEach((lines, idx) => {
        doc.setFont('helvetica', idx === 0 ? 'bold' : 'normal');
        doc.setTextColor(...(idx === 0 ? COLORS.slate900 : COLORS.slate700));
        doc.text(lines, cx, this.y + 4.4);
        cx += colWidths[idx];
      });
      this.y += rowH;
    });

    this.y += 5;
  }

  save(filename) {
    const totalPages = this.doc.getNumberOfPages();
    for (let i = 2; i <= totalPages; i++) {
      this.doc.setPage(i);
      this.doc.setFont('helvetica', 'normal');
      this.doc.setFontSize(7.5);
      this.doc.setTextColor(...COLORS.slate500);
      this.doc.text('Virelith Official Engineering Documentation  |  Confidential', 14, 285);
      const pgLabel = `Page ${i} of ${totalPages}`;
      this.doc.text(pgLabel, 196 - this.doc.getTextWidth(pgLabel), 285);
    }
    const outPath = path.join(OUTPUT_DIR, filename);
    this.doc.save(outPath);
    console.log('Generated:', outPath, `(${totalPages} pages)`);
  }
}

// =========================================================================
// 1. PRODUCT REQUIREMENTS DOCUMENT (PRD)
// =========================================================================
function generatePRD() {
  const b = new DocBuilder({
    docCode: 'PRD · Product Requirements Document',
    title: 'Virelith Platform Product Requirements Document',
    subtitle:
      'Complete functional scope, curriculum catalog, coding playground, 20-mark assessments, UPI monetization, executive QR certification, and admin governance.',
    shortHeader: 'PRD · Product Requirements',
  });

  b.h1('1. Executive Summary & Brand Vision');
  b.p(
    'Virelith (Institute of Technology & Learning) is a full-stack interactive digital education platform designed to take learners from structured textbook study to verified executive certification. Unlike passive video tutorials, Virelith pairs cleanly partitioned modules and topic-specific SVG architecture diagrams with an in-browser Monaco IDE, tiered coding challenges, hard 20-mark MCQ examinations, and QR-verifiable PDF credentials.'
  );
  b.callout(
    'Official Brand Tagline & Domain',
    'Brand Vision: "Building Knowledge. Creating Futures." — Empowering students with practical technology skills, professional education, and innovative thinking. Live at https://virelith-edu.vercel.app.'
  );

  b.h1('2. Target Personas & Access Tiers');
  b.table(
    ['Persona', 'Authentication Method', 'Primary Capabilities & Permissions'],
    [34, 48, 96],
    [
      [
        'Guest Visitor',
        'Unauthenticated',
        'Browse Landing page, view all 10 Course listings & syllabi (/courses, /courses/[slug]), use Open Coding Playground (9 runtimes, 60 challenges) without login, and verify public QR certificates.',
      ],
      [
        'Registered Student',
        'Supabase Email/Password',
        'Enroll in 9 free courses, read all 148 lessons, take adaptive module quizzes (1st-attempt advance / wrong adds follow-up question), pass 20-mark exams (70% pass), and download signed PDF certificates.',
      ],
      [
        'Pro Learner (INR 50)',
        'Supabase Auth + UPI UTR',
        'Unlock Blockchain Technology (14 modules, Solidity, Web3, Hyperledger Fabric) via INR 50 UPI QR + 12-digit UTR verification.',
      ],
      [
        'Platform Admin',
        'HttpOnly HMAC Cookie + Rate Limit',
        'Access /admin Control Center, inspect all users/UPI UTR receipts, grant complimentary Blockchain access, review certificates, and open all courses directly.',
      ],
    ]
  );

  b.h1('3. Published Course Curriculum Catalog (10 Courses · 144 Modules · 148 Lessons)');
  b.p(
    'All 10 published digital books feature partitioned Definition blocks, Core Concept takeaways, comparison tables, topic-dedicated inline SVG/JPG diagrams, interactive code editors, adaptive chapter quizzes, and capstone project briefs.'
  );
  b.table(
    ['Course Title', 'Slug', 'Level', 'Modules / Hours', 'Access Tier'],
    [52, 24, 24, 34, 44],
    [
      ['Introduction to HTML', 'html', 'Beginner', '14 Mod · 8h', 'Free Track'],
      ['Styling Webpages with CSS', 'css', 'Beginner', '15 Mod · 8h', 'Free Track'],
      ['Modern JavaScript (ES6+)', 'javascript', 'Intermediate', '12 Mod · 18h', 'Free Track'],
      ['AngularJS Foundations', 'angularjs', 'Intermediate', '17 Mod · 10h', 'Free Track'],
      ['Python Programming', 'python', 'Beginner', '16 Mod · 22h', 'Free Track'],
      ['Java Fundamentals', 'java', 'Advanced', '15 Mod · 26h', 'Free Track'],
      ['C++ Essentials', 'cpp', 'Advanced', '14 Mod · 28h', 'Free Track'],
      ['Blockchain Technology', 'blockchain', 'Intermediate', '14 Mod · 24h', 'INR 50 UPI Pro'],
      ['Backend Development (Node.js & DBs)', 'backend', 'Intermediate', '13 Mod · 26h', 'Free Track'],
      ['React 19 Practical Mastery', 'react', 'Intermediate', '14 Mod · 24h', 'Free Track'],
    ]
  );

  b.h1('4. Core Product Features & Functional Requirements');
  b.bullet(
    'Partitioned Digital eBook Reader',
    'Kindle-style readable chapters with typography zoom (12px–24px), dark/light theme support, collapsible syllabus drawer, bookmarks, personal study notes, and instant "Mark as Completed" progress sync.'
  );
  b.bullet(
    'Dedicated Topic Diagrams',
    'Visual SVG architecture diagrams embedded across topics in HTML, CSS, JavaScript, AngularJS, Python, Java, C++, and Blockchain courses.'
  );
  b.bullet(
    '60 Tiered Coding Challenges (Open Playground)',
    '6 challenges per published course (2 Easy, 2 Medium, 2 Hard) inside /playground accessible without login, featuring Course & Difficulty filters, Show Hint toggles, starter code reset, solved progress counter, and automated output verification.'
  );
  b.bullet(
    '9-Runtime Browser Playground',
    'Monaco Editor workspace supporting 9 runtimes without sign-in: HTML5 (live iframe), CSS3 (live styled preview), JavaScript (ES6+), Node.js & Express, React 19 (live JSX preview), Python 3, Java, C++17, and Solidity.'
  );
  b.bullet(
    'Adaptive Module Quizzes & 20-Question Final Exams',
    'Every module quiz enforces a mastery loop: passing on the 1st attempt auto-completes the lesson and advances straight to the next module, while any wrong answer appends +1 fresh same-module question from the 148-lesson remedial bank. At 100% completion, the balanced 20-question Final Exam unlocks (70% pass gate).'
  );
  b.bullet(
    'Executive PDF & Live QR Verification',
    'Clean Reliance-inspired landscape certificate with Nihal’s authorized digital signature, Virelith Rosette Seal, unique Credential ID, 1-click jsPDF download, and cross-device verifiable QR URLs.'
  );
  b.bullet(
    'INR 50 UPI Payment Gateway',
    'Dedicated checkout at /courses/blockchain/checkout displaying dynamic UPI QR (7301939227@ibl), copyable UPI ID, UPI app deep link, and 12-digit numeric UTR validation with duplicate protection.'
  );
  b.bullet(
    'Developer Admin Control Center & Security Vault',
    'Protected /admin suite with 8 tabs: Overview & Stats, Live Activity, User Details (with Inspect modal & complimentary course grant), Courses & Modules, Enrollments, UPI Payments & UTRs, Certificates, and Admin-Only Security & Env Vault (masked .env & API key status).'
  );
  b.bullet(
    'Virelith AI Learning Assistant (NVIDIA NIM + Curriculum RAG)',
    'Global floating AI tutor (VirelithAssistant.tsx + POST /api/assistant) grounded across all 148 lessons and 60 Playground challenges, powered server-side by NVIDIA NIM (qwen/qwen4-35b-a3b) with live Playground editor code & error sharing and deterministic curriculum fallback.'
  );

  b.h1('5. Non-Functional Requirements & KPIs');
  b.bullet('Security & Privacy', 'Server-side Proxy gating on /admin, HttpOnly HMAC-SHA256 cookies, IP brute-force rate limiting, CSP headers, and PostgreSQL RLS role-escalation prevention.');
  b.bullet('Mobile Responsiveness', 'Full support across 360px+ smartphones, tablets, and desktops with drawer auto-close, touch-friendly controls, and timeout-guarded data loading.');
  b.bullet('Reliability & Speed', 'Parallelized data fetching across Dashboard/Courses/Reader and automatic fallback persistence via localStorage if remote tables are unseeded.');

  b.save('VIRELITH_01_PRD.pdf');
}

// =========================================================================
// 2. TECHNICAL REQUIREMENTS DOCUMENT (TRD)
// =========================================================================
function generateTRD() {
  const b = new DocBuilder({
    docCode: 'TRD · Technical Requirements Document',
    title: 'Virelith Technical Architecture & Engineering Specs',
    subtitle:
      'Framework stack, security architecture, server authentication, multi-runtime sandbox mechanics, certificate cryptography, and Vercel runtime configuration.',
    shortHeader: 'TRD · Technical Specifications',
  });

  b.h1('1. Technology Stack');
  b.table(
    ['Layer', 'Technology & Version', 'Purpose in Virelith'],
    [36, 48, 94],
    [
      ['Framework', 'Next.js 16.2.12 (Turbopack)', 'App Router, SSR/CSR hybrid pages, API Routes, and Next.js 16 src/proxy.ts request interception.'],
      ['UI & Styling', 'React 19.2.4 · Tailwind CSS v4', 'Component state, custom CSS tokens (--primary #086959), responsive grids, light/dark themes.'],
      ['Language', 'TypeScript 5', 'Strict static type checking across 22 app routes, library modules, and API handlers.'],
      ['Backend & AI Stack', 'Supabase SSR · NVIDIA NIM API', 'PostgreSQL persistence, Row-Level Security (RLS), Email Auth, and server-side NVIDIA qwen/qwen4-35b-a3b AI Assistant.'],
      ['Code Editor', '@monaco-editor/react ^4.7.0', 'VS Code Monaco editor embedded in /playground and inline lesson challenges.'],
      ['PDF & QR Engine', 'jspdf ^4.2.1 · qrcode ^1.5.4', 'Client-side landscape PDF certificate rendering and verification QR data URL generation.'],
      ['Icons & Motion', 'lucide-react · canvas-confetti', 'Consistent UI iconography and course-completion celebration triggers.'],
    ]
  );

  b.h1('2. Server-Side Admin Auth & Proxy Architecture');
  b.p(
    'Administrator credentials are completely isolated from client JavaScript bundles. Authentication runs strictly on Node/Edge server boundaries using Web Crypto APIs.'
  );
  b.bullet('Credential Storage', 'ADMIN_USERNAME, ADMIN_PASSWORD, and 256-bit ADMIN_SESSION_SECRET are stored exclusively in .env.local (gitignored) and Vercel encrypted environment variables.');
  b.bullet('Timing-Safe Verification', 'POST /api/admin/login compares username and password using constantTimeEqual byte comparison and enforces per-IP brute-force throttling (5 failed attempts / 15 min -> HTTP 429).');
  b.bullet('Signed HttpOnly Cookies', 'Upon valid login, server mints an HMAC-SHA256 signed token (payload.sig, 12-hour TTL) inside cookie virelith_admin_token (httpOnly: true, sameSite: lax, secure in production).');
  b.bullet('Next.js 16 Proxy Gate', 'src/proxy.ts delegates to updateSession() in src/lib/supabase/middleware.ts. Requests to /admin verify virelith_admin_token locally (<1ms) or confirm Supabase DB role === "admin", redirecting unauthorized callers to /login?next=/admin.');

  b.h1('3. Multi-Runtime Browser Execution Sandbox (code-runner.ts)');
  b.bullet('JavaScript (ES6+)', 'Executes inside strict Function sandbox with window, document, globalThis, localStorage, sessionStorage, indexedDB, fetch, XMLHttpRequest, WebSocket, navigator, and location shadowed as undefined.');
  b.bullet('HTML5 & CSS3', 'Renders inside <iframe sandbox="allow-scripts"> without allow-same-origin, guaranteeing null-origin DOM isolation from the parent application.');
  b.bullet('Node.js & React 19 Sandboxes', 'runNodeJsMock validates ESM/Express routes, middleware pipelines, and parameterized pg $1 queries; runReactMock validates JSX syntax rules (catching class= vs className=) and renders live component HTML previews.');
  b.bullet('Open Playground & Preview Gating', 'Middleware (src/lib/supabase/middleware.ts) leaves /playground and course catalog/syllabus previews (/courses, /courses/[slug]) public while strictly enforcing authentication on /read/*, /dashboard/*, /courses/*/exam, /courses/*/checkout, and /admin.');
  b.bullet('Virelith AI Assistant Grounding', 'POST /api/assistant enforces 30 req/min IP throttling and runs server-side RAG over 148 lessons + 60 challenges plus static code checks before invoking NVIDIA NIM (qwen/qwen4-35b-a3b). Raw API keys stay strictly on server boundaries.');
  b.bullet('Google Search Console & SEO', 'Serves dynamic /sitemap.xml (sitemap.ts), /robots.txt (robots.ts), canonical/OpenGraph metadata (layout.tsx), and Search Console ownership verification (public/google2872052bf51f8707.html).');

  b.h1('4. Certificate Integrity & Verification System');
  b.p(
    'Certificates generated by Virelith remain verifiable across devices without requiring shared client localStorage state.'
  );
  b.bullet('Signed Payload URL', 'buildCertificateVerifyUrl() encodes { s: studentName, c: courseName, d: issuedAt } as Base64URL paired with a deterministic 64-bit split FNV-1a integrity tag against VERIFY_INTEGRITY_SALT.');
  b.bullet('Public Verification Endpoint', 'QR codes point to https://virelith-edu.vercel.app/certificates/[certId]?v=[token]. The verification page checks Supabase certificates first, then validates the signed token or local registry.');

  b.h1('5. HTTP Security Headers & CSP (next.config.ts)');
  b.codeBlock([
    "Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'",
    "  https://cdn.jsdelivr.net; connect-src 'self' https://*.supabase.co wss://*.supabase.co",
    "  https://cdn.jsdelivr.net; worker-src 'self' blob:; frame-ancestors 'none'; object-src 'none'",
    "X-Frame-Options: DENY  |  X-Content-Type-Options: nosniff  |  Cross-Origin-Opener-Policy: same-origin",
    "Strict-Transport-Security: max-age=63072000; includeSubDomains; preload  |  poweredByHeader: false",
  ]);

  b.h1('6. Environment Variables Specification');
  b.table(
    ['Variable Key', 'Scope', 'Purpose'],
    [62, 32, 84],
    [
      ['NEXT_PUBLIC_SUPABASE_URL', 'Client + Server', 'Target Supabase project REST & Auth endpoint (qxbslcosgchqdntmoknq.supabase.co).'],
      ['NEXT_PUBLIC_SUPABASE_ANON_KEY', 'Client + Server', 'Public Supabase anonymous JWT key governed by PostgreSQL RLS policies.'],
      ['ADMIN_USERNAME', 'Server Only (Encrypted)', 'Authorized developer admin account identifier.'],
      ['ADMIN_PASSWORD', 'Server Only (Encrypted)', 'Verified server-side via constantTimeEqual in /api/admin/login.'],
      ['ADMIN_SESSION_SECRET', 'Server Only (Encrypted)', '64-hex HMAC-SHA256 signing key for virelith_admin_token cookies.'],
      ['SUPABASE_SERVICE_ROLE_KEY', 'Server Only (Optional)', 'Enables /api/admin/data and /api/admin/grant-course to query auth.admin.listUsers().'],
      ['NVIDIA_API_KEY', 'Server Only (Encrypted)', 'NVIDIA NIM key powering server-side Virelith AI Tutor (never shipped to browser).'],
      ['NVIDIA_MODEL', 'Server Config', 'Target NVIDIA NIM chat model (default: qwen/qwen4-35b-a3b).'],
      ['NEXT_PUBLIC_UPI_ID', 'Client (Optional)', 'Overrides default UPI payee address (defaults to 7301939227@ibl).'],
    ]
  );

  b.save('VIRELITH_02_TRD.pdf');
}

// =========================================================================
// 3. APPLICATION FLOW DOCUMENT
// =========================================================================
function generateAppFlow() {
  const b = new DocBuilder({
    docCode: 'APP FLOW · System Navigation & Journeys',
    title: 'Virelith Application Flow & User Journeys',
    subtitle:
      'Complete route inventory (22 routes), authentication lifecycles, course learning & sync loops, UPI checkout flow, and admin portal workflows.',
    shortHeader: 'Application Flow & Journeys',
  });

  b.h1('1. Complete App Router Sitemap (22 Production Routes)');
  b.table(
    ['Route Path', 'Rendering', 'Primary Responsibility'],
    [58, 28, 92],
    [
      ['/', 'Static (CSR)', 'Certificate-themed Landing Page with Executive Certificate / Live Sandbox toggle, Tracks, Spotlight, FAQs.'],
      ['/register & /login', 'Static (CSR)', 'Email/password registration (normalized lowercase), server-backed Admin login, and confirmation resend.'],
      ['/forgot-password', 'Static (CSR)', 'Password reset link dispatch via Supabase resetPasswordForEmail -> /auth/callback.'],
      ['/auth/callback', 'Dynamic Route', 'Exchanges PKCE code or token_hash OTP safely and redirects to validated relative next path.'],
      ['/courses', 'Public Catalog (CSR)', 'Displays all 10 published courses, difficulty, module counts, and Free vs INR 50 UPI badges (preview-only for guests).'],
      ['/courses/[courseSlug]', 'Public Outline (CSR)', 'Shows course overview, certification criteria, syllabus outline (locked preview for guests), and authenticated enroll/exam CTAs.'],
      ['/courses/[courseSlug]/checkout', 'Protected (Auth)', 'INR 50 UPI QR & deep-link gateway, 12-digit UTR submission, duplicate UTR validation, and automated verification.'],
      ['/read/[courseSlug]/[lessonSlug]', 'Protected (Auth)', 'Partitioned sticky eBook reader, diagrams, inline Monaco compiler, adaptive quizzes (1st-attempt advance / +1 remedial question), bookmarks, and notes.'],
      ['/courses/[courseSlug]/exam', 'Protected (Auth)', '20-Question Final Exam across balanced A/B/C/D options gated behind 100% module completion (70% pass).'],
      ['/certificates/[certId]', 'Public Verify (CSR)', 'Public Executive Certificate verification page with QR scanner, digital signature, Print & PDF download.'],
      ['/playground', 'Public IDE (CSR)', 'Open 9-runtime Monaco IDE (no login required) with 60 tiered coding challenges, Show Hint support, and live AI debugging context.'],
      ['/api/assistant', 'Server API (POST)', 'Context-aware AI Tutor endpoint powered by NVIDIA NIM + curriculum RAG (rate-limited at 30 req/min per IP).'],
      ['/api/admin/env-vault', 'Protected Admin API', 'Returns masked server-side .env and API key inventory exclusively to verified Admin sessions.'],
      ['/dashboard', 'Static (CSR)', 'Parallel-loaded learner hub: Streak/Points/Level, Enrolled Courses, Challenges, Quizzes, Certs, Notes, Profile.'],
      ['/admin & /api/admin/*', 'Protected (Proxy)', 'Server-gated Developer Control Center + login, session, logout, data, and grant-course APIs.'],
    ]
  );

  b.h1('2. Primary Learner Journey (Sign-Up to Verified Certificate)');
  b.callout(
    'End-to-End Student Lifecycle',
    'Landing (/) -> Register (/register) -> Auto-Confirm Session -> Dashboard (/dashboard) -> Course Catalog (/courses) -> Enroll / UPI Checkout -> Complete 100% Modules (/read/...) -> Pass 20-Mark Exam (/exam) -> Claim & Verify Signed PDF Certificate (/certificates/[certId]).'
  );
  b.bullet('Step 1 — Onboarding', 'User enters Full Name, Email, and 6+ char Password on /register. Email is trimmed/lowercased. With Supabase mailer_autoconfirm active, session is issued immediately and user enters /dashboard.');
  b.bullet('Step 2 — Track Selection', 'User selects any 1 of 7 free courses immediately or selects Blockchain Technology (₹50 via UPI). Admin sessions automatically bypass payment walls across all 8 tracks.');
  b.bullet('Step 3 — Active Reading & Practice', 'Inside /read/[courseSlug]/[lessonSlug], user reads partitioned lessons with diagrams, executes examples in Monaco, submits chapter quizzes, and clicks "Mark as Completed".');
  b.bullet('Step 4 — Real-Time Sync', 'progress-sync.ts writes lesson completion locally, calculates updated % across modules, dispatches virelith-progress-change, and upserts lesson_progress + enrollments to Supabase simultaneously.');
  b.bullet('Step 5 — Final Exam & Credential', 'At 100%, user unlocks /courses/[courseSlug]/exam. Scoring >= 14/20 (70%) unlocks "Claim Certificate", generating a signed URL and landscape PDF certificate.');

  b.h1('3. Blockchain INR 50 UPI Payment & UTR Verification Flow');
  b.bullet('1. Checkout Initialization', '/courses/blockchain/checkout verifies signed-in userId, loads merchant VPA (7301939227@ibl), builds a standard upi://pay?pa=... URI, and renders a scannable QR code.');
  b.bullet('2. Payment & UTR Submission', 'Learner pays INR 50 using GPay, PhonePe, or Paytm and enters their 12-digit numeric UTR/reference ID. Client validates /^\\d{12}$/ and rejects reused UTRs.');
  b.bullet('3. Dual Persistence', 'syncPaymentToSupabase() stores structured receipt token [UPI|blockchain|50|UTR|timestamp|vpa] in profiles.learning_goal, enrolls the user in enrollments, and caches receipt locally for instant reader access.');

  b.h1('4. Administrator Authentication & Control Flow');
  b.bullet('1. Server Login Gate', 'Entering admin username on /login posts credentials to POST /api/admin/login. Validated credentials mint HttpOnly cookie virelith_admin_token.');
  b.bullet('2. Proxy Verification', 'Every navigation to /admin passes through src/proxy.ts, checking HMAC signature & expiry locally in <1ms before serving /admin with Cache-Control: no-store.');
  b.bullet('3. Admin Data Aggregation', '/admin queries GET /api/admin/data (timeout-guarded) and merges Supabase profiles, enrollments, certificates, UPI UTR payments, and local records into 6 interactive tabs.');

  b.save('VIRELITH_03_App_Flow.pdf');
}

// =========================================================================
// 4. UI/UX DESIGN BRIEF
// =========================================================================
function generateUiUxBrief() {
  const b = new DocBuilder({
    docCode: 'UI/UX BRIEF · Design System & Guidelines',
    title: 'Virelith UI/UX Design Brief & System',
    subtitle:
      'Visual language anchored by the Executive Certificate Theme, typography hierarchy, color tokens, floating navigation, responsive mobile rules, and accessibility standards.',
    shortHeader: 'UI/UX Design Brief',
  });

  b.h1('1. Visual Philosophy: The Certificate Theme');
  b.p(
    'Virelith bridges modern developer tooling with formal academic credibility. Inspired by our clean Reliance-style Executive Certificate, the visual system pairs crisp ivory/mint surfaces (#F4FBF8, #ECFDF5) and flowing SVG wave motifs with deep Emerald Teal (#086959), Royal Blue logo accents (#2D68B8), and warm Academic Gold highlights (#B45309).'
  );

  b.h1('2. Color Tokens (Light & Dark Themes)');
  b.table(
    ['Token / Role', 'Light Mode Hex', 'Dark Mode Hex', 'Usage Guidelines'],
    [42, 32, 32, 72],
    [
      ['--primary (Brand)', '#086959', '#0DA38C', 'Primary buttons, active tabs, certificate accents, completion bars.'],
      ['--primary-hover', '#0A7C69', '#0E8F7A', 'Interactive hover states for primary CTAs and badges.'],
      ['--background', '#F8FAFC', '#0F172A', 'Base page canvas (hero uses #F4FBF8 -> #ECFDF5 soft mint wash).'],
      ['--card (Surface)', '#FFFFFF', '#1E293B', 'Elevated cards, modal sheets, reader panels, and dashboard containers.'],
      ['--text / --muted', '#111827 / #6B7280', '#F8FAF8 / #94A3B8', 'High-contrast body copy (>= 4.5:1 WCAG AA contrast) and secondary labels.'],
      ['Brand Royal Blue', '#2D68B8', '#60A5FA', 'VIRELITH header wordmark & < V > geometric graduation emblem.'],
      ['Academic Gold / Mint', '#B45309 / #D1FAE5', '#FBBF24 / #064E43', 'Institute subtitle, INR 50 UPI Pro badges, and flowing certificate wave SVGs.'],
    ]
  );

  b.h1('3. Typography System');
  b.bullet('Headings (Poppins)', 'Bold/Extrabold geometric sans-serif (--font-heading) for hero titles, card headers, and navigation badges.');
  b.bullet('Body & UI (Inter)', 'Clean sans-serif (--font-body) optimized for dense technical documentation, FAQs, and data tables.');
  b.bullet('Code & Credentials (JetBrains Mono)', 'Monospace (--font-code) for Monaco editors, Credential IDs, UTR references, and console output logs.');
  b.bullet('Executive Serif (Certificate)', 'Classic editorial serif & italic display typography exclusively for "CERTIFICATE OF COMPLETION" and recipient names.');

  b.h1('4. Key UI Components & Patterns');
  b.bullet('Floating Pill Navigation Bar', 'Sticky rounded-full header (max-w-5xl, backdrop-blur-md) displaying Virelith < V > logo, centered pill tab bar (Courses, Playground, Dashboard, conditional Admin), theme toggle, and mobile drawer.');
  b.bullet('Dual-Tab Certificate Hero Card', 'Landing hero features an interactive switcher between a miniature Executive Certificate preview and a live 4-language Sandbox terminal.');
  b.bullet('Kindle-Style Partitioned Reader', 'Structured card blocks separating Definition, Core Concept, Visual Diagram, Code Example, Practice Challenge, and Chapter Quiz—never raw walls of text.');
  b.bullet('Mobile-First Responsive Rules', '360px+ support: Reader syllabus defaults closed on phones with tap-to-close backdrop; Playground places Editor + Run Code above Challenges on mobile; Dashboard tabs become a horizontally scrollable pill strip; Admin stats collapse to a 2x2 mobile grid.');

  b.h1('5. Print & Export Ergonomics');
  b.p(
    'Navbar, verification banners, and action toolbars apply Tailwind print:hidden so browser Print-to-PDF cleanly isolates #certificate-print-area, complementing the pixel-accurate 1-click jsPDF landscape exporter.'
  );

  b.save('VIRELITH_04_UI_UX_Design_Brief.pdf');
}

// =========================================================================
// 5. BACKEND SCHEMA & API ARCHITECTURE
// =========================================================================
function generateBackendSchema() {
  const b = new DocBuilder({
    docCode: 'BACKEND · Database Schema & Security',
    title: 'Virelith Backend Schema, RLS & API Specification',
    subtitle:
      'PostgreSQL 17-table relational schema, automated triggers, Row-Level Security policies, Server API routes, and hybrid fallback architecture.',
    shortHeader: 'Backend Schema & APIs',
  });

  b.h1('1. Relational PostgreSQL Schema (17 Tables)');
  b.table(
    ['Table Name', 'Key Columns & Relations', 'Purpose'],
    [38, 68, 72],
    [
      ['public.users', 'id (UUID PK -> auth.users), email, full_name, role, streak, total_points, level', 'Core user identity, gamification metrics, and student/admin RBAC role.'],
      ['public.profiles', 'user_id (PK -> users.id), bio, github, linkedin, website, learning_goal', 'Extended learner profile and cross-device [UPI|...] receipt metadata.'],
      ['public.courses', 'id (UUID PK), title, slug (UNIQUE), difficulty, estimated_hours, status', 'Course catalog metadata (published vs coming-soon).'],
      ['public.modules', 'id (UUID PK), course_id (-> courses.id), title, "order"', 'Ordered chapters nested under each course.'],
      ['public.lessons', 'id (UUID PK), module_id (-> modules.id), title, slug, markdown_content', 'Individual partitioned lessons and reading durations.'],
      ['public.examples / quizzes / questions', 'Foreign keys -> lessons.id / quizzes.id; options A-D, answer CHAR(1)', 'Lesson code samples and multiple-choice comprehension quizzes.'],
      ['public.coding_challenges / projects', 'Foreign keys -> lessons.id / courses.id; difficulty, expected_output, hints[]', 'Interactive coding tasks and capstone GitHub repository specs.'],
      ['public.enrollments', 'id (UUID PK), user_id, course_id, progress NUMERIC, completed BOOL', 'Tracks learner course enrollment and live 0–100% completion state.'],
      ['public.lesson_progress & bookmarks', 'UNIQUE(user_id, lesson_id), completed, completed_at', 'Per-lesson completion log and saved study bookmarks.'],
      ['public.certificates', 'certificate_id (UNIQUE TEXT), user_id, course_id, issued_at, qr_code', 'Issued course credentials linked to public QR verification.'],
      ['public.achievements & notifications', 'achievements + user_achievements + user notifications', 'Earned platform badges and admin/system user alerts.'],
    ]
  );

  b.h1('2. PostgreSQL Triggers & Automated Functions');
  b.bullet('handle_new_user()', 'AFTER INSERT ON auth.users (SECURITY DEFINER): auto-creates public.users (role="student") and public.profiles rows for every new signup.');
  b.bullet('calculate_enrollment_progress()', 'AFTER INSERT/UPDATE/DELETE ON lesson_progress: recalculates completion % and sets enrollments.completed = true at 100%.');
  b.bullet('prevent_role_escalation()', 'BEFORE UPDATE ON public.users (20261211000000_security_hardening.sql): raises exception if a non-admin user attempts to modify users.role.');

  b.h1('3. Row-Level Security (RLS) Policy Matrix');
  b.bullet('users & profiles', 'Hardened in 20261211000000_security_hardening.sql: SELECT restricted to auth.uid() = id/user_id OR public.is_admin(); self INSERT/UPDATE allowed without role mutation.');
  b.bullet('enrollments, lesson_progress, bookmarks', 'Scoped strictly to auth.uid() = user_id (Admins granted read/manage privileges via is_admin()).');
  b.bullet('certificates', 'Public SELECT enabled so QR verification works for recruiters/third parties; INSERT restricted to own user_id or admin; UPDATE/DELETE strictly admin-only.');

  b.h1('4. Server API Endpoints (/api/admin/* & /auth/callback)');
  b.table(
    ['Endpoint', 'Method', 'Auth & Security Controls'],
    [46, 20, 112],
    [
      ['/api/admin/login', 'POST', 'Timing-safe comparison against ADMIN_USERNAME/PASSWORD, 5-attempt/15m IP rate limit, sets HttpOnly HMAC cookie.'],
      ['/api/admin/session', 'GET', 'Verifies virelith_admin_token HMAC signature/expiry or Supabase role === "admin"; Cache-Control: no-store.'],
      ['/api/admin/logout', 'POST', 'Expires virelith_admin_token cookie (maxAge: 0) with HttpOnly/SameSite=Lax flags.'],
      ['/api/admin/data', 'GET', 'Admin-only endpoint; uses SUPABASE_SERVICE_ROLE_KEY (when set) to list auth.users, profiles, enrollments, certs.'],
      ['/api/admin/grant-course', 'POST', 'Admin-only endpoint to grant Blockchain course access & record UTR receipt remotely in Supabase.'],
      ['/api/admin/env-vault', 'GET', 'Admin-only endpoint; returns masked API key & .env config status exclusively to verified Admin sessions.'],
      ['/api/assistant', 'POST', 'Rate-limited (30 req/min) server-side AI Tutor endpoint combining curriculum RAG + NVIDIA NIM API.'],
      ['/auth/callback', 'GET', 'Validates PKCE code or email OTP token_hash; blocks open redirects by verifying next starts with / (not //).'],
    ]
  );

  b.h1('5. Hybrid Resilience Strategy');
  b.p(
    'When Supabase tables such as public.courses or public.lessons are partially seeded (e.g., newly published Python 16-module or Blockchain 14-module syllabi), src/lib/progress-sync.ts mirrors completions into mock_lesson_progress and mock_enrollments while explicitly upserting enrollments.progress, guaranteeing zero blocked user journeys.'
  );

  b.save('VIRELITH_05_Backend_Schema.pdf');
}

// =========================================================================
// 6. IMPLEMENTATION PLAN & VERIFICATION ROADMAP
// =========================================================================
function generateImplementationPlan() {
  const b = new DocBuilder({
    docCode: 'IMPLEMENTATION PLAN · Delivery & Operations',
    title: 'Virelith Implementation Plan & Deployment Roadmap',
    subtitle:
      'Phased engineering delivery log, production verification matrix, security operations checklist, and next-stage scalability roadmap.',
    shortHeader: 'Implementation Plan',
  });

  b.h1('1. Engineering Delivery Phases (Completed & Live)');
  b.table(
    ['Phase', 'Scope Delivered', 'Status'],
    [28, 122, 28],
    [
      ['Phase 1', 'Core Next.js 16 + Tailwind v4 + Supabase SSR scaffold, courses catalog, and initial curriculum data.', 'Completed'],
      ['Phase 2', 'Expanded 8 published courses (HTML, CSS, JS, AngularJS, Python, Java, C++, Blockchain) with 117 partitioned modules & SVG topic diagrams.', 'Completed'],
      ['Phase 3', 'Monaco Playground with 7 browser runtimes and 48 Easy/Medium/Hard challenges + hints + automated pass/fail verification.', 'Completed'],
      ['Phase 4', '20-Mark Hard Final Exams (70% pass gate, shuffled options), Reliance-style PDF Certificate, Nihal signature, & signed QR verification.', 'Completed'],
      ['Phase 5', 'VIRELITH full brand identity, < V > crest logo, floating pill navbar, and Certificate-themed Landing Page.', 'Completed'],
      ['Phase 6', 'INR 50 UPI Payment Gateway (7301939227@ibl) with 12-digit UTR submission, Admin UTR ledger, & complimentary Admin All-Courses access.', 'Completed'],
      ['Phase 7', 'Security Overhaul: Server-only admin secrets, HttpOnly HMAC cookies, src/proxy.ts gate, CSP headers, JS sandbox hardening, & RLS migration.', 'Completed'],
      ['Phase 8', 'Real-time multi-course progress sync (progress-sync.ts), parallel Dashboard loading, mobile UX responsiveness, & production Vercel domain (virelith-edu.vercel.app).', 'Completed'],
      ['Phase 9', 'Added Backend Development (13 modules) & React 19 Practical Mastery (14 modules), 27 bespoke module SVGs, 60 challenges across 9 runtimes, balanced A/B/C/D quiz distributions, adaptive 1st-attempt/remedial quiz engine, open Playground & course catalog preview, and sticky reader header/sidebar fixes.', 'Completed'],
      ['Phase 10', 'Added Virelith AI Assistant (NVIDIA NIM qwen/qwen4-35b-a3b + 148-lesson RAG + Playground debug context), Google Search Console SEO setup (robots.ts, sitemap.ts, verification HTML), proxy .env*/source/admin-API lockdown, and Admin Security & Env Vault.', 'Completed'],
    ]
  );

  b.h1('2. Build & Quality Verification Matrix');
  b.bullet('TypeScript Static Analysis', 'node node_modules/typescript/bin/tsc --noEmit verifies strict type safety across all 22 routes and shared libraries (exit code 0).');
  b.bullet('ESLint Static Rules', 'node node_modules/eslint/bin/eslint.js src passes with 0 errors across the entire source tree.');
  b.bullet('Production Bundle Build', 'node node_modules/next/dist/bin/next build compiles Turbopack production bundles and confirms Next.js 16 Proxy convention cleanly.');
  b.bullet('Auth & Route Integrity Audit', 'Verified every interactive <button> handler and <Link href> target across src/, plus server-side redirect protection on /admin and /auth/callback.');

  b.h1('3. Production Operations Checklist (Owner Action Items)');
  b.callout(
    'Recommended One-Time Cloud Configurations',
    'Complete these 4 cloud dashboard steps to unlock 100% of remote PostgreSQL, OAuth/Recovery emails, and cross-device admin visibility.',
    'amber'
  );
  b.bullet('1. Apply SQL Hardening Migration', 'Run supabase/migrations/20261211000000_security_hardening.sql in the Supabase SQL Editor to activate prevent_role_escalation() and tightened RLS policies.');
  b.bullet('2. Set Supabase Auth Redirect URLs', 'In Supabase Auth -> URL Configuration, set Site URL to https://virelith-edu.vercel.app and whitelist https://virelith-edu.vercel.app/auth/callback.');
  b.bullet('3. Optional: Service Role Key for Admin', 'Add encrypted SUPABASE_SERVICE_ROLE_KEY in Vercel Environment Variables so /api/admin/data lists all raw auth.users emails across every device.');
  b.bullet('4. Optional: Retire Legacy Domain', 'Remove librodev.vercel.app (or set a 308 redirect to virelith-edu.vercel.app) in Vercel Project Settings -> Domains.');

  b.h1('4. Future Scalability & Phase 9 Roadmap');
  b.bullet('Server-Side Compiler Integration', 'Optional Judge0 / Piston or isolated Vercel Sandbox execution for multi-file Python, Java, and C++ compilation.');
  b.bullet('Webhook-Verified UPI Automation', 'Integrate Razorpay / Cashfree UPI webhook callbacks alongside manual 12-digit UTR checks for automated payment reconciliation.');
  b.bullet('Seeded CMS Synchronization', 'Sync all 117 structured lessons from courses-data.ts into remote public.courses / public.modules / public.lessons via generate_seeds.ts.');

  b.save('VIRELITH_06_Implementation_Plan.pdf');
}

generatePRD();
generateTRD();
generateAppFlow();
generateUiUxBrief();
generateBackendSchema();
generateImplementationPlan();
console.log('All 6 Virelith specification PDFs generated successfully in:', OUTPUT_DIR);
