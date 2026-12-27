'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { coursesSummary as coursesData, CourseSummary as Course } from '@/lib/courses-summary';
import { BookOpen, Clock, ChevronRight, GraduationCap, Search, Sparkles, Lock, CheckCircle2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { fetchAdminSession } from '@/lib/admin-auth';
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
  readLocalProgressIds
} from '@/lib/progress-sync';

interface RawCourseRow {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  difficulty: Course['difficulty'];
  estimated_hours: number | string;
  status: Course['status'];
}

export default function CoursesPage() {
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [courses, setCourses] = useState<Course[]>(coursesData);
  const [enrollments, setEnrollments] = useState<Record<string, number>>({});
  const [paidMap, setPaidMap] = useState<Record<string, boolean>>({});
  const [paymentStatusMap, setPaymentStatusMap] = useState<Record<string, CoursePaymentStatus>>({});
  const [isAdminViewer, setIsAdminViewer] = useState(false);
  const [isGuest, setIsGuest] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    async function fetchData() {
      try {
        const [coursesRes, adminSess, sessionRes] = await Promise.all([
          supabase.from('courses').select('*').order('order', { ascending: true }),
          fetchAdminSession(),
          supabase.auth.getSession(),
        ]);

        const dbCourses = coursesRes?.data;
        const courseErr = coursesRes?.error;
        const session = sessionRes?.data?.session;
        const adminActive = Boolean(adminSess?.user);
        const activeUser = session?.user || adminSess?.user;

        setIsGuest(!activeUser);
        setAuthReady(true);
        setIsAdminViewer(adminActive || (activeUser ? isAdminCourseAccess(activeUser.id) : false));

        let resolvedCourses = coursesData;
        if (dbCourses && dbCourses.length > 0 && !courseErr) {
          const formattedCourses: Course[] = (dbCourses as RawCourseRow[]).map((dbc) => {
            const staticCourse = coursesData.find(c => c.slug === dbc.slug);
            return {
              id: dbc.id,
              title: dbc.title,
              slug: dbc.slug,
              description: dbc.description,
              thumbnail: dbc.thumbnail,
              difficulty: dbc.difficulty,
              estimatedHours: Number(dbc.estimated_hours),
              status: dbc.status,
              modules: staticCourse?.modules || [],
              projects: staticCourse?.projects || []
            };
          });
          const dbSlugs = new Set(formattedCourses.map(c => c.slug));
          const extraPublished = coursesData.filter(c => c.status === 'published' && !dbSlugs.has(c.slug));
          const comingSoon = coursesData.filter(c => c.status === 'coming-soon');
          resolvedCourses = [...formattedCourses, ...extraPublished, ...comingSoon];
          setCourses(resolvedCourses);
        }

        const nextPaidMap: Record<string, boolean> = {};
        if (activeUser) {
          const [paidResults, enrollRes, progressRes] = await Promise.all([
            Promise.all(
              coursesData
                .filter((c) => isPaidCourse(c.slug))
                .map(async (c) => ({
                  slug: c.slug,
                  paid: adminActive
                    ? true
                    : await hasRemotePaidForCourse(supabase, activeUser.id, c.slug),
                }))
            ),
            supabase
              .from('enrollments')
              .select('course_id, progress')
              .eq('user_id', activeUser.id),
            supabase
              .from('lesson_progress')
              .select('lesson_id')
              .eq('user_id', activeUser.id)
              .eq('completed', true),
          ]);

          const nextStatusMap: Record<string, CoursePaymentStatus> = {};
          paidResults.forEach((pr) => {
            nextPaidMap[pr.slug] = pr.paid;
            const latest = getLatestCoursePaymentRecord(activeUser.id, pr.slug);
            if (latest) {
              nextStatusMap[pr.slug] = latest.status;
            }
          });
          setPaidMap(nextPaidMap);
          setPaymentStatusMap(nextStatusMap);

          const compSet = readLocalProgressIds(activeUser.id);
          (progressRes?.data as Array<{ lesson_id: string }> | null)?.forEach((pl) => {
            if (pl?.lesson_id) compSet.add(pl.lesson_id);
          });

          const progressMap: Record<string, number> = {};
          (enrollRes?.data as Array<{ course_id: string; progress: number | string }> | null)?.forEach((e) => {
            progressMap[e.course_id] = Math.max(progressMap[e.course_id] || 0, Number(e.progress || 0));
          });
          readLocalEnrollments(activeUser.id).forEach((le) => {
            const matched = resolvedCourses.find((c) => c.id === le.course_id || c.slug === le.course_id);
            const targetId = matched?.id || le.course_id;
            progressMap[targetId] = Math.max(progressMap[targetId] || 0, Number(le.progress || 0));
          });
          resolvedCourses.forEach((c) => {
            const { completedCount, percentage } = computeCourseProgress(c, compSet);
            if (completedCount > 0 || progressMap[c.id] !== undefined) {
              progressMap[c.id] = Math.max(progressMap[c.id] || 0, percentage);
            }
          });
          setEnrollments(progressMap);
        } else {
          coursesData.forEach((c) => {
            if (isPaidCourse(c.slug)) {
              nextPaidMap[c.slug] = adminActive;
            }
          });
          setPaidMap(nextPaidMap);
        }
      } catch (err) {
        console.error('Error fetching database courses, using static mock:', err);
      }
    }
    void fetchData();

    const handleSync = () => {
      void fetchData();
    };
    window.addEventListener(PROGRESS_SYNC_EVENT, handleSync);
    window.addEventListener('focus', handleSync);
    return () => {
      window.removeEventListener(PROGRESS_SYNC_EVENT, handleSync);
      window.removeEventListener('focus', handleSync);
    };
  }, [supabase]);

  const filteredCourses = courses.filter(course => {
    const matchesDifficulty = filterDifficulty === 'all' || course.difficulty === filterDifficulty;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDifficulty && matchesSearch;
  });

  if (!authReady) {
    return (
      <div className="flex-grow flex items-center justify-center py-24 text-muted">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12">
      
      {/* Page Header */}
      <div className="text-center md:text-left space-y-4 max-w-3xl">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
          <GraduationCap className="h-4 w-4" />
          <span>Interactive Books Curriculum</span>
        </div>
        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-text tracking-tight">
          Explore Interactive Course eBooks ({courses.filter((c) => c.status === 'published').length} Courses)
        </h1>
        <p className="text-muted text-md md:text-lg">
          Browse all available engineering tracks and syllabus outlines below. Sign in when ready to open full lessons, quizzes, and certificates.
        </p>
        {isGuest && (
          <div className="inline-flex flex-wrap items-center gap-3 px-4 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs font-medium text-amber-800">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Lock className="h-3.5 w-3.5 shrink-0" />
              Catalog Preview Mode: sign in to read lessons or enroll in courses.
            </span>
            <Link
              href="/login?next=/courses"
              className="px-3 py-1 rounded-lg bg-[#086959] text-white font-bold hover:bg-[#0A7C69] transition-colors"
            >
              Sign In
            </Link>
          </div>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-card border border-border rounded-2xl shadow-sm">
        
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
          <input
            type="text"
            placeholder="Search courses, skills, concepts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {['all', 'beginner', 'intermediate', 'advanced'].map((difficulty) => (
            <button
              key={difficulty}
              onClick={() => setFilterDifficulty(difficulty)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize border transition-all ${
                filterDifficulty === difficulty
                  ? 'bg-primary border-primary text-white shadow-sm'
                  : 'bg-background border-border text-muted hover:text-text hover:bg-black/5'
              }`}
            >
              {difficulty}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCourses.map((course) => {
          const progress = enrollments[course.id] || 0;
          const isEnrolled = progress > 0;
          const isComingSoon = course.status === 'coming-soon';
          const priceInr = getCoursePriceInr(course.slug);
          const isPaid = priceInr > 0;
          const isUnlocked = !isPaid || Boolean(paidMap[course.slug]);

          return (
            <div
              key={course.slug}
              className={`bg-card rounded-2xl border border-border shadow-sm flex flex-col justify-between overflow-hidden group transition-all duration-300 hover:shadow-md hover:border-primary/20 ${
                isComingSoon ? 'opacity-75' : ''
              }`}
            >
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Badge and Est time */}
                <div className="flex justify-between items-center">
                  <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${
                    course.difficulty === 'beginner' 
                      ? 'bg-emerald-100 text-emerald-800'
                      : course.difficulty === 'intermediate'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {course.difficulty}
                  </span>
                  {!isComingSoon && (
                    <div className="flex items-center gap-2">
                      {isPaid ? (
                        isUnlocked ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700">
                            <CheckCircle2 className="h-3 w-3" /> {isAdminViewer ? 'Admin Access' : 'Unlocked'}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 border border-amber-500/30">
                            {paymentStatusMap[course.slug] === 'pending'
                              ? 'Pending UTR'
                              : `₹${priceInr} UPI`}
                          </span>
                        )
                      ) : (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                          Free
                        </span>
                      )}
                      <span className="flex items-center gap-1 text-xs text-muted font-medium">
                        <Clock className="h-3.5 w-3.5 text-primary" />
                        {course.modules.length} Mod · {course.estimatedHours}h
                      </span>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="space-y-2">
                  <h3 className="font-heading text-text text-xl font-bold group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-sm text-muted line-clamp-3 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                {/* Progress bar if enrolled */}
                {!isComingSoon && isEnrolled && (
                  <div className="space-y-1.5 pt-2">
                    <div className="flex justify-between text-xs font-semibold text-muted">
                      <span>Course Progress</span>
                      <span className="text-primary">{progress}%</span>
                    </div>
                    <div className="w-full bg-border rounded-full h-1.5 overflow-hidden">
                      <div className="bg-primary h-full rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                )}
              </div>

              {/* Action Bottom Bar */}
              <div className="px-6 py-4 bg-background border-t border-border flex justify-between items-center">
                {isComingSoon ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted">
                    <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                    Coming Soon
                  </span>
                ) : isGuest ? (
                  <>
                    <Link
                      href={`/courses/${course.slug}`}
                      className="text-sm font-bold text-text group-hover:text-primary transition-colors inline-flex items-center gap-1.5"
                    >
                      <Lock className="h-3.5 w-3.5 text-muted group-hover:text-primary" />
                      <span>View Syllabus</span>
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/login?next=${encodeURIComponent(`/courses/${course.slug}`)}`}
                      className="text-[11px] font-bold text-primary hover:underline"
                    >
                      Sign in to access
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href={!isUnlocked ? `/courses/${course.slug}/checkout` : `/courses/${course.slug}`}
                      className="text-sm font-bold text-text group-hover:text-primary transition-colors inline-flex items-center gap-1.5"
                    >
                      {!isUnlocked ? (
                        <>
                          <Lock className="h-3.5 w-3.5 text-amber-600" />
                          <span>Unlock for &#8377;{priceInr}</span>
                        </>
                      ) : isEnrolled ? (
                        'Continue Reading'
                      ) : (
                        'Start Reading'
                      )}
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                    <BookOpen className="h-5 w-5 text-primary/40 group-hover:text-primary transition-colors" />
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-20 bg-card rounded-2xl border border-border">
          <BookOpen className="h-12 w-12 text-muted mx-auto mb-4" />
          <h3 className="text-lg font-bold text-text mb-1">No courses found</h3>
          <p className="text-sm text-muted">Try adjusting your filters or search term.</p>
        </div>
      )}

    </div>
  );
}
