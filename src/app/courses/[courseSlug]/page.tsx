'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { coursesSummary as coursesData, CourseSummary as Course } from '@/lib/courses-summary';
import { 
  BookOpen, Award, CheckCircle2, Play, Circle, 
  ArrowLeft, Terminal, ShieldAlert, ClipboardCheck, FolderGit2, Lock, IndianRupee
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { fetchAdminSession } from '@/lib/admin-auth';
import { FinalExamResult, getSavedExamResult } from '@/lib/exam-storage';
import { issueCertificateWithSignedPath, resolveBestStudentName } from '@/lib/certificate-verify';
import {
  CoursePaymentStatus,
  getCoursePriceInr,
  getLatestCoursePaymentRecord,
  hasRemotePaidForCourse,
  isAdminCourseAccess,
  isPaidCourse,
} from '@/lib/course-payments';
import {
  computeCourseProgress,
  PROGRESS_SYNC_EVENT,
  readLocalEnrollments,
  readLocalProgressIds,
  writeLocalEnrollmentProgress
} from '@/lib/progress-sync';
import { logPlatformActivity } from '@/lib/activity-logger';

export default function CourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.courseSlug as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [enrolled, setEnrolled] = useState(false);
  const [hasPaid, setHasPaid] = useState(true);
  const [paymentStatus, setPaymentStatus] = useState<CoursePaymentStatus | null>(null);
  const [isAdminViewer, setIsAdminViewer] = useState(false);
  const [isGuest, setIsGuest] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<Record<string, boolean>>({});
  const [examResult, setExamResult] = useState<FinalExamResult | null>(null);
  const [existingCertId, setExistingCertId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function loadCourse() {
      // Find course in local mock first
      const matched = coursesData.find((c) => c.slug === slug);
      if (!matched) {
        setLoading(false);
        return;
      }

      setCourse(matched);

      // Verify user enrollment and progress from database
      try {
        const [adminSess, sessionRes] = await Promise.all([
          fetchAdminSession(),
          supabase.auth.getSession(),
        ]);
        const session = sessionRes?.data?.session;
        const adminActive = Boolean(adminSess?.user);
        const activeUser = session?.user || adminSess?.user;
        setIsAdminViewer(adminActive || isAdminCourseAccess(activeUser?.id));

        if (!activeUser) {
          setIsGuest(true);
          setEnrolled(false);
          setHasPaid(false);
          setAuthReady(true);
          setLoading(false);
          return;
        }
        setIsGuest(false);
        setAuthReady(true);

        setExamResult(getSavedExamResult(activeUser.id, matched.slug));

        const [paidOk, certRes, enrollRes, progressRes] = await Promise.all([
          adminActive || !isPaidCourse(matched.slug)
            ? Promise.resolve(true)
            : hasRemotePaidForCourse(supabase, activeUser.id, matched.slug),
          supabase
            .from('certificates')
            .select('certificate_id')
            .eq('user_id', activeUser.id)
            .eq('course_id', matched.id)
            .maybeSingle(),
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
        ]);

        setHasPaid(paidOk);
        const latestPayment = getLatestCoursePaymentRecord(activeUser.id, matched.slug);
        setPaymentStatus(latestPayment?.status || null);
        if (certRes?.data?.certificate_id) {
          setExistingCertId(certRes.data.certificate_id);
        }

        const compSet = readLocalProgressIds(activeUser.id);
        (progressRes?.data as Array<{ lesson_id: string }> | null)?.forEach((pl) => {
          if (pl?.lesson_id) compSet.add(pl.lesson_id);
        });
        const compMap: Record<string, boolean> = {};
        compSet.forEach((id) => {
          compMap[id] = true;
        });

        const localEnrolls = readLocalEnrollments(activeUser.id);
        const localMatch = localEnrolls.find(
          (e) => e.course_id === matched.id || e.course_id === matched.slug
        );
        const { completedCount, percentage } = computeCourseProgress(matched, compSet);
        const enrollPct = Math.max(
          Number(enrollRes?.data?.progress || 0),
          Number(localMatch?.progress || 0),
          percentage
        );

        // If enrollment reached 100% remotely, mark lessons visually complete
        if (enrollPct >= 100) {
          matched.modules.forEach((m) =>
            m.lessons.forEach((l) => {
              compMap[l.id] = true;
            })
          );
        }
        setCompletedLessons(compMap);
        setProgress(Math.min(100, enrollPct));

        const paidUnlock = isPaidCourse(matched.slug) && paidOk;
        if (
          enrollRes?.data ||
          localMatch ||
          completedCount > 0 ||
          paidUnlock ||
          adminActive
        ) {
          setEnrolled(true);
        }
      } catch (err) {
        console.error('Error fetching enrollment status:', err);
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      void loadCourse();
    }

    const handleSync = () => {
      if (slug) void loadCourse();
    };
    window.addEventListener(PROGRESS_SYNC_EVENT, handleSync);
    window.addEventListener('focus', handleSync);
    return () => {
      window.removeEventListener(PROGRESS_SYNC_EVENT, handleSync);
      window.removeEventListener('focus', handleSync);
    };
  }, [slug, supabase, router]);

  const handleEnroll = async () => {
    try {
      const adminSess = await fetchAdminSession();
      const { data: { session } } = await supabase.auth.getSession();
      const adminActive = Boolean(adminSess?.user);
      const activeUser = session?.user || adminSess?.user;
      if (!activeUser) {
        router.push('/login');
        return;
      }

      const firstLes = course?.modules?.[0]?.lessons?.[0];

      if (adminActive) {
        setEnrolled(true);
        if (course && firstLes) {
          router.push(`/read/${course.slug}/${firstLes.slug}`);
        }
        return;
      }

      if (course && isPaidCourse(course.slug) && !hasPaid) {
        router.push(`/courses/${course.slug}/checkout`);
        return;
      }

      setLoading(true);

      if (course) {
        // Resolve remote course UUID by slug if available; fall back gracefully if public.courses isn't seeded
        let targetCourseId = course.id;
        try {
          const { data: dbCourse } = await supabase
            .from('courses')
            .select('id')
            .eq('slug', course.slug)
            .maybeSingle();
          if (dbCourse?.id) targetCourseId = dbCourse.id;
        } catch {
          // Use static course.id fallback
        }

        const { error } = await supabase
          .from('enrollments')
          .upsert(
            {
              user_id: activeUser.id,
              course_id: targetCourseId,
              progress: 0.0,
              completed: false
            },
            { onConflict: 'user_id,course_id' }
          );

        if (error) {
          writeLocalEnrollmentProgress(activeUser.id, [course.id, course.slug], 0, false);
        } else {
          void logPlatformActivity(supabase, {
            userId: activeUser.id,
            userEmail: activeUser.email || '',
            eventType: 'enroll',
            courseId: targetCourseId,
            courseTitle: course.title,
            details: `Enrolled in ${course.title}`,
          });
        }

        setEnrolled(true);
        if (firstLes) {
          router.push(`/read/${course.slug}/${firstLes.slug}`);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  const handleClaimCertificate = async () => {
    try {
      const adminSess = await fetchAdminSession();
      const { data: { session } } = await supabase.auth.getSession();
      const activeUser = session?.user || adminSess?.user;
      if (!activeUser || !course) return;

      // Enforce 20-mark (70% passing) final exam requirement
      const savedExam = getSavedExamResult(activeUser.id, course.slug);
      if (!savedExam?.passed && !existingCertId) {
        router.push(`/courses/${course.slug}/exam`);
        return;
      }

      if (course && isPaidCourse(course.slug) && !hasPaid) {
        router.push(`/courses/${course.slug}/checkout`);
        return;
      }

      setLoading(true);
      const { data: userRow } = await supabase
        .from('users')
        .select('full_name, email')
        .eq('id', activeUser.id)
        .maybeSingle();
      const studentName = resolveBestStudentName([
        userRow?.full_name,
        activeUser.user_metadata?.full_name,
        userRow?.email,
        activeUser.email,
      ]);
      const certPath = await issueCertificateWithSignedPath({
        supabase,
        userId: activeUser.id,
        studentName,
        courseId: course.id,
        courseSlug: course.slug,
        courseTitle: course.title,
      });
      router.push(certPath);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !authReady) {
    return (
      <div className="flex-grow flex items-center justify-center py-24">
        <div className="animate-pulse flex flex-col items-center gap-4 text-muted">
          <BookOpen className="h-10 w-10 text-primary animate-spin" />
          <span>Loading course content...</span>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="flex-grow flex items-center justify-center py-20 px-4">
        <div className="text-center max-w-md bg-card p-8 rounded-2xl border border-border space-y-4">
          <ShieldAlert className="h-12 w-12 text-danger mx-auto" />
          <h2 className="text-xl font-bold text-text">Course Not Found</h2>
          <p className="text-sm text-muted">The course you are looking for does not exist or has been removed.</p>
          <Link href="/courses" className="inline-flex items-center gap-1.5 text-primary font-bold text-sm">
            <ArrowLeft className="h-4 w-4" /> Back to Catalog
          </Link>
        </div>
      </div>
    );
  }

  // Get first lesson slug to start/continue course
  const firstLesson = course.modules?.[0]?.lessons?.[0];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12">
      
      {/* Back link */}
      <Link href="/courses" className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-primary transition-colors">
        <ArrowLeft className="h-4 w-4" />
        Back to course catalog
      </Link>

      {/* Main Course Details Card */}
      <div className="bg-card border border-border p-6 sm:p-8 md:p-10 rounded-2xl shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Course Info */}
        <div className="md:col-span-8 space-y-6">
          <div className="flex flex-wrap gap-3">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">
              {course.difficulty}
            </span>
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-border text-muted">
              {course.estimatedHours} Hours Course
            </span>
            {getCoursePriceInr(course.slug) > 0 && (
              <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 border border-amber-500/30">
                {isAdminViewer
                  ? 'Admin All-Courses Access'
                  : hasPaid
                  ? 'Paid & Unlocked'
                  : paymentStatus === 'pending'
                  ? 'UTR Pending Verification'
                  : paymentStatus === 'rejected'
                  ? 'UTR Rejected — Retry UPI'
                  : `₹${getCoursePriceInr(course.slug)} via UPI`}
              </span>
            )}
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-text tracking-tight">
            {course.title}
          </h1>

          <p className="text-muted leading-relaxed">
            {course.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            {isGuest ? (
              <div className="space-y-2.5">
                <Link
                  href={`/login?next=${encodeURIComponent(`/courses/${course.slug}`)}`}
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-primary hover:bg-primary-hover text-white text-sm font-bold rounded-xl shadow transition-all gap-2"
                >
                  <Lock className="h-4 w-4" />
                  Sign In to Enroll &amp; Access Course
                </Link>
                <p className="text-xs text-muted">
                  You are viewing the public course outline. Sign in with your student account to read modules, attempt quizzes, or take the exam.
                </p>
              </div>
            ) : isPaidCourse(course.slug) && !hasPaid && !isAdminViewer ? (
              <Link
                href={`/courses/${course.slug}/checkout`}
                className={`inline-flex items-center justify-center px-6 py-3.5 text-white text-sm font-bold rounded-xl shadow transition-all gap-2 ${
                  paymentStatus === 'pending'
                    ? 'bg-amber-600 hover:bg-amber-700'
                    : 'bg-emerald-600 hover:bg-emerald-700'
                }`}
              >
                <IndianRupee className="h-4 w-4" />
                {paymentStatus === 'pending'
                  ? 'UTR Pending Admin Verification'
                  : paymentStatus === 'rejected'
                  ? `UTR Rejected — Pay ₹${getCoursePriceInr(course.slug)} Again`
                  : `Unlock Course — Pay ₹${getCoursePriceInr(course.slug)} via UPI`}
              </Link>
            ) : enrolled || isAdminViewer || (isPaidCourse(course.slug) && hasPaid) ? (
              <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-6">
                <div className="flex flex-col sm:flex-row gap-3">
                  {firstLesson && (
                    <Link
                      href={`/read/${course.slug}/${firstLesson.slug}`}
                      className="inline-flex items-center justify-center px-6 py-3.5 bg-primary hover:bg-primary-hover text-white text-sm font-bold rounded-xl shadow transition-all gap-2"
                    >
                      <Play className="h-4 w-4 fill-white" />
                      Continue Reading
                    </Link>
                  )}
                  {progress === 100 && (
                    existingCertId ? (
                      <Link
                        href={`/certificates/${existingCertId}`}
                        className="inline-flex items-center justify-center px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl shadow transition-all gap-2"
                      >
                        <Award className="h-4 w-4 text-white" />
                        View Certificate
                      </Link>
                    ) : examResult?.passed ? (
                      <button
                        onClick={handleClaimCertificate}
                        className="inline-flex items-center justify-center px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl shadow transition-all gap-2 cursor-pointer"
                      >
                        <Award className="h-4 w-4 text-white" />
                        Claim Certificate ({examResult.score}/20)
                      </button>
                    ) : (
                      <Link
                        href={`/courses/${course.slug}/exam`}
                        className="inline-flex items-center justify-center px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl shadow transition-all gap-2"
                      >
                        <ClipboardCheck className="h-4 w-4 text-white" />
                        {examResult ? `Retake 20-Mark Exam (${examResult.score}/20)` : 'Take 20-Mark Final Exam'}
                      </Link>
                    )
                  )}
                </div>
                <div className="flex-grow max-w-xs space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-muted">
                    <span>Course Completed</span>
                    <span className="text-primary">{progress}%</span>
                  </div>
                  <div className="w-full bg-border rounded-full h-1.5 overflow-hidden">
                    <div className="bg-primary h-full rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              </div>
            ) : (
              firstLesson && (
                <button
                  onClick={handleEnroll}
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-primary hover:bg-primary-hover text-white text-sm font-bold rounded-xl shadow transition-all gap-2"
                >
                  <BookOpen className="h-4 w-4" />
                  Enroll & Start Reading
                </button>
              )
            )}
          </div>
        </div>

        {/* Certificate Card widget */}
        <div className="md:col-span-4 bg-background border border-border p-6 rounded-2xl space-y-4">
          <div className="p-2 bg-primary/10 rounded-xl text-primary inline-block">
            <Award className="h-6 w-6" />
          </div>
          <h3 className="font-heading text-text font-bold text-md">Certification Criteria</h3>
          <ul className="space-y-3 text-xs text-muted">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
              <span>Complete all eBook modules &amp; lessons (100%).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
              <span>Attempt the 20-Mark (20 Hard MCQs) Final Exam.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
              <span>Score 70% or higher (14/20 marks) to claim your PDF certificate.</span>
            </li>
          </ul>
          {enrolled && progress === 100 && (
            <div className="pt-2 border-t border-border">
              <Link
                href={`/courses/${course.slug}/exam`}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors"
              >
                <ClipboardCheck className="h-4 w-4" />
                {examResult?.passed
                  ? `Exam Passed (${examResult.score}/20 · ${examResult.percentage}%)`
                  : 'Open 20-Mark Final Exam'}
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Course Curriculum Syllabus list */}
      <div className="space-y-6">
        <h2 className="font-heading text-2xl font-bold text-text tracking-tight">Course Outline</h2>
        <div className="space-y-4">
          {course.modules?.map((mod, modIdx) => (
            <div key={mod.id} className="bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
              <h3 className="font-heading text-text font-bold text-lg flex items-center gap-2">
                <span className="text-primary/60 font-mono text-sm">Chapter {String(modIdx + 1).padStart(2, '0')}.</span>
                {mod.title.replace(/^\d+\.\s*/, '')}
              </h3>
              
              <div className="divide-y divide-border border-t border-border mt-2">
                {mod.lessons?.map((les) => {
                  const isDone = completedLessons[les.id];
                  return (
                    <div key={les.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3">
                        {isDone ? (
                          <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="h-5 w-5 text-muted flex-shrink-0 mt-0.5" />
                        )}
                        <div>
                          {!isGuest && (isAdminViewer || ((enrolled || hasPaid) && (!isPaidCourse(course.slug) || hasPaid))) ? (
                            <Link
                              href={`/read/${course.slug}/${les.slug}`}
                              className="text-sm font-semibold text-text hover:text-primary transition-colors"
                            >
                              {les.title}
                            </Link>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted cursor-not-allowed">
                              {(isGuest || (isPaidCourse(course.slug) && !hasPaid)) && <Lock className="h-3.5 w-3.5 text-amber-600" />}
                              {les.title}
                            </span>
                          )}
                          <span className="block text-xs text-muted mt-0.5">{les.readingTime} mins reading time</span>
                        </div>
                      </div>

                      {/* Interactive components labels */}
                      <div className="flex items-center gap-3">
                        {les.hasCodeExample && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-50 border border-emerald-200 rounded-lg text-[#086959] text-xs font-mono font-semibold">
                            <Terminal className="h-3.5 w-3.5" />
                            Live Code
                          </span>
                        )}
                        {les.quiz && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-primary/10 rounded-lg text-primary text-xs font-bold">
                            <Award className="h-3.5 w-3.5" />
                            Quiz
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Capstone Projects Section */}
      {course.projects && course.projects.length > 0 && (
        <div className="space-y-6">
          <h2 className="font-heading text-2xl font-bold text-text tracking-tight">Required Capstone Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {course.projects.map((proj) => (
              <div key={proj.id} className="bg-card border border-border p-6 rounded-2xl space-y-4 shadow-sm flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-border text-muted">
                      {proj.difficulty} Project
                    </span>
                    <FolderGit2 className="h-5 w-5 text-primary/40" />
                  </div>
                  <h4 className="font-heading text-text font-bold text-md">{proj.title}</h4>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">{proj.description}</p>
                </div>
                {proj.githubUrl && enrolled && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-hover"
                  >
                    View Github Repository
                    <ArrowLeft className="h-3 w-3 rotate-180" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
