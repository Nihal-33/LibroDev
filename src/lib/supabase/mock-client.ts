'use client';

import { coursesSummary as coursesData } from '../courses-summary';
import {
  ADMIN_FULL_NAME,
  ADMIN_USER_ID,
  clearAdminSession,
  purgeLegacyAdminData,
} from '../admin-auth';

type MockRecord = Record<string, unknown>;

interface MockSession {
  access_token: string;
  token_type?: string;
  expires_in?: number;
  user: {
    id: string;
    email: string;
    user_metadata: {
      full_name?: string;
      role?: string;
    };
  };
}

type AuthListener = (event: string, session: MockSession | null) => void;

// A local mock store using localStorage for state persistence when Supabase env is unconfigured
const isBrowser = typeof window !== 'undefined';

function getStorageItem<T>(key: string, defaultVal: T): T {
  if (!isBrowser) return defaultVal;
  const val = localStorage.getItem(key);
  try {
    return val ? (JSON.parse(val) as T) : defaultVal;
  } catch {
    return defaultVal;
  }
}

function setStorageItem<T>(key: string, val: T): void {
  if (!isBrowser) return;
  localStorage.setItem(key, JSON.stringify(val));
}

function calculateMockEnrollmentProgress(userId: string, lessonId: string): void {
  let matchedCourse = null;
  for (const course of coursesData) {
    for (const mod of course.modules) {
      if (mod.lessons.some((l) => l.id === lessonId)) {
        matchedCourse = course;
        break;
      }
    }
    if (matchedCourse) break;
  }

  if (!matchedCourse) return;

  let totalLessons = 0;
  matchedCourse.modules.forEach((m) => {
    totalLessons += m.lessons.length;
  });

  if (totalLessons === 0) return;

  const progressList = getStorageItem<MockRecord[]>('mock_lesson_progress', []);
  const completedList = progressList.filter((lp) => {
    return (
      lp.user_id === userId &&
      lp.completed === true &&
      matchedCourse.modules.some((m) => m.lessons.some((l) => l.id === lp.lesson_id))
    );
  });

  const completedCount = completedList.length;
  const progress = Math.round((completedCount / totalLessons) * 100);

  const enrollments = getStorageItem<MockRecord[]>('mock_enrollments', []);
  const idx = enrollments.findIndex(
    (e) =>
      e.user_id === userId &&
      (e.course_id === matchedCourse.id || e.course_id === matchedCourse.slug)
  );

  if (idx !== -1) {
    enrollments[idx].progress = progress;
    enrollments[idx].completed = progress === 100;
  } else {
    enrollments.push({
      user_id: userId,
      course_id: matchedCourse.id,
      progress,
      completed: progress === 100,
      enrolled_at: new Date().toISOString(),
    });
  }
  setStorageItem('mock_enrollments', enrollments);
}

// Initializing mock database tables in localStorage
const MOCK_DB = {
  users: () => getStorageItem<MockRecord[]>('mock_users', []),
  profiles: () => getStorageItem<MockRecord[]>('mock_profiles', []),
  enrollments: () => getStorageItem<MockRecord[]>('mock_enrollments', []),
  lesson_progress: () => getStorageItem<MockRecord[]>('mock_lesson_progress', []),
  bookmarks: () => getStorageItem<MockRecord[]>('mock_bookmarks', []),
  certificates: () => getStorageItem<MockRecord[]>('mock_certificates', []),
  session: () => getStorageItem<MockSession | null>('mock_session', null),
};

const authListeners: AuthListener[] = [];

const setMockDb = {
  users: (val: MockRecord[]) => setStorageItem('mock_users', val),
  profiles: (val: MockRecord[]) => setStorageItem('mock_profiles', val),
  session: (val: MockSession | null) => {
    setStorageItem('mock_session', val);
    authListeners.forEach((cb) => cb('SIGNED_IN', val));
  },
};

export const mockSupabase = {
  auth: {
    async getSession() {
      purgeLegacyAdminData();
      const sess = MOCK_DB.session();
      return { data: { session: sess }, error: null };
    },
    async getUser() {
      purgeLegacyAdminData();
      const sess = MOCK_DB.session();
      return { data: { user: sess?.user || null }, error: null };
    },
    onAuthStateChange(callback: AuthListener) {
      authListeners.push(callback);
      const sess = MOCK_DB.session();
      callback('INITIAL_SESSION', sess);
      return {
        data: {
          subscription: {
            unsubscribe() {
              const idx = authListeners.indexOf(callback);
              if (idx !== -1) authListeners.splice(idx, 1);
            },
          },
        },
      };
    },
    async signInWithPassword({ email, password }: { email: string; password: string }) {
      purgeLegacyAdminData();
      const cleanEmail = (email || '').trim().toLowerCase();
      const users = MOCK_DB.users();
      const matched = users.find(
        (u) => String(u.email || '').trim().toLowerCase() === cleanEmail && u.password === password
      );

      if (!matched) {
        return { data: { session: null, user: null }, error: { message: 'Invalid login credentials' } };
      }

      const session: MockSession = {
        access_token: 'mock-token',
        token_type: 'bearer',
        expires_in: 3600,
        user: {
          id: String(matched.id || ''),
          email: String(matched.email || ''),
          user_metadata: { full_name: String(matched.full_name || 'Student') },
        },
      };

      setMockDb.session(session);
      return { data: { session, user: session.user }, error: null };
    },
    async signUp({
      email,
      password,
      options,
    }: {
      email: string;
      password: string;
      options?: { data?: { full_name?: string }; emailRedirectTo?: string };
    }) {
      const cleanEmail = (email || '').trim().toLowerCase();
      const users = MOCK_DB.users();
      const exists = users.find((u) => String(u.email || '').trim().toLowerCase() === cleanEmail);
      if (exists) {
        return { data: { session: null, user: null }, error: { message: 'User already registered' } };
      }

      const newUser: MockRecord = {
        id: `user-${Date.now()}`,
        email: cleanEmail,
        password,
        full_name: options?.data?.full_name || 'Active Student',
        role: 'student',
        streak: 0,
        total_points: 0,
        level: 1,
        created_at: new Date().toISOString(),
      };

      users.push(newUser);
      setMockDb.users(users);

      const profiles = MOCK_DB.profiles();
      profiles.push({
        user_id: newUser.id,
        bio: 'Passionate student learning software engineering at Virelith Institute.',
        github: '',
        linkedin: '',
        website: '',
        learning_goal: 'Master Web Development',
      });
      setMockDb.profiles(profiles);

      const session: MockSession = {
        access_token: 'mock-token',
        token_type: 'bearer',
        expires_in: 3600,
        user: {
          id: String(newUser.id),
          email: cleanEmail,
          user_metadata: { full_name: String(newUser.full_name) },
        },
      };

      setMockDb.session(session);
      return { data: { session, user: session.user }, error: null };
    },
    async resend() {
      return { error: null };
    },
    async resetPasswordForEmail() {
      return { error: null };
    },
    async signOut() {
      setMockDb.session(null);
      await clearAdminSession();
      return { error: null };
    },
    async signInWithOAuth({
      provider,
      options,
    }: {
      provider: string;
      options?: { redirectTo?: string };
    }) {
      const session: MockSession = {
        access_token: 'mock-oauth-token',
        user: {
          id: `oauth-${provider}-${Date.now()}`,
          email: `oauth-user-${provider}@example.com`,
          user_metadata: { full_name: `${provider} user` },
        },
      };
      setMockDb.session(session);
      if (options?.redirectTo) {
        window.location.href = options.redirectTo;
      }
      return { error: null };
    },
  },

  from(table: string) {
    let list = getStorageItem<MockRecord[]>(`mock_${table}`, []);

    if (table === 'users') {
      purgeLegacyAdminData();
      list = getStorageItem<MockRecord[]>(`mock_${table}`, []);
      const hasAdmin = list.some((u) => u.id === ADMIN_USER_ID);
      if (!hasAdmin) {
        list.push({
          id: ADMIN_USER_ID,
          email: 'admin@virelith.internal',
          full_name: ADMIN_FULL_NAME,
          role: 'admin',
          streak: 0,
          total_points: 0,
          level: 1,
          created_at: new Date().toISOString(),
        });
      }
    }
    if (table === 'profiles') {
      purgeLegacyAdminData();
      list = getStorageItem<MockRecord[]>(`mock_${table}`, []);
      const hasAdmin = list.some((p) => p.user_id === ADMIN_USER_ID);
      if (!hasAdmin) {
        list.push({
          user_id: ADMIN_USER_ID,
          bio: 'Platform Administrator',
          github: '',
          linkedin: '',
          website: '',
          learning_goal: 'Manage & monitor Virelith courses and learners',
        });
      }
    }

    let isSingle = false;
    let isMaybeSingle = false;

    const query = {
      eq(col: string, val: unknown) {
        list = list.filter((item) => item[col] === val);
        return this;
      },
      order(_col: string, _opts?: { ascending?: boolean }) {
        void _col;
        void _opts;
        return this;
      },
      limit(n: number) {
        list = list.slice(0, n);
        return this;
      },
      select(_columns?: string) {
        void _columns;
        return this;
      },
      single() {
        isSingle = true;
        return this;
      },
      maybeSingle() {
        isMaybeSingle = true;
        return this;
      },
      insert(data: MockRecord | MockRecord[]) {
        const arr = getStorageItem<MockRecord[]>(`mock_${table}`, []);
        const toInsert = Array.isArray(data) ? data : [data];
        const newArr = [...arr, ...toInsert];
        setStorageItem(`mock_${table}`, newArr);
        list = toInsert;

        if (table === 'lesson_progress') {
          toInsert.forEach((item) => {
            calculateMockEnrollmentProgress(String(item.user_id || ''), String(item.lesson_id || ''));
          });
        }

        return this;
      },
      upsert(data: MockRecord | MockRecord[], _opts?: { onConflict?: string }) {
        void _opts;
        const arr = getStorageItem<MockRecord[]>(`mock_${table}`, []);
        const listToUpsert = Array.isArray(data) ? data : [data];

        const newArr = [...arr];
        listToUpsert.forEach((item) => {
          const idx = newArr.findIndex((x) => {
            if (table === 'profiles') {
              return x.user_id === item.user_id;
            } else if (table === 'enrollments') {
              return x.user_id === item.user_id && x.course_id === item.course_id;
            } else if (table === 'lesson_progress') {
              return x.user_id === item.user_id && x.lesson_id === item.lesson_id;
            }
            return false;
          });

          if (idx !== -1) {
            newArr[idx] = { ...newArr[idx], ...item };
          } else {
            newArr.push(item);
          }
        });
        setStorageItem(`mock_${table}`, newArr);
        list = listToUpsert;

        if (table === 'lesson_progress') {
          listToUpsert.forEach((item) => {
            calculateMockEnrollmentProgress(String(item.user_id || ''), String(item.lesson_id || ''));
          });
        }

        return this;
      },
      delete() {
        setStorageItem<MockRecord[]>(`mock_${table}`, []);
        list = [];
        return this;
      },
      then<TResult1 = unknown, TResult2 = never>(
        onfulfilled?: ((value: { data: MockRecord[] | MockRecord | null; error: { message: string } | null }) => TResult1 | PromiseLike<TResult1>) | null,
        onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
      ) {
        let result: { data: MockRecord[] | MockRecord | null; error: { message: string } | null } = {
          data: list,
          error: null,
        };
        if (isSingle) {
          if (list.length === 0) {
            result = { data: null, error: { message: 'No rows found' } };
          } else {
            result = { data: list[0], error: null };
          }
        } else if (isMaybeSingle) {
          result = { data: list[0] || null, error: null };
        }
        return Promise.resolve(result).then(onfulfilled, onrejected);
      },
    };
    return query;
  },
};
