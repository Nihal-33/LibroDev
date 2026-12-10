/* eslint-disable @typescript-eslint/no-require-imports, @typescript-eslint/no-unused-vars */
const { jsPDF } = require("jspdf");
const doc = new jsPDF({
  orientation: "portrait",
  unit: "mm",
  format: "a4"
});

// Primary: #086959 (Teal)
// Dark: #0F172A (Slate)
// Border: #E2E8F0

const primaryColor = [8, 105, 89];
const darkColor = [15, 23, 42];
const mutedColor = [100, 116, 139];

function drawPageDecorations(doc, titleText, pageNum) {
  // Border Frame
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.3);
  doc.rect(8, 8, 194, 281);

  // Top header bar
  doc.setFillColor(8, 105, 89);
  doc.rect(8, 8, 194, 4, "F");

  // Top Title Text
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text("LIBRODEV PROJECT SPECIFICATIONS", 12, 18);
  doc.text(titleText.toUpperCase(), 198 - doc.getTextWidth(titleText.toUpperCase()), 18);

  // Top Header separator line
  doc.setDrawColor(241, 245, 249);
  doc.line(8, 20, 202, 20);

  // Footer separator line
  doc.setDrawColor(241, 245, 249);
  doc.line(8, 280, 202, 280);

  // Bottom Footer info
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text("Confidential - For Internal Use Only", 12, 285);
  doc.text(`Page ${pageNum} of 7`, 198 - doc.getTextWidth(`Page ${pageNum} of 7`), 285);
}

function writeHeading1(doc, text, x, y) {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(8, 105, 89);
  doc.text(text, x, y);
  
  // Underline
  doc.setDrawColor(8, 105, 89);
  doc.setLineWidth(0.5);
  doc.line(x, y + 1.5, x + doc.getTextWidth(text), y + 1.5);
  return y + 8;
}

function writeHeading2(doc, text, x, y) {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text(text, x, y);
  return y + 6;
}

function writeText(doc, text, x, y, width) {
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(51, 65, 85);
  
  const lines = doc.splitTextToSize(text, width);
  doc.text(lines, x, y);
  return y + (lines.length * 5) + 3;
}

function writeBullet(doc, boldPrefix, text, x, y, width) {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text("• " + boldPrefix + ":", x, y);
  
  const prefixWidth = doc.getTextWidth("• " + boldPrefix + ": ");
  doc.setFont("helvetica", "normal");
  doc.setTextColor(51, 65, 85);
  
  const remainingWidth = width - prefixWidth;
  const lines = doc.splitTextToSize(text, remainingWidth);
  
  doc.text(lines, x + prefixWidth, y);
  return y + (lines.length * 5) + 2;
}

// ==================== PAGE 1: TITLE PAGE ====================
// Outer Border Frame
doc.setDrawColor(8, 105, 89);
doc.setLineWidth(1);
doc.rect(8, 8, 194, 281);

// Thick Teal top accent block
doc.setFillColor(8, 105, 89);
doc.rect(8, 8, 194, 25, "F");

doc.setFont("helvetica", "bold");
doc.setFontSize(26);
doc.setTextColor(255, 255, 255);
doc.text("L I B R O D E V", 105, 24, { align: "center" });

// Logo Emblem placeholder
doc.setDrawColor(8, 105, 89);
doc.setLineWidth(0.5);
doc.setFillColor(248, 250, 252);
doc.rect(85, 55, 40, 40, "FD");

doc.setFont("helvetica", "bold");
doc.setFontSize(40);
doc.setTextColor(8, 105, 89);
doc.text("L", 105, 82, { align: "center" });

// Core Titles
doc.setFont("helvetica", "bold");
doc.setFontSize(18);
doc.setTextColor(15, 23, 42);
doc.text("Comprehensive Project Specifications Suite", 105, 115, { align: "center" });

doc.setFont("helvetica", "normal");
doc.setFontSize(11);
doc.setTextColor(100, 116, 139);
const subDesc = "Product Requirements (PRD), Technical Specifications (TRD), User Navigation Flow, UI/UX Design System Guidelines, Supabase Database Schema, and Verification Criteria.";
const wrappedDesc = doc.splitTextToSize(subDesc, 140);
doc.text(wrappedDesc, 105, 124, { align: "center" });

// Separator
doc.setDrawColor(226, 232, 240);
doc.line(40, 145, 170, 145);

// Metadata Block
let metaY = 160;
doc.setFont("helvetica", "bold");
doc.setFontSize(10);
doc.setTextColor(8, 105, 89);
doc.text("DOCUMENT DETAILS", 105, metaY, { align: "center" });

metaY += 8;
doc.setFont("helvetica", "normal");
doc.setFontSize(9.5);
doc.setTextColor(51, 65, 85);
doc.text("Project Title: LibroDev Interactive Learning Platform", 50, metaY);
metaY += 5.5;
doc.text("Document Version: 1.0.0 (Production Release)", 50, metaY);
metaY += 5.5;
doc.text("Release Date: July 26, 2026", 50, metaY);
metaY += 5.5;
doc.text("Prepared By: LibroDev Engineering & Antigravity AI", 50, metaY);
metaY += 5.5;
doc.text("Database Engine: Supabase PostgreSQL Remote Instance", 50, metaY);
metaY += 5.5;
doc.text("GitHub Repository: https://github.com/Nihal-33/LibroDev", 50, metaY);
metaY += 5.5;
doc.text("Vercel Live URL: https://virelith-edu.vercel.app", 50, metaY);

// Bottom branding
doc.setFillColor(15, 23, 42);
doc.rect(8, 274, 194, 15, "F");
doc.setFont("helvetica", "bold");
doc.setFontSize(10);
doc.setTextColor(255, 255, 255);
doc.text("LIBRODEV SUITE © 2026. ALL RIGHTS RESERVED.", 105, 283, { align: "center" });


// ==================== PAGE 2: PRODUCT REQUIREMENTS DOCUMENT (PRD) ====================
doc.addPage();
drawPageDecorations(doc, "Product Requirements Document", 2);

let y = 30;
y = writeHeading1(doc, "1. Product Requirements Document (PRD)", 15, y);

y = writeHeading2(doc, "1.1 Product Vision & Objectives", 15, y);
y = writeText(doc, "LibroDev is a premium developer learning platform designed to provide a cohesive, interactive experience. Unlike standard reference websites, LibroDev bridges the gap between text explanations, editor playgrounds, and credentials by hosting digital syllabus eBooks, terminal playgrounds, custom bookmarks, and verified cryptographic certificates under a single unified dashboard interface.", 15, y, 180);

y = writeHeading2(doc, "1.2 Target Audience", 15, y);
y = writeText(doc, "Students, junior developers, and coding enthusiasts looking for structured, hands-on programming guides who want immediate feedback on code solutions and cryptographic proof of completion.", 15, y, 180);

y = writeHeading2(doc, "1.3 Key Features & Value Proposition", 15, y);
y = writeBullet(doc, "Interactive eBooks", "6 primary courses (HTML, CSS, JavaScript, Angular JS, Python, Java, C++) composed of detailed chapters, progress indicators, and local note widgets.", 15, y, 180);
y = writeBullet(doc, "Monaco Playground", "A professional browser-based IDE powered by Monaco with syntax highlighting, template selectors, and live HTML viewport previews.", 15, y, 180);
y = writeBullet(doc, "Coding Challenges", "30 course-categorized challenges (5 per course) with skeleton starter codes and automated test checkers.", 15, y, 180);
y = writeBullet(doc, "Verified Certifications", "Dynamically drawn certificate templates containing student metrics, unique verification IDs, and verification QR Codes.", 15, y, 180);
y = writeBullet(doc, "Suggestions Box", "A contact form allowing anyone to submit feedback and chapter suggestions, writing directly to our secure database.", 15, y, 180);
y = writeBullet(doc, "Telemetry Dashboard", "Central workspace showing active streaks, total user levels, total enrolled courses, and claimed certificates.", 15, y, 180);


// ==================== PAGE 3: TECHNICAL REQUIREMENTS DOCUMENT (TRD) ====================
doc.addPage();
drawPageDecorations(doc, "Technical Requirements Document", 3);

y = 30;
y = writeHeading1(doc, "2. Technical Requirements Document (TRD)", 15, y);

y = writeHeading2(doc, "2.1 Technology Stack Architecture", 15, y);
y = writeText(doc, "The platform is built using modern, highly optimized Next.js frameworks coupled with serverless database schemas, ensuring fast load times, excellent SEO parameters, and responsive design systems.", 15, y, 180);

y = writeBullet(doc, "Frontend Framework", "Next.js 16 (App Router) employing React 19 Client/Server Components and pre-rendering configurations.", 15, y, 180);
y = writeBullet(doc, "Styling Engine", "TailwindCSS v4 utility classes paired with custom variables defining the platform color palettes.", 15, y, 180);
y = writeBullet(doc, "Monaco Editor React", "Client-side library loading Monaco Editor instance dynamically to reduce bundle weights and boost initialization speeds.", 15, y, 180);
y = writeBullet(doc, "Supabase Database & Auth", "PostgreSQL database utilizing schema triggers, secure cryptographic hashes, RLS policies, and serverless client SDKs.", 15, y, 180);
y = writeBullet(doc, "Utilities & Libraries", "canvas-confetti (celebrations), qrcode (certificate authentication), and jspdf (document exports).", 15, y, 180);

y = writeHeading2(doc, "2.2 Performance & Security Guardrails", 15, y);
y = writeBullet(doc, "Row Level Security (RLS)", "RLS policies are enforced on all Postgres tables. Users can read/write their own records, and suggestions can be submitted by anyone but read only by administrators.", 15, y, 180);
y = writeBullet(doc, "Admin Guards", "Administrative panels are locked down using dual-verification middleware. Access is blocked unless the authenticated user holds role 'admin' in our Supabase users table.", 15, y, 180);
y = writeBullet(doc, "Compiler Sandboxing", "Evaluations of JavaScript execute inside browser scope with console wrappers. HTML rendering compiles within sandboxed iframe containers to prevent XSS leaks.", 15, y, 180);


// ==================== PAGE 4: APPLICATION FLOW & SYSTEM ARCHITECTURE ====================
doc.addPage();
drawPageDecorations(doc, "Application Flow & Architecture", 4);

y = 30;
y = writeHeading1(doc, "3. Application Flow & System Architecture", 15, y);

y = writeHeading2(doc, "3.1 User Navigation Map", 15, y);
y = writeText(doc, "The platform flows intuitively from public informational pages to protected study workspaces:", 15, y, 180);

y = writeBullet(doc, "Onboarding Flow", "Unauthenticated users landing on '/' can register/login. Auth Callback handles redirections and sets user session cookies.", 15, y, 180);
y = writeBullet(doc, "Dashboard Hub", "Displays user streak statistics, levels, progress tracking bars for enrolled courses, saved note managers, and certificates.", 15, y, 180);
y = writeBullet(doc, "eBook Reader Workspace", "Split layout pane. Left pane provides navigation tabs for course chapters. Right pane toggles between the local text content, Monaco compiler playground, and notes editor.", 15, y, 180);
y = writeBullet(doc, "Sandbox Playground", "Offers 30 course challenges. Selecting a challenge loads its description, difficulty tags, hints, and skeleton starter code. Verifies code outputs upon execution.", 15, y, 180);
y = writeBullet(doc, "Admin Suite", "Guards system overview telemetry. Allows admins to review user accounts and monitor active course enrollment statistics.", 15, y, 180);
y = writeBullet(doc, "Public Certificate Portal", "/certificates/[certId] verifies achievements publicly, fetching verification hashes and generating unique QR codes.", 15, y, 180);


// ==================== PAGE 5: UI/UX DESIGN BRIEF & TOKENS ====================
doc.addPage();
drawPageDecorations(doc, "UI/UX Design Brief & Tokens", 5);

y = 30;
y = writeHeading1(doc, "4. UI/UX Design Brief & Aesthetics System", 15, y);

y = writeHeading2(doc, "4.1 Aesthetic Vision", 15, y);
y = writeText(doc, "LibroDev uses a premium, modern design aesthetic featuring high-contrast typography, interactive micro-animations, and clean dark/light UI systems. Visual components are structured using curved borders, subtle gradients, and custom brand accents.", 15, y, 180);

y = writeHeading2(doc, "4.2 Color Palette Tokens", 15, y);
y = writeBullet(doc, "Primary Brand Color", "#086959 (Teal Green). Representing academic professionalism and clean typography accentuations.", 15, y, 180);
y = writeBullet(doc, "Primary Brand Hover", "#065245 (Dark Teal). Applied to interactive buttons, links, and select states.", 15, y, 180);
y = writeBullet(doc, "Background (Light Mode)", "#F8FAFC (Neutral Slate). Minimizes eye strain during long reading sessions.", 15, y, 180);
y = writeBullet(doc, "Background (Dark Mode)", "#0F172A (Deep Slate). Provides high contrast for code compiler editor grids.", 15, y, 180);
y = writeBullet(doc, "Card & Border Accents", "#E2E8F0 (Light Mode) / #334155 (Dark Mode). Keeps components cleanly separated.", 15, y, 180);

y = writeHeading2(doc, "4.3 Typography & Components Guidelines", 15, y);
y = writeBullet(doc, "Typography", "Primary body text is set to 'Inter' for reading clarity. Headings leverage 'Outfit' or 'Inter Bold' for modern styling.", 15, y, 180);
y = writeBullet(doc, "Borders & Radii", "Rounded corners (12px to 16px) are applied to cards, forms, and dialog panels to feel premium and sleek.", 15, y, 180);
y = writeBullet(doc, "Interactive States", "Hover transformations, scaling animations, and transitions (300ms duration) are implemented for all buttons, inputs, and tabs.", 15, y, 180);


// ==================== PAGE 6: DATABASE SCHEMA ====================
doc.addPage();
drawPageDecorations(doc, "Database Schema", 6);

y = 30;
y = writeHeading1(doc, "5. Database Schema & Relations", 15, y);

y = writeHeading2(doc, "5.1 Supabase Table Schemas", 15, y);
y = writeText(doc, "Our database is hosted on a remote PostgreSQL database on Supabase. Below are the key tables and column profiles:", 15, y, 180);

y = writeBullet(doc, "public.users", "uuid (PK), name (text), email (text), role (text: admin/user), points (int), streak (int), current_level (int), created_at (timestamptz).", 15, y, 180);
y = writeBullet(doc, "public.enrollments", "id (uuid PK), user_id (uuid FK -> users), course_slug (text), progress (int), completed_lessons (jsonb/text array), completed_at (timestamptz), created_at (timestamptz).", 15, y, 180);
y = writeBullet(doc, "public.notes", "id (uuid PK), user_id (uuid FK -> users), course_slug (text), lesson_slug (text), content (text), created_at (timestamptz), updated_at (timestamptz).", 15, y, 180);
y = writeBullet(doc, "public.bookmarks", "id (uuid PK), user_id (uuid FK -> users), course_slug (text), lesson_slug (text), created_at (timestamptz).", 15, y, 180);
y = writeBullet(doc, "public.suggestions", "id (uuid PK), name (text), email (text), category (text), message (text), created_at (timestamptz).", 15, y, 180);

y = writeHeading2(doc, "5.2 Row Level Security (RLS) & Triggers", 15, y);
y = writeText(doc, "1. Users can only SELECT and UPDATE their own rows in 'users', 'enrollments', 'notes', and 'bookmarks'.\n2. The 'suggestions' table allows public INSERT permissions but SELECT access is strictly restricted to administrator users.\n3. Custom triggers sync Supabase Auth signups with the public 'users' table automatically.", 15, y, 180);


// ==================== PAGE 7: IMPLEMENTATION PLAN & WALKTHROUGH ====================
doc.addPage();
drawPageDecorations(doc, "Implementation & Verification", 7);

y = 30;
y = writeHeading1(doc, "6. Implementation Plan & Verification", 15, y);

y = writeHeading2(doc, "6.1 Completed Milestones Walkthrough", 15, y);
y = writeBullet(doc, "Seeded Course Curriculum", "Populated 14 HTML chapters, 15 CSS chapters, 18 JavaScript chapters, and 17 Angular JS chapters with rich summaries.", 15, y, 180);
y = writeBullet(doc, "Telemetry Progress Telemetry", "Fixed progress calculations. Enrolled courses now update in the dashboard in real-time when 5% or more completion is achieved.", 15, y, 180);
y = writeBullet(doc, "Admin Control Overhaul", "Created overview telemetry tables, searchable user logs, course listings, and credential logs for admin user 'aman@gmail.com'.", 15, y, 180);
y = writeBullet(doc, "Social & Policy Pages", "Linked footer buttons to user's profiles and created About Us, Contact Us (with suggestions box), Terms, and Privacy pages.", 15, y, 180);
y = writeBullet(doc, "Interactive Playground", "Expanded the editor sandbox to support 30 course challenges with skeleton templates and automated checker outputs.", 15, y, 180);

y = writeHeading2(doc, "6.2 Verification Plan", 15, y);
y = writeBullet(doc, "Automated Verification", "Runs Next.js production builds via 'next build' and conducts TypeScript checking to verify syntax correctness.", 15, y, 180);
y = writeBullet(doc, "Database Assertions", "Verifies table rows in 'users' and 'enrollments' update on lesson completion, and 'suggestions' inserts records correctly.", 15, y, 180);

doc.save("LibroDev_Project_Documentation.pdf");
console.log("PDF generated successfully at LibroDev_Project_Documentation.pdf");
