export const ADMIN_USERNAME = 'developer@73019';
export const ADMIN_PASSWORD = '123@17019developer';
export const ADMIN_USER_ID = 'developer-admin-id';
export const ADMIN_FULL_NAME = 'Developer (Admin)';
export const ADMIN_SESSION_KEY = 'librodev_admin_session';
export const ADMIN_AUTH_EVENT = 'librodev-admin-auth-change';

export interface AdminSessionUser {
  id: string;
  email: string;
  user_metadata: {
    full_name: string;
    role: 'admin';
  };
}

export interface AdminSession {
  access_token: string;
  token_type: string;
  expires_in: number;
  user: AdminSessionUser;
}

const LEGACY_ADMIN_EMAIL = 'aman@gmail.com';
const LEGACY_ADMIN_ID = 'admin-user-id';

const isBrowser = typeof window !== 'undefined';

export function buildAdminSession(): AdminSession {
  return {
    access_token: 'librodev-developer-admin-token',
    token_type: 'bearer',
    expires_in: 86400,
    user: {
      id: ADMIN_USER_ID,
      email: ADMIN_USERNAME,
      user_metadata: {
        full_name: ADMIN_FULL_NAME,
        role: 'admin',
      },
    },
  };
}

export function getAdminSession(): AdminSession | null {
  if (!isBrowser) return null;
  try {
    const raw = localStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminSession;
    if (parsed?.user?.email === ADMIN_USERNAME) {
      return parsed;
    }
    localStorage.removeItem(ADMIN_SESSION_KEY);
    return null;
  } catch {
    return null;
  }
}

export function setAdminSession(): AdminSession {
  const session = buildAdminSession();
  if (isBrowser) {
    localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
    window.dispatchEvent(new Event(ADMIN_AUTH_EVENT));
  }
  return session;
}

export function clearAdminSession(): void {
  if (!isBrowser) return;
  localStorage.removeItem(ADMIN_SESSION_KEY);
  try {
    const mockSess = localStorage.getItem('mock_session');
    if (mockSess) {
      const parsed = JSON.parse(mockSess);
      if (parsed?.user?.email === ADMIN_USERNAME || parsed?.user?.email === LEGACY_ADMIN_EMAIL) {
        localStorage.removeItem('mock_session');
      }
    }
  } catch {
    localStorage.removeItem('mock_session');
  }
  window.dispatchEvent(new Event(ADMIN_AUTH_EVENT));
}

export function isDeveloperAdminCredentials(username: string, password: string): boolean {
  return username.trim() === ADMIN_USERNAME && password === ADMIN_PASSWORD;
}

export function purgeLegacyAdminData(): void {
  if (!isBrowser) return;
  try {
    const usersRaw = localStorage.getItem('mock_users');
    if (usersRaw) {
      const users = JSON.parse(usersRaw);
      if (Array.isArray(users)) {
        const cleaned = users.filter(
          (u: Record<string, unknown>) => u?.email !== LEGACY_ADMIN_EMAIL && u?.id !== LEGACY_ADMIN_ID
        );
        localStorage.setItem('mock_users', JSON.stringify(cleaned));
      }
    }

    const profilesRaw = localStorage.getItem('mock_profiles');
    if (profilesRaw) {
      const profiles = JSON.parse(profilesRaw);
      if (Array.isArray(profiles)) {
        const cleaned = profiles.filter((p: Record<string, unknown>) => p?.user_id !== LEGACY_ADMIN_ID);
        localStorage.setItem('mock_profiles', JSON.stringify(cleaned));
      }
    }

    const mockSessRaw = localStorage.getItem('mock_session');
    if (mockSessRaw) {
      const sess = JSON.parse(mockSessRaw);
      if (sess?.user?.email === LEGACY_ADMIN_EMAIL || sess?.user?.id === LEGACY_ADMIN_ID) {
        localStorage.removeItem('mock_session');
      }
    }
  } catch {
    // Ignore malformed localStorage entries
  }
}

export function clearAllAdminMockData(): void {
  if (!isBrowser) return;
  localStorage.setItem('mock_users', JSON.stringify([]));
  localStorage.setItem('mock_profiles', JSON.stringify([]));
  localStorage.setItem('mock_enrollments', JSON.stringify([]));
  localStorage.setItem('mock_lesson_progress', JSON.stringify([]));
  localStorage.setItem('mock_bookmarks', JSON.stringify([]));
  localStorage.setItem('mock_certificates', JSON.stringify([]));
  localStorage.removeItem('virelith_course_payments');
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const key = localStorage.key(i);
    if (key && key.startsWith('librodev_final_exams_')) {
      localStorage.removeItem(key);
    }
  }
}
