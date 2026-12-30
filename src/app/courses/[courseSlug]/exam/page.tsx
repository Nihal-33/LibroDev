'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Lock,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  XCircle
} from 'lucide-react';
import { coursesSummary as coursesData, CourseSummary as Course } from '@/lib/courses-summary';
import {
  FINAL_EXAM_PASS_PERCENTAGE,
  FinalExamResult,
  getFinalExamForCourse,
  getSavedExamResult,
  saveExamResult
} from '@/lib/final-exams';
import { createClient } from '@/lib/supabase/client';
import { fetchAdminSession } from '@/lib/admin-auth';
import { issueCertificateWithSignedPath, resolveBestStudentName } from '@/lib/certificate-verify';
import { readLocalEnrollments, readLocalProgressIds } from '@/lib/progress-sync';
import {
  getCoursePriceInr,
  getLatestCoursePaymentRecord,
  hasRemotePaidForCourse,
  isPaidCourse,
} from '@/lib/course-payments';

export default function CourseFinalExamPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.courseSlug as string;
  const supabase = createClient();

  const [loading, setLoading] = useState(true);
  const [course, setCourse] = useState<Course | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [studentName, setStudentName] = useState<string>('Student');
  const [completedLessonsCount, setCompletedLessonsCount] = useState(0);
  const [totalLessonsCount, setTotalLessonsCount] = useState(0);
  const [allModulesDone, setAllModulesDone] = useState(false);
  const [hasCourseAccess, setHasCourseAccess] = useState(true);
  const [paymentPendingUtr, setPaymentPendingUtr] = useState<string | null>(null);

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submittedResult, setSubmittedResult] = useState<FinalExamResult | null>(null);
  const [savedPassResult, setSavedPassResult] = useState<FinalExamResult | null>(null);
  const [existingCertId, setExistingCertId] = useState<string | null>(null);
  const [validationNotice, setValidationNotice] = useState<string | null>(null);
  const [claimingCert, setClaimingCert] = useState(false);

  const exam = useMemo(() => (slug ? getFinalExamForCourse(slug) : undefined), [slug]);

  useEffect(() => {
    async function loadExamContext() {
      try {
        const matched = coursesData.find((c) => c.slug === slug);
        if (!matched) {
          setLoading(false);
          return;
        }
        setCourse(matched);

        const lessonIds = new Set<string>();
        matched.modules.forEach((mod) => {
          mod.lessons.forEach((les) => lessonIds.add(les.id));
        });
        setTotalLessonsCount(lessonIds.size);

        const [adminSess, sessionRes] = await Promise.all([
          fetchAdminSession(),
          supabase.auth.getSession(),
        ]);
        const session = sessionRes?.data?.session;
        const adminActive = Boolean(adminSess?.user);
        const activeUser = session?.user || adminSess?.user;

        if (!activeUser) {
          setHasCourseAccess(!isPaidCourse(matched.slug));
          setLoading(false);
          return;
        }

        setUserId(activeUser.id);
        const { data: userRow } = await supabase
          .from('users')
          .select('full_name, email')
          .eq('id', activeUser.id)
          .maybeSingle();
        setStudentName(
          resolveBestStudentName([
            userRow?.full_name,
            activeUser.user_metadata?.full_name,
            userRow?.email,
            activeUser.email,
          ])
        );

        const paidOk =
          adminActive || !isPaidCourse(matched.slug)
            ? true
            : await hasRemotePaidForCourse(supabase, activeUser.id, matched.slug);
        setHasCourseAccess(paidOk);
        if (!paidOk) {
          const latestPay = getLatestCoursePaymentRecord(activeUser.id, matched.slug);
          if (latestPay?.status === 'pending') {
            setPaymentPendingUtr(latestPay.utrNumber);
          }
        }

        const [enrollRes, progressRes, certRes] = await Promise.all([
          supabase
            .from('enrollments')
            .select('progress')
            .eq('user_id', activeUser.id)
            .eq('course_id', matched.id)
            .maybeSingle(),
          supabase
            .from('lesson_progress')
            .select('lesson_id')
            .eq('user_id', activeUser.id)
            .eq('completed', true),
          supabase
            .from('certificates')
            .select('certificate_id')
            .eq('user_id', activeUser.id)
            .eq('course_id', matched.id)
            .maybeSingle(),
        ]);

        const enrollment = enrollRes?.data;
        const progressRows = progressRes?.data;
        const existingCert = certRes?.data;

        const mergedIds = readLocalProgressIds(activeUser.id);
        (progressRows || []).forEach((row: { lesson_id: string }) => {
          if (row?.lesson_id) mergedIds.add(row.lesson_id);
        });

        let doneCount = 0;
        lessonIds.forEach((id) => {
          if (mergedIds.has(id)) doneCount += 1;
        });

        const localMatch = readLocalEnrollments(activeUser.id).find(
          (e) => e.course_id === matched.id || e.course_id === matched.slug
        );
        const enrollProgress = Math.max(
          enrollment ? Number(enrollment.progress) : 0,
          localMatch ? Number(localMatch.progress) : 0
        );

        if (enrollProgress >= 100 && doneCount < lessonIds.size) {
          doneCount = lessonIds.size;
        }
        setCompletedLessonsCount(doneCount);

        const completedAll =
          (lessonIds.size > 0 && doneCount >= lessonIds.size) || enrollProgress >= 100;
        setAllModulesDone(completedAll);

        const prior = getSavedExamResult(activeUser.id, matched.slug);
        if (prior) {
          setSavedPassResult(prior);
        }

        if (existingCert?.certificate_id) {
          setExistingCertId(existingCert.certificate_id);
        }
      } catch (err) {
        console.error('Error loading final exam context:', err);
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      loadExamContext();
    }
  }, [slug, supabase]);

  const answeredCount = exam ? exam.questions.filter((q) => answers[q.id] !== undefined).length : 0;

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (submittedResult) return;
    setValidationNotice(null);
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleSubmitExam = () => {
    if (!exam || !userId || !course) return;

    const firstUnansweredIdx = exam.questions.findIndex((q) => answers[q.id] === undefined);
    if (firstUnansweredIdx !== -1) {
      const remaining = exam.questions.length - answeredCount;
      setValidationNotice(
        `Please answer all ${exam.totalMarks} questions before submitting (${remaining} remaining).`
      );
      const targetEl = document.getElementById(`question-${firstUnansweredIdx + 1}`);
      targetEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    let score = 0;
    exam.questions.forEach((q) => {
      if (answers[q.id] === q.answer) {
        score += 1;
      }
    });

    const totalMarks = exam.questions.length;
    const percentage = Math.round((score / totalMarks) * 100);
    const passed = percentage >= exam.passingPercentage;

    const result: FinalExamResult = {
      courseSlug: course.slug,
      score,
      totalMarks,
      percentage,
      passed,
      completedAt: new Date().toISOString(),
      answers
    };

    saveExamResult(userId, course.slug, result);
    setSubmittedResult(result);
    if (passed) {
      setSavedPassResult(result);
    } else if (!savedPassResult?.passed) {
      setSavedPassResult(result);
    }
    setValidationNotice(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetakeExam = () => {
    setAnswers({});
    setSubmittedResult(null);
    setValidationNotice(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClaimCertificate = async () => {
    if (!userId || !course) return;
    const effectiveResult = submittedResult?.passed ? submittedResult : savedPassResult;
    if (!effectiveResult?.passed && !existingCertId) {
      return;
    }

    try {
      setClaimingCert(true);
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
    } finally {
      setClaimingCert(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center py-24">
        <div className="animate-pulse flex flex-col items-center gap-4 text-muted">
          <BookOpen className="h-10 w-10 text-primary animate-spin" />
          <span>Loading final certification exam...</span>
        </div>
      </div>
    );
  }

  if (!course || !exam) {
    return (
      <div className="flex-grow flex items-center justify-center py-20 px-4">
        <div className="text-center max-w-md bg-card p-8 rounded-2xl border border-border space-y-4">
          <ShieldAlert className="h-12 w-12 text-danger mx-auto" />
          <h2 className="text-xl font-bold text-text">Exam Not Found</h2>
          <p className="text-sm text-muted">No final certification exam exists for this course.</p>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-primary font-bold text-sm"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20">
        <div className="bg-card border border-border rounded-2xl p-8 text-center space-y-5 shadow-sm">
          <div className="h-14 w-14 mx-auto rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
            <Lock className="h-7 w-7" />
          </div>
          <h1 className="font-heading text-2xl font-extrabold text-text">Sign In Required</h1>
          <p className="text-sm text-muted leading-relaxed">
            Sign in to verify your completed modules and take the 20-mark hard MCQ final exam for{' '}
            <strong className="text-text">{course.title}</strong>.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link
              href="/login"
              className="px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold transition-colors"
            >
              Sign In
            </Link>
            <Link
              href={`/courses/${course.slug}`}
              className="px-6 py-3 rounded-xl border border-border hover:bg-black/5 text-sm font-semibold text-text transition-colors"
            >
              Back to Course
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!hasCourseAccess && isPaidCourse(course.slug)) {
    const priceInr = getCoursePriceInr(course.slug);
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 md:py-24">
        <div className="bg-card border border-border rounded-2xl p-8 sm:p-10 text-center space-y-6 shadow-sm">
          <div className="h-16 w-16 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center">
            <Lock className="h-8 w-8" />
          </div>
          <div className="space-y-2">
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/10 text-amber-600">
              {paymentPendingUtr ? 'UTR Pending Verification' : 'Paid Course Locked'}
            </span>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-text">
              {paymentPendingUtr ? 'Awaiting Admin UTR Approval' : `Unlock ${course.title}`}
            </h1>
            <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
              {paymentPendingUtr
                ? `Your submitted UTR (${paymentPendingUtr}) is currently awaiting Admin verification against our UPI statement.`
                : `Verify your ₹${priceInr} UPI payment before accessing the ${course.title} modules and final certification exam.`}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            <Link
              href={`/courses/${course.slug}/checkout`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors"
            >
              {paymentPendingUtr ? 'Check Verification Status' : `Pay ₹${priceInr} via UPI`}
            </Link>
            <Link
              href={`/courses/${course.slug}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-border text-sm font-semibold text-text hover:bg-black/5 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Course Overview
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!allModulesDone) {
    const pctDone =
      totalLessonsCount > 0 ? Math.round((completedLessonsCount / totalLessonsCount) * 100) : 0;
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 md:py-24">
        <div className="bg-card border border-border rounded-2xl p-8 sm:p-10 text-center space-y-6 shadow-sm">
          <div className="h-16 w-16 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center">
            <Lock className="h-8 w-8" />
          </div>
          <div className="space-y-2">
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/10 text-amber-600">
              Complete All Modules First
            </span>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-text">
              Final Certification Exam Locked
            </h1>
            <p className="text-sm text-muted leading-relaxed max-w-lg mx-auto">
              Finish all lessons in <strong className="text-text">{course.title}</strong> to unlock the{' '}
              <strong className="text-text">20-Mark (20 Hard MCQs)</strong> final exam. Scoring{' '}
              <strong className="text-primary">{FINAL_EXAM_PASS_PERCENTAGE}% (14/20)</strong> or higher unlocks your certificate.
            </p>
          </div>

          <div className="max-w-sm mx-auto space-y-2 text-left bg-background border border-border rounded-xl p-4">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-muted">Modules Completed</span>
              <span className="text-primary font-bold">
                {completedLessonsCount} / {totalLessonsCount} ({pctDone}%)
              </span>
            </div>
            <div className="w-full h-2 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-300"
                style={{ width: `${pctDone}%` }}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            <Link
              href={`/courses/${course.slug}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Return to Course Modules
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
      {/* Top Back Navigation */}
      <Link
        href={`/courses/${course.slug}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to {course.title}
      </Link>

      {/* Exam Header Card */}
      <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Hard Level Certification Exam</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="px-3 py-1 rounded-full bg-background border border-border text-text">
              20 Questions · 20 Marks
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600">
              Pass Criteria: {exam.passingPercentage}% (14/20)
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 inline-flex items-center gap-1">
              <ShieldAlert className="h-3.5 w-3.5" />
              AI Assistant Disabled
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-text tracking-tight">
            {exam.title}
          </h1>
          <p className="text-sm text-muted leading-relaxed">
            Each question carries <strong>1 mark</strong> (20 marks total). Score at least{' '}
            <strong>70% (14 out of 20 marks)</strong> to unlock and claim your verifiable course certificate.
          </p>
        </div>

        {/* Already Passed Earlier Banner */}
        {!submittedResult && savedPassResult?.passed && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
              <div>
                <p className="text-sm font-bold text-text">
                  You already passed this exam ({savedPassResult.score}/{savedPassResult.totalMarks} ·{' '}
                  {savedPassResult.percentage}%)
                </p>
                <p className="text-xs text-muted">
                  Your certificate is unlocked. You can claim/view it immediately or retake the exam below.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClaimCertificate}
              disabled={claimingCert}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shrink-0 cursor-pointer disabled:opacity-60"
            >
              <Award className="h-4 w-4" />
              {existingCertId ? 'View Certificate' : 'Claim Certificate'}
            </button>
          </div>
        )}
      </div>

      {/* Result Banner After Submission */}
      {submittedResult && (
        <div
          className={`rounded-2xl border p-6 sm:p-8 space-y-5 shadow-sm ${
            submittedResult.passed
              ? 'bg-emerald-500/10 border-emerald-500/30'
              : 'bg-rose-500/10 border-rose-500/30'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div
                className={`p-3 rounded-2xl shrink-0 ${
                  submittedResult.passed ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                }`}
              >
                {submittedResult.passed ? (
                  <Award className="h-7 w-7" />
                ) : (
                  <XCircle className="h-7 w-7" />
                )}
              </div>
              <div className="space-y-1">
                <span
                  className={`text-xs font-bold uppercase tracking-wider ${
                    submittedResult.passed
                      ? 'text-emerald-700'
                      : 'text-rose-700'
                  }`}
                >
                  {submittedResult.passed ? 'Exam Passed (>= 70%)' : 'Did Not Pass (< 70%)'}
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-text">
                  Score: {submittedResult.score} / {submittedResult.totalMarks} Marks ({submittedResult.percentage}%)
                </h2>
                <p className="text-sm text-muted">
                  {submittedResult.passed
                    ? 'Congratulations! You met the 70% passing threshold. Claim your official PDF certificate below.'
                    : 'You need at least 14 / 20 marks (70%) to claim your certificate. Review the explanations below and try again.'}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              {submittedResult.passed ? (
                <button
                  type="button"
                  onClick={handleClaimCertificate}
                  disabled={claimingCert}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Award className="h-5 w-5" />
                  {existingCertId ? 'View Official Certificate' : 'Claim Certificate'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRetakeExam}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow transition-colors cursor-pointer"
                >
                  <RefreshCw className="h-4 w-4" />
                  Retake Exam
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Sticky Progress & Navigator Bar */}
      <div className="sticky top-16 z-20 bg-card/95 backdrop-blur border border-border rounded-2xl p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-text">
            <ClipboardCheck className="h-4 w-4 text-primary" />
            <span>
              Answered: {answeredCount} / {exam.questions.length}
            </span>
          </div>

          {!submittedResult ? (
            <button
              type="button"
              onClick={handleSubmitExam}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-colors cursor-pointer shadow-sm"
            >
              Submit Exam (20 Marks)
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRetakeExam}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border hover:bg-black/5 text-text text-xs font-bold transition-colors cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              New Attempt
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {exam.questions.map((q, idx) => {
            const picked = answers[q.id];
            let pillClass = 'bg-background border-border text-muted hover:border-primary/40';
            if (submittedResult) {
              pillClass =
                picked === q.answer
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700'
                  : 'bg-rose-500/15 border-rose-500/40 text-rose-700';
            } else if (picked !== undefined) {
              pillClass = 'bg-primary text-white border-primary';
            }
            return (
              <a
                key={q.id}
                href={`#question-${idx + 1}`}
                className={`w-7 h-7 rounded-lg border text-[11px] font-bold flex items-center justify-center transition-colors ${pillClass}`}
              >
                {idx + 1}
              </a>
            );
          })}
        </div>

        {validationNotice && (
          <p className="text-xs font-semibold text-rose-600">
            {validationNotice}
          </p>
        )}
      </div>

      {/* 20 Hard Questions List */}
      <div className="space-y-6">
        {exam.questions.map((q, qIdx) => {
          const selected = answers[q.id];
          const isCorrect = selected === q.answer;

          return (
            <div
              key={q.id}
              id={`question-${qIdx + 1}`}
              className="bg-card border border-border rounded-2xl p-6 sm:p-7 space-y-4 shadow-sm scroll-mt-44"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                    Question {qIdx + 1} of {exam.questions.length} · 1 Mark
                  </span>
                  <h3 className="font-heading text-base sm:text-lg font-bold text-text whitespace-pre-line leading-snug">
                    {q.question}
                  </h3>
                </div>
                {submittedResult && (
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                      isCorrect
                        ? 'bg-emerald-500/15 text-emerald-600'
                        : 'bg-rose-500/15 text-rose-600'
                    }`}
                  >
                    {isCorrect ? '1 / 1' : '0 / 1'}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const isPicked = selected === optIdx;
                  const isRightOption = q.answer === optIdx;
                  const letter = String.fromCharCode(65 + optIdx);

                  let optionStyle =
                    'bg-background border-border text-text hover:border-primary/40';
                  if (submittedResult) {
                    if (isRightOption) {
                      optionStyle =
                        'bg-emerald-500/10 border-emerald-500 text-text font-semibold';
                    } else if (isPicked && !isRightOption) {
                      optionStyle =
                        'bg-rose-500/10 border-rose-500 text-rose-700';
                    } else {
                      optionStyle = 'bg-background border-border text-muted opacity-75';
                    }
                  } else if (isPicked) {
                    optionStyle = 'bg-primary/10 border-primary text-text font-semibold';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={!!submittedResult}
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm transition-all flex items-start gap-3 ${
                        submittedResult ? 'cursor-default' : 'cursor-pointer'
                      } ${optionStyle}`}
                    >
                      <span
                        className={`w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                          isPicked && !submittedResult
                            ? 'bg-primary text-white'
                            : submittedResult && isRightOption
                            ? 'bg-emerald-600 text-white'
                            : submittedResult && isPicked
                            ? 'bg-rose-600 text-white'
                            : 'bg-card border border-border text-muted'
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {submittedResult && (
                <div className="pt-2 border-t border-border/60 text-xs text-muted leading-relaxed">
                  <strong className="text-text">Explanation:</strong> {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Submit Action */}
      {!submittedResult && (
        <div className="bg-card border border-border rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted">
            <strong className="text-text">
              {answeredCount} of {exam.questions.length}
            </strong>{' '}
            questions answered · Need <strong className="text-primary">14/20 (70%)</strong> to claim certificate.
          </div>
          <button
            type="button"
            onClick={handleSubmitExam}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow transition-colors cursor-pointer"
          >
            <ClipboardCheck className="h-4 w-4" />
            Submit 20-Mark Exam
          </button>
        </div>
      )}
    </div>
  );
}
