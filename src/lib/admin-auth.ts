export const ADMIN_USER_ID = 'developer-admin-id';
export const ADMIN_FULL_NAME = 'Developer (Admin)';
export const ADMIN_SESSION_KEY = 'librodev_admin_session';
export const ADMIN_AUTH_EVENT = 'virelith-admin-auth-change';

export interface AdminSessionUser {
  id: string;
  email: string;
  user_metadata: {
    full_name: string;
    role: 'admin';
  };
}

export interface AdminSession {
  user: AdminSessionUser;
}

const LEGACY_ADMIN_EMAIL = 'aman@gmail.com';
const LEGACY_ADMIN_ID = 'admin-user-id';

const isBrowser = typeof window !== 'undefined';

// Server-verified in-memory session only (never trusted from localStorage)
let verifiedAdminSession: AdminSession | null = null;
let inflightSessionCheck: Promise<AdminSession | null> | null = null;
let lastSessionCheckAt = 0;
let hasCheckedSession = false;

export function getAdminSession(): AdminSession | null {
  return verifiedAdminSession;
}

export function isAdminUser(
  user: { id?: string; user_metadata?: { role?: string } } | null | undefined
): boolean {
  return Boolean(user && (user.user_metadata?.role === 'admin' || user.id === ADMIN_USER_ID));
}

export async function fetchAdminSession(force = false): Promise<AdminSession | null> {
  if (!isBrowser) return null;
  if (!force && hasCheckedSession && Date.now() - lastSessionCheckAt < 30000) {
    return verifiedAdminSession;
  }
  if (inflightSessionCheck && !force) {
    return inflightSessionCheck;
  }

  inflightSessionCheck = (async () => {
    try {
      const res = await fetch('/api/admin/session', {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
      });
      if (!res.ok) {
        verifiedAdminSession = null;
        return null;
      }
      const data = (await res.json()) as {
        authenticated?: boolean;
        user?: AdminSessionUser | null;
      };
      if (data.authenticated && data.user && data.user.user_metadata?.role === 'admin') {
        verifiedAdminSession = { user: data.user };
      } else {
        verifiedAdminSession = null;
      }
      hasCheckedSession = true;
      lastSessionCheckAt = Date.now();
      return verifiedAdminSession;
    } catch {
      verifiedAdminSession = null;
      return null;
    } finally {
      inflightSessionCheck = null;
    }
  })();

  return inflightSessionCheck;
}

export async function loginAdminWithCredentials(
  username: string,
  password: string
): Promise<{ ok: true; session: AdminSession } | { ok: false; error: string }> {
  if (!isBrowser) return { ok: false, error: 'Client required' };
  try {
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = (await res.json()) as {
      authenticated?: boolean;
      user?: AdminSessionUser;
      error?: string;
    };
    if (!res.ok || !data.authenticated || !data.user) {
      return { ok: false, error: data.error || 'Invalid administrator credentials' };
    }
    verifiedAdminSession = { user: data.user };
    window.dispatchEvent(new Event(ADMIN_AUTH_EVENT));
    return { ok: true, session: verifiedAdminSession };
  } catch {
    return { ok: false, error: 'Unable to reach authentication service' };
  }
}

export async function clearAdminSession(): Promise<void> {
  verifiedAdminSession = null;
  if (!isBrowser) return;
  localStorage.removeItem(ADMIN_SESSION_KEY);
  try {
    await fetch('/api/admin/logout', {
      method: 'POST',
      credentials: 'same-origin',
    });
  } catch {
    // Ignore network failures during sign-out cleanup
  }
  try {
    const mockSess = localStorage.getItem('mock_session');
    if (mockSess) {
      const parsed = JSON.parse(mockSess);
      if (
        parsed?.user?.user_metadata?.role === 'admin' ||
        parsed?.user?.id === ADMIN_USER_ID ||
        parsed?.user?.email === LEGACY_ADMIN_EMAIL
      ) {
        localStorage.removeItem('mock_session');
      }
    }
  } catch {
    localStorage.removeItem('mock_session');
  }
  window.dispatchEvent(new Event(ADMIN_AUTH_EVENT));
}

export function purgeLegacyAdminData(): void {
  if (!isBrowser) return;
  try {
    // Remove legacy spoofable client-side admin storage key if present
    localStorage.removeItem(ADMIN_SESSION_KEY);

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
