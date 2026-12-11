'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { coursesData, Course } from '@/lib/courses-data';
import { BookOpen, Clock, ChevronRight, GraduationCap, Search, Sparkles, Lock, CheckCircle2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { fetchAdminSession } from '@/lib/admin-auth';
import { getCoursePriceInr, hasRemotePaidForCourse, isAdminCourseAccess, isPaidCourse } from '@/lib/course-payments';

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
  const [isAdminViewer, setIsAdminViewer] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    async function fetchData() {
      try {
        const { data: dbCourses, error: courseErr } = await supabase
          .from('courses')
          .select('*')
          .order('order', { ascending: true });

        const adminSess = await fetchAdminSession();
        const { data: { session } } = await supabase.auth.getSession();
        const adminActive = Boolean(adminSess?.user);
        const activeUser = session?.user || adminSess?.user;
        setIsAdminViewer(adminActive || isAdminCourseAccess(activeUser?.id));

        const nextPaidMap: Record<string, boolean> = {};
        await Promise.all(
          coursesData.map(async (c) => {
            if (isPaidCourse(c.slug)) {
              nextPaidMap[c.slug] = adminActive
                ? true
                : await hasRemotePaidForCourse(supabase, activeUser?.id, c.slug);
            }
          })
        );
        setPaidMap(nextPaidMap);
        
        const progressMap: Record<string, number> = {};
        if (activeUser) {
          const { data: dbEnrollments } = await supabase
            .from('enrollments')
            .select('course_id, progress')
            .eq('user_id', activeUser.id);
            
          dbEnrollments?.forEach((e: { course_id: string; progress: number | string }) => {
            progressMap[e.course_id] = Number(e.progress);
          });
          setEnrollments(progressMap);
        }

        if (dbCourses && dbCourses.length > 0 && !courseErr) {
          // Format DB courses to match Course interface structure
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
          
          // Append published static courses not yet in DB and coming-soon courses
          const dbSlugs = new Set(formattedCourses.map(c => c.slug));
          const extraPublished = coursesData.filter(c => c.status === 'published' && !dbSlugs.has(c.slug));
          const comingSoon = coursesData.filter(c => c.status === 'coming-soon');
          setCourses([...formattedCourses, ...extraPublished, ...comingSoon]);
        }
      } catch (err) {
        console.error('Error fetching database courses, using static mock:', err);
      }
    }
    fetchData();
  }, [supabase]);

  const filteredCourses = courses.filter(course => {
    const matchesDifficulty = filterDifficulty === 'all' || course.difficulty === filterDifficulty;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDifficulty && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12">
      
      {/* Page Header */}
      <div className="text-center md:text-left space-y-4 max-w-3xl">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
          <GraduationCap className="h-4 w-4" />
          <span>Interactive Books Curriculum</span>
        </div>
        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-text tracking-tight">
          Explore Interactive Course eBooks
        </h1>
        <p className="text-muted text-md md:text-lg">
          Master web technologies, syntax frameworks, and backend compilers at your own pace.
        </p>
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
                  : 'bg-background border-border text-muted hover:text-text hover:bg-black/5 dark:hover:bg-white/5'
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
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                      : course.difficulty === 'intermediate'
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300'
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                  }`}>
                    {course.difficulty}
                  </span>
                  {!isComingSoon && (
                    <div className="flex items-center gap-2">
                      {isPaid ? (
                        isUnlocked ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="h-3 w-3" /> {isAdminViewer ? 'Admin Access' : 'Unlocked'}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                            &#8377;{priceInr} UPI
                          </span>
                        )
                      ) : (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                          Free
                        </span>
                      )}
                      <span className="flex items-center gap-1 text-xs text-muted font-medium">
                        <Clock className="h-3.5 w-3.5 text-primary" />
                        {course.estimatedHours}h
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
