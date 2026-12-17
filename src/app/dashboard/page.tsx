'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  User, Award, Bookmark, Flame, Zap, CheckCircle2, 
  ChevronRight, Laptop, Edit3, Globe, 
  Target, GraduationCap, ShieldAlert, Download, Clock,
  Code2, HelpCircle, ClipboardCheck
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/shared/SocialIcons';
import { createClient } from '@/lib/supabase/client';
import { coursesSummary as coursesData, CourseSummary as Course } from '@/lib/courses-summary';
import { fetchAdminSession } from '@/lib/admin-auth';
import { getSavedExamResult } from '@/lib/exam-storage';
import { createCertificateToken, issueCertificateWithSignedPath } from '@/lib/certificate-verify';
import {
  extractRawPaymentTokens,
  getCoursePriceInr,
  getLatestCoursePaymentRecord,
  hasPaidForCourse,
  isPaidCourse,
  parsePaymentsFromGoalString,
  stripPaymentMetaFromGoal,
  upsertLocalPaymentRecord,
  verifySignatureWithServer,
} from '@/lib/course-payments';
import {
  computeCourseProgress,
  PROGRESS_SYNC_EVENT,
  readLocalEnrollments,
  readLocalProgressIds
} from '@/lib/progress-sync';

interface UserProfile {
  fullName: string;
  email: string;
  avatarUrl: string;
  streak: number;
  totalPoints: number;
  level: number;
  bio: string;
  github: string;
  linkedin: string;
  website: string;
  learningGoal: string;
}

interface StudyNote {
  lessonId: string;
  lessonTitle: string;
  lessonSlug: string;
  courseSlug: string;
  courseTitle: string;
  content: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function withTimeout<T = any>(promise: PromiseLike<{ data: T | null }>, ms: number): Promise<{ data: T | null }> {
  return Promise.race([
    Promise.resolve(promise),
    new Promise<{ data: T | null }>((resolve) => setTimeout(() => resolve({ data: null }), ms)),
  ]);
}

export default function DashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'overview' | 'challenges' | 'quizzes' | 'certificates' | 'bookmarks' | 'notes' | 'profile'>('overview');
  
  // States
  const [loading, setLoading] = useState(true);
  const [activeUserId, setActiveUserId] = useState<string | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [enrolledCourses, setEnrolledCourses] = useState<{ course: Course; progress: number }[]>([]);
  const [availableCourses, setAvailableCourses] = useState<Course[]>([]);
  const [allQuizzes, setAllQuizzes] = useState<{ id: string; title: string; courseTitle: string; courseSlug: string; lessonSlug: string; completed: boolean }[]>([]);
  const [allChallenges, setAllChallenges] = useState<{ id: string; title: string; difficulty: string; courseTitle: string; courseSlug: string; lessonSlug: string; completed: boolean }[]>([]);
  const [bookmarks, setBookmarks] = useState<{ id: string; lessonTitle: string; lessonSlug: string; courseSlug: string }[]>([]);
  const [certificates, setCertificates] = useState<{ id: string; certId: string; courseName: string; issuedAt: string }[]>([]);
  
  const [notes, setNotes] = useState<StudyNote[]>([]);
  const [editingNote, setEditingNote] = useState<StudyNote | null>(null);
  const [editingText, setEditingText] = useState('');
  
  // Profile Form States
  const [editBio, setEditBio] = useState('');
  const [editGithub, setEditGithub] = useState('');
  const [editLinkedin, setEditLinkedin] = useState('');
  const [editWebsite, setEditWebsite] = useState('');
  const [editGoal, setEditGoal] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  const supabase = createClient();

  useEffect(() => {
    async function loadDashboardData() {
      try {
        // Fast path: read Supabase session from local cookie/storage (~1ms);
        // only hit /api/admin/session if there is no student session.
        const sessionRes = await supabase.auth.getSession();
        const session = sessionRes?.data?.session;
        const activeUser = session?.user || (await fetchAdminSession())?.user;
        if (!activeUser) {
          router.replace('/login?next=/dashboard');
          return;
        }

        const user = activeUser;
        setActiveUserId(user.id);

        // Instant first paint using session metadata + local progress cache (no waiting spinner)
        const allC: Course[] = coursesData.filter(c => c.status === 'published');
        setAvailableCourses(allC);

        const initialHandle = (user.email || '').split('@')[0] || 'Learner';
        const initialCompSet = readLocalProgressIds(user.id);
        const initialLocalEnrolls = readLocalEnrollments(user.id);
        const initialProgressMap = new Map<string, number>();

        initialLocalEnrolls.forEach((le) => {
          const matched = allC.find(c => c.id === le.course_id || c.slug === le.course_id);
          if (matched) {
            const prev = initialProgressMap.get(matched.slug) || 0;
            initialProgressMap.set(matched.slug, Math.max(prev, Number(le.progress || 0)));
          }
        });
        allC.forEach((course) => {
          const { completedCount, percentage } = computeCourseProgress(course, initialCompSet);
          if (completedCount > 0 || initialProgressMap.has(course.slug)) {
            const prev = initialProgressMap.get(course.slug) || 0;
            initialProgressMap.set(course.slug, Math.max(prev, percentage));
          }
        });

        setProfile((prev) =>
          prev || {
            fullName: user.user_metadata?.full_name || initialHandle,
            email: user.email || '',
            avatarUrl: user.user_metadata?.avatar_url || '',
            streak: 0,
            totalPoints: initialCompSet.size * 10,
            level: 1 + Math.floor((initialCompSet.size * 10) / 100),
            bio: '',
            github: '',
            linkedin: '',
            website: '',
            learningGoal: '',
          }
        );
        setEnrolledCourses(
          allC
            .filter((course) => initialProgressMap.has(course.slug))
            .map((course) => ({
              course,
              progress: Math.min(100, initialProgressMap.get(course.slug) || 0),
            }))
        );
        setLoading(false);

        // Fetch live user dashboard tables in ONE parallel batch with tight 2.5s timeout
        const [
          userRes,
          profileRes,
          enrollRes,
          progressRes,
          bmarkRes,
          certRes,
        ] = await Promise.all([
          withTimeout(
            supabase
              .from('users')
              .select('full_name, email, avatar_url, streak, total_points, level')
              .eq('id', user.id)
              .maybeSingle(),
            2500
          ),
          withTimeout(
            supabase
              .from('profiles')
              .select('bio, github, linkedin, website, learning_goal')
              .eq('user_id', user.id)
              .maybeSingle(),
            2500
          ),
          withTimeout(
            supabase
              .from('enrollments')
              .select('course_id, progress')
              .eq('user_id', user.id),
            2500
          ),
          withTimeout(
            supabase
              .from('lesson_progress')
              .select('lesson_id')
              .eq('user_id', user.id)
              .eq('completed', true),
            2500
          ),
          withTimeout(
            supabase
              .from('bookmarks')
              .select('id, lesson_id')
              .eq('user_id', user.id),
            2500
          ),
          withTimeout(
            supabase
              .from('certificates')
              .select('id, certificate_id, course_id, issued_at')
              .eq('user_id', user.id),
            2500
          ),
        ]);

        const userData = userRes?.data;
        const profileData = profileRes?.data;
        const enrollList = enrollRes?.data;
        const progressList = progressRes?.data;
        const bmarkList = bmarkRes?.data;
        const certList = certRes?.data;

        // Sync remote UPI payments from fetched profile metadata without blocking dashboard paint
        if (profileData?.learning_goal && typeof window !== 'undefined') {
          const parsedPayments = parsePaymentsFromGoalString(profileData.learning_goal, {
            userId: user.id,
            userEmail: user.email || '',
            userName: userData?.full_name || user.user_metadata?.full_name || 'Student',
          });
          parsedPayments.forEach((pp) => upsertLocalPaymentRecord(pp));
          void Promise.all(
            parsedPayments
              .filter((pp) => pp.status === 'verified' && Boolean(pp.verificationSig))
              .map(async (pp) => {
                const valid = await verifySignatureWithServer(pp);
                if (!valid) {
                  upsertLocalPaymentRecord({ ...pp, status: 'pending', verificationSig: undefined });
                }
              })
          );
        }

        // Merge completed lessons from Supabase + instant local progress mirror
        const compSet = readLocalProgressIds(user.id);
        (progressList as Array<{ lesson_id: string }> | null)?.forEach((pl) => {
          if (pl?.lesson_id) compSet.add(pl.lesson_id);
        });
        const compMap: Record<string, boolean> = {};
        compSet.forEach((id) => {
          compMap[id] = true;
        });

        const derivedPoints = Math.max(
          Number(userData?.total_points || 0),
          compSet.size * 10
        );
        const derivedLevel = Math.max(
          Number(userData?.level || 1),
          1 + Math.floor(derivedPoints / 100)
        );

        const fallbackHandle = (user.email || '').split('@')[0] || 'Learner';
        const userProfile: UserProfile = {
          fullName: userData?.full_name || user.user_metadata?.full_name || fallbackHandle,
          email: userData?.email || user.email || '',
          avatarUrl: userData?.avatar_url || user.user_metadata?.avatar_url || '',
          streak: userData?.streak !== undefined && userData?.streak !== null ? userData.streak : 0,
          totalPoints: derivedPoints,
          level: derivedLevel,
          bio: profileData?.bio || '',
          github: profileData?.github || '',
          linkedin: profileData?.linkedin || '',
          website: profileData?.website || '',
          learningGoal: stripPaymentMetaFromGoal(profileData?.learning_goal) || ''
        };

        setProfile(userProfile);
        setEditBio(userProfile.bio);
        setEditGithub(userProfile.github);
        setEditLinkedin(userProfile.linkedin);
        setEditWebsite(userProfile.website);
        setEditGoal(userProfile.learningGoal);

        // Merge enrolled courses from DB enrollments + local enrollments + live lesson progress
        const localEnrolls = readLocalEnrollments(user.id);
        const progressByCourseSlug = new Map<string, number>();

        (enrollList as Array<{ course_id: string; progress: number | string }> | null)?.forEach((e) => {
          const matched = allC.find(c => c.id === e.course_id || c.slug === e.course_id);
          if (matched) {
            const prev = progressByCourseSlug.get(matched.slug) || 0;
            progressByCourseSlug.set(matched.slug, Math.max(prev, Number(e.progress || 0)));
          }
        });

        localEnrolls.forEach((le) => {
          const matched = allC.find(c => c.id === le.course_id || c.slug === le.course_id);
          if (matched) {
            const prev = progressByCourseSlug.get(matched.slug) || 0;
            progressByCourseSlug.set(matched.slug, Math.max(prev, Number(le.progress || 0)));
          }
        });

        // Also recompute live percentage from completed lessons for EVERY published course
        allC.forEach((course) => {
          const { completedCount, percentage } = computeCourseProgress(course, compSet);
          if (completedCount > 0 || progressByCourseSlug.has(course.slug)) {
            const prev = progressByCourseSlug.get(course.slug) || 0;
            progressByCourseSlug.set(course.slug, Math.max(prev, percentage));
          }
        });

        const enrolledList: { course: Course; progress: number }[] = [];
        allC.forEach((course) => {
          if (progressByCourseSlug.has(course.slug)) {
            enrolledList.push({
              course,
              progress: Math.min(100, progressByCourseSlug.get(course.slug) || 0),
            });
          }
        });
        setEnrolledCourses(enrolledList);

        // Compile quizzes & challenges using merged completion map
        const quizList: typeof allQuizzes = [];
        const challengeList: typeof allChallenges = [];

        coursesData.forEach(c => {
          c.modules.forEach(m => {
            m.lessons.forEach(l => {
              const isCompleted = !!compMap[l.id];
              if (l.quiz) {
                quizList.push({
                  id: l.quiz.id,
                  title: l.quiz.title,
                  courseTitle: c.title,
                  courseSlug: c.slug,
                  lessonSlug: l.slug,
                  completed: isCompleted
                });
              }
              if (l.codingChallenge) {
                challengeList.push({
                  id: l.codingChallenge.id,
                  title: l.codingChallenge.title,
                  difficulty: l.codingChallenge.difficulty,
                  courseTitle: c.title,
                  courseSlug: c.slug,
                  lessonSlug: l.slug,
                  completed: isCompleted
                });
              }
            });
          });
        });
        setAllQuizzes(quizList);
        setAllChallenges(challengeList);

        // Process Bookmarks
        const activeBmarks: typeof bookmarks = [];
        if (bmarkList && bmarkList.length > 0) {
          (bmarkList as Array<{ id: string; lesson_id: string }>).forEach((b) => {
            coursesData.forEach(c => {
              c.modules.forEach(m => {
                const matchedL = m.lessons.find(l => l.id === b.lesson_id);
                if (matchedL) {
                  activeBmarks.push({
                    id: b.id,
                    lessonTitle: matchedL.title,
                    lessonSlug: matchedL.slug,
                    courseSlug: c.slug
                  });
                }
              });
            });
          });
        }
        setBookmarks(activeBmarks);

        // Process Certificates (DB + local fallback)
        const userCerts: typeof certificates = [];
        if (certList && certList.length > 0) {
          (certList as Array<{ id: string; certificate_id: string; course_id: string; issued_at: string }>).forEach((c) => {
            const courseMatch = coursesData.find(cd => cd.id === c.course_id);
            userCerts.push({
              id: c.id,
              certId: c.certificate_id,
              courseName: courseMatch?.title || 'Programming Course',
              issuedAt: new Date(c.issued_at).toLocaleDateString()
            });
          });
        }
        if (typeof window !== 'undefined') {
          try {
            const localCerts = JSON.parse(localStorage.getItem('mock_certificates') || '[]') as Array<{
              id?: string;
              certificate_id: string;
              user_id: string;
              course_id: string;
              issued_at: string;
            }>;
            localCerts.forEach((lc, idx) => {
              if (
                lc.user_id === user.id &&
                !userCerts.some((uc) => uc.certId === lc.certificate_id)
              ) {
                const courseMatch = coursesData.find(
                  (cd) => cd.id === lc.course_id || cd.slug === lc.course_id
                );
                userCerts.push({
                  id: lc.id || `local-cert-${idx}`,
                  certId: lc.certificate_id,
                  courseName: courseMatch?.title || 'Programming Course',
                  issuedAt: new Date(lc.issued_at).toLocaleDateString()
                });
              }
            });
          } catch {
            // Ignore malformed localStorage
          }
        }
        setCertificates(userCerts);

      } catch (err) {
        console.error('Error fetching dashboard details:', err);
      } finally {
        setLoading(false);
      }
    }

    void loadDashboardData();

    const handleProgressSync = () => {
      void loadDashboardData();
    };
    window.addEventListener(PROGRESS_SYNC_EVENT, handleProgressSync);
    window.addEventListener('focus', handleProgressSync);
    return () => {
      window.removeEventListener(PROGRESS_SYNC_EVENT, handleProgressSync);
      window.removeEventListener('focus', handleProgressSync);
    };
  }, [supabase, router]);

  // Load notes
  const loadNotes = () => {
    const noteList: StudyNote[] = [];
    if (typeof window === 'undefined') return;
    
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('note_')) {
        const lessonId = key.replace('note_', '');
        const content = localStorage.getItem(key) || '';
        
        let matchedLesson = null;
        let matchedCourse = null;
        
        for (const course of coursesData) {
          for (const mod of course.modules) {
            const les = mod.lessons.find(l => l.id === lessonId);
            if (les) {
              matchedLesson = les;
              matchedCourse = course;
              break;
            }
          }
          if (matchedLesson) break;
        }
        
        if (matchedLesson && matchedCourse) {
          noteList.push({
            lessonId,
            lessonTitle: matchedLesson.title,
            lessonSlug: matchedLesson.slug,
            courseSlug: matchedCourse.slug,
            courseTitle: matchedCourse.title,
            content
          });
        }
      }
    }
    setNotes(noteList);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadNotes();
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleSaveNote = () => {
    if (!editingNote) return;
    localStorage.setItem(`note_${editingNote.lessonId}`, editingText);
    loadNotes();
    setEditingNote(null);
  };

  const handleDeleteNote = (lessonId: string) => {
    if (confirm('Are you sure you want to delete this study note?')) {
      localStorage.removeItem(`note_${lessonId}`);
      loadNotes();
      if (editingNote?.lessonId === lessonId) {
        setEditingNote(null);
      }
    }
  };

  // Save profile updates to Supabase
  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveStatus(null);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) return;

      const { data: currentProf } = await supabase
        .from('profiles')
        .select('learning_goal')
        .eq('user_id', session.user.id)
        .maybeSingle();
      const preservedTokens = extractRawPaymentTokens(currentProf?.learning_goal);
      const savedGoalValue = preservedTokens
        ? `${editGoal.trim()} ${preservedTokens}`.trim()
        : editGoal;

      const { error } = await supabase
        .from('profiles')
        .upsert({
          user_id: session.user.id,
          bio: editBio,
          github: editGithub,
          linkedin: editLinkedin,
          website: editWebsite,
          learning_goal: savedGoalValue,
          updated_at: new Date().toISOString()
        }, { onConflict: 'user_id' });

      if (error) {
        setSaveStatus(`Error: ${error.message}`);
      } else {
        setSaveStatus('Success! Profile details updated.');
        if (profile) {
          setProfile({
            ...profile,
            bio: editBio,
            github: editGithub,
            linkedin: editLinkedin,
            website: editWebsite,
            learningGoal: editGoal
          });
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setSaveStatus(`Error: ${msg}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleClaimCert = async (courseId: string, courseSlug: string) => {
    try {
      const adminSess = await fetchAdminSession();
      const { data: { session } } = await supabase.auth.getSession();
      const activeUser = session?.user || adminSess?.user;
      if (!activeUser) return;

      // Enforce 20-mark (70% passing) final exam requirement
      const savedExam = getSavedExamResult(activeUser.id, courseSlug);

      // Check if already claimed
      const { data: existing } = await supabase
        .from('certificates')
        .select('certificate_id')
        .eq('user_id', activeUser.id)
        .eq('course_id', courseId)
        .maybeSingle();

      if (existing) {
        router.push(`/certificates/${existing.certificate_id}`);
        return;
      }

      if (!savedExam?.passed) {
        router.push(`/courses/${courseSlug}/exam`);
        return;
      }

      setLoading(true);
      const courseMatch = coursesData.find((c) => c.id === courseId || c.slug === courseSlug);
      const certPath = await issueCertificateWithSignedPath({
        supabase,
        userId: activeUser.id,
        studentName:
          profile?.fullName ||
          activeUser.user_metadata?.full_name ||
          (activeUser.email || '').split('@')[0] ||
          'Learner',
        courseId,
        courseSlug,
        courseTitle: courseMatch?.title || 'Technology Course',
      });
      router.push(certPath);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center text-muted py-24">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <GraduationCap className="h-10 w-10 text-primary animate-bounce" />
          <span>Building your dashboard...</span>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex-grow flex items-center justify-center py-20 px-4">
        <div className="text-center max-w-md bg-card p-8 rounded-2xl border border-border space-y-4">
          <ShieldAlert className="h-12 w-12 text-danger mx-auto" />
          <h2 className="text-xl font-bold text-text">Session Expired</h2>
          <p className="text-sm text-muted">Please sign in to access the learning dashboard.</p>
          <Link href="/login" className="inline-flex items-center justify-center px-4 py-2.5 bg-primary text-white text-xs font-bold rounded-xl shadow-sm">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  const statCards = [
    { label: 'Streak Metric', value: `${profile.streak} Days`, icon: Flame, color: 'text-orange-500 bg-orange-500/10' },
    { label: 'Earned Points', value: `${profile.totalPoints} pts`, icon: Zap, color: 'text-primary bg-primary/10' },
    { label: 'Student Level', value: `Level ${profile.level}`, icon: Award, color: 'text-amber-500 bg-amber-500/10' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 md:py-16 space-y-8 sm:space-y-12">
      
      {/* Top Banner Profile Summary */}
      <div className="bg-card border border-border p-5 sm:p-8 rounded-2xl shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="h-16 w-16 rounded-full bg-primary/10 text-primary font-bold font-heading text-2xl flex items-center justify-center border border-primary/20">
            {profile.fullName[0].toUpperCase()}
          </div>
          <div className="space-y-1">
            <h2 className="font-heading text-2xl font-extrabold text-text tracking-tight">{profile.fullName}</h2>
            <p className="text-sm text-muted">{profile.email}</p>
            <p className="text-xs text-primary font-semibold flex items-center gap-1.5 justify-center sm:justify-start">
              <Target className="h-3.5 w-3.5" />{' '}
              {profile.learningGoal ? `Goal: ${profile.learningGoal}` : 'Set your learning goal in Profile Settings'}
            </p>
          </div>
        </div>

        {/* Highlight Stats */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 w-full md:w-auto">
          {statCards.map((sc, index) => {
            const Icon = sc.icon;
            return (
              <div key={index} className="px-2.5 sm:px-4 py-2.5 sm:py-3 bg-background border border-border rounded-xl flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-1.5 sm:gap-3">
                <div className={`p-1.5 sm:p-2 rounded-lg shrink-0 ${sc.color}`}>
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] sm:text-xs text-muted font-medium truncate">{sc.label}</div>
                  <div className="text-xs sm:text-sm font-bold text-text truncate">{sc.value}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tabs Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        
        {/* Navigation Tab Links (horizontal pill bar on mobile, sidebar on desktop) */}
        <div className="lg:col-span-3 bg-card border border-border p-2 sm:p-4 rounded-2xl flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible">
          {[
            { id: 'overview', label: 'Overview', icon: Laptop },
            { id: 'challenges', label: 'Coding Challenges', icon: Code2 },
            { id: 'quizzes', label: 'Quizzes', icon: HelpCircle },
            { id: 'certificates', label: 'Certificates', icon: Award },
            { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
            { id: 'notes', label: 'Notes Manager', icon: Edit3 },
            { id: 'profile', label: 'Profile Settings', icon: User }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() =>
                  setActiveTab(
                    tab.id as
                      | 'overview'
                      | 'challenges'
                      | 'quizzes'
                      | 'certificates'
                      | 'bookmarks'
                      | 'notes'
                      | 'profile'
                  )
                }
                className={`shrink-0 lg:w-full flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-muted hover:bg-black/5 hover:text-text'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Canvas (col-span-9) */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              
              {/* Enrolled Courses */}
              <div className="space-y-4">
                <h3 className="font-heading text-lg font-bold text-text tracking-tight">Enrolled Course eBooks</h3>
                
                {enrolledCourses.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {enrolledCourses.map((ec) => (
                      <div key={ec.course.id} className="bg-card border border-border p-6 rounded-2xl shadow-sm flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                              {ec.course.difficulty}
                            </span>
                            <span className="text-xs text-muted flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" /> {ec.course.estimatedHours}h
                            </span>
                          </div>
                          <h4 className="font-heading text-text font-bold text-md">{ec.course.title}</h4>
                        </div>

                        {/* Progress bar */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-semibold text-muted">
                            <span>Syllabus Completed</span>
                            <span>{ec.progress}%</span>
                          </div>
                          <div className="w-full bg-background border border-border rounded-full h-1.5 overflow-hidden">
                            <div className="bg-primary h-full rounded-full transition-all duration-300" style={{ width: `${ec.progress}%` }} />
                          </div>
                        </div>

                        {/* Navigation Link / Certificate buttons */}
                        {ec.progress === 100 ? (
                          <div className="flex gap-2">
                            <Link
                              href={`/courses/${ec.course.slug}`}
                              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 border border-border bg-card hover:bg-black/5 text-text text-xs font-bold rounded-xl transition-colors"
                            >
                              <span>Review</span>
                            </Link>
                            {certificates.some(c => c.courseName === ec.course.title) ? (
                              <Link
                                href={`/certificates/${certificates.find(c => c.courseName === ec.course.title)?.certId}`}
                                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow transition-colors"
                              >
                                <Award className="h-4 w-4" />
                                <span>Certificate</span>
                              </Link>
                            ) : getSavedExamResult(activeUserId, ec.course.slug)?.passed ? (
                              <button
                                onClick={() => handleClaimCert(ec.course.id, ec.course.slug)}
                                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow transition-colors cursor-pointer"
                              >
                                <Award className="h-4 w-4" />
                                <span>Claim Cert</span>
                              </button>
                            ) : (
                              <Link
                                href={`/courses/${ec.course.slug}/exam`}
                                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow transition-colors"
                              >
                                <ClipboardCheck className="h-4 w-4" />
                                <span>Final Exam</span>
                              </Link>
                            )}
                          </div>
                        ) : (
                          <Link
                            href={`/courses/${ec.course.slug}`}
                            className="inline-flex items-center justify-center gap-1.5 w-full py-2 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl shadow transition-colors"
                          >
                            <span>Continue Syllabus</span>
                            <ChevronRight className="h-4 w-4" />
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center bg-card border border-border rounded-2xl">
                    <Laptop className="h-10 w-10 text-muted mx-auto mb-3" />
                    <h4 className="font-bold text-text mb-1">No enrolled courses</h4>
                    <p className="text-xs text-muted">You are not actively enrolled in any syllabus. Choose a course below to begin.</p>
                  </div>
                )}
              </div>

              {/* Available Courses & Quizzes to Enroll */}
              <div className="space-y-4 pt-4">
                <h3 className="font-heading text-lg font-bold text-text tracking-tight">Start a New eBook Syllabus</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {availableCourses
                    .filter(c => !enrolledCourses.some(ec => ec.course.slug === c.slug))
                    .map((course) => {
                      const priceInr = getCoursePriceInr(course.slug);
                      const needsPayment = isPaidCourse(course.slug) && !hasPaidForCourse(activeUserId, course.slug);
                      const latestPay = needsPayment ? getLatestCoursePaymentRecord(activeUserId, course.slug) : null;
                      const isPending = latestPay?.status === 'pending';
                      return (
                        <div key={course.slug} className="bg-card border border-border p-6 rounded-2xl shadow-sm flex flex-col justify-between space-y-4 hover:border-primary/20 transition-all group">
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                                {course.difficulty}
                              </span>
                              {needsPayment ? (
                                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700">
                                  {isPending ? 'Pending UTR' : `₹${priceInr} UPI`}
                                </span>
                              ) : (
                                <span className="text-xs text-muted flex items-center gap-1">
                                  <Clock className="h-3.5 w-3.5" /> {course.estimatedHours}h
                                </span>
                              )}
                            </div>
                            <h4 className="font-heading text-text font-bold text-md group-hover:text-primary transition-colors">{course.title}</h4>
                            <p className="text-xs text-muted line-clamp-2 leading-relaxed">{course.description}</p>
                          </div>
                          <Link
                            href={needsPayment ? `/courses/${course.slug}/checkout` : `/courses/${course.slug}`}
                            className={`inline-flex items-center justify-center gap-1.5 w-full py-2 text-white text-xs font-bold rounded-xl shadow transition-colors ${
                              needsPayment
                                ? isPending
                                  ? 'bg-amber-600 hover:bg-amber-700'
                                  : 'bg-emerald-600 hover:bg-emerald-700'
                                : 'bg-primary hover:bg-primary-hover'
                            }`}
                          >
                            <span>
                              {needsPayment
                                ? isPending
                                  ? 'UTR Pending Verification'
                                  : `Unlock for ₹${priceInr}`
                                : 'Start Syllabus'}
                            </span>
                            <ChevronRight className="h-4 w-4" />
                          </Link>
                        </div>
                      );
                    })}
                </div>
              </div>

              {/* Achievements Board */}
              <div className="space-y-4 pt-4">
                <h3 className="font-heading text-lg font-bold text-text tracking-tight">Achievements & Badges</h3>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {[
                    { title: 'First Steps', desc: 'Complete your first module', earned: enrolledCourses.some(ec => ec.progress > 0), icon: 'BookOpen' },
                    { title: 'Quiz Wizard', desc: 'Finish a course quiz', earned: allQuizzes.some(q => q.completed), icon: 'Zap' },
                    { title: 'Streak Master', desc: 'Earn 100+ points', earned: (profile?.totalPoints || 0) >= 100, icon: 'Flame' },
                    { title: 'Polyglot', desc: 'Enroll in 3+ courses', earned: enrolledCourses.length >= 3, icon: 'GraduationCap' },
                    { title: 'Course Finisher', desc: 'Complete 100% of any course', earned: enrolledCourses.some(ec => ec.progress === 100), icon: 'Laptop' },
                    { title: 'Certified Dev', desc: 'Earn a certificate', earned: certificates.length > 0, icon: 'Award' }
                  ].map((ach, idx) => (
                    <div 
                      key={idx} 
                      className={`p-4 border rounded-2xl shadow-sm text-center flex flex-col items-center justify-center space-y-2 transition-all ${
                        ach.earned 
                          ? 'bg-card border-primary/20 text-text' 
                          : 'bg-card border-border text-muted opacity-50'
                      }`}
                    >
                      <div className={`p-2.5 rounded-full ${ach.earned ? 'bg-primary/10 text-primary' : 'bg-border text-muted'}`}>
                        <Award className="h-6 w-6" />
                      </div>
                      <div className="text-xs font-bold">{ach.title}</div>
                      <div className="text-[10px] leading-snug">{ach.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB: CODING CHALLENGES */}
          {activeTab === 'challenges' && (
            <div className="space-y-6">
              <h3 className="font-heading text-lg font-bold text-text tracking-tight">Practice Coding Challenges</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {allChallenges.map((cc) => (
                  <div key={cc.id} className="bg-card border border-border p-6 rounded-2xl shadow-sm flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${
                          cc.difficulty === 'easy' ? 'bg-green-500/10 text-green-500' :
                          cc.difficulty === 'medium' ? 'bg-amber-500/10 text-amber-500' :
                          'bg-red-500/10 text-red-500'
                        }`}>
                          {cc.difficulty}
                        </span>
                        {cc.completed ? (
                          <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3" /> Solved
                          </span>
                        ) : (
                          <span className="text-[10px] bg-muted/20 text-muted px-2 py-0.5 rounded-full font-semibold">
                            Unsolved
                          </span>
                        )}
                      </div>
                      <h4 className="font-heading text-text font-bold text-md">{cc.title}</h4>
                      <p className="text-xs text-muted">Course: {cc.courseTitle}</p>
                    </div>
                    <Link
                      href={`/read/${cc.courseSlug}/${cc.lessonSlug}`}
                      className="inline-flex items-center justify-center gap-1.5 w-full py-2 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl shadow transition-colors"
                    >
                      <span>Open Workspace</span>
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: QUIZZES */}
          {activeTab === 'quizzes' && (
            <div className="space-y-6">
              <h3 className="font-heading text-lg font-bold text-text tracking-tight">Lesson Quizzes</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {allQuizzes.map((qz) => (
                  <div key={qz.id} className="bg-card border border-border p-6 rounded-2xl shadow-sm flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                          Quiz
                        </span>
                        {qz.completed ? (
                          <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3" /> Passed
                          </span>
                        ) : (
                          <span className="text-[10px] bg-muted/20 text-muted px-2 py-0.5 rounded-full font-semibold">
                            Not Started
                          </span>
                        )}
                      </div>
                      <h4 className="font-heading text-text font-bold text-md">{qz.title}</h4>
                      <p className="text-xs text-muted">Course: {qz.courseTitle}</p>
                    </div>
                    <Link
                      href={`/read/${qz.courseSlug}/${qz.lessonSlug}`}
                      className="inline-flex items-center justify-center gap-1.5 w-full py-2 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl shadow transition-colors"
                    >
                      <span>Take Quiz</span>
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: CERTIFICATES */}
          {activeTab === 'certificates' && (
            <div className="space-y-6">
              <h3 className="font-heading text-lg font-bold text-text tracking-tight">Your Digital Certifications</h3>
              
              <div className="grid grid-cols-1 gap-4">
                {certificates.map((cert) => (
                  <div key={cert.id} className="bg-card border border-border p-6 rounded-2xl shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-amber-500/10 text-amber-500 rounded-xl">
                        <Award className="h-8 w-8" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-heading font-extrabold text-text text-md">{cert.courseName}</h4>
                        <p className="text-xs text-muted">ID: {cert.certId} | Issued: {cert.issuedAt}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <Link
                        href={`/certificates/${encodeURIComponent(cert.certId)}?v=${encodeURIComponent(
                          createCertificateToken({
                            certId: cert.certId,
                            studentName: profile?.fullName || profile?.email || 'Learner',
                            courseName: cert.courseName,
                            issuedAt: cert.issuedAt,
                          })
                        )}`}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center px-4 py-2 border border-border hover:bg-black/5 text-xs font-bold text-text rounded-xl transition-colors gap-1.5"
                      >
                        Verify Certificate
                      </Link>
                      <button
                        onClick={async () => {
                          const { downloadCertificatePdf } = await import('@/lib/certificate-pdf');
                          await downloadCertificatePdf({
                            certId: cert.certId,
                            studentName: profile?.fullName || profile?.email || 'Learner',
                            courseName: cert.courseName,
                            issuedAt: cert.issuedAt,
                          });
                        }}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center px-4 py-2 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl transition-colors gap-1.5 cursor-pointer"
                      >
                        <Download className="h-4 w-4" />
                        Download PDF
                      </button>
                    </div>
                  </div>
                ))}

                {certificates.length === 0 && (
                  <div className="text-center py-12 bg-card border border-border rounded-2xl">
                    <Award className="h-10 w-10 text-muted mx-auto mb-3" />
                    <h4 className="font-bold text-text mb-1">No certificates issued yet</h4>
                    <p className="text-xs text-muted">Complete a course syllabus and pass the final exam to issue a digital certificate.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: BOOKMARKS */}
          {activeTab === 'bookmarks' && (
            <div className="space-y-6">
              <h3 className="font-heading text-lg font-bold text-text tracking-tight">Bookmarked Lessons</h3>
              
              <div className="grid grid-cols-1 gap-3">
                {bookmarks.map((b) => (
                  <div key={b.id} className="bg-card border border-border p-4 rounded-xl shadow-sm flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Bookmark className="h-4 w-4 text-primary fill-primary/10" />
                      <div>
                        <h4 className="font-semibold text-sm text-text">{b.lessonTitle}</h4>
                        <span className="text-[10px] text-muted capitalize">Course: {b.courseSlug}</span>
                      </div>
                    </div>
                    <Link
                      href={`/read/${b.courseSlug}/${b.lessonSlug}`}
                      className="inline-flex items-center justify-center px-3 py-1.5 bg-primary/10 text-primary text-xs font-bold rounded-lg hover:bg-primary/20 transition-colors"
                    >
                      Read Lesson
                    </Link>
                  </div>
                ))}

                {bookmarks.length === 0 && (
                  <div className="text-center py-12 bg-card border border-border rounded-2xl">
                    <Bookmark className="h-10 w-10 text-muted mx-auto mb-3" />
                    <h4 className="font-bold text-text mb-1">No bookmarked pages</h4>
                    <p className="text-xs text-muted">Save lessons inside the eBook reader to find them listed here.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB: NOTES MANAGER */}
          {activeTab === 'notes' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-lg font-bold text-text tracking-tight">Notes Manager</h3>
                  <p className="text-xs text-muted">Review, edit, or delete study notes you saved while reading lessons.</p>
                </div>
              </div>

              {/* Editing Note Panel (if one is active) */}
              {editingNote && (
                <div className="bg-card border border-primary p-5 rounded-2xl shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-text">Editing note for: {editingNote.lessonTitle}</h4>
                      <span className="text-[10px] text-primary uppercase font-bold tracking-wider">{editingNote.courseTitle}</span>
                    </div>
                    <button 
                      onClick={() => setEditingNote(null)}
                      className="text-xs text-muted hover:text-text font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                  
                  <textarea
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    rows={6}
                    className="w-full p-3 bg-background border border-border rounded-xl text-xs focus:outline-none focus:border-primary resize-y"
                    placeholder="Write your note here..."
                  />

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleSaveNote}
                      className="px-4 py-2 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-lg shadow-sm"
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={() => setEditingNote(null)}
                      className="px-4 py-2 bg-background border border-border hover:bg-black/5 text-text text-xs font-semibold rounded-lg"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Note Cards List */}
              <div className="grid grid-cols-1 gap-4">
                {notes.map((n) => (
                  <div key={n.lessonId} className="bg-card border border-border p-5 rounded-2xl shadow-sm space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 bg-primary/10 text-primary text-[9px] font-bold rounded-full uppercase tracking-wider mb-1.5">
                          {n.courseTitle}
                        </span>
                        <h4 className="font-bold text-sm text-text">{n.lessonTitle}</h4>
                      </div>
                      
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => {
                            setEditingNote(n);
                            setEditingText(n.content);
                          }}
                          className="p-1.5 hover:bg-black/5 text-muted hover:text-primary rounded-lg transition-colors"
                          title="Edit Note"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteNote(n.lessonId)}
                          className="p-1.5 hover:bg-danger/10 text-muted hover:text-danger rounded-lg transition-colors"
                          title="Delete Note"
                        >
                          <ShieldAlert className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    
                    <p className="text-xs text-muted bg-background/50 border border-border p-3 rounded-xl whitespace-pre-wrap leading-relaxed">
                      {n.content || <em className="text-muted/50">Empty note</em>}
                    </p>

                    <div className="flex justify-end pt-1">
                      <Link
                        href={`/read/${n.courseSlug}/${n.lessonSlug}`}
                        className="inline-flex items-center gap-1 text-xs text-primary hover:text-primary-hover font-bold"
                      >
                        <span>Open Lesson</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}

                {notes.length === 0 && (
                  <div className="text-center py-16 bg-card border border-border rounded-2xl">
                    <Edit3 className="h-10 w-10 text-muted mx-auto mb-3" />
                    <h4 className="font-bold text-text mb-1">No study notes yet</h4>
                    <p className="text-xs text-muted mb-4 max-w-sm mx-auto">
                      Write down your thoughts and key takeaways inside the eBook reader using the Notes sidebar!
                    </p>
                    <button
                      onClick={() => setActiveTab('overview')}
                      className="px-4 py-2 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-lg shadow-sm"
                    >
                      Browse My Courses
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: PROFILE SETTINGS */}
          {activeTab === 'profile' && (
            <div className="bg-card border border-border p-6 rounded-2xl shadow-sm space-y-6">
              <h3 className="font-heading text-lg font-bold text-text tracking-tight">Edit Profile Info</h3>
              
              {saveStatus && (
                <div className={`p-4 rounded-xl text-xs font-semibold ${
                  saveStatus.startsWith('Error') 
                    ? 'bg-danger/10 border border-danger/20 text-danger' 
                    : 'bg-success/10 border border-success/20 text-success'
                }`}>
                  {saveStatus}
                </div>
              )}

              <form onSubmit={handleProfileSave} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-text">Biography</label>
                  <textarea
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    rows={4}
                    placeholder="Tell us about yourself, your coding stack..."
                    className="w-full p-3 bg-background border border-border rounded-xl text-xs focus:outline-none focus:border-primary resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-text">Learning Goal</label>
                    <div className="relative">
                      <Target className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                      <input
                        type="text"
                        value={editGoal}
                        onChange={(e) => setEditGoal(e.target.value)}
                        placeholder="e.g. Master React & Node"
                        className="w-full pl-9 pr-4 py-2.5 bg-background border border-border rounded-xl text-xs focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-text">Personal Portfolio URL</label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                      <input
                        type="url"
                        value={editWebsite}
                        onChange={(e) => setEditWebsite(e.target.value)}
                        placeholder="https://example.com"
                        className="w-full pl-9 pr-4 py-2.5 bg-background border border-border rounded-xl text-xs focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-text">GitHub Profile</label>
                    <div className="relative">
                      <GithubIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                      <input
                        type="text"
                        value={editGithub}
                        onChange={(e) => setEditGithub(e.target.value)}
                        placeholder="Username"
                        className="w-full pl-9 pr-4 py-2.5 bg-background border border-border rounded-xl text-xs focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-text">LinkedIn Profile</label>
                    <div className="relative">
                      <LinkedinIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                      <input
                        type="text"
                        value={editLinkedin}
                        onChange={(e) => setEditLinkedin(e.target.value)}
                        placeholder="Username"
                        className="w-full pl-9 pr-4 py-2.5 bg-background border border-border rounded-xl text-xs focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-6 py-2.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl shadow-sm disabled:opacity-50"
                >
                  {isSaving ? 'Saving Changes...' : 'Save Settings'}
                </button>
              </form>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
