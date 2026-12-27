'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { coursesData, Course, Lesson } from '@/lib/courses-data';
import { getNextSameModuleQuestion, QuizQuestion } from '@/lib/remedial-quizzes';
import { executeCodeSnippet, resolveEditorLanguage, checkDelimiterBalance } from '@/lib/code-runner';
import { 
  ChevronLeft, ChevronRight, Menu, 
  Bookmark, BookmarkCheck, FileText, CheckCircle2, Circle, 
  ZoomIn, ZoomOut, Play, RefreshCw, HelpCircle, ArrowLeft,
  X, Check, AlertTriangle, Lightbulb, Clock, Info, Terminal,
  Award, ClipboardCheck, Lock, IndianRupee, Download
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { fetchAdminSession } from '@/lib/admin-auth';
import { FinalExamResult, getSavedExamResult } from '@/lib/exam-storage';
import { issueCertificateWithSignedPath, resolveBestStudentName } from '@/lib/certificate-verify';
import {
  getCoursePriceInr,
  getLatestCoursePaymentRecord,
  hasRemotePaidForCourse,
  isPaidCourse,
} from '@/lib/course-payments';
import { readLocalProgressIds, syncLessonCompletion } from '@/lib/progress-sync';
import ReactMarkdown from 'react-markdown';
import type { Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';

function extractNodeText(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractNodeText).join('');
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractNodeText(node.props.children);
  }
  return '';
}

const markdownComponents: Components = {
  h1: ({ children }) => (
    <h1 className="text-3xl font-bold font-heading text-text mt-2 mb-6 pb-3 border-b-2 border-primary/30 tracking-tight">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-2xl font-bold font-heading text-text mt-2 mb-5 pb-3 border-b-2 border-primary/25 tracking-tight">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-8 mb-4 rounded-xl bg-background/90 border border-border border-l-4 border-l-primary px-4 py-2.5 text-lg sm:text-xl font-bold font-heading text-text flex items-center gap-2.5 tracking-tight shadow-2xs">
      <span>{children}</span>
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="mt-6 mb-2.5 text-base font-bold font-heading text-text flex items-center gap-2">
      <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </h4>
  ),
  p: ({ children, node }) => {
    const firstAstChild = node?.children?.[0];
    const startsWithStrong =
      firstAstChild?.type === 'element' && firstAstChild.tagName === 'strong';
    const childList = React.Children.toArray(children);
    const firstChild = childList[0];

    if (startsWithStrong && React.isValidElement<{ children?: React.ReactNode }>(firstChild)) {
      const labelText = extractNodeText(firstChild).trim();
      if (/^(definition|definitions)(:|\s|$)/i.test(labelText)) {
        return (
          <div
            role="note"
            className="my-4 rounded-xl border border-primary/25 border-l-4 border-l-primary bg-primary/5 px-4 py-3.5 text-text/95 leading-relaxed shadow-xs"
          >
            {children}
          </div>
        );
      }
      if (/^(note|important|tip|warning|caution|study focus|rule)(:|\s|$)/i.test(labelText)) {
        return (
          <div
            role="note"
            className="my-4 rounded-xl border border-amber-500/30 border-l-4 border-l-amber-500 bg-amber-500/5 px-4 py-3.5 text-text/95 leading-relaxed"
          >
            {children}
          </div>
        );
      }
      if (/^(example|examples|real-world example|syntax|key takeaway|summary|output|purpose|comparison)(:|\s|$)/i.test(labelText)) {
        return (
          <div className="my-4 rounded-xl border border-border border-l-4 border-l-slate-400 bg-background/70 px-4 py-3 text-text/95 leading-relaxed">
            {children}
          </div>
        );
      }
    }

    return <p className="my-3.5 leading-relaxed text-text/90">{children}</p>;
  },
  blockquote: ({ children }) => (
    <blockquote className="my-5 rounded-xl border border-primary/25 border-l-4 border-l-primary bg-primary/5 px-5 py-3.5 text-text/90 [&>div]:my-1 [&>p]:my-1">
      {children}
    </blockquote>
  ),
  ul: ({ children }) => (
    <ul className="my-4 pl-6 list-disc space-y-2 text-text/90 marker:text-primary">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="my-4 pl-6 list-decimal space-y-2 text-text/90 marker:text-primary marker:font-semibold">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="leading-relaxed pl-1">{children}</li>,
  pre: ({ children }) => (
    <pre className="my-5 rounded-xl border border-slate-700/60 bg-[#0F172A] text-slate-100 px-5 py-4 overflow-x-auto text-[0.875em] font-code leading-relaxed shadow-sm [&_code]:bg-transparent [&_code]:p-0 [&_code]:border-0 [&_code]:text-inherit [&_code]:rounded-none [&_code]:font-normal [&_code]:text-[1em]">
      {children}
    </pre>
  ),
  code: ({ children }) => (
    <code className="bg-primary/10 text-primary border border-primary/20 px-1.5 py-0.5 rounded-md font-code text-[0.86em] font-medium">
      {children}
    </code>
  ),
  table: ({ children }) => (
    <div className="my-5 overflow-x-auto rounded-xl border border-border bg-card shadow-xs">
      <table className="w-full text-left border-collapse text-[0.92em]">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-background border-b border-border text-text font-semibold">{children}</thead>
  ),
  tbody: ({ children }) => <tbody className="divide-y divide-border">{children}</tbody>,
  tr: ({ children }) => (
    <tr className="even:bg-background/40 hover:bg-background/70 transition-colors">{children}</tr>
  ),
  th: ({ children }) => (
    <th className="px-4 py-3 font-heading font-bold text-xs uppercase tracking-wider text-muted border-b border-border whitespace-nowrap">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-3 align-top text-text/90 leading-relaxed">{children}</td>
  ),
  hr: () => <hr className="my-8 border-t border-border" />,
  strong: ({ children }) => <strong className="font-bold text-text">{children}</strong>,
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary underline underline-offset-4 hover:opacity-80 font-medium"
    >
      {children}
    </a>
  ),
  img: ({ ...props }) => {
    const imgSrc = typeof props.src === 'string' ? props.src : '';
    const safeBaseName =
      (props.alt || 'virelith-diagram')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'virelith-diagram';
    const rawExt = imgSrc.split('?')[0].split('.').pop();
    const fileExt = rawExt && /^[a-z0-9]{2,5}$/i.test(rawExt) ? rawExt.toLowerCase() : 'jpg';
    const downloadFilename = `${safeBaseName}.${fileExt}`;

    const handleDownloadImage = async () => {
      if (!imgSrc) return;
      try {
        const res = await fetch(imgSrc);
        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = downloadFilename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
      } catch {
        const link = document.createElement('a');
        link.href = imgSrc;
        link.download = downloadFilename;
        document.body.appendChild(link);
        link.click();
        link.remove();
      }
    };

    return (
      <span className="block my-6 rounded-2xl overflow-hidden border border-border bg-card shadow-sm">
        <img
          {...props}
          alt={props.alt || 'Course Diagram'}
          className="w-full h-auto object-contain bg-white block"
          loading="lazy"
        />
        <span className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs text-muted border-t border-border bg-background font-medium">
          <span className="flex-1 min-w-[160px] text-left">
            {props.alt || 'Course Visual Diagram'}
          </span>
          {imgSrc && (
            <button
              type="button"
              onClick={() => void handleDownloadImage()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold transition-colors cursor-pointer shrink-0"
              title={`Download ${downloadFilename}`}
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Image</span>
            </button>
          )}
        </span>
      </span>
    );
  }
};

// Dynamically import Monaco Editor to avoid SSR errors
const Editor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

export default function BookReaderPage() {
  const params = useParams();
  const router = useRouter();
  const courseSlug = params?.courseSlug as string;
  const lessonSlug = params?.lessonSlug as string;

  // State Variables
  const [course, setCourse] = useState<Course | null>(null);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [nextLesson, setNextLesson] = useState<Lesson | null>(null);
  const [prevLesson, setPrevLesson] = useState<Lesson | null>(null);
  
  // UI States
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [fontSize, setFontSize] = useState<number>(16); // px
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  
  // Database progress states
  const [userId, setUserId] = useState<string | null>(null);
  const [studentName, setStudentName] = useState<string>('Student');
  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>({});
  const [finalExamResult, setFinalExamResult] = useState<FinalExamResult | null>(null);
  const [paymentChecked, setPaymentChecked] = useState(false);
  const [pendingUtrNumber, setPendingUtrNumber] = useState<string | null>(null);
  const [hasCourseAccess, setHasCourseAccess] = useState(true);

  // Coding Challenge Sandbox States
  const [challengeCode, setChallengeCode] = useState('');
  const [challengeOutput, setChallengeOutput] = useState('');
  const [challengeHtmlPreview, setChallengeHtmlPreview] = useState('');
  const [challengeError, setChallengeError] = useState(false);
  const [challengePassed, setChallengePassed] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);

  // Quiz States
  const [activeQuizQuestions, setActiveQuizQuestions] = useState<QuizQuestion[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [submittedQuestionCount, setSubmittedQuestionCount] = useState(0);
  const [quizAttemptCount, setQuizAttemptCount] = useState(0);
  const [firstAttemptPassed, setFirstAttemptPassed] = useState(false);
  const [addedFollowUpCount, setAddedFollowUpCount] = useState(0);
  const [autoAdvanceTarget, setAutoAdvanceTarget] = useState<{ href: string; label: string } | null>(null);

  const supabase = createClient();

  // Load Course and Lesson structures
  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) {
        setSidebarOpen(false);
      }
      const matchedCourse = coursesData.find(c => c.slug === courseSlug);
      if (!matchedCourse) return;

      setCourse(matchedCourse);

      // Flatten lessons to navigate
      const allLessons: Lesson[] = [];
      matchedCourse.modules.forEach(m => {
        m.lessons.forEach(l => {
          allLessons.push(l);
        });
      });

      const index = allLessons.findIndex(l => l.slug === lessonSlug);
      if (index !== -1) {
        const activeL = allLessons[index];
        setCurrentLesson(activeL);
        setPrevLesson(index > 0 ? allLessons[index - 1] : null);
        setNextLesson(index < allLessons.length - 1 ? allLessons[index + 1] : null);

        // Reset states for new lesson
        setActiveQuizQuestions(activeL.quiz ? [...activeL.quiz.questions] : []);
        setQuizAnswers({});
        setQuizSubmitted(false);
        setQuizScore(0);
        setSubmittedQuestionCount(0);
        setQuizAttemptCount(0);
        setFirstAttemptPassed(false);
        setAddedFollowUpCount(0);
        setAutoAdvanceTarget(null);
        setShowHint(false);
        setChallengePassed(null);
        setChallengeOutput('');
        if (activeL.codingChallenge) {
          setChallengeCode(activeL.codingChallenge.starterCode);
        } else if (activeL.codeExample) {
          setChallengeCode(activeL.codeExample.code);
        } else {
          setChallengeCode('');
        }

        // Load existing notes for this lesson
        const saved = localStorage.getItem(`note_${activeL.id}`);
        setNoteText(saved || '');
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [courseSlug, lessonSlug]);

  // Load user session and user progress/bookmarks in parallel
  useEffect(() => {
    async function loadUserData() {
      const [adminSess, sessionRes] = await Promise.all([
        fetchAdminSession(),
        supabase.auth.getSession(),
      ]);
      const session = sessionRes?.data?.session;
      const adminActive = Boolean(adminSess?.user);
      const activeUser = session?.user || adminSess?.user;

      if (!activeUser) {
        setHasCourseAccess(false);
        setPaymentChecked(true);
        router.replace(`/login?next=${encodeURIComponent(`/read/${courseSlug}/${lessonSlug}`)}`);
        return;
      }

      // Apply local progress immediately for instant UI responsiveness
      const localIds = readLocalProgressIds(activeUser.id);
      if (localIds.size > 0) {
        const immediateMap: Record<string, boolean> = {};
        localIds.forEach((id) => {
          immediateMap[id] = true;
        });
        setCompletedMap((prev) => ({ ...immediateMap, ...prev }));
      }

      setUserId(activeUser.id);
      setStudentName(
        resolveBestStudentName([
          activeUser.user_metadata?.full_name,
          activeUser.email,
        ])
      );
      void supabase
        .from('users')
        .select('full_name, email')
        .eq('id', activeUser.id)
        .maybeSingle()
        .then(({ data: userRow }: { data: { full_name?: string | null; email?: string | null } | null }) => {
          if (userRow?.full_name || userRow?.email) {
            setStudentName(
              resolveBestStudentName([
                userRow.full_name,
                activeUser.user_metadata?.full_name,
                userRow.email,
                activeUser.email,
              ])
            );
          }
        });
      setFinalExamResult(getSavedExamResult(activeUser.id, courseSlug));

      const [paidOk, progressRes, bmarkRes] = await Promise.all([
        adminActive || !isPaidCourse(courseSlug)
          ? Promise.resolve(true)
          : hasRemotePaidForCourse(supabase, activeUser.id, courseSlug),
        supabase
          .from('lesson_progress')
          .select('lesson_id')
          .eq('user_id', activeUser.id)
          .eq('completed', true),
        currentLesson
          ? supabase
              .from('bookmarks')
              .select('id')
              .eq('user_id', activeUser.id)
              .eq('lesson_id', currentLesson.id)
              .maybeSingle()
          : Promise.resolve({ data: null }),
      ]);

      setHasCourseAccess(paidOk);
      if (!paidOk) {
        const latestPay = getLatestCoursePaymentRecord(activeUser.id, courseSlug);
        setPendingUtrNumber(latestPay?.status === 'pending' ? latestPay.utrNumber : null);
      } else {
        setPendingUtrNumber(null);
      }
      setPaymentChecked(true);

      const compMap: Record<string, boolean> = {};
      localIds.forEach((id) => {
        compMap[id] = true;
      });
      progressRes?.data?.forEach((pl: { lesson_id: string }) => {
        compMap[pl.lesson_id] = true;
      });
      setCompletedMap(compMap);
      setIsBookmarked(Boolean(bmarkRes?.data));
    }
    if (currentLesson) {
      void loadUserData();
    }
  }, [currentLesson, courseSlug, lessonSlug, router, supabase]);

  // Calculate Reading Progress Percentage
  const progressPercent = useMemo(() => {
    if (!course) return 0;
    const total = course.modules.reduce((sum, m) => sum + m.lessons.length, 0);
    if (total === 0) return 0;
    const completedCount = Object.keys(completedMap).filter(id =>
      course.modules.some(m => m.lessons.some(l => l.id === id))
    ).length;
    return Math.round((completedCount / total) * 100);
  }, [completedMap, course]);

  // Handle Mark as Completed
  const handleCompleteLesson = async () => {
    if (!currentLesson) return;

    // Optimistic UI state update
    const updated = { ...completedMap, [currentLesson.id]: true };
    setCompletedMap(updated);

    if (userId && course) {
      try {
        const completedIds = new Set(
          Object.keys(updated).filter((id) => updated[id])
        );
        await syncLessonCompletion({
          supabase,
          userId,
          course,
          lessonId: currentLesson.id,
          lessonTitle: currentLesson.title,
          completedIds,
        });

        // Trigger confetti for course completion celebration
        if (typeof window !== 'undefined') {
          const confettiModule = await import('canvas-confetti');
          const confetti = confettiModule.default || confettiModule;
          confetti({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.8 },
            colors: ['#086959', '#22C55E', '#FFFFFF']
          });
        }
      } catch (err) {
        console.error('Error saving progress:', err);
      }
    }
  };

  const handleClaimCertificate = async () => {
    try {
      if (!userId || !course) return;

      // Enforce 20-mark (70% passing) final exam gate unless already claimed
      const { data: existing } = await supabase
        .from('certificates')
        .select('certificate_id')
        .eq('user_id', userId)
        .eq('course_id', course.id)
        .maybeSingle();

      const savedExam = getSavedExamResult(userId, course.slug);
      if (!existing && !savedExam?.passed) {
        router.push(`/courses/${course.slug}/exam`);
        return;
      }

      const certPath = await issueCertificateWithSignedPath({
        supabase,
        userId,
        studentName,
        courseId: course.id,
        courseSlug: course.slug,
        courseTitle: course.title,
      });
      router.push(certPath);
    } catch (err) {
      console.error(err);
    }
  };

  // Handle Bookmarks Toggle
  const handleToggleBookmark = async () => {
    if (!currentLesson) return;

    const nextState = !isBookmarked;
    setIsBookmarked(nextState);

    if (userId) {
      try {
        if (nextState) {
          await supabase.from('bookmarks').insert({
            user_id: userId,
            lesson_id: currentLesson.id
          });
        } else {
          await supabase.from('bookmarks').delete()
            .eq('user_id', userId)
            .eq('lesson_id', currentLesson.id);
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  // Handle Note Save
  const handleSaveNote = () => {
    if (!currentLesson) return;
    localStorage.setItem(`note_${currentLesson.id}`, noteText);
    setNotesOpen(false);
  };

  // Handle Code Execution in Sandbox
  const handleRunCode = () => {
    if (!currentLesson || !course) return;
    setChallengeOutput('Executing script...');
    setChallengeError(false);
    setChallengeHtmlPreview('');

    const editorLang = resolveEditorLanguage(
      course.slug,
      currentLesson.codeExample?.language,
      challengeCode
    );

    setTimeout(() => {
      if (currentLesson.codingChallenge) {
        const challenge = currentLesson.codingChallenge;
        if (editorLang !== 'html') {
          const syntaxErr = checkDelimiterBalance(challengeCode, editorLang === 'python');
          if (syntaxErr) {
            setChallengeOutput(syntaxErr);
            setChallengeError(true);
            setChallengePassed(false);
            return;
          }
        }

        const normalizedInput = challengeCode.replace(/\s+/g, '').toLowerCase();
        const normalizedExpected = challenge.expectedOutput.replace(/\s+/g, '').toLowerCase();
        const normalizedSolution = challenge.solution.replace(/\s+/g, '').toLowerCase();

        const isPlaceholderOnly =
          challengeCode.trim() === challenge.starterCode.trim() &&
          challenge.starterCode.trim() !== challenge.solution.trim();

        const execRes = executeCodeSnippet(editorLang, challengeCode);
        if (execRes.htmlPreview) {
          setChallengeHtmlPreview(execRes.htmlPreview);
        }

        if (!isPlaceholderOnly && (normalizedInput.includes(normalizedExpected) || normalizedInput.includes(normalizedSolution) || execRes.output.trim() === challenge.expectedOutput.trim())) {
          setChallengeOutput(`Success!\nResult output matches expectation:\n${challenge.expectedOutput}`);
          setChallengeError(false);
          setChallengePassed(true);
          handleCompleteLesson();
        } else {
          setChallengeOutput(
            `Execution output:\n[Mismatch] Output does not match expected solution.\nExpected:\n${challenge.expectedOutput}\n\nActual Output:\n${execRes.output}\n\nHint: Click "Reveal Hint" if you need guidance.`
          );
          setChallengeError(true);
          setChallengePassed(false);
        }
      } else {
        const result = executeCodeSnippet(
          editorLang,
          challengeCode,
          currentLesson.codeExample?.explanation
        );
        setChallengeOutput(result.output);
        setChallengeError(result.isError);
        if (result.htmlPreview) {
          setChallengeHtmlPreview(result.htmlPreview);
        }
      }
    }, 400);
  };

  // Auto-advance to next module when quiz is passed on 1st attempt
  useEffect(() => {
    if (!autoAdvanceTarget) return;
    const timer = setTimeout(() => {
      router.push(autoAdvanceTarget.href);
    }, 1300);
    return () => clearTimeout(timer);
  }, [autoAdvanceTarget, router]);

  // Submit Quiz Options
  const handleQuizSubmit = () => {
    if (!currentLesson?.quiz || !course || activeQuizQuestions.length === 0) return;

    let score = 0;
    activeQuizQuestions.forEach((q, idx) => {
      if (quizAnswers[idx] === q.answer) {
        score++;
      }
    });

    const nextAttempt = quizAttemptCount + 1;
    setQuizAttemptCount(nextAttempt);
    setSubmittedQuestionCount(activeQuizQuestions.length);
    setQuizScore(score);
    setQuizSubmitted(true);

    if (score === activeQuizQuestions.length) {
      handleCompleteLesson();
      if (nextAttempt === 1) {
        setFirstAttemptPassed(true);
        if (nextLesson) {
          setAutoAdvanceTarget({
            href: `/read/${course.slug}/${nextLesson.slug}`,
            label: `Next Module: ${nextLesson.title}`,
          });
        } else {
          setAutoAdvanceTarget({
            href: `/courses/${course.slug}/exam`,
            label: '20-Mark Final Certification Exam',
          });
        }
      }
    } else {
      const followUp = getNextSameModuleQuestion(course, currentLesson, activeQuizQuestions);
      setActiveQuizQuestions((prev) => [...prev, followUp]);
      setAddedFollowUpCount((c) => c + 1);
    }
  };

  if (!course || !currentLesson || !paymentChecked || !userId) {
    return (
      <div className="flex-grow flex items-center justify-center text-muted py-20">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (paymentChecked && isPaidCourse(course.slug) && !hasCourseAccess) {
    const priceInr = getCoursePriceInr(course.slug);
    return (
      <div className="max-w-xl mx-auto px-4 py-20">
        <div className="bg-card border border-border rounded-2xl p-8 text-center space-y-5 shadow-sm">
          <div className="h-14 w-14 mx-auto rounded-2xl bg-amber-500/15 text-amber-600 flex items-center justify-center">
            <Lock className="h-7 w-7" />
          </div>
          <h2 className="font-heading text-2xl font-extrabold text-text">
            {pendingUtrNumber ? 'Awaiting UTR Verification' : `Unlock ${course.title}`}
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            {pendingUtrNumber
              ? `Your 12-digit UTR (${pendingUtrNumber}) has been submitted and is pending Admin bank statement verification. Course modules stay locked until approved.`
              : `This premium course requires a one-time ₹${priceInr} UPI payment verified by Admin to access all ${course.modules.length} modules, challenges, final exam, and certificate.`}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            <Link
              href={`/courses/${course.slug}/checkout`}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-bold transition-colors ${
                pendingUtrNumber ? 'bg-amber-600 hover:bg-amber-700' : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              <IndianRupee className="h-4 w-4" />
              {pendingUtrNumber ? 'Check Verification Status' : `Pay ₹${priceInr} via UPI`}
            </Link>
            <Link
              href={`/courses/${course.slug}`}
              className="inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-xl border border-border text-sm font-semibold text-text hover:bg-black/5"
            >
              Course Overview
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-grow flex relative min-h-[calc(100dvh-4.5rem)]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close syllabus menu"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/45 backdrop-blur-[1px] md:hidden"
        />
      )}

      {/* 1. COLLAPSIBLE TABLE OF CONTENTS SIDEBAR */}
      <aside 
        className={`fixed top-[4.5rem] bottom-0 left-0 z-40 w-72 max-w-[85vw] shrink-0 border-r border-border bg-card flex flex-col justify-between transition-transform duration-300 md:sticky md:top-[4.5rem] md:self-start md:h-[calc(100dvh-4.5rem)] ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:hidden'
        }`}
      >
        {/* Course Outline List */}
        <div className="flex-grow overflow-y-auto p-4 space-y-5">
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-bold text-primary uppercase tracking-wider">eBook Reader</h4>
              <button
                type="button"
                aria-label="Close syllabus"
                onClick={() => setSidebarOpen(false)}
                className="md:hidden p-1 rounded-lg text-muted hover:text-text hover:bg-black/5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <h3 className="font-heading font-extrabold text-text text-sm leading-snug line-clamp-2">{course.title}</h3>
            
            {/* Reading progress */}
            <div className="pt-2">
              <div className="flex justify-between text-[10px] font-semibold text-muted mb-1">
                <span>Reading progress</span>
                <span>{progressPercent}%</span>
              </div>
              <div className="w-full bg-border rounded-full h-1.5 overflow-hidden">
                <div className="bg-primary h-full rounded-full transition-all duration-300" style={{ width: `${progressPercent}%` }} />
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-border">
            {course.modules.map((mod, modIdx) => (
              <div key={mod.id} className="space-y-2">
                <h5 className="font-heading text-xs font-bold text-text/85 flex items-baseline gap-1.5">
                  <span className="text-muted font-mono shrink-0">{String(modIdx + 1).padStart(2, '0')}.</span>
                  <span className="leading-snug">{mod.title.replace(/^\d+\.\s*/, '')}</span>
                </h5>
                <ul className="space-y-1 pl-2">
                  {mod.lessons.map(l => {
                    const isCompleted = completedMap[l.id];
                    const isActive = l.slug === lessonSlug;
                    return (
                      <li key={l.id}>
                        <Link
                          href={`/read/${course.slug}/${l.slug}`}
                          onClick={() => {
                            if (typeof window !== 'undefined' && window.innerWidth < 768) {
                              setSidebarOpen(false);
                            }
                          }}
                          className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                            isActive
                              ? 'bg-primary/10 text-primary font-bold'
                              : 'text-muted hover:bg-black/5 hover:text-text'
                          }`}
                        >
                          <span className="truncate pr-2">{l.title}</span>
                          {isCompleted ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                          ) : (
                            <Circle className="h-3.5 w-3.5 text-muted/40 flex-shrink-0" />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Footer Link */}
        <div className="p-3.5 border-t border-border bg-background shrink-0">
          <Link
            href={`/courses/${course.slug}`}
            className="flex items-center justify-center gap-1.5 w-full py-2 bg-border hover:bg-black/10 rounded-xl text-xs font-bold text-text transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Course Overview
          </Link>
        </div>
      </aside>

      {/* Toggle button for sidebar on mobile */}
      <button
        type="button"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed bottom-5 left-4 z-50 px-3.5 py-2.5 bg-primary text-white rounded-full shadow-lg border border-primary/20 md:hidden hover:bg-primary-hover transition-colors flex items-center gap-1.5 text-xs font-bold cursor-pointer"
        aria-label="Toggle Syllabus"
      >
        <Menu className="h-4 w-4" />
        <span>{sidebarOpen ? 'Close' : 'Chapters'}</span>
      </button>

      {/* 2. MAIN EBOOK READER VIEWPORT */}
      <div className="flex-1 flex flex-col items-center min-w-0">
        
        {/* Floating Settings Toolbar */}
        <div className="w-full sticky top-[4.5rem] z-20 border-b border-border bg-card/98 backdrop-blur-md px-3 sm:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-2">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)} 
            className="hidden md:flex items-center gap-1.5 text-xs text-muted hover:text-text font-bold"
          >
            <Menu className="h-4 w-4" />
            <span>Syllabus</span>
          </button>

          <div className="flex items-center space-x-2 sm:space-x-4 ml-auto">
            {/* Font Size Zoom */}
            <div className="flex items-center border border-border rounded-xl p-0.5 bg-background">
              <button 
                onClick={() => setFontSize(Math.max(12, fontSize - 2))}
                className="p-1.5 text-muted hover:text-text rounded"
                title="Decrease Text Size"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="text-xs font-mono px-2 text-text font-semibold">{fontSize}px</span>
              <button 
                onClick={() => setFontSize(Math.min(24, fontSize + 2))}
                className="p-1.5 text-muted hover:text-text rounded"
                title="Increase Text Size"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
            </div>

            {/* Bookmarks Toggle */}
            <button
              onClick={handleToggleBookmark}
              className={`p-2 rounded-xl border transition-colors ${
                isBookmarked 
                  ? 'bg-primary/10 border-primary/30 text-primary' 
                  : 'border-border text-muted hover:text-text hover:bg-black/5'
              }`}
              title={isBookmarked ? 'Bookmarked' : 'Add Bookmark'}
            >
              {isBookmarked ? <BookmarkCheck className="h-4 w-4 fill-primary" /> : <Bookmark className="h-4 w-4" />}
            </button>

            {/* Personal Notes Button */}
            <button
              onClick={() => setNotesOpen(true)}
              className="p-2 rounded-xl border border-border text-muted hover:text-text hover:bg-black/5 flex items-center gap-1 text-xs font-bold"
              title="Personal Notes"
            >
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Notes</span>
            </button>
          </div>
        </div>

        {/* eBook Content Canvas */}
        <div className="w-full max-w-3xl px-4 sm:px-10 md:px-12 py-6 sm:py-12 pb-24 md:pb-12 space-y-8 sm:space-y-12">
          
          {/* Header Metadata */}
          <div className="space-y-4 border-b border-border pb-8">
            <span className="flex items-center gap-1.5 text-xs text-primary font-bold">
              <Clock className="h-4 w-4" />
              {currentLesson.readingTime} min read
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-text leading-tight">
              {currentLesson.title}
            </h1>
          </div>

          {/* Markdown Content Parser */}
          <article 
            className="max-w-none leading-relaxed text-text" 
            style={{ fontSize: `${fontSize}px` }}
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={markdownComponents}
            >
              {currentLesson.markdownContent}
            </ReactMarkdown>
          </article>

          {/* 3. INTERACTIVE CODING CHALLENGE OR EXAMPLES */}
          {(currentLesson.codeExample || currentLesson.codingChallenge) && (
            <div className="border border-border rounded-2xl overflow-hidden bg-card shadow-sm space-y-4">
              
              {/* Header bar */}
              <div className="flex justify-between items-center px-5 py-4 bg-background border-b border-border">
                <h4 className="font-heading text-sm font-bold text-text flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-primary" />
                  {currentLesson.codingChallenge ? 'Interactive Challenge' : 'Code Playground Example'}
                </h4>
                {currentLesson.codingChallenge && (
                  <span className="text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                    {currentLesson.codingChallenge.difficulty}
                  </span>
                )}
              </div>

              {/* Challenge description */}
              {currentLesson.codingChallenge && (
                <div className="px-5 py-2 text-sm space-y-2">
                  <p className="text-muted leading-relaxed">{currentLesson.codingChallenge.description}</p>
                  
                  {/* Hints button */}
                  {currentLesson.codingChallenge.hints && (
                    <div>
                      <button
                        onClick={() => setShowHint(!showHint)}
                        className="inline-flex items-center gap-1 text-xs text-primary font-bold hover:underline"
                      >
                        <Lightbulb className="h-3 w-3" />
                        {showHint ? 'Hide Hint' : 'Reveal Hint'}
                      </button>
                      {showHint && (
                        <div className="mt-2 p-3 bg-primary/5 border border-primary/20 rounded-xl text-xs text-primary/80 leading-normal">
                          {currentLesson.codingChallenge.hints[0]}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Monaco code compiler */}
              <div className="h-64 border-t border-b border-border">
                <Editor
                  height="100%"
                  language={resolveEditorLanguage(course.slug, currentLesson.codeExample?.language, challengeCode)}
                  theme="light"
                  value={challengeCode}
                  onChange={(val) => setChallengeCode(val || '')}
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    lineNumbers: 'on',
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                  }}
                />
              </div>

              {/* Output log console */}
              <div className="px-5 pb-5 space-y-4">
                <div className="flex flex-wrap justify-between items-center gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleRunCode}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-primary-hover text-white text-xs font-semibold rounded-lg shadow-sm transition-colors cursor-pointer"
                    >
                      <Play className="h-3 w-3 fill-white" />
                      Run Compiler
                    </button>
                    <button
                      onClick={() => {
                        setChallengeCode(
                          currentLesson.codingChallenge?.starterCode ||
                          currentLesson.codeExample?.code ||
                          ''
                        );
                        setChallengeOutput('');
                        setChallengeHtmlPreview('');
                        setChallengeError(false);
                        setChallengePassed(null);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 border border-border bg-background hover:bg-black/5 text-muted hover:text-text text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                    >
                      <RefreshCw className="h-3 w-3" />
                      Reset
                    </button>
                  </div>
                  {challengePassed !== null && (
                    <span className={`inline-flex items-center gap-1 text-xs font-bold ${
                      challengePassed ? 'text-success' : 'text-danger'
                    }`}>
                      {challengePassed ? <Check className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
                      {challengePassed ? 'Passed' : 'Failed'}
                    </span>
                  )}
                </div>

                {challengeOutput && (
                  <pre className={`bg-background border p-4 rounded-xl text-xs font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed ${
                    challengeError ? 'border-danger/40 text-danger bg-danger/5' : 'border-border text-text'
                  }`}>
                    {challengeOutput}
                  </pre>
                )}

                {challengeHtmlPreview && (
                  <div className="rounded-xl border border-border overflow-hidden bg-white">
                    <div className="px-3 py-1.5 bg-background border-b border-border text-[10px] font-bold uppercase tracking-wider text-muted">
                      Live Render Preview
                    </div>
                    <iframe
                      title="lesson-sandbox-preview"
                      srcDoc={challengeHtmlPreview}
                      className="w-full h-40 border-0 bg-white"
                      sandbox="allow-scripts"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 4. INTERACTIVE QUIZ SECTION */}
          {currentLesson.quiz && (
            <div className="bg-card border border-border p-6 sm:p-8 rounded-2xl shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <h4 className="font-heading text-lg font-bold text-text flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-primary" />
                  {currentLesson.quiz.title}
                </h4>
                <span className="text-xs text-muted font-medium">
                  {activeQuizQuestions.length} Questions
                  {addedFollowUpCount > 0 ? ` (+${addedFollowUpCount} Follow-Up Added)` : ''}
                </span>
              </div>

              <div className="space-y-6">
                {activeQuizQuestions.map((q, qIdx) => {
                  const selectedOpt = quizAnswers[qIdx];
                  const wasNotYetAttempted = quizSubmitted && selectedOpt === undefined;
                  return (
                    <div key={`${qIdx}-${q.question.slice(0, 24)}`} className="space-y-3">
                      <h5 className="font-semibold text-sm text-text">
                        {qIdx + 1}. {q.question}
                      </h5>
                      <div className="grid grid-cols-1 gap-2.5">
                        {q.options.map((opt, optIdx) => {
                          const letter = String.fromCharCode(65 + optIdx); // A, B, C, D
                          const isSelected = selectedOpt === optIdx;
                          const isCorrect = q.answer === optIdx;
                          let btnStyle = 'border-border bg-background text-text';
                          
                          if (quizSubmitted && !wasNotYetAttempted) {
                            if (isCorrect) btnStyle = 'border-success bg-success/10 text-success font-semibold';
                            else if (isSelected) btnStyle = 'border-danger bg-danger/10 text-danger';
                          } else if (isSelected) {
                            btnStyle = 'border-primary bg-primary/10 text-primary font-semibold';
                          }

                          return (
                            <button
                              key={optIdx}
                              disabled={quizSubmitted}
                              onClick={() => setQuizAnswers({ ...quizAnswers, [qIdx]: optIdx })}
                              className={`w-full px-4 py-3 border text-left rounded-xl text-xs transition-colors flex items-center justify-between ${btnStyle}`}
                            >
                              <span>{letter}. {opt}</span>
                              {quizSubmitted && !wasNotYetAttempted && isCorrect && <Check className="h-4 w-4 text-success" />}
                              {quizSubmitted && !wasNotYetAttempted && isSelected && !isCorrect && <X className="h-4 w-4 text-danger" />}
                            </button>
                          );
                        })}
                      </div>

                      {/* Explanation box (hidden on newly appended unattempted follow-up until answered) */}
                      {quizSubmitted && !wasNotYetAttempted && (
                        <div className="p-3.5 bg-background border border-border rounded-xl text-xs leading-relaxed text-muted flex gap-2">
                          <Info className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <p>{q.explanation}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Submit / Score view */}
              <div className="border-t border-border pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {!quizSubmitted ? (
                  <button
                    onClick={handleQuizSubmit}
                    disabled={Object.keys(quizAnswers).length !== activeQuizQuestions.length}
                    className="px-6 py-3 bg-primary hover:bg-primary-hover text-white text-xs font-semibold rounded-xl transition-colors shadow-sm disabled:opacity-50"
                  >
                    Submit Answers
                  </button>
                ) : (
                  <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-sm font-bold text-text">
                        Quiz Score: {quizScore} / {submittedQuestionCount || activeQuizQuestions.length}
                      </span>
                      {quizScore === (submittedQuestionCount || activeQuizQuestions.length) ? (
                        <span className="text-xs text-success font-semibold flex items-center gap-1">
                          <CheckCircle2 className="h-4 w-4" />
                          {firstAttemptPassed
                            ? `Correct on 1st attempt! Moving to ${autoAdvanceTarget?.label || 'next step'}...`
                            : 'Passed! Lesson completed.'}
                        </span>
                      ) : (
                        <span className="text-xs text-amber-700 font-semibold flex items-center gap-1">
                          <AlertTriangle className="h-4 w-4 shrink-0" />
                          Wrong answer! +1 same-module question added below. Click Retry Quiz to answer all {activeQuizQuestions.length} questions.
                        </span>
                      )}
                    </div>

                    {quizScore === (submittedQuestionCount || activeQuizQuestions.length) ? (
                      nextLesson ? (
                        <Link
                          href={`/read/${course.slug}/${nextLesson.slug}`}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors shrink-0"
                        >
                          Next Module <ChevronRight className="h-3.5 w-3.5" />
                        </Link>
                      ) : (
                        <Link
                          href={`/courses/${course.slug}/exam`}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors shrink-0"
                        >
                          Final Exam <ChevronRight className="h-3.5 w-3.5" />
                        </Link>
                      )
                    ) : (
                      <button
                        onClick={() => {
                          setQuizAnswers({});
                          setQuizSubmitted(false);
                          setQuizScore(0);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shrink-0"
                      >
                        <RefreshCw className="h-3.5 w-3.5" /> Retry Quiz ({activeQuizQuestions.length} Qs)
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mark completed manually if no coding challenge/quiz */}
          {!currentLesson.quiz && !currentLesson.codingChallenge && (
            <div className="flex justify-center pt-4">
              {completedMap[currentLesson.id] ? (
                <div className="inline-flex items-center gap-1.5 px-6 py-3 bg-primary/10 border border-primary/20 text-primary text-sm font-bold rounded-xl">
                  <CheckCircle2 className="h-5 w-5" /> Completed Lesson
                </div>
              ) : (
                <button
                  onClick={handleCompleteLesson}
                  className="px-6 py-3.5 bg-primary hover:bg-primary-hover text-white text-sm font-bold rounded-xl shadow-md transition-colors inline-flex items-center gap-1.5"
                >
                  <CheckCircle2 className="h-5 w-5" />
                  Mark Lesson Completed
                </button>
              )}
            </div>
          )}

          {progressPercent === 100 && (
            <div className="mt-8 bg-emerald-500/10 border border-success/30 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-success text-white rounded-full">
                  <Award className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <h4 className="font-heading text-sm font-bold text-success">
                    {finalExamResult?.passed
                      ? 'All Modules & Final Exam Passed!'
                      : 'All Modules Completed — Final Exam Unlocked!'}
                  </h4>
                  <p className="text-xs text-muted mt-0.5">
                    {finalExamResult?.passed
                      ? `You scored ${finalExamResult.score}/20 (${finalExamResult.percentage}%). Claim your verified PDF certificate now.`
                      : 'Complete the 20-Mark (20 Hard MCQs) Final Exam with 70% or higher (14/20) to claim your certificate.'}
                  </p>
                </div>
              </div>
              {finalExamResult?.passed ? (
                <button
                  onClick={handleClaimCertificate}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors gap-1.5 cursor-pointer shrink-0"
                >
                  <Award className="h-4 w-4" />
                  Claim Certificate
                </button>
              ) : (
                <Link
                  href={`/courses/${course.slug}/exam`}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors gap-1.5 shrink-0"
                >
                  <ClipboardCheck className="h-4 w-4" />
                  Take 20-Mark Final Exam
                </Link>
              )}
            </div>
          )}

          {/* Navigation controls at bottom */}
          <div className="border-t border-border pt-6 sm:pt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {prevLesson ? (
              <Link
                href={`/read/${course.slug}/${prevLesson.slug}`}
                className="flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-primary transition-colors"
              >
                <ChevronLeft className="h-5 w-5 shrink-0" />
                <span className="truncate">Previous: {prevLesson.title}</span>
              </Link>
            ) : <div className="hidden sm:block" />}

            {nextLesson ? (
              <Link
                href={`/read/${course.slug}/${nextLesson.slug}`}
                className="flex items-center justify-end gap-1.5 text-sm font-semibold text-muted hover:text-primary transition-colors sm:ml-auto"
              >
                <span className="truncate">Next: {nextLesson.title}</span>
                <ChevronRight className="h-5 w-5 shrink-0" />
              </Link>
            ) : <div className="hidden sm:block" />}
          </div>

        </div>
      </div>

      {/* 4. SLIDE OUT PERSONAL NOTES DRAWER */}
      {notesOpen && (
        <div className="fixed inset-y-16 right-0 z-50 w-full sm:w-96 max-w-full border-l border-border bg-card shadow-2xl flex flex-col justify-between p-5 sm:p-6">
          <div className="space-y-6 flex-grow flex flex-col">
            <div className="flex justify-between items-center border-b border-border pb-4">
              <h3 className="font-heading font-bold text-text text-md flex items-center gap-1.5">
                <FileText className="h-5 w-5 text-primary" />
                Lesson Note Pad
              </h3>
              <button 
                onClick={() => setNotesOpen(false)}
                className="p-1 rounded-lg hover:bg-black/5 text-muted hover:text-text"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="flex-grow flex flex-col space-y-2">
              <label className="text-xs font-semibold text-muted">Personal study notes for this topic:</label>
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Write down details, summaries, or questions..."
                className="w-full flex-grow p-4 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary resize-none font-sans"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-border flex gap-3">
            <button
              onClick={() => setNotesOpen(false)}
              className="flex-1 py-2 border border-border hover:bg-black/5 rounded-xl text-xs font-bold text-muted text-center"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveNote}
              className="flex-1 py-2 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs font-bold text-center"
            >
              Save Note
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
