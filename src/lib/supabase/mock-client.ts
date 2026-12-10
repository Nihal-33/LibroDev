'use client';

import { coursesData } from '../courses-data';
import {
  ADMIN_FULL_NAME,
  ADMIN_USER_ID,
  ADMIN_USERNAME,
  buildAdminSession,
  clearAdminSession,
  isDeveloperAdminCredentials,
  purgeLegacyAdminData,
} from '../admin-auth';

// A local mock store using localStorage for state persistence
const isBrowser = typeof window !== 'undefined';

function getStorageItem(key: string, defaultVal: any) {
  if (!isBrowser) return defaultVal;
  const val = localStorage.getItem(key);
  try {
    return val ? JSON.parse(val) : defaultVal;
  } catch {
    return defaultVal;
  }
}

function setStorageItem(key: string, val: any) {
  if (!isBrowser) return;
  localStorage.setItem(key, JSON.stringify(val));
}

function calculateMockEnrollmentProgress(userId: string, lessonId: string) {
  let matchedCourse = null;
  for (const course of coursesData) {
    for (const mod of course.modules) {
      if (mod.lessons.some(l => l.id === lessonId)) {
        matchedCourse = course;
        break;
      }
    }
    if (matchedCourse) break;
  }

  if (!matchedCourse) return;

  let totalLessons = 0;
  matchedCourse.modules.forEach(m => {
    totalLessons += m.lessons.length;
  });

  if (totalLessons === 0) return;

  const progressList = getStorageItem('mock_lesson_progress', []);
  const completedList = progressList.filter((lp: any) => {
    return lp.user_id === userId && lp.completed && matchedCourse.modules.some(m => m.lessons.some(l => l.id === lp.lesson_id));
  });

  const completedCount = completedList.length;
  const progress = Math.round((completedCount / totalLessons) * 100);

  const enrollments = getStorageItem('mock_enrollments', []);
  const idx = enrollments.findIndex((e: any) => e.user_id === userId && (e.course_id === matchedCourse.id || e.course_id === matchedCourse.slug));
  
  if (idx !== -1) {
    enrollments[idx].progress = progress;
    enrollments[idx].completed = progress === 100;
  } else {
    enrollments.push({
      user_id: userId,
      course_id: matchedCourse.id,
      progress,
      completed: progress === 100,
      enrolled_at: new Date().toISOString()
    });
  }
  setStorageItem('mock_enrollments', enrollments);
}

// Initializing mock database tables in localStorage
const MOCK_DB = {
  users: () => getStorageItem('mock_users', []),
  profiles: () => getStorageItem('mock_profiles', []),
  enrollments: () => getStorageItem('mock_enrollments', []),
  lesson_progress: () => getStorageItem('mock_lesson_progress', []),
  bookmarks: () => getStorageItem('mock_bookmarks', []),
  certificates: () => getStorageItem('mock_certificates', []),
  session: () => getStorageItem('mock_session', null),
};

const setMockDb = {
  users: (val: any) => setStorageItem('mock_users', val),
  profiles: (val: any) => setStorageItem('mock_profiles', val),
  enrollments: (val: any) => setStorageItem('mock_enrollments', val),
  lesson_progress: (val: any) => setStorageItem('mock_lesson_progress', val),
  bookmarks: (val: any) => setStorageItem('mock_bookmarks', val),
  certificates: (val: any) => setStorageItem('mock_certificates', val),
  session: (val: any) => {
    setStorageItem('mock_session', val);
    // Notify listeners
    authListeners.forEach(cb => cb('SIGNED_IN', val));
  },
};

const authListeners: any[] = [];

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
    onAuthStateChange(callback: any) {
      authListeners.push(callback);
      const sess = MOCK_DB.session();
      // Trigger initial callback
      callback('INITIAL_SESSION', sess);
      return {
        data: {
          subscription: {
            unsubscribe() {
              const idx = authListeners.indexOf(callback);
              if (idx !== -1) authListeners.splice(idx, 1);
            }
          }
        }
      };
    },
    async signInWithPassword({ email, password }: any) {
      purgeLegacyAdminData();
      if (isDeveloperAdminCredentials(email || '', password || '')) {
        const session = buildAdminSession();
        setMockDb.session(session);
        return { data: { session, user: session.user }, error: null };
      }

      const users = MOCK_DB.users();
      const matched = users.find((u: any) => u.email === email && u.password === password);
      
      if (!matched) {
        return { data: { session: null, user: null }, error: { message: 'Invalid email or password' } };
      }

      const session = {
        access_token: 'mock-token',
        token_type: 'bearer',
        expires_in: 3600,
        user: {
          id: matched.id,
          email: matched.email,
          user_metadata: { full_name: matched.full_name }
        }
      };

      setMockDb.session(session);
      return { data: { session, user: session.user }, error: null };
    },
    async signUp({ email, password, options }: any) {
      const users = MOCK_DB.users();
      const exists = users.find((u: any) => u.email === email);
      if (exists) {
        return { data: { session: null, user: null }, error: { message: 'User already exists' } };
      }

      const newUser = {
        id: `user-${Date.now()}`,
        email,
        password,
        full_name: options?.data?.full_name || 'Active Student',
        streak: 0,
        total_points: 0,
        level: 1
      };

      users.push(newUser);
      setMockDb.users(users);

      // Create profile record
      const profiles = MOCK_DB.profiles();
      profiles.push({
        user_id: newUser.id,
        bio: 'Passionate student learning software engineering at Virelith Institute.',
        github: '',
        linkedin: '',
        website: '',
        learning_goal: 'Master Web Development'
      });
      setMockDb.profiles(profiles);

      const session = {
        access_token: 'mock-token',
        token_type: 'bearer',
        expires_in: 3600,
        user: {
          id: newUser.id,
          email: newUser.email,
          user_metadata: { full_name: newUser.full_name }
        }
      };

      // Automatically sign in
      setMockDb.session(session);
      return { data: { session, user: session.user }, error: null };
    },
    async signOut() {
      setMockDb.session(null);
      clearAdminSession();
      return { error: null };
    },
    async signInWithOAuth({ provider, options }: any) {
      const session = {
        access_token: 'mock-oauth-token',
        user: {
          id: `oauth-${provider}-${Date.now()}`,
          email: `oauth-user-${provider}@example.com`,
          user_metadata: { full_name: `${provider} user` }
        }
      };
      setMockDb.session(session);
      if (options?.redirectTo) {
        window.location.href = options.redirectTo;
      }
      return { error: null };
    }
  },

  from(table: string) {
    let list = getStorageItem(`mock_${table}`, []);
    
    if (table === 'users') {
      purgeLegacyAdminData();
      list = getStorageItem(`mock_${table}`, []);
      const hasAdmin = list.some((u: any) => u.id === ADMIN_USER_ID || u.email === ADMIN_USERNAME);
      if (!hasAdmin) {
        list.push({
          id: ADMIN_USER_ID,
          email: ADMIN_USERNAME,
          full_name: ADMIN_FULL_NAME,
          role: 'admin',
          streak: 0,
          total_points: 0,
          level: 1,
          created_at: new Date().toISOString()
        });
      }
    }
    if (table === 'profiles') {
      purgeLegacyAdminData();
      list = getStorageItem(`mock_${table}`, []);
      const hasAdmin = list.some((p: any) => p.user_id === ADMIN_USER_ID);
      if (!hasAdmin) {
        list.push({
          user_id: ADMIN_USER_ID,
          bio: 'Platform Administrator',
          github: '',
          linkedin: '',
          website: '',
          learning_goal: 'Manage & monitor Virelith courses and learners'
        });
      }
    }

    let isSingle = false;
    let isMaybeSingle = false;
    
    // Create query helper matching Supabase's Thenable query builder
    const query = {
      eq(col: string, val: any) {
        list = list.filter((item: any) => item[col] === val);
        return this;
      },
      order(col: string, opts?: any) {
        return this;
      },
      limit(n: number) {
        list = list.slice(0, n);
        return this;
      },
      select(columns?: string) {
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
      insert(data: any) {
        const arr = getStorageItem(`mock_${table}`, []);
        const toInsert = Array.isArray(data) ? data : [data];
        const newArr = [...arr, ...toInsert];
        setStorageItem(`mock_${table}`, newArr);
        list = toInsert;

        if (table === 'lesson_progress') {
          toInsert.forEach(item => {
            calculateMockEnrollmentProgress(item.user_id, item.lesson_id);
          });
        }

        return this;
      },
      upsert(data: any) {
        const arr = getStorageItem(`mock_${table}`, []);
        const listToUpsert = Array.isArray(data) ? data : [data];
        
        let newArr = [...arr];
        listToUpsert.forEach(item => {
          const idx = newArr.findIndex(x => {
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
          listToUpsert.forEach(item => {
            calculateMockEnrollmentProgress(item.user_id, item.lesson_id);
          });
        }

        return this;
      },
      delete() {
        setStorageItem(`mock_${table}`, []);
        list = [];
        return this;
      },
      // JS thenable protocol that returns a promise when awaited
      then(onfulfilled?: (value: any) => any, onrejected?: (reason: any) => any) {
        let result: any = { data: list, error: null };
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
      }
    };
    return query;
  }
};
