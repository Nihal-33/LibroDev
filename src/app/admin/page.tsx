'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import {
  Shield, Users, BookOpen, Activity, Award, ShieldAlert,
  Search, GraduationCap, ChevronRight, CheckCircle, Clock,
  Trash2, RefreshCw, Eye, X, ExternalLink, LogOut, Bookmark,
  Layers, FileText, FolderGit2, CheckCircle2, IndianRupee, Radio, Lock
} from 'lucide-react';
import { isSupabaseEnvConfigured } from '@/lib/activity-logger';
import { coursesSummary as coursesData, CourseSummary as Course } from '@/lib/courses-summary';
import {
  CoursePaymentRecord,
  getAllCoursePayments,
  getCoursePriceInr,
  isPaidCourse,
  parsePaymentsFromGoalString,
  stripPaymentMetaFromGoal,
  syncPaymentToSupabase,
  UPI_MERCHANT_VPA,
  upsertLocalPaymentRecord,
} from '@/lib/course-payments';
import {
  ADMIN_FULL_NAME,
  clearAdminSession,
  clearAllAdminMockData,
  fetchAdminSession,
  purgeLegacyAdminData,
} from '@/lib/admin-auth';

interface AdminUser {
  id: string;
  full_name: string;
  email: string;
  role: string;
  streak: number;
  total_points: number;
  level: number;
  created_at: string;
  bio?: string;
  github?: string;
  linkedin?: string;
  website?: string;
  learning_goal?: string;
}

interface AdminEnrollment {
  id: string;
  user_id: string;
  course_id: string;
  progress: number;
  completed: boolean;
  enrolled_at: string;
  userEmail?: string;
  userFullName?: string;
  courseTitle?: string;
}

interface AdminCertificate {
  id: string;
  certificate_id: string;
  user_id: string;
  course_id: string;
  issued_at: string;
  userEmail?: string;
  userFullName?: string;
  courseTitle?: string;
}

interface AdminLessonProgress {
  user_id: string;
  lesson_id: string;
  completed: boolean;
  completed_at?: string;
}

interface AdminBookmark {
  id: string;
  user_id: string;
  lesson_id: string;
  created_at?: string;
}

interface RawDbUser {
  id: string;
  full_name?: string;
  email?: string;
  role?: string;
  streak?: number;
  total_points?: number;
  level?: number;
  created_at?: string;
}

interface AdminActivityLog {
  id: string;
  user_id?: string | null;
  user_email?: string;
  user_name?: string;
  event_type: string;
  course_id?: string;
  course_title?: string;
  lesson_id?: string;
  lesson_title?: string;
  details?: string;
  created_at: string;
}

interface RawDbProfile {
  user_id: string;
  bio?: string;
  github?: string;
  linkedin?: string;
  website?: string;
  learning_goal?: string;
}

interface RawDbCourse {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  difficulty: Course['difficulty'];
  estimated_hours: number | string;
  status: Course['status'];
}

interface RawDbEnrollment {
  id?: string;
  user_id: string;
  course_id: string;
  progress?: number | string;
  completed?: boolean;
  enrolled_at?: string;
}

interface RawDbCertificate {
  id?: string;
  certificate_id: string;
  user_id: string;
  course_id: string;
  issued_at: string;
}

function withTimeout<T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((resolve) => setTimeout(() => resolve(fallback), ms)),
  ]);
}

function readLocalMockTable<T>(key: string): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export default function AdminPanelPage() {
  const router = useRouter();
  const supabase = createClient();

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentUserEmail, setCurrentUserEmail] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'analytics' | 'activity' | 'users' | 'courses' | 'enrollments' | 'payments' | 'certificates' | 'security'>('analytics');
  const [envVault, setEnvVault] = useState<{
    protectedPaths: string[];
    items: Array<{
      key: string;
      category: string;
      scope: string;
      configured: boolean;
      maskedValue: string;
    }>;
    checkedAt?: string;
  } | null>(null);

  // Data lists
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [enrollments, setEnrollments] = useState<AdminEnrollment[]>([]);
  const [certificates, setCertificates] = useState<AdminCertificate[]>([]);
  const [lessonProgress, setLessonProgress] = useState<AdminLessonProgress[]>([]);
  const [bookmarks, setBookmarks] = useState<AdminBookmark[]>([]);
  const [upiPayments, setUpiPayments] = useState<CoursePaymentRecord[]>([]);
  const [activityLogs, setActivityLogs] = useState<AdminActivityLog[]>([]);
  const [realtimeLive, setRealtimeLive] = useState(false);
  const [lastLiveUpdate, setLastLiveUpdate] = useState<string>('');
  const [dbCourses, setDbCourses] = useState<Course[]>(coursesData);

  // Filters & interactive inspection states
  const [userQuery, setUserQuery] = useState('');
  const [enrollQuery, setEnrollQuery] = useState('');
  const [enrollStatusFilter, setEnrollStatusFilter] = useState<'all' | 'in-progress' | 'completed'>('all');
  const [courseQuery, setCourseQuery] = useState('');
  const [upiQuery, setUpiQuery] = useState('');
  const [certQuery, setCertQuery] = useState('');
  const [activityQuery, setActivityQuery] = useState('');
  const [activityFilter, setActivityFilter] = useState<string>('all');

  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const [serviceRoleConfigured, setServiceRoleConfigured] = useState<boolean>(true);
  const [autoVerifyStatus, setAutoVerifyStatus] = useState<{
    gmailConfigured: boolean;
    gmailUserMasked?: string;
    webhookConfigured: boolean;
    ntfyConfigured: boolean;
    ntfyTopicMasked?: string;
  }>({ gmailConfigured: false, webhookConfigured: false, ntfyConfigured: false });
  const [testingNtfy, setTestingNtfy] = useState(false);
  const [verifyingPaymentId, setVerifyingPaymentId] = useState<string | null>(null);
  const [statementText, setStatementText] = useState('');
  const [declineUnmatchedStmt, setDeclineUnmatchedStmt] = useState(false);
  const [reconcilingStmt, setReconcilingStmt] = useState(false);

  const loadAllAdminData = useCallback(async () => {
    try {
      purgeLegacyAdminData();

      const adminSess = await withTimeout(fetchAdminSession(true), 4500, null);

      let authorizedEmail = '';
      if (adminSess?.user?.user_metadata?.role === 'admin') {
        authorizedEmail = adminSess.user.email || ADMIN_FULL_NAME;
      }

      if (!authorizedEmail) {
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      setCurrentUserEmail(authorizedEmail);
      setIsAdmin(true);

      let serverData: {
        serviceRoleConfigured?: boolean;
        autoVerifyStatus?: {
          gmailConfigured: boolean;
          gmailUserMasked?: string;
          webhookConfigured: boolean;
          ntfyConfigured: boolean;
          ntfyTopicMasked?: string;
        };
        authUsers?: RawDbUser[];
        users?: RawDbUser[];
        profiles?: RawDbProfile[];
        enrollments?: RawDbEnrollment[];
        certificates?: RawDbCertificate[];
        lessonProgress?: AdminLessonProgress[];
        bookmarks?: AdminBookmark[];
        courses?: RawDbCourse[];
        activityLogs?: AdminActivityLog[];
        coursePayments?: Array<{
          id?: string;
          user_id: string;
          course_slug?: string;
          course_id?: string;
          amount_inr?: number;
          upi_id?: string;
          payer_upi_id?: string;
          user_email?: string;
          user_name?: string;
          utr_number?: string;
          status?: CoursePaymentRecord['status'];
          paid_at?: string;
        }>;
      } | null = null;

      try {
        const [res, vaultRes] = await Promise.all([
          withTimeout(
            fetch('/api/admin/data', {
              method: 'GET',
              credentials: 'same-origin',
              cache: 'no-store',
            }),
            4500,
            null
          ),
          withTimeout(
            fetch('/api/admin/env-vault', {
              method: 'GET',
              credentials: 'same-origin',
              cache: 'no-store',
            }),
            4500,
            null
          ),
        ]);
        if (res && res.ok) {
          serverData = await res.json();
          setServiceRoleConfigured(Boolean(serverData?.serviceRoleConfigured));
          if (serverData?.autoVerifyStatus) {
            setAutoVerifyStatus(serverData.autoVerifyStatus);
          }
        }
        if (vaultRes && vaultRes.ok) {
          setEnvVault(await vaultRes.json());
        }
      } catch {
        // Fallback to direct client queries
      }

      type TableResult<T> = { data: T[] | null; error: unknown };
      const emptyRes = <T,>(): TableResult<T> => ({ data: [], error: null });

      const settleWithTimeout = async <T,>(q: PromiseLike<TableResult<T>>): Promise<TableResult<T>> => {
        try {
          return await withTimeout(Promise.resolve(q), 4500, emptyRes<T>());
        } catch {
          return emptyRes<T>();
        }
      };

      // Fetch all tables from Supabase client with timeout protection when service role isn't configured
      const [
        usersRes,
        profilesRes,
        enrollRes,
        certsRes,
        progressRes,
        bookmarksRes,
        coursesRes,
        activityRes,
      ] = serverData?.serviceRoleConfigured
        ? [
            { data: serverData.users || [], error: null },
            { data: serverData.profiles || [], error: null },
            { data: serverData.enrollments || [], error: null },
            { data: serverData.certificates || [], error: null },
            { data: serverData.lessonProgress || [], error: null },
            { data: serverData.bookmarks || [], error: null },
            { data: serverData.courses || [], error: null },
            { data: serverData.activityLogs || [], error: null },
          ]
        : await Promise.all([
            settleWithTimeout<RawDbUser>(supabase.from('users').select('*').order('created_at', { ascending: false })),
            settleWithTimeout<RawDbProfile>(supabase.from('profiles').select('*')),
            settleWithTimeout<RawDbEnrollment>(supabase.from('enrollments').select('*').order('enrolled_at', { ascending: false })),
            settleWithTimeout<RawDbCertificate>(supabase.from('certificates').select('*').order('issued_at', { ascending: false })),
            settleWithTimeout<AdminLessonProgress>(supabase.from('lesson_progress').select('*')),
            settleWithTimeout<AdminBookmark>(supabase.from('bookmarks').select('*')),
            Promise.resolve(emptyRes<RawDbCourse>()),
            settleWithTimeout<AdminActivityLog>(supabase.from('activity_logs').select('*').order('created_at', { ascending: false }).limit(150)),
          ]);

      const useLocalMock = !isSupabaseEnvConfigured();
      const mockUsers = useLocalMock ? readLocalMockTable<RawDbUser>('mock_users') : [];
      const mockProfiles = useLocalMock ? readLocalMockTable<RawDbProfile>('mock_profiles') : [];
      const mockEnrollments = useLocalMock ? readLocalMockTable<RawDbEnrollment>('mock_enrollments') : [];
      const mockCerts = useLocalMock ? readLocalMockTable<RawDbCertificate>('mock_certificates') : [];
      const mockProgress = useLocalMock ? readLocalMockTable<AdminLessonProgress>('mock_lesson_progress') : [];
      const mockBookmarks = useLocalMock ? readLocalMockTable<AdminBookmark>('mock_bookmarks') : [];

      const mergedProfiles: RawDbProfile[] = [...((profilesRes.data as RawDbProfile[] | null) || [])];
      mockProfiles.forEach((mp) => {
        if (!mergedProfiles.some((p) => p.user_id === mp.user_id)) {
          mergedProfiles.push(mp);
        }
      });

      const isGenericLabel = (val?: string | null): boolean => {
        const trimmed = (val || '').trim();
        if (!trimmed) return true;
        return (
          trimmed === 'Student Account' ||
          trimmed === 'Student' ||
          trimmed === 'Registered User' ||
          trimmed === '—' ||
          trimmed.startsWith('uid:') ||
          /^Student\s*\(/i.test(trimmed)
        );
      };

      // Upsert user into mergedRawUsers, upgrading generic uid placeholders whenever real name/email is found
      const ensureUserEntry = (uid: string | undefined, fallbackName?: string, fallbackEmail?: string, fallbackCreatedAt?: string) => {
        if (!uid || uid === 'admin-user-id') return;
        const cleanName = fallbackName && !isGenericLabel(fallbackName) ? fallbackName.trim() : '';
        const cleanEmail = fallbackEmail && !isGenericLabel(fallbackEmail) ? fallbackEmail.trim() : '';
        const existing = mergedRawUsers.find((u) => u.id === uid);
        if (existing) {
          if (cleanName && isGenericLabel(existing.full_name)) {
            existing.full_name = cleanName;
          }
          if (cleanEmail && isGenericLabel(existing.email)) {
            existing.email = cleanEmail;
          }
          return;
        }
        mergedRawUsers.push({
          id: uid,
          full_name: cleanName || (cleanEmail ? cleanEmail.split('@')[0] : '') || `Student (${uid.slice(0, 8)})`,
          email: cleanEmail || `uid:${uid.slice(0, 8)}`,
          role: 'student',
          streak: 0,
          total_points: 0,
          level: 1,
          created_at: fallbackCreatedAt || new Date().toISOString(),
        });
      };

      const mergedRawUsers: RawDbUser[] = [...((usersRes.data as RawDbUser[] | null) || [])];
      if (serverData?.authUsers) {
        serverData.authUsers.forEach((au) => {
          ensureUserEntry(au.id, au.full_name, au.email, au.created_at);
        });
      }
      mockUsers.forEach((mu) => {
        ensureUserEntry(mu.id, mu.full_name, mu.email, mu.created_at);
      });

      mergedProfiles.forEach((p) => ensureUserEntry(p.user_id));
      ((enrollRes.data as RawDbEnrollment[] | null) || []).forEach((e) =>
        ensureUserEntry(e.user_id, undefined, undefined, e.enrolled_at)
      );
      ((certsRes.data as RawDbCertificate[] | null) || []).forEach((c) =>
        ensureUserEntry(c.user_id, undefined, undefined, c.issued_at)
      );
      ((activityRes?.data as AdminActivityLog[] | null) || []).forEach((log) => {
        if (log?.user_id) {
          ensureUserEntry(log.user_id, log.user_name, log.user_email, log.created_at);
        }
      });
      mockEnrollments.forEach((e) => ensureUserEntry(e.user_id, undefined, undefined, e.enrolled_at));
      getAllCoursePayments().forEach((pay) =>
        ensureUserEntry(pay.userId, pay.userName, pay.userEmail, pay.paidAt)
      );

      const enrichedUsers: AdminUser[] = mergedRawUsers
        .filter((u) => u.email !== 'aman@gmail.com' && u.id !== 'admin-user-id')
        .map((u) => {
          const prof = mergedProfiles.find((p) => p.user_id === u.id);
          return {
            id: u.id,
            full_name: u.full_name || 'Student Account',
            email: u.email || '—',
            role: u.role || 'student',
            streak: Number(u.streak || 0),
            total_points: Number(u.total_points || 0),
            level: Number(u.level || 1),
            created_at: u.created_at || new Date().toISOString(),
            bio: prof?.bio || '',
            github: prof?.github || '',
            linkedin: prof?.linkedin || '',
            website: prof?.website || '',
            learning_goal: stripPaymentMetaFromGoal(prof?.learning_goal),
          };
        });

      // Merge courses from DB + static coursesData
      let finalCourses: Course[] = [...coursesData];
      if (coursesRes.data && coursesRes.data.length > 0 && !coursesRes.error) {
        const formattedDbCourses: Course[] = (coursesRes.data as RawDbCourse[]).map((dbc) => {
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
            projects: staticCourse?.projects || [],
          };
        });
        const dbSlugs = new Set(formattedDbCourses.map(c => c.slug));
        const extraCourses = coursesData.filter(c => !dbSlugs.has(c.slug));
        finalCourses = [...formattedDbCourses, ...extraCourses];
      }
      setDbCourses(finalCourses);

      const mergedRawEnrollments: RawDbEnrollment[] = [...((enrollRes.data as RawDbEnrollment[] | null) || [])];
      mockEnrollments.forEach((me, idx) => {
        if (!mergedRawEnrollments.some((e) => e.user_id === me.user_id && e.course_id === me.course_id)) {
          mergedRawEnrollments.push({ id: me.id || `local-enr-${idx}`, ...me });
        }
      });

      const mappedEnrollments: AdminEnrollment[] = mergedRawEnrollments.map((e, idx) => {
        const userMatch = enrichedUsers.find(u => u.id === e.user_id);
        const courseMatch = finalCourses.find(c => c.id === e.course_id || c.slug === e.course_id);
        return {
          ...e,
          id: e.id || `enr-${idx}`,
          progress: Number(e.progress || 0),
          completed: Boolean(e.completed),
          enrolled_at: e.enrolled_at || new Date().toISOString(),
          userEmail: userMatch?.email || 'Registered User',
          userFullName: userMatch?.full_name || 'Student',
          courseTitle: courseMatch?.title || e.course_id,
        };
      });

      const mergedRawCerts: RawDbCertificate[] = [...((certsRes.data as RawDbCertificate[] | null) || [])];
      mockCerts.forEach((mc, idx) => {
        if (!mergedRawCerts.some((c) => c.certificate_id === mc.certificate_id)) {
          mergedRawCerts.push({ id: mc.id || `local-cert-${idx}`, ...mc });
        }
      });

      const mappedCertificates: AdminCertificate[] = mergedRawCerts.map((c, idx) => {
        const userMatch = enrichedUsers.find(u => u.id === c.user_id);
        const courseMatch = finalCourses.find(co => co.id === c.course_id || co.slug === c.course_id);
        return {
          ...c,
          id: c.id || `cert-${idx}`,
          userEmail: userMatch?.email || 'Registered User',
          userFullName: userMatch?.full_name || 'Student',
          courseTitle: courseMatch?.title || c.course_id,
        };
      });

      const mergedProgress = [...((progressRes.data as AdminLessonProgress[] | null) || []), ...mockProgress];
      const mergedBookmarks = [...((bookmarksRes.data as AdminBookmark[] | null) || []), ...mockBookmarks];

      // Merge UPI payments & submitted UTRs from profiles metadata, optional course_payments table, and local cache
      const courseTitleBySlug: Record<string, string> = {};
      finalCourses.forEach((c) => {
        courseTitleBySlug[c.slug] = c.title;
      });

      const mergedPayments: CoursePaymentRecord[] = [...getAllCoursePayments()];
      const pushUniquePayment = (rec: CoursePaymentRecord) => {
        const idx = mergedPayments.findIndex(
          (p) =>
            p.utrNumber === rec.utrNumber ||
            (p.userId === rec.userId && p.courseSlug === rec.courseSlug)
        );
        if (idx === -1) {
          mergedPayments.push(rec);
        } else {
          const existing = mergedPayments[idx];
          const preferIncoming =
            (rec.status === 'verified' && existing.status !== 'verified') ||
            new Date(rec.paidAt).getTime() >= new Date(existing.paidAt).getTime();
          if (preferIncoming) {
            mergedPayments[idx] = rec;
          }
        }
      };

      mergedProfiles.forEach((prof) => {
        const userMatch = enrichedUsers.find((u) => u.id === prof.user_id);
        const remoteRecs = parsePaymentsFromGoalString(prof.learning_goal, {
          userId: prof.user_id,
          userEmail: userMatch?.email || 'Registered User',
          userName: userMatch?.full_name || 'Student',
          courseTitleMap: courseTitleBySlug,
        });
        remoteRecs.forEach(pushUniquePayment);
      });

      try {
        const tablePayments =
          serverData?.serviceRoleConfigured && Array.isArray(serverData.coursePayments)
            ? serverData.coursePayments
            : ((
                await supabase
                  .from('course_payments')
                  .select('*')
                  .order('paid_at', { ascending: false })
              ).data as Array<{
                id?: string;
                user_id: string;
                course_slug?: string;
                course_id?: string;
                amount_inr?: number;
                upi_id?: string;
                payer_upi_id?: string;
                user_email?: string;
                user_name?: string;
                utr_number?: string;
                status?: CoursePaymentRecord['status'];
                paid_at?: string;
              }> | null);

        if (Array.isArray(tablePayments)) {
          tablePayments.forEach((tp) => {
            if (!tp.utr_number) return;
            ensureUserEntry(tp.user_id, tp.user_name, tp.user_email, tp.paid_at);
            const userMatch = enrichedUsers.find((u) => u.id === tp.user_id);
            const slug = tp.course_slug || 'blockchain';
            pushUniquePayment({
              id: tp.id || `db-pay-${tp.utr_number}`,
              orderRef: `VR-${slug.toUpperCase().slice(0, 4)}-50INR`,
              userId: tp.user_id,
              userEmail: userMatch?.email || tp.user_email || `uid:${tp.user_id.slice(0, 8)}`,
              userName: userMatch?.full_name || tp.user_name || `Student (${tp.user_id.slice(0, 8)})`,
              courseSlug: slug,
              courseTitle: courseTitleBySlug[slug] || 'Blockchain Technology',
              amountInr: Number(tp.amount_inr || 50),
              upiId: tp.upi_id || UPI_MERCHANT_VPA,
              customerUpiId: tp.payer_upi_id || undefined,
              utrNumber: tp.utr_number,
              status: tp.status || 'pending',
              paidAt: tp.paid_at || new Date().toISOString(),
            });
          });
        }
      } catch {
        // Optional table may not exist
      }

      // Enrich local payment user names/emails and sync back to enrichedUsers when tablePayments carried real info
      const enrichedPayments = mergedPayments.map((p) => {
        const u = enrichedUsers.find((usr) => usr.id === p.userId || usr.email === p.userEmail);
        if (u) {
          if (!isGenericLabel(p.userName) && isGenericLabel(u.full_name)) {
            u.full_name = p.userName;
          }
          if (!isGenericLabel(p.userEmail) && isGenericLabel(u.email)) {
            u.email = p.userEmail;
          }
        }
        return {
          ...p,
          userName: (!isGenericLabel(u?.full_name) ? u?.full_name : p.userName) || 'Student',
          userEmail: (!isGenericLabel(u?.email) ? u?.email : p.userEmail) || '—',
        };
      });

      // Keep enrollments & certificates labels synchronized if enrichedUsers was upgraded by payments
      mappedEnrollments.forEach((e) => {
        const u = enrichedUsers.find((usr) => usr.id === e.user_id);
        if (u) {
          e.userFullName = u.full_name;
          e.userEmail = u.email;
        }
      });
      mappedCertificates.forEach((c) => {
        const u = enrichedUsers.find((usr) => usr.id === c.user_id);
        if (u) {
          c.userFullName = u.full_name;
          c.userEmail = u.email;
        }
      });

      const dbActivityLogs = ((activityRes?.data as AdminActivityLog[] | null) || []).filter(Boolean);
      const rawActivityLogs: AdminActivityLog[] =
        dbActivityLogs.length > 0
          ? dbActivityLogs
          : [
              ...enrichedPayments.map((pay) => ({
                id: `hist-pay-${pay.id}`,
                user_id: pay.userId,
                user_email: pay.userEmail,
                user_name: pay.userName,
                event_type: pay.status === 'verified' ? 'payment_verified' : 'payment_submit',
                course_id: pay.courseSlug,
                course_title: pay.courseTitle,
                details: `₹${pay.amountInr} UPI UTR ${pay.utrNumber}${pay.customerUpiId ? ` • Customer UPI: ${pay.customerUpiId}` : ''} (${pay.status.toUpperCase()})`,
                created_at: pay.paidAt,
              })),
              ...mappedEnrollments.map((enr) => ({
                id: `hist-enr-${enr.id}`,
                user_id: enr.user_id,
                user_email: enr.userEmail,
                user_name: enr.userFullName,
                event_type: 'enroll',
                course_id: enr.course_id,
                course_title: enr.courseTitle,
                details: `Enrolled in ${enr.courseTitle} (${enr.progress}% complete)`,
                created_at: enr.enrolled_at,
              })),
              ...mappedCertificates.map((cert) => ({
                id: `hist-cert-${cert.id}`,
                user_id: cert.user_id,
                user_email: cert.userEmail,
                user_name: cert.userFullName,
                event_type: 'certificate_issued',
                course_id: cert.course_id,
                course_title: cert.courseTitle,
                details: `Issued certificate ${cert.certificate_id}`,
                created_at: cert.issued_at,
              })),
            ].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

      setUsers(enrichedUsers);
      setEnrollments(mappedEnrollments);
      setCertificates(mappedCertificates);
      setLessonProgress(mergedProgress);
      setBookmarks(mergedBookmarks);
      setUpiPayments(enrichedPayments);
      setActivityLogs(rawActivityLogs);
      setLastLiveUpdate(new Date().toLocaleTimeString());
    } catch (err) {
      console.error('Admin panel loading error:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [supabase]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadAllAdminData();
    }, 0);
    return () => clearTimeout(timer);
  }, [loadAllAdminData]);

  // Subscribe to Supabase Realtime postgres_changes + light background sync when admin view is open
  useEffect(() => {
    if (!isAdmin) return;
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;
    const scheduleRefresh = () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        void loadAllAdminData();
      }, 400);
    };

    const channel = supabase
      .channel('virelith-admin-realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'users' }, scheduleRefresh)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, scheduleRefresh)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'enrollments' }, scheduleRefresh)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'lesson_progress' }, scheduleRefresh)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'certificates' }, scheduleRefresh)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'course_payments' }, scheduleRefresh)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'activity_logs' }, scheduleRefresh)
      .subscribe((status: string) => {
        setRealtimeLive(status === 'SUBSCRIBED');
      });

    const pollInterval = setInterval(() => {
      void loadAllAdminData();
    }, 20000);

    return () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      clearInterval(pollInterval);
      void supabase.removeChannel(channel);
    };
  }, [isAdmin, supabase, loadAllAdminData]);

  const handleManualRefresh = async () => {
    setRefreshing(true);
    await loadAllAdminData();
  };

  const handleClearAllAdminData = async () => {
    setConfirmClearOpen(false);
    clearAllAdminMockData();

    try {
      // Clear local/mock tables if running on mock client
      await supabase.from('bookmarks').delete();
      await supabase.from('lesson_progress').delete();
      await supabase.from('certificates').delete();
      await supabase.from('enrollments').delete();
    } catch {
      // Remote RLS may restrict mass delete without service role; local mock data is cleared
    }

    setUsers([]);
    setEnrollments([]);
    setCertificates([]);
    setLessonProgress([]);
    setBookmarks([]);
    setUpiPayments([]);
    setSelectedUser(null);
    setStatusMessage('All admin panel user, enrollment, certificate, and activity data has been cleared.');
    await loadAllAdminData();
  };

  const handleSignOut = async () => {
    await clearAdminSession();
    await supabase.auth.signOut();
    router.refresh();
    router.push('/login');
  };

  const handleSendTestNtfy = async () => {
    if (testingNtfy) return;
    setTestingNtfy(true);
    try {
      const res = await fetch('/api/admin/ntfy-test', {
        method: 'POST',
        credentials: 'same-origin',
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      setStatusMessage(
        res.ok && data.ok
          ? data.message || 'Test ntfy alert sent!'
          : data.error || 'Could not send ntfy test notification.'
      );
    } catch {
      setStatusMessage('Error reaching /api/admin/ntfy-test.');
    } finally {
      setTestingNtfy(false);
    }
  };

  const handleReconcileStatement = async () => {
    if (!statementText.trim() || reconcilingStmt) return;
    setReconcilingStmt(true);
    try {
      const pendingList = upiPayments.filter((p) => p.status === 'pending');
      const res = await fetch('/api/admin/reconcile-statement', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          statementText,
          pendingPayments: pendingList,
          declineUnmatched: declineUnmatchedStmt,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        parsedCreditsCount?: number;
        approvedCount?: number;
        declinedCount?: number;
        updatedRecords?: CoursePaymentRecord[];
      };
      if (!res.ok || !data.ok) {
        setStatusMessage(data.error || 'Could not reconcile statement lines.');
        return;
      }

      for (const rec of data.updatedRecords || []) {
        upsertLocalPaymentRecord(rec);
        await syncPaymentToSupabase(supabase, rec);
      }

      setStatusMessage(
        `Statement Reconciled (${data.parsedCreditsCount || 0} bank credits parsed): ${data.approvedCount || 0} unlocked, ${data.declinedCount || 0} declined.`
      );
      setStatementText('');
      await loadAllAdminData();
    } catch {
      setStatusMessage('Error reconciling bank statement.');
    } finally {
      setReconcilingStmt(false);
    }
  };

  const handleVerifyUpiPayment = async (
    payment: CoursePaymentRecord,
    action: 'approve' | 'reject'
  ) => {
    setVerifyingPaymentId(payment.id);
    try {
      const res = await fetch('/api/admin/verify-payment', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          userId: payment.userId,
          userEmail: payment.userEmail,
          userName: payment.userName,
          courseSlug: payment.courseSlug,
          courseTitle: payment.courseTitle,
          amountInr: payment.amountInr,
          utrNumber: payment.utrNumber,
          customerUpiId: payment.customerUpiId || '',
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        record?: CoursePaymentRecord;
      };
      if (!res.ok || !data.ok || !data.record) {
        setStatusMessage(data.error || 'Unable to verify payment status.');
        return;
      }

      upsertLocalPaymentRecord(data.record);
      await syncPaymentToSupabase(supabase, data.record);
      setStatusMessage(
        action === 'approve'
          ? `Approved UTR ${payment.utrNumber} & unlocked ${payment.courseTitle} for ${payment.userName}.`
          : `Rejected UTR ${payment.utrNumber} for ${payment.userName}. Course remains locked.`
      );
      await loadAllAdminData();
    } catch {
      setStatusMessage('Error updating payment verification status.');
    } finally {
      setVerifyingPaymentId(null);
    }
  };

  const handleGrantPaidCourseToUser = async (targetUser: AdminUser, courseSlug: string, courseTitle: string) => {
    const adminGrantUtr = String(Date.now()).slice(-12).padStart(12, '9');
    const amountInr = getCoursePriceInr(courseSlug) || 50;
    try {
      const resp = await fetch('/api/admin/grant-course', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: targetUser.id,
          userEmail: targetUser.email,
          userName: targetUser.full_name,
          courseSlug,
          courseTitle,
          amountInr,
          utrNumber: adminGrantUtr,
        }),
      });
      const data = (await resp.json()) as {
        ok?: boolean;
        verificationSig?: string;
      };
      if (resp.ok && data.verificationSig) {
        const verifiedRecord: CoursePaymentRecord = {
          id: `admin-${Date.now()}`,
          orderRef: `ADMIN-${courseSlug.toUpperCase().slice(0, 4)}`,
          userId: targetUser.id,
          userEmail: targetUser.email,
          userName: targetUser.full_name,
          courseSlug,
          courseTitle,
          amountInr,
          upiId: UPI_MERCHANT_VPA,
          utrNumber: adminGrantUtr,
          status: 'verified',
          paidAt: new Date().toISOString(),
          verificationSig: data.verificationSig,
        };
        upsertLocalPaymentRecord(verifiedRecord);
        await syncPaymentToSupabase(supabase, verifiedRecord);
        setStatusMessage(`Granted full access to ${courseTitle} for ${targetUser.full_name} (Ref UTR: ${adminGrantUtr}).`);
        await loadAllAdminData();
      } else {
        setStatusMessage('Failed to issue server-signed course access.');
      }
    } catch {
      setStatusMessage('Failed to grant course access.');
    }
  };

  // Calculations
  const totalUsers = users.length;
  const totalEnrollments = enrollments.length;
  const avgProgress = totalEnrollments > 0
    ? Math.round(enrollments.reduce((sum, e) => sum + Number(e.progress), 0) / totalEnrollments)
    : 0;
  const activeStreaksCount = users.filter(u => u.streak > 0).length;
  const publishedCourses = dbCourses.filter(c => c.status === 'published');
  const totalChapters = dbCourses.reduce(
    (sum, c) => sum + c.modules.reduce((mSum, m) => mSum + m.lessons.length, 0),
    0
  );

  // Filters
  const filteredUsers = users.filter((u) => {
    const q = userQuery.toLowerCase();
    const userCourseTitles = enrollments
      .filter((e) => e.user_id === u.id)
      .map((e) => (e.courseTitle || '').toLowerCase())
      .join(' ');
    const userPaymentStrings = upiPayments
      .filter((p) => p.userId === u.id || p.userEmail === u.email)
      .map((p) => `${p.utrNumber} ${p.customerUpiId || ''} ${p.courseTitle}`.toLowerCase())
      .join(' ');
    return (
      (u.full_name || '').toLowerCase().includes(q) ||
      (u.email || '').toLowerCase().includes(q) ||
      (u.id || '').toLowerCase().includes(q) ||
      (u.role || '').toLowerCase().includes(q) ||
      userCourseTitles.includes(q) ||
      userPaymentStrings.includes(q)
    );
  });

  const filteredEnrollments = enrollments.filter(e => {
    const matchesSearch =
      (e.userEmail || '').toLowerCase().includes(enrollQuery.toLowerCase()) ||
      (e.userFullName || '').toLowerCase().includes(enrollQuery.toLowerCase()) ||
      (e.user_id || '').toLowerCase().includes(enrollQuery.toLowerCase()) ||
      (e.courseTitle || '').toLowerCase().includes(enrollQuery.toLowerCase());
    const matchesStatus =
      enrollStatusFilter === 'all' ||
      (enrollStatusFilter === 'completed' && e.completed) ||
      (enrollStatusFilter === 'in-progress' && !e.completed);
    return matchesSearch && matchesStatus;
  });

  const filteredCourses = dbCourses.filter(c =>
    c.title.toLowerCase().includes(courseQuery.toLowerCase()) ||
    c.slug.toLowerCase().includes(courseQuery.toLowerCase()) ||
    c.difficulty.toLowerCase().includes(courseQuery.toLowerCase())
  );

  const filteredCertificates = certificates.filter(c =>
    (c.certificate_id || '').toLowerCase().includes(certQuery.toLowerCase()) ||
    (c.userEmail || '').toLowerCase().includes(certQuery.toLowerCase()) ||
    (c.courseTitle || '').toLowerCase().includes(certQuery.toLowerCase())
  );

  const filteredUpiPayments = upiPayments.filter(p =>
    (p.userName || '').toLowerCase().includes(upiQuery.toLowerCase()) ||
    (p.userEmail || '').toLowerCase().includes(upiQuery.toLowerCase()) ||
    (p.userId || '').toLowerCase().includes(upiQuery.toLowerCase()) ||
    (p.customerUpiId || '').toLowerCase().includes(upiQuery.toLowerCase()) ||
    (p.courseTitle || '').toLowerCase().includes(upiQuery.toLowerCase()) ||
    (p.utrNumber || '').toLowerCase().includes(upiQuery.toLowerCase())
  );

  const filteredActivityLogs = activityLogs.filter(a => {
    const matchesType = activityFilter === 'all' || a.event_type === activityFilter;
    const q = activityQuery.toLowerCase();
    const matchesSearch =
      (a.user_name || '').toLowerCase().includes(q) ||
      (a.user_email || '').toLowerCase().includes(q) ||
      (a.user_id || '').toLowerCase().includes(q) ||
      (a.event_type || '').toLowerCase().includes(q) ||
      (a.course_title || '').toLowerCase().includes(q) ||
      (a.details || '').toLowerCase().includes(q);
    return matchesType && matchesSearch;
  });

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh] bg-background space-y-4">
        <div className="relative w-16 h-16">
          <div className="absolute top-0 left-0 w-full h-full border-4 border-primary/20 rounded-full animate-pulse" />
          <div className="absolute top-0 left-0 w-full h-full border-4 border-t-primary rounded-full animate-spin" />
        </div>
        <p className="text-sm font-semibold text-muted tracking-wide">Validating admin privileges...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[75vh] px-4 bg-gradient-to-b from-background to-card">
        <div className="w-full max-w-md bg-card border border-border rounded-2xl shadow-xl p-8 text-center space-y-6">
          <div className="mx-auto w-16 h-16 rounded-full bg-danger/10 flex items-center justify-center text-danger">
            <ShieldAlert className="h-8 w-8" />
          </div>
          <div className="space-y-2">
            <h2 className="font-heading text-2xl font-bold text-text">Access Denied</h2>
            <p className="text-sm text-muted">
              The admin panel is restricted. Please sign in with an authorized administrator account.
            </p>
          </div>
          <div className="pt-2 flex gap-4">
            <Link
              href="/login"
              className="flex-1 py-2.5 bg-primary hover:bg-primary-hover text-white font-bold text-sm rounded-xl shadow transition-colors flex items-center justify-center"
            >
              Sign In
            </Link>
            <Link
              href="/"
              className="flex-1 py-2.5 border border-border bg-card hover:bg-black/5 text-text font-bold text-sm rounded-xl transition-colors flex items-center justify-center"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-background text-text min-h-screen py-5 sm:py-10 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">

        {/* Header Block */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-card border border-border p-4 sm:p-6 rounded-2xl shadow-sm">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                <Shield className="h-3.5 w-3.5" />
                <span>Virelith Admin Suite</span>
              </div>
              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                  realtimeLive
                    ? 'bg-emerald-500/10 text-emerald-700 border border-emerald-500/20'
                    : 'bg-sky-500/10 text-sky-700 border border-sky-500/20'
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${realtimeLive ? 'bg-emerald-500 animate-pulse' : 'bg-sky-500'}`} />
                <span>{realtimeLive ? 'Realtime Live' : 'Auto Sync 20s'}</span>
                {lastLiveUpdate && <span className="opacity-70 font-mono">({lastLiveUpdate})</span>}
              </div>
            </div>
            <h1 className="font-heading text-2xl md:text-3xl font-extrabold text-text">Developer Control Center</h1>
            <p className="text-sm text-muted">
              Full visibility across registered users, profiles, courses, modules, enrollments, and certificates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => void handleManualRefresh()}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-border bg-background hover:bg-black/5 text-xs font-bold text-text transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>

            <button
              onClick={() => setConfirmClearOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-danger/30 bg-danger/10 hover:bg-danger/20 text-xs font-bold text-danger transition-colors cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Reset Panel Data</span>
            </button>

            <div className="flex items-center gap-3 bg-background border border-border px-4 py-2 rounded-xl">
              <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                D
              </div>
              <div>
                <p className="text-xs font-bold text-text">{ADMIN_FULL_NAME}</p>
                <p className="text-[10px] text-muted font-mono">{currentUserEmail}</p>
              </div>
            </div>

            <button
              onClick={() => void handleSignOut()}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-border bg-background hover:text-danger text-xs font-bold text-muted transition-colors cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>

        {statusMessage && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 text-sm font-medium flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 flex-shrink-0" />
              <span>{statusMessage}</span>
            </div>
            <button onClick={() => setStatusMessage(null)} className="text-xs font-bold hover:underline">
              Dismiss
            </button>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          <div className="bg-card border border-border p-4 sm:p-6 rounded-2xl shadow-sm flex items-center justify-between gap-2">
            <div className="space-y-1">
              <p className="text-[10px] sm:text-xs font-bold text-muted uppercase tracking-wider">Registered Users</p>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-text">{totalUsers}</h3>
              <p className="text-[10px] text-emerald-500 font-semibold">{activeStreaksCount} active streaks</p>
            </div>
            <div className="p-2.5 sm:p-3 bg-primary/10 rounded-xl text-primary shrink-0">
              <Users className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
          </div>

          <div className="bg-card border border-border p-4 sm:p-6 rounded-2xl shadow-sm flex items-center justify-between gap-2">
            <div className="space-y-1">
              <p className="text-[10px] sm:text-xs font-bold text-muted uppercase tracking-wider">Published Courses</p>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-text">{publishedCourses.length}</h3>
              <p className="text-[10px] text-muted font-semibold">{totalChapters} chapters</p>
            </div>
            <div className="p-2.5 sm:p-3 bg-blue-500/10 rounded-xl text-blue-500 shrink-0">
              <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
          </div>

          <div className="bg-card border border-border p-4 sm:p-6 rounded-2xl shadow-sm flex items-center justify-between gap-2">
            <div className="space-y-1">
              <p className="text-[10px] sm:text-xs font-bold text-muted uppercase tracking-wider">Enrollments</p>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-text">{totalEnrollments}</h3>
              <p className="text-[10px] text-muted font-semibold">Avg progress: {avgProgress}%</p>
            </div>
            <div className="p-2.5 sm:p-3 bg-amber-500/10 rounded-xl text-amber-500 shrink-0">
              <BookOpen className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
          </div>

          <div className="bg-card border border-border p-4 sm:p-6 rounded-2xl shadow-sm flex items-center justify-between gap-2">
            <div className="space-y-1">
              <p className="text-[10px] sm:text-xs font-bold text-muted uppercase tracking-wider">UPI Purchases</p>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-emerald-600">
                &#8377;{upiPayments.filter((p) => p.status === 'verified').reduce((sum, p) => sum + Number(p.amountInr || 0), 0)}
              </h3>
              <p className="text-[10px] text-muted font-semibold">
                {upiPayments.filter((p) => p.status === 'verified').length} verified &bull; {upiPayments.filter((p) => p.status === 'pending').length} pending
              </p>
            </div>
            <div className="p-2.5 sm:p-3 bg-emerald-500/10 rounded-xl text-emerald-600 shrink-0">
              <IndianRupee className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-border gap-2 overflow-x-auto pb-px">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`py-3 px-4 font-heading text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'analytics' ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-text'
            }`}
          >
            <Activity className="h-4 w-4" />
            <span>Overview &amp; Stats</span>
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`py-3 px-4 font-heading text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'activity' ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-text'
            }`}
          >
            <Radio className={`h-4 w-4 ${realtimeLive ? 'text-emerald-600' : ''}`} />
            <span>Live Activity ({activityLogs.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`py-3 px-4 font-heading text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'users' ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-text'
            }`}
          >
            <Users className="h-4 w-4" />
            <span>User Details ({totalUsers})</span>
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`py-3 px-4 font-heading text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'courses' ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-text'
            }`}
          >
            <GraduationCap className="h-4 w-4" />
            <span>Courses &amp; Modules ({dbCourses.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('enrollments')}
            className={`py-3 px-4 font-heading text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'enrollments' ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-text'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>Enrollments ({totalEnrollments})</span>
          </button>
          <button
            onClick={() => setActiveTab('payments')}
            className={`py-3 px-4 font-heading text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'payments' ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-text'
            }`}
          >
            <IndianRupee className="h-4 w-4" />
            <span>UPI Payments &amp; UTRs ({upiPayments.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('certificates')}
            className={`py-3 px-4 font-heading text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'certificates' ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-text'
            }`}
          >
            <Award className="h-4 w-4" />
            <span>Certificates &amp; Logs ({certificates.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`py-3 px-4 font-heading text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'security' ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-text'
            }`}
          >
            <Lock className="h-4 w-4" />
            <span>Security &amp; Env Vault</span>
          </button>
        </div>

        {/* Tab Canvas Content */}
        <div className="bg-card border border-border rounded-2xl shadow-sm p-4 sm:p-6 overflow-hidden">

          {/* Tab 1: Overview & Analytics */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <h2 className="font-heading text-lg font-bold text-text">System Overview &amp; Analytics</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4 bg-background border border-border p-6 rounded-2xl">
                  <h3 className="font-heading text-sm font-bold text-text uppercase tracking-wider">System Summary</h3>
                  <div className="space-y-3.5 text-sm">
                    <div className="flex justify-between border-b border-border pb-2.5">
                      <span className="text-muted">Database Engine</span>
                      <span className="font-mono font-semibold">PostgreSQL (Supabase)</span>
                    </div>
                    <div className="flex justify-between border-b border-border pb-2.5">
                      <span className="text-muted">Registered Accounts</span>
                      <span className="font-semibold text-text">{totalUsers}</span>
                    </div>
                    <div className="flex justify-between border-b border-border pb-2.5">
                      <span className="text-muted">Course Enrollments</span>
                      <span className="font-semibold text-text">{totalEnrollments}</span>
                    </div>
                    <div className="flex justify-between border-b border-border pb-2.5">
                      <span className="text-muted">Curriculum Seeded</span>
                      <span className="font-semibold text-text">
                        {publishedCourses.length} Published Courses ({totalChapters} Chapters)
                      </span>
                    </div>
                    <div className="flex justify-between border-b border-border pb-2.5">
                      <span className="text-muted">Completed Lessons / Bookmarks</span>
                      <span className="font-semibold text-text">
                        {lessonProgress.filter(lp => lp.completed).length} / {bookmarks.length}
                      </span>
                    </div>
                    <div className="flex justify-between pt-1">
                      <span className="text-muted">Active Admin Account</span>
                      <span className="text-emerald-500 font-bold flex items-center gap-1 font-mono text-xs">
                        <CheckCircle className="h-3.5 w-3.5" /> {currentUserEmail || ADMIN_FULL_NAME}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 bg-background border border-border p-6 rounded-2xl">
                  <h3 className="font-heading text-sm font-bold text-text uppercase tracking-wider">Enrollments per Course</h3>
                  <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                    {dbCourses.map(course => {
                      const count = enrollments.filter(e => e.course_id === course.id || e.course_id === course.slug).length;
                      const percentage = totalEnrollments > 0 ? Math.round((count / totalEnrollments) * 100) : 0;
                      return (
                        <div key={course.id} className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-text">{course.title}</span>
                            <span className="text-muted">{count} enrollments ({percentage}%)</span>
                          </div>
                          <div className="w-full bg-card border border-border h-2 rounded-full overflow-hidden">
                            <div className="bg-primary h-full rounded-full" style={{ width: `${percentage}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Live Supabase Activity Preview inside Overview */}
              <div className="bg-background border border-border p-5 sm:p-6 rounded-2xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Radio className={`h-4 w-4 ${realtimeLive ? 'text-emerald-600 animate-pulse' : 'text-primary'}`} />
                    <h3 className="font-heading text-sm font-bold text-text uppercase tracking-wider">
                      Live Supabase Activity Feed (Latest {Math.min(8, activityLogs.length)})
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('activity')}
                    className="text-xs font-bold text-primary hover:underline cursor-pointer"
                  >
                    Open Full Activity Stream &rarr;
                  </button>
                </div>

                {activityLogs.length > 0 ? (
                  <div className="divide-y divide-border/60">
                    {activityLogs.slice(0, 8).map((log) => (
                      <div key={log.id} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary">
                            {log.event_type.replace('_', ' ')}
                          </span>
                          <span className="font-bold text-text">{log.user_name || 'Student'}</span>
                          <span className="font-mono text-muted">
                            ({log.user_email || log.user_id?.slice(0, 8) || 'uid'})
                          </span>
                          {log.course_title && (
                            <span className="font-semibold text-primary">&bull; {log.course_title}</span>
                          )}
                          {log.details && <span className="text-muted">&mdash; {log.details}</span>}
                        </div>
                        <span className="text-[11px] font-mono text-muted whitespace-nowrap">
                          {new Date(log.created_at).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-muted">
                    No activity events recorded yet. Signups, enrollments, lesson completions, and UPI UTR submissions stream here in real time.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Tab 2: User Details */}
          {activeTab === 'users' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="font-heading text-lg font-bold text-text">Registered User Details (Name, Email, UID &amp; Courses)</h2>
                  <p className="text-xs text-muted mt-0.5">
                    Shows every student&apos;s name, email ID, full Supabase UID, enrolled courses, customer UPI ID, and UTR verification status.
                  </p>
                </div>
                <div className="relative w-full sm:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                  <input
                    type="text"
                    placeholder="Search name, email, UID, course, UTR..."
                    value={userQuery}
                    onChange={(e) => setUserQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              {!serviceRoleConfigured && (
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 flex items-start gap-2.5">
                  <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>
                    <strong>Add <code className="font-mono">SUPABASE_SERVICE_ROLE_KEY</code>:</strong> Supabase hides <code className="font-mono">auth.users</code> &amp; <code className="font-mono">public.users</code> names/emails from public keys, so accounts appear as <code className="font-mono">Student (uid)</code> until <code className="font-mono">SUPABASE_SERVICE_ROLE_KEY</code> is added to <code className="font-mono">.env.local</code> and Vercel Environment Variables.
                  </span>
                </div>
              )}

              {filteredUsers.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-border text-muted font-bold text-xs uppercase tracking-wider">
                        <th className="py-3 px-4">User Name &amp; UID</th>
                        <th className="py-3 px-4">Email ID</th>
                        <th className="py-3 px-4">Role / Stats</th>
                        <th className="py-3 px-4">Enrolled Courses</th>
                        <th className="py-3 px-4">Paid Course, Customer UPI &amp; UTR</th>
                        <th className="py-3 px-4">Joined</th>
                        <th className="py-3 px-4 text-right">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {filteredUsers.map((user) => {
                        const userEnrollments = enrollments.filter(e => e.user_id === user.id);
                        const userPayments = upiPayments.filter(p => p.userId === user.id || p.userEmail === user.email);
                        return (
                          <tr key={user.id} className="hover:bg-background/40 transition-colors align-top">
                            <td className="py-3.5 px-4">
                              <p className="font-bold text-text">{user.full_name}</p>
                              <p className="text-[11px] font-mono text-muted mt-0.5 break-all">
                                UID: {user.id}
                              </p>
                            </td>
                            <td className="py-3.5 px-4 font-mono text-xs text-text break-all">
                              {user.email}
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="space-y-1">
                                <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase ${
                                  user.role === 'admin'
                                    ? 'bg-purple-500/10 text-purple-500'
                                    : 'bg-primary/10 text-primary'
                                }`}>
                                  {user.role}
                                </span>
                                <p className="text-[11px] text-muted font-mono">
                                  {user.streak}d &bull; {user.total_points} pts (L{user.level})
                                </p>
                              </div>
                            </td>
                            <td className="py-3.5 px-4">
                              {userEnrollments.length > 0 ? (
                                <div className="flex flex-wrap gap-1.5 max-w-xs">
                                  {userEnrollments.map((enr) => (
                                    <span
                                      key={enr.id}
                                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold border ${
                                        enr.completed
                                          ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-700'
                                          : 'bg-primary/5 border-primary/20 text-text'
                                      }`}
                                    >
                                      <span>{enr.courseTitle}</span>
                                      <span className="font-mono text-[10px] text-primary font-bold">
                                        {enr.progress}%
                                      </span>
                                    </span>
                                  ))}
                                </div>
                              ) : (
                                <span className="text-xs text-muted">No enrollments yet</span>
                              )}
                            </td>
                            <td className="py-3.5 px-4">
                              {userPayments.length > 0 ? (
                                <div className="space-y-1">
                                  {userPayments.map((pay) => (
                                    <div
                                      key={pay.id}
                                      className={`inline-flex flex-col text-[11px] border rounded-lg px-2.5 py-1.5 mr-1 ${
                                        pay.status === 'verified'
                                          ? 'bg-emerald-500/10 border-emerald-500/25'
                                          : pay.status === 'rejected'
                                          ? 'bg-danger/10 border-danger/25'
                                          : 'bg-amber-500/10 border-amber-500/25'
                                      }`}
                                    >
                                      <span
                                        className={`font-bold ${
                                          pay.status === 'verified'
                                            ? 'text-emerald-700'
                                            : pay.status === 'rejected'
                                            ? 'text-danger'
                                            : 'text-amber-700'
                                        }`}
                                      >
                                        {pay.courseTitle} (&#8377;{pay.amountInr}) &bull; {pay.status.toUpperCase()}
                                      </span>
                                      {pay.customerUpiId && (
                                        <span className="font-mono text-[10px] text-text">
                                          Customer UPI: <strong>{pay.customerUpiId}</strong>
                                        </span>
                                      )}
                                      <span className="font-mono text-[10px] text-text">UTR: {pay.utrNumber}</span>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <span className="text-xs text-muted">Free courses only</span>
                              )}
                            </td>
                            <td className="py-3.5 px-4 text-muted text-xs whitespace-nowrap">
                              {new Date(user.created_at).toLocaleDateString()}
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <button
                                onClick={() => setSelectedUser(user)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold transition-colors cursor-pointer"
                              >
                                <Eye className="h-3.5 w-3.5" />
                                <span>Inspect</span>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="py-12 text-center text-muted">
                  No user records present. New student signups and profile details will appear here automatically.
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Courses & Modules Inspector */}
          {activeTab === 'courses' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="font-heading text-lg font-bold text-text">All Courses, Modules &amp; Lessons</h2>
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                  <input
                    type="text"
                    placeholder="Filter courses..."
                    value={courseQuery}
                    onChange={(e) => setCourseQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredCourses.map((c) => {
                  const chaptersCount = c.modules.reduce((sum, m) => sum + m.lessons.length, 0);
                  const quizzesCount = c.modules.reduce(
                    (sum, m) => sum + m.lessons.filter(l => Boolean(l.quiz)).length,
                    0
                  );
                  const courseEnrolls = enrollments.filter(e => e.course_id === c.id || e.course_id === c.slug).length;
                  const isExpanded = expandedCourseId === c.id;

                  return (
                    <div key={c.id} className="bg-background border border-border p-6 rounded-2xl flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 bg-primary/10 text-primary rounded-full">
                              {c.difficulty}
                            </span>
                            <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                              c.status === 'published'
                                ? 'bg-emerald-500/10 text-emerald-500'
                                : 'bg-amber-500/10 text-amber-500'
                            }`}>
                              {c.status}
                            </span>
                            {isPaidCourse(c.slug) ? (
                              <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 border border-amber-500/30">
                                &#8377;{getCoursePriceInr(c.slug)} UPI &bull; {upiPayments.filter(p => p.courseSlug === c.slug).length} Buyers
                              </span>
                            ) : (
                              <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-background border border-border text-muted">
                                Free
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-muted flex items-center gap-1 font-semibold">
                            <Clock className="h-3.5 w-3.5" /> {c.estimatedHours}h
                          </span>
                        </div>
                        <h3 className="font-heading text-md font-bold text-text">{c.title}</h3>
                        <p className="text-xs text-muted line-clamp-2">{c.description}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted font-semibold pt-2 border-t border-border/60">
                        <span className="inline-flex items-center gap-1">
                          <Layers className="h-3.5 w-3.5 text-primary" /> {c.modules.length} Modules
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <FileText className="h-3.5 w-3.5 text-primary" /> {chaptersCount} Chapters
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> {quizzesCount} Quizzes
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <FolderGit2 className="h-3.5 w-3.5 text-primary" /> {c.projects.length} Projects
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-primary" /> {courseEnrolls} Enrolled
                        </span>
                      </div>

                      <div className="flex flex-wrap justify-between items-center gap-2 pt-1">
                        <button
                          onClick={() => setExpandedCourseId(isExpanded ? null : c.id)}
                          className="text-xs font-bold text-text hover:text-primary transition-colors cursor-pointer"
                        >
                          {isExpanded ? 'Hide Syllabus Details' : 'Inspect Modules & Lessons'}
                        </button>
                        <div className="flex items-center gap-3">
                          {c.status === 'published' && (
                            <Link
                              href={`/courses/${c.slug}/exam`}
                              className="text-xs font-bold text-amber-600 hover:underline"
                            >
                              20-Mark Exam
                            </Link>
                          )}
                          {c.modules?.[0]?.lessons?.[0] && (
                            <Link
                              href={`/read/${c.slug}/${c.modules[0].lessons[0].slug}`}
                              className="text-xs font-bold text-emerald-600 hover:underline"
                            >
                              Read eBook
                            </Link>
                          )}
                          <Link
                            href={`/courses/${c.slug}`}
                            className="inline-flex items-center gap-1 text-xs text-primary hover:text-primary-hover font-bold"
                          >
                            <span>Open Course</span>
                            <ChevronRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="mt-2 pt-3 border-t border-border space-y-2 max-h-64 overflow-y-auto text-xs">
                          {c.modules.length > 0 ? (
                            c.modules.map((m, idx) => (
                              <div key={m.id} className="p-2.5 rounded-xl bg-card border border-border space-y-1">
                                <p className="font-bold text-text">{idx + 1}. {m.title}</p>
                                <ul className="pl-3 space-y-0.5 text-muted">
                                  {m.lessons.map(l => (
                                    <li key={l.id} className="flex items-center justify-between gap-2">
                                      <Link href={`/read/${c.slug}/${l.slug}`} className="hover:text-primary truncate">
                                        • {l.title}
                                      </Link>
                                      <span className="text-[10px] font-mono">{l.readingTime}m</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))
                          ) : (
                            <p className="text-muted italic">No modules published yet (Coming Soon).</p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tab 4: Enrollments List */}
          {activeTab === 'enrollments' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="font-heading text-lg font-bold text-text">Course Enrollments &amp; Progress</h2>
                <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                  <div className="flex gap-1.5">
                    {(['all', 'in-progress', 'completed'] as const).map((status) => (
                      <button
                        key={status}
                        onClick={() => setEnrollStatusFilter(status)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize border transition-colors cursor-pointer ${
                          enrollStatusFilter === status
                            ? 'bg-primary border-primary text-white'
                            : 'bg-background border-border text-muted hover:text-text'
                        }`}
                      >
                        {status.replace('-', ' ')}
                      </button>
                    ))}
                  </div>
                  <div className="relative flex-1 sm:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                    <input
                      type="text"
                      placeholder="Search by user or course..."
                      value={enrollQuery}
                      onChange={(e) => setEnrollQuery(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
              </div>

              {filteredEnrollments.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-border text-muted font-bold text-xs uppercase tracking-wider">
                        <th className="py-3 px-4">Student</th>
                        <th className="py-3 px-4">Email</th>
                        <th className="py-3 px-4">Course Name</th>
                        <th className="py-3 px-4">Completion</th>
                        <th className="py-3 px-4">Progress %</th>
                        <th className="py-3 px-4">Payment / UTR</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Enrolled Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {filteredEnrollments.map((e) => {
                        const matchedPayment = upiPayments.find(
                          (p) =>
                            (p.userId === e.user_id || p.userEmail === e.userEmail) &&
                            (p.courseTitle === e.courseTitle || (e.courseTitle || '').toLowerCase().includes(p.courseSlug))
                        );
                        return (
                        <tr key={e.id} className="hover:bg-background/40 transition-colors">
                          <td className="py-3.5 px-4">
                            <p className="font-bold text-text">{e.userFullName}</p>
                            <p className="text-[10px] font-mono text-muted">UID: {e.user_id}</p>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs text-muted">{e.userEmail}</td>
                          <td className="py-3.5 px-4 font-bold text-text">{e.courseTitle}</td>
                          <td className="py-3.5 px-4">
                            <div className="w-32 bg-background border border-border h-2 rounded-full overflow-hidden">
                              <div className="bg-primary h-full rounded-full" style={{ width: `${e.progress}%` }} />
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-mono font-semibold text-text">{e.progress}%</td>
                          <td className="py-3.5 px-4 text-xs">
                            {matchedPayment ? (
                              <span
                                className={`inline-flex flex-col px-2 py-0.5 rounded border ${
                                  matchedPayment.status === 'verified'
                                    ? 'bg-emerald-500/10 border-emerald-500/20'
                                    : matchedPayment.status === 'rejected'
                                    ? 'bg-danger/10 border-danger/20'
                                    : 'bg-amber-500/10 border-amber-500/20'
                                }`}
                              >
                                <span
                                  className={`font-bold ${
                                    matchedPayment.status === 'verified'
                                      ? 'text-emerald-700'
                                      : matchedPayment.status === 'rejected'
                                      ? 'text-danger'
                                      : 'text-amber-700'
                                  }`}
                                >
                                  {matchedPayment.status === 'verified'
                                    ? `Paid ₹${matchedPayment.amountInr}`
                                    : matchedPayment.status === 'rejected'
                                    ? 'Rejected UTR'
                                    : `Pending ₹${matchedPayment.amountInr}`}
                                </span>
                                <span className="font-mono text-[10px] text-text">UTR: {matchedPayment.utrNumber}</span>
                              </span>
                            ) : (
                              <span className="text-muted">Free</span>
                            )}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              e.completed
                                ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                                : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                            }`}>
                              {e.completed ? 'COMPLETED' : 'IN PROGRESS'}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-muted text-xs">
                            {new Date(e.enrolled_at).toLocaleDateString()}
                          </td>
                        </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="py-12 text-center text-muted">
                  No enrollment records found.
                </div>
              )}
            </div>
          )}

          {/* Tab 5: UPI Payments & Submitted UTRs */}
          {activeTab === 'payments' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="font-heading text-lg font-bold text-text">
                    UPI Course Purchases &amp; Submitted UTR Verification
                  </h2>
                  <p className="text-xs text-muted mt-0.5">
                    Students must wait for Admin verification after submitting a 12-digit UTR. Verify against your UPI app before approving access.
                  </p>
                </div>
                <div className="relative w-full sm:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                  <input
                    type="text"
                    placeholder="Search buyer, email, UID, Customer UPI, or UTR..."
                    value={upiQuery}
                    onChange={(e) => setUpiQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              {!serviceRoleConfigured && (
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 flex items-start gap-2.5">
                  <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>
                    <strong>Note:</strong> <code className="font-mono">SUPABASE_SERVICE_ROLE_KEY</code> is not configured in server environment variables. Same-browser UTR verification works immediately, while cross-device student unlocks require adding <code className="font-mono">SUPABASE_SERVICE_ROLE_KEY</code> in Vercel / <code className="font-mono">.env.local</code>.
                  </span>
                </div>
              )}

              {/* Automatic Bank Verification Channels (0% Fee Engine) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-background border border-border rounded-2xl p-4 sm:p-5 text-xs">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-text uppercase tracking-wider">
                      1. Bank Email (Gmail IMAP)
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        autoVerifyStatus.gmailConfigured
                          ? 'bg-emerald-500/15 text-emerald-700'
                          : 'bg-amber-500/15 text-amber-700'
                      }`}
                    >
                      {autoVerifyStatus.gmailConfigured ? 'Active' : 'Needs Env'}
                    </span>
                  </div>
                  <p className="text-muted leading-relaxed">
                    {autoVerifyStatus.gmailConfigured
                      ? `Connected to ${autoVerifyStatus.gmailUserMasked || 'Gmail'} — reads official bank credit emails automatically.`
                      : 'Set BANK_GMAIL_USER & BANK_GMAIL_APP_PASSWORD in Vercel / .env.local for automatic bank email matching.'}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-text uppercase tracking-wider">
                      2. Android SMS Webhook
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        autoVerifyStatus.webhookConfigured
                          ? 'bg-emerald-500/15 text-emerald-700'
                          : 'bg-amber-500/15 text-amber-700'
                      }`}
                    >
                      {autoVerifyStatus.webhookConfigured ? 'Active' : 'Needs Secret'}
                    </span>
                  </div>
                  <p className="text-muted leading-relaxed">
                    Forward bank SMS/GPay alerts to{' '}
                    <code className="font-mono text-primary">/api/payments/bank-alert-webhook</code> using header{' '}
                    <code className="font-mono">x-bank-alert-secret</code> (<code className="font-mono">BANK_ALERT_SECRET</code>).
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-text uppercase tracking-wider">
                      3. ntfy 1-Tap Phone Approval
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        autoVerifyStatus.ntfyConfigured
                          ? 'bg-emerald-500/15 text-emerald-700'
                          : 'bg-amber-500/15 text-amber-700'
                      }`}
                    >
                      {autoVerifyStatus.ntfyConfigured ? 'Active' : 'Needs Topic'}
                    </span>
                  </div>
                  <p className="text-muted leading-relaxed">
                    {autoVerifyStatus.ntfyConfigured
                      ? `Topic (${autoVerifyStatus.ntfyTopicMasked}) active — sends SMS-style phone alerts with Approve & Decline buttons.`
                      : 'Set NTFY_TOPIC (e.g. virelith-upi-secret) in Vercel / .env.local and subscribe in the ntfy Android/iOS app.'}
                  </p>
                  {autoVerifyStatus.ntfyConfigured && (
                    <button
                      type="button"
                      disabled={testingNtfy}
                      onClick={() => void handleSendTestNtfy()}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary font-bold cursor-pointer disabled:opacity-50"
                    >
                      <span>{testingNtfy ? 'Sending...' : 'Send Test ntfy Alert'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* 3. Bank Statement CSV / Passbook Auto-Reconciler (Fallback when Bank skips SMS/Gmail) */}
              <div className="bg-background border border-border rounded-2xl p-4 sm:p-5 space-y-3 text-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-text uppercase tracking-wider">
                      4. Bank Statement / Passbook Auto-Reconciler (When Bank SMS / Gmail Missed)
                    </h3>
                    <p className="text-muted mt-0.5">
                      If your bank skipped sending an SMS or email for a &#8377;50 transfer, paste rows or upload CSV from your Bank / PhonePe / GPay history to auto-unlock every matching UTR at once.
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card hover:bg-black/5 text-text font-semibold cursor-pointer shrink-0">
                    <FileText className="h-3.5 w-3.5 text-primary" />
                    <span>Upload CSV / TXT</span>
                    <input
                      type="file"
                      accept=".csv,.txt,text/csv,text/plain"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          if (typeof reader.result === 'string') {
                            setStatementText(reader.result);
                          }
                        };
                        reader.readAsText(file);
                      }}
                    />
                  </label>
                </div>

                <textarea
                  rows={3}
                  value={statementText}
                  onChange={(e) => setStatementText(e.target.value)}
                  placeholder="Paste bank statement / PhonePe / GPay history lines containing 12-digit UTR & amount (e.g. UPI/CR/634519820417/student@okaxis, 50.00)"
                  className="w-full p-3 bg-card border border-border rounded-xl font-mono text-xs text-text focus:outline-none focus:border-primary"
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <label className="inline-flex items-center gap-2 text-muted cursor-pointer">
                    <input
                      type="checkbox"
                      checked={declineUnmatchedStmt}
                      onChange={(e) => setDeclineUnmatchedStmt(e.target.checked)}
                      className="rounded border-border"
                    />
                    <span>Also decline currently pending UTRs that do NOT appear in this statement</span>
                  </label>
                  <button
                    type="button"
                    disabled={!statementText.trim() || reconcilingStmt}
                    onClick={() => void handleReconcileStatement()}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <CheckCircle className="h-3.5 w-3.5" />
                    <span>{reconcilingStmt ? 'Reconciling...' : 'Auto-Match & Unlock Students'}</span>
                  </button>
                </div>
              </div>

              {filteredUpiPayments.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-border text-muted font-bold text-xs uppercase tracking-wider">
                        <th className="py-3 px-4">Buyer Name &amp; UID</th>
                        <th className="py-3 px-4">Email ID</th>
                        <th className="py-3 px-4">Course Bought</th>
                        <th className="py-3 px-4">Amount</th>
                        <th className="py-3 px-4">Customer UPI ID</th>
                        <th className="py-3 px-4">Submitted UTR</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {filteredUpiPayments.map((pay) => {
                        const buyerUser = users.find((u) => u.id === pay.userId || u.email === pay.userEmail);
                        const isBusy = verifyingPaymentId === pay.id;
                        return (
                          <tr key={pay.id} className="hover:bg-background/40 transition-colors">
                            <td className="py-3.5 px-4">
                              <p className="font-bold text-text">{pay.userName}</p>
                              <p className="text-[10px] font-mono text-muted">UID: {pay.userId}</p>
                            </td>
                            <td className="py-3.5 px-4 font-mono text-xs text-muted">{pay.userEmail}</td>
                            <td className="py-3.5 px-4 font-semibold text-text">{pay.courseTitle}</td>
                            <td className="py-3.5 px-4 font-bold text-emerald-600">
                              &#8377;{pay.amountInr}.00
                            </td>
                            <td className="py-3.5 px-4 font-mono text-xs text-text">
                              {pay.customerUpiId ? (
                                <span className="inline-block px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 font-semibold">
                                  {pay.customerUpiId}
                                </span>
                              ) : (
                                <span className="text-muted">Not captured</span>
                              )}
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="inline-block px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20 font-mono text-xs font-bold text-primary">
                                {pay.utrNumber}
                              </span>
                            </td>
                            <td className="py-3.5 px-4">
                              <span
                                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                  pay.status === 'verified'
                                    ? 'bg-emerald-500/15 text-emerald-700'
                                    : pay.status === 'rejected'
                                    ? 'bg-danger/15 text-danger'
                                    : 'bg-amber-500/15 text-amber-700'
                                }`}
                              >
                                {pay.status === 'verified'
                                  ? 'Verified'
                                  : pay.status === 'rejected'
                                  ? 'Rejected'
                                  : 'Pending'}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-muted">
                              {new Date(pay.paidAt).toLocaleString()}
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <div className="inline-flex items-center gap-1.5 justify-end flex-wrap">
                                {pay.status !== 'verified' && (
                                  <button
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() => void handleVerifyUpiPayment(pay, 'approve')}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
                                  >
                                    <CheckCircle className="h-3.5 w-3.5" />
                                    <span>{isBusy ? '...' : 'Approve'}</span>
                                  </button>
                                )}
                                {pay.status !== 'rejected' && (
                                  <button
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() => void handleVerifyUpiPayment(pay, 'reject')}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-danger/10 hover:bg-danger/20 text-danger text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
                                  >
                                    <X className="h-3.5 w-3.5" />
                                    <span>Reject</span>
                                  </button>
                                )}
                                {buyerUser && (
                                  <button
                                    onClick={() => setSelectedUser(buyerUser)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold transition-colors cursor-pointer"
                                  >
                                    <Eye className="h-3.5 w-3.5" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="py-14 text-center space-y-2 bg-background border border-border rounded-2xl">
                  <IndianRupee className="h-10 w-10 text-muted mx-auto opacity-60" />
                  <p className="text-sm font-bold text-text">No UPI payments submitted yet</p>
                  <p className="text-xs text-muted max-w-md mx-auto">
                    When a student unlocks the &#8377;50 Blockchain Technology course and submits their 12-digit UTR number, their name, email, and UTR will appear here automatically.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Tab 6: Certificates & Activity */}
          {activeTab === 'certificates' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="font-heading text-lg font-bold text-text">Issued Certificates &amp; Learning Activity</h2>
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                  <input
                    type="text"
                    placeholder="Search certificate ID or user..."
                    value={certQuery}
                    onChange={(e) => setCertQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              {filteredCertificates.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-border text-muted font-bold text-xs uppercase tracking-wider">
                        <th className="py-3 px-4">Certificate ID</th>
                        <th className="py-3 px-4">Student</th>
                        <th className="py-3 px-4">Course</th>
                        <th className="py-3 px-4">Issued Date</th>
                        <th className="py-3 px-4 text-right">Verify</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {filteredCertificates.map((cert) => (
                        <tr key={cert.id} className="hover:bg-background/40 transition-colors">
                          <td className="py-3.5 px-4 font-mono font-bold text-primary">{cert.certificate_id}</td>
                          <td className="py-3.5 px-4 text-text">{cert.userFullName} ({cert.userEmail})</td>
                          <td className="py-3.5 px-4 font-semibold text-text">{cert.courseTitle}</td>
                          <td className="py-3.5 px-4 text-muted text-xs">
                            {new Date(cert.issued_at).toLocaleDateString()}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <Link
                              href={`/certificates/${cert.certificate_id}`}
                              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                            >
                              <span>View</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="py-10 text-center text-muted">
                  No certificates have been issued yet.
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border">
                <div className="p-4 rounded-xl bg-background border border-border flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-muted uppercase">Lesson Completions Logged</p>
                    <p className="text-2xl font-extrabold text-text mt-1">
                      {lessonProgress.filter(lp => lp.completed).length}
                    </p>
                  </div>
                  <CheckCircle2 className="h-7 w-7 text-primary/60" />
                </div>
                <div className="p-4 rounded-xl bg-background border border-border flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-muted uppercase">Saved Student Bookmarks</p>
                    <p className="text-2xl font-extrabold text-text mt-1">{bookmarks.length}</p>
                  </div>
                  <Bookmark className="h-7 w-7 text-primary/60" />
                </div>
                <div className="p-4 rounded-xl bg-background border border-border flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-muted uppercase">UPI Payments (&#8377;50)</p>
                    <p className="text-2xl font-extrabold text-emerald-600 mt-1">{upiPayments.length}</p>
                  </div>
                  <IndianRupee className="h-7 w-7 text-emerald-500/60" />
                </div>
              </div>

              {upiPayments.length > 0 && (
                <div className="pt-4 border-t border-border space-y-3">
                  <h3 className="font-heading text-sm font-bold text-text uppercase tracking-wider">
                    Verified UPI Payments (UTR Ledger)
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-border text-muted font-bold uppercase tracking-wider">
                          <th className="py-2.5 px-3">Student</th>
                          <th className="py-2.5 px-3">Course</th>
                          <th className="py-2.5 px-3">Amount</th>
                          <th className="py-2.5 px-3">Customer UPI ID</th>
                          <th className="py-2.5 px-3">UTR Number</th>
                          <th className="py-2.5 px-3">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60">
                        {upiPayments.map((pay) => (
                          <tr key={pay.id}>
                            <td className="py-2.5 px-3 font-medium text-text">{pay.userName}</td>
                            <td className="py-2.5 px-3 text-text">{pay.courseTitle}</td>
                            <td className="py-2.5 px-3 font-bold text-emerald-600">&#8377;{pay.amountInr}</td>
                            <td className="py-2.5 px-3 font-mono text-text">{pay.customerUpiId || '—'}</td>
                            <td className="py-2.5 px-3 font-mono font-bold text-primary">{pay.utrNumber}</td>
                            <td className="py-2.5 px-3 text-muted">{new Date(pay.paidAt).toLocaleDateString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab 7: Real-Time Activity Feed */}
          {activeTab === 'activity' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="font-heading text-lg font-bold text-text flex items-center gap-2">
                    <Radio className="h-5 w-5 text-emerald-600" />
                    <span>Real-Time Platform Activity Feed</span>
                  </h2>
                  <p className="text-xs text-muted mt-0.5">
                    Streams student signups, logins, course enrollments, lesson completions, customer UPI payments, and certificates from Supabase.
                  </p>
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                  <input
                    type="text"
                    placeholder="Filter by name, email, UID, course..."
                    value={activityQuery}
                    onChange={(e) => setActivityQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'all', label: 'All Events' },
                  { key: 'signup', label: 'Signups' },
                  { key: 'login', label: 'Logins' },
                  { key: 'enroll', label: 'Enrollments' },
                  { key: 'lesson_complete', label: 'Module Progress' },
                  { key: 'payment_submit', label: 'UPI Submitted' },
                  { key: 'payment_verified', label: 'UPI Approved' },
                  { key: 'certificate_issued', label: 'Certificates' },
                ].map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={() => setActivityFilter(chip.key)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      activityFilter === chip.key
                        ? 'bg-primary text-white'
                        : 'bg-background border border-border text-muted hover:text-text'
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              {filteredActivityLogs.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-border text-muted font-bold text-xs uppercase tracking-wider">
                        <th className="py-3 px-4">Time</th>
                        <th className="py-3 px-4">Event</th>
                        <th className="py-3 px-4">Student</th>
                        <th className="py-3 px-4">Course / Lesson</th>
                        <th className="py-3 px-4">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {filteredActivityLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-background/40 transition-colors">
                          <td className="py-3 px-4 text-xs font-mono text-muted whitespace-nowrap">
                            {new Date(log.created_at).toLocaleString()}
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <span className="inline-flex px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-primary/10 text-primary">
                              {log.event_type.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-semibold text-text text-xs">{log.user_name || 'Student'}</p>
                            <p className="font-mono text-[11px] text-muted">{log.user_email || '—'}</p>
                            {log.user_id && (
                              <p className="font-mono text-[10px] text-muted/80">UID: {log.user_id}</p>
                            )}
                          </td>
                          <td className="py-3 px-4 text-xs text-text">
                            {log.course_title ? (
                              <div>
                                <span className="font-semibold">{log.course_title}</span>
                                {log.lesson_title && (
                                  <span className="block text-muted text-[11px]">{log.lesson_title}</span>
                                )}
                              </div>
                            ) : (
                              <span className="text-muted">—</span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-xs text-muted">{log.details || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="py-12 text-center space-y-2 border border-dashed border-border rounded-2xl bg-background/50">
                  <p className="text-sm font-semibold text-text">No real-time activity logs recorded yet.</p>
                  <p className="text-xs text-muted max-w-lg mx-auto">
                    Run <code className="font-mono text-primary">20261217000001_seed_courses_realtime_activity.sql</code> in Supabase SQL Editor and add <code className="font-mono text-primary">SUPABASE_SERVICE_ROLE_KEY</code> to stream signups, enrollments, and progress live here.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Tab 8: Admin-Only Security & Env Vault */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="font-heading text-lg font-bold text-text flex items-center gap-2">
                    <Lock className="h-5 w-5 text-primary" />
                    Admin-Only Security &amp; Environment Vault
                  </h2>
                  <p className="text-xs text-muted mt-1">
                    API keys and <code className="font-mono text-primary">.env*</code> files are isolated strictly on the server and blocked from public/student access. Only verified Admin sessions can view this vault status.
                  </p>
                </div>
                {envVault?.checkedAt && (
                  <span className="text-[11px] font-mono text-muted">
                    Checked: {new Date(envVault.checkedAt).toLocaleTimeString()}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 space-y-2">
                  <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1.5">
                    <Shield className="h-4 w-4" /> HTTP Env &amp; Source Blocker Active (404)
                  </p>
                  <p className="text-xs text-muted">
                    Blocked at Edge Proxy before routing:{' '}
                    <span className="font-mono text-text">
                      {(envVault?.protectedPaths || ['/.env*', '/.git/*', '/src/*', '/supabase/*']).join(', ')}
                    </span>
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 space-y-2">
                  <p className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
                    <Lock className="h-4 w-4" /> Strict Admin API Boundary (401)
                  </p>
                  <p className="text-xs text-muted">
                    <span className="font-mono text-text">/admin</span> &amp; <span className="font-mono text-text">/api/admin/*</span> require signed HttpOnly <span className="font-mono">virelith_admin_token</span> cookie or DB <span className="font-mono">role=&quot;admin&quot;</span>.
                  </p>
                </div>
              </div>

              {envVault && envVault.items.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-border text-muted font-bold uppercase tracking-wider">
                        <th className="py-3 px-4">Environment Variable</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Scope</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Masked Value</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {envVault.items.map((item) => (
                        <tr key={item.key} className="hover:bg-background/40 transition-colors">
                          <td className="py-3 px-4 font-mono font-bold text-text">{item.key}</td>
                          <td className="py-3 px-4 text-muted">{item.category}</td>
                          <td className="py-3 px-4">
                            <span
                              className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                item.scope === 'Server-Only Secret'
                                  ? 'bg-amber-500/15 text-amber-700 border border-amber-500/30'
                                  : 'bg-primary/10 text-primary'
                              }`}
                            >
                              {item.scope}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            {item.configured ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                                <CheckCircle className="h-3.5 w-3.5" /> Active
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-muted">
                                <Clock className="h-3.5 w-3.5" /> Optional / Unset
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 font-mono text-text">{item.maskedValue}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="py-10 text-center text-xs text-muted border border-dashed border-border rounded-xl">
                  Environment vault metadata requires a verified Admin session.
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      {/* User Detail Inspector Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-2xl w-full p-6 space-y-5 max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-border pb-4">
              <div>
                <h3 className="font-heading text-xl font-bold text-text">{selectedUser.full_name}</h3>
                <p className="text-xs font-mono text-muted">{selectedUser.email} • ID: {selectedUser.id}</p>
              </div>
              <button
                onClick={() => setSelectedUser(null)}
                className="p-1.5 rounded-lg hover:bg-black/5 text-muted hover:text-text"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 rounded-xl bg-background border border-border">
                <p className="text-[10px] uppercase font-bold text-muted">Role</p>
                <p className="text-sm font-bold text-primary uppercase mt-1">{selectedUser.role}</p>
              </div>
              <div className="p-3 rounded-xl bg-background border border-border">
                <p className="text-[10px] uppercase font-bold text-muted">Streak</p>
                <p className="text-sm font-bold text-text mt-1">{selectedUser.streak} days</p>
              </div>
              <div className="p-3 rounded-xl bg-background border border-border">
                <p className="text-[10px] uppercase font-bold text-muted">Points</p>
                <p className="text-sm font-bold text-text mt-1">{selectedUser.total_points} pts</p>
              </div>
              <div className="p-3 rounded-xl bg-background border border-border">
                <p className="text-[10px] uppercase font-bold text-muted">Level</p>
                <p className="text-sm font-bold text-text mt-1">Level {selectedUser.level}</p>
              </div>
            </div>

            <div className="space-y-2 text-xs bg-background border border-border p-4 rounded-xl">
              <p className="font-bold text-text uppercase tracking-wider">Profile Details</p>
              <p><span className="text-muted">Learning Goal:</span> {selectedUser.learning_goal || 'Not set'}</p>
              <p><span className="text-muted">Bio:</span> {selectedUser.bio || 'No bio provided'}</p>
              <p><span className="text-muted">GitHub:</span> {selectedUser.github || '—'}</p>
              <p><span className="text-muted">LinkedIn:</span> {selectedUser.linkedin || '—'}</p>
              <p><span className="text-muted">Website:</span> {selectedUser.website || '—'}</p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-text uppercase tracking-wider">UPI Course Purchases &amp; UTRs</p>
              {upiPayments.filter(p => p.userId === selectedUser.id || p.userEmail === selectedUser.email).length > 0 ? (
                <div className="space-y-2">
                  {upiPayments
                    .filter(p => p.userId === selectedUser.id || p.userEmail === selectedUser.email)
                    .map(p => (
                      <div
                        key={p.id}
                        className={`p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs ${
                          p.status === 'verified'
                            ? 'bg-emerald-500/10 border-emerald-500/25'
                            : p.status === 'rejected'
                            ? 'bg-danger/10 border-danger/25'
                            : 'bg-amber-500/10 border-amber-500/25'
                        }`}
                      >
                        <div>
                          <span className="font-bold text-text block">
                            {p.courseTitle} ({p.status.toUpperCase()})
                          </span>
                          <span className="text-[11px] text-muted block">
                            Amount &#8377;{p.amountInr} to {p.upiId}
                          </span>
                          {p.customerUpiId && (
                            <span className="text-[11px] font-mono text-emerald-700 block">
                              Customer UPI: {p.customerUpiId}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-primary bg-background px-2.5 py-1 rounded-lg border border-border">
                            UTR: {p.utrNumber}
                          </span>
                          {p.status !== 'verified' && (
                            <button
                              type="button"
                              onClick={() => void handleVerifyUpiPayment(p, 'approve')}
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer"
                            >
                              Approve
                            </button>
                          )}
                          {p.status !== 'rejected' && (
                            <button
                              type="button"
                              onClick={() => void handleVerifyUpiPayment(p, 'reject')}
                              className="px-2.5 py-1 rounded-lg bg-danger hover:bg-red-600 text-white font-bold cursor-pointer"
                            >
                              Reject
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-background border border-border">
                  <p className="text-xs text-muted">No paid UPI course purchases for this user.</p>
                  <button
                    type="button"
                    onClick={() => void handleGrantPaidCourseToUser(selectedUser, 'blockchain', 'Blockchain Technology')}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Grant Blockchain Access
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-text uppercase tracking-wider">Enrolled Courses</p>
              {enrollments.filter(e => e.user_id === selectedUser.id).length > 0 ? (
                <div className="space-y-2">
                  {enrollments
                    .filter(e => e.user_id === selectedUser.id)
                    .map(e => (
                      <div key={e.id} className="p-3 rounded-xl bg-background border border-border flex items-center justify-between text-xs">
                        <span className="font-bold text-text">{e.courseTitle}</span>
                        <span className="font-mono text-primary font-bold">{e.progress}%</span>
                      </div>
                    ))}
                </div>
              ) : (
                <p className="text-xs text-muted">No course enrollments for this user.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Confirm Reset Panel Data Modal */}
      {confirmClearOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="font-heading text-lg font-bold text-text">Reset All Admin Panel Data?</h3>
            <p className="text-sm text-muted">
              This will delete all cached user records, enrollments, lesson progress, bookmarks, and certificates from the admin panel while keeping your active admin session signed in.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setConfirmClearOpen(false)}
                className="px-4 py-2 rounded-xl border border-border text-xs font-bold text-muted hover:text-text cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => void handleClearAllAdminData()}
                className="px-4 py-2 rounded-xl bg-danger hover:bg-red-600 text-white text-xs font-bold cursor-pointer"
              >
                Delete All Panel Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
