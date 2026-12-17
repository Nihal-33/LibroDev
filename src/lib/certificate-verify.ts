import { logPlatformActivity } from './activity-logger';

export const PUBLIC_VERIFICATION_ORIGIN = 'https://virelith-edu.vercel.app';

const VERIFY_INTEGRITY_SALT = 'VIRELITH-INSTITUTE-CREDENTIAL-2026-SIG';

export interface SignedCertificatePayload {
  certId: string;
  studentName: string;
  courseName: string;
  issuedAt: string;
}

const PLACEHOLDER_STUDENT_NAMES = new Set([
  '',
  'active student',
  'student',
  'learner',
  'student account',
  'developer learner',
]);

export function isPlaceholderStudentName(name: string | null | undefined): boolean {
  return PLACEHOLDER_STUDENT_NAMES.has((name || '').trim().toLowerCase());
}

function formatNameFromEmail(email: string): string {
  const local = email.split('@')[0] || '';
  if (!local) return '';
  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function resolveBestStudentName(
  candidates: Array<string | null | undefined>,
  fallback = 'Student'
): string {
  for (const raw of candidates) {
    const trimmed = (raw || '').trim();
    if (!trimmed || isPlaceholderStudentName(trimmed)) continue;
    if (!trimmed.includes('@')) {
      return trimmed;
    }
  }
  for (const raw of candidates) {
    const trimmed = (raw || '').trim();
    if (trimmed.includes('@')) {
      const formatted = formatNameFromEmail(trimmed);
      if (formatted && !isPlaceholderStudentName(formatted)) {
        return formatted;
      }
    }
  }
  return fallback;
}

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(encoded: string): string {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((encoded.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

/**
 * Deterministic 64-bit split FNV-1a integrity signature so QR URLs remain compact,
 * self-verifiable across devices, and tamper-evident.
 */
function computeIntegrityTag(
  certId: string,
  studentName: string,
  courseName: string,
  issuedAt: string
): string {
  const raw = `${certId}|${studentName}|${courseName}|${issuedAt}|${VERIFY_INTEGRITY_SALT}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193) >>> 0;
    h2 ^= (ch + i * 31) & 0xff;
    h2 = Math.imul(h2, 0x85ebca6b) >>> 0;
  }
  return h1.toString(36).padStart(7, '0') + h2.toString(36).padStart(7, '0');
}

export function getVerificationOrigin(): string {
  if (typeof window !== 'undefined') {
    const origin = window.location.origin;
    if (!origin.includes('localhost') && !origin.includes('127.0.0.1')) {
      return origin;
    }
  }
  return PUBLIC_VERIFICATION_ORIGIN;
}

export function createCertificateToken({
  certId,
  studentName,
  courseName,
  issuedAt,
}: SignedCertificatePayload): string {
  const compact = JSON.stringify({
    s: studentName,
    c: courseName,
    d: issuedAt,
  });
  const encoded = toBase64Url(compact);
  const sig = computeIntegrityTag(certId, studentName, courseName, issuedAt);
  return `${encoded}.${sig}`;
}

export function buildCertificateVerifyUrl(
  payload: SignedCertificatePayload,
  originOverride?: string
): string {
  const origin = originOverride || getVerificationOrigin();
  const token = createCertificateToken(payload);
  return `${origin}/certificates/${encodeURIComponent(payload.certId)}?v=${encodeURIComponent(token)}`;
}

export function verifyCertificateToken(
  certId: string,
  token: string | null | undefined
): SignedCertificatePayload | null {
  if (!certId || !token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  try {
    const jsonStr = fromBase64Url(encoded);
    const parsed = JSON.parse(jsonStr) as { s?: string; c?: string; d?: string };
    if (!parsed.s || !parsed.c || !parsed.d) return null;

    const expectedSig = computeIntegrityTag(certId, parsed.s, parsed.c, parsed.d);
    if (sig !== expectedSig) return null;

    return {
      certId,
      studentName: parsed.s,
      courseName: parsed.c,
      issuedAt: parsed.d,
    };
  } catch {
    return null;
  }
}

export function saveLocalCertificateFallback(entry: {
  certificate_id: string;
  user_id: string;
  course_id: string;
  issued_at: string;
  student_name?: string;
  course_name?: string;
}): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem('mock_certificates');
    const list = raw ? (JSON.parse(raw) as Array<Record<string, unknown>>) : [];
    const exists = list.some((c) => c.certificate_id === entry.certificate_id);
    if (!exists) {
      list.push({
        id: `cert-${Date.now()}`,
        ...entry,
      });
      localStorage.setItem('mock_certificates', JSON.stringify(list));
    }
  } catch {
    // Ignore storage errors
  }
}

export function getLocalCertificateById(certId: string): {
  certificate_id: string;
  user_id: string;
  course_id: string;
  issued_at: string;
  student_name?: string;
  course_name?: string;
} | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem('mock_certificates');
    if (!raw) return null;
    const list = JSON.parse(raw) as Array<{
      certificate_id?: string;
      user_id?: string;
      course_id?: string;
      issued_at?: string;
      student_name?: string;
      course_name?: string;
    }>;
    const found = list.find((c) => c.certificate_id === certId);
    if (!found || !found.certificate_id || !found.issued_at) return null;
    return {
      certificate_id: found.certificate_id,
      user_id: found.user_id || '',
      course_id: found.course_id || '',
      issued_at: found.issued_at,
      student_name: found.student_name,
      course_name: found.course_name,
    };
  } catch {
    return null;
  }
}

export async function issueCertificateWithSignedPath(params: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any;
  userId: string;
  studentName: string;
  courseId: string;
  courseSlug: string;
  courseTitle: string;
}): Promise<string> {
  const { supabase, userId, studentName, courseId, courseSlug, courseTitle } = params;

  let resolvedStudentName = resolveBestStudentName([studentName], '');
  if (!resolvedStudentName) {
    try {
      const [{ data: dbUser }, sessionRes] = await Promise.all([
        supabase.from('users').select('full_name, email').eq('id', userId).maybeSingle(),
        supabase.auth.getSession(),
      ]);
      const sessionUser = sessionRes?.data?.session?.user;
      resolvedStudentName = resolveBestStudentName([
        dbUser?.full_name,
        sessionUser?.id === userId && typeof sessionUser?.user_metadata?.full_name === 'string'
          ? sessionUser.user_metadata.full_name
          : '',
        dbUser?.email,
        sessionUser?.id === userId ? sessionUser?.email : '',
      ]);
    } catch {
      resolvedStudentName = 'Student';
    }
  }

  // Resolve real UUID course row in DB when available
  let targetCourseId = courseId;
  try {
    const { data: dbCourse } = await supabase
      .from('courses')
      .select('id')
      .eq('slug', courseSlug)
      .maybeSingle();
    if (dbCourse?.id) {
      targetCourseId = dbCourse.id;
    }
  } catch {
    // Fallback to static courseId
  }

  // Check existing cert in DB
  try {
    const { data: existing } = await supabase
      .from('certificates')
      .select('certificate_id, issued_at')
      .eq('user_id', userId)
      .eq('course_id', targetCourseId)
      .maybeSingle();

      if (existing?.certificate_id) {
      const issuedDate = new Date(existing.issued_at || Date.now()).toLocaleDateString();
      const token = createCertificateToken({
        certId: existing.certificate_id,
        studentName: resolvedStudentName,
        courseName: courseTitle,
        issuedAt: issuedDate,
      });
      return `/certificates/${existing.certificate_id}?v=${encodeURIComponent(token)}`;
    }
  } catch {
    // Check local fallback next
  }

  // Check existing cert in local fallback
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem('mock_certificates');
      const list = raw ? (JSON.parse(raw) as Array<{ certificate_id?: string; user_id?: string; course_id?: string; issued_at?: string }>) : [];
      const localMatch = list.find(
        (c) =>
          c.user_id === userId &&
          (c.course_id === courseId || c.course_id === targetCourseId) &&
          c.certificate_id
      );
      if (localMatch?.certificate_id) {
        const issuedDate = new Date(localMatch.issued_at || Date.now()).toLocaleDateString();
        const token = createCertificateToken({
          certId: localMatch.certificate_id,
          studentName: resolvedStudentName,
          courseName: courseTitle,
          issuedAt: issuedDate,
        });
        return `/certificates/${localMatch.certificate_id}?v=${encodeURIComponent(token)}`;
      }
    } catch {
      // Ignore storage errors
    }
  }

  const randomSuffix = Math.floor(100000 + Math.random() * 900000);
  const newCertId = `CERT-${courseSlug.toUpperCase()}-${randomSuffix}`;
  const issuedIso = new Date().toISOString();
  const issuedDate = new Date(issuedIso).toLocaleDateString();

  // Attempt DB insert; also persist locally so Developer Admin / offline / RLS fallback always works
  try {
    await supabase.from('certificates').insert({
      certificate_id: newCertId,
      user_id: userId,
      course_id: targetCourseId,
      issued_at: issuedIso,
    });
    await logPlatformActivity(supabase, {
      userId,
      userName: resolvedStudentName,
      eventType: 'certificate_issued',
      courseId: targetCourseId,
      courseTitle,
      details: `Issued verified certificate ${newCertId} for ${courseTitle}`,
      metadata: { certificateId: newCertId },
    });
  } catch {
    // Fallback saved right below
  }

  saveLocalCertificateFallback({
    certificate_id: newCertId,
    user_id: userId,
    course_id: courseId,
    issued_at: issuedIso,
    student_name: resolvedStudentName,
    course_name: courseTitle,
  });

  const token = createCertificateToken({
    certId: newCertId,
    studentName: resolvedStudentName,
    courseName: courseTitle,
    issuedAt: issuedDate,
  });

  return `/certificates/${newCertId}?v=${encodeURIComponent(token)}`;
}
