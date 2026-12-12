export const ADMIN_COOKIE_NAME = 'virelith_admin_token';
export const ADMIN_USER_ID = 'developer-admin-id';
export const ADMIN_FULL_NAME = 'Developer (Admin)';

const ADMIN_TOKEN_TTL_SECONDS = 60 * 60 * 12; // 12 hours

export interface VerifiedAdminPayload {
  sub: string;
  email: string;
  fullName: string;
  role: 'admin';
  iat: number;
  exp: number;
}

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function constantTimeEqual(a: string, b: string): boolean {
  const aBytes = encoder.encode(a);
  const bBytes = encoder.encode(b);
  const len = Math.max(aBytes.length, bBytes.length);
  let diff = aBytes.length ^ bBytes.length;
  for (let i = 0; i < len; i++) {
    diff |= (aBytes[i] || 0) ^ (bBytes[i] || 0);
  }
  return diff === 0;
}

function getSigningSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 16) return null;
  return secret;
}

async function importHmacKey(secret: string, usage: 'sign' | 'verify'): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    [usage]
  );
}

export function getConfiguredAdminUsername(): string | null {
  const username = process.env.ADMIN_USERNAME;
  return username ? username.trim() : null;
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const expectedUser = getConfiguredAdminUsername();
  const expectedPass = process.env.ADMIN_PASSWORD;
  if (!expectedUser || !expectedPass) {
    return false;
  }
  const userMatch = constantTimeEqual(username.trim(), expectedUser);
  const passMatch = constantTimeEqual(password, expectedPass);
  return userMatch && passMatch;
}

export async function createSignedAdminToken(email: string): Promise<string | null> {
  const secret = getSigningSecret();
  if (!secret) return null;

  const nowSec = Math.floor(Date.now() / 1000);
  const payload: VerifiedAdminPayload = {
    sub: ADMIN_USER_ID,
    email,
    fullName: ADMIN_FULL_NAME,
    role: 'admin',
    iat: nowSec,
    exp: nowSec + ADMIN_TOKEN_TTL_SECONDS,
  };

  const encodedPayload = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const key = await importHmacKey(secret, 'sign');
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(encodedPayload));
  const encodedSig = toBase64Url(new Uint8Array(signature));
  return `${encodedPayload}.${encodedSig}`;
}

export async function verifySignedAdminToken(
  token: string | undefined | null
): Promise<VerifiedAdminPayload | null> {
  if (!token || typeof token !== 'string') return null;
  const secret = getSigningSecret();
  if (!secret) return null;

  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encodedPayload, encodedSig] = parts;
  if (!encodedPayload || !encodedSig) return null;

  try {
    const key = await importHmacKey(secret, 'verify');
    const sigBytes = fromBase64Url(encodedSig);
    const sigBuffer = sigBytes.buffer.slice(
      sigBytes.byteOffset,
      sigBytes.byteOffset + sigBytes.byteLength
    ) as ArrayBuffer;
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      sigBuffer,
      encoder.encode(encodedPayload)
    );
    if (!valid) return null;

    const payloadJson = decoder.decode(fromBase64Url(encodedPayload));
    const parsed = JSON.parse(payloadJson) as VerifiedAdminPayload;
    const nowSec = Math.floor(Date.now() / 1000);

    if (
      parsed?.role !== 'admin' ||
      typeof parsed.exp !== 'number' ||
      parsed.exp <= nowSec ||
      !parsed.email
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function getAdminCookieOptions() {
  return {
    name: ADMIN_COOKIE_NAME,
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: ADMIN_TOKEN_TTL_SECONDS,
  };
}

// Simple per-instance rate limiting against brute-force attempts
const MAX_LOGIN_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;
const attemptMap = new Map<string, { count: number; resetAt: number }>();

export function checkAdminRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = attemptMap.get(ip);
  if (!entry || entry.resetAt <= now) {
    return { allowed: true, retryAfterSec: 0 };
  }
  if (entry.count >= MAX_LOGIN_ATTEMPTS) {
    return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { allowed: true, retryAfterSec: 0 };
}

export function recordAdminLoginFailure(ip: string): void {
  const now = Date.now();
  const entry = attemptMap.get(ip);
  if (!entry || entry.resetAt <= now) {
    attemptMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.count += 1;
    attemptMap.set(ip, entry);
  }
}

export function clearAdminLoginFailures(ip: string): void {
  attemptMap.delete(ip);
}

export async function createPaymentApprovalSig(params: {
  userId: string;
  courseSlug: string;
  utrNumber: string;
}): Promise<string | null> {
  const secret = getSigningSecret();
  if (!secret) return null;

  const message = `virelith-pay:${params.userId}:${params.courseSlug}:${params.utrNumber.trim()}`;
  const key = await importHmacKey(secret, 'sign');
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
  return toBase64Url(new Uint8Array(sig)).slice(0, 32);
}

export async function verifyPaymentApprovalSig(params: {
  userId: string;
  courseSlug: string;
  utrNumber: string;
  sig?: string | null;
}): Promise<boolean> {
  if (!params.sig || typeof params.sig !== 'string') return false;
  const expected = await createPaymentApprovalSig({
    userId: params.userId,
    courseSlug: params.courseSlug,
    utrNumber: params.utrNumber,
  });
  if (!expected) return false;
  return constantTimeEqual(expected, params.sig.trim());
}

export async function createNtfyActionSig(params: {
  action: 'approve' | 'reject';
  userId: string;
  courseSlug: string;
  utrNumber: string;
  amountInr: number;
  exp: number;
}): Promise<string | null> {
  const secret = getSigningSecret();
  if (!secret) return null;

  const message = `virelith-ntfy:${params.action}:${params.userId}:${params.courseSlug}:${params.utrNumber.trim()}:${params.amountInr}:${params.exp}`;
  const key = await importHmacKey(secret, 'sign');
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
  return toBase64Url(new Uint8Array(sig)).slice(0, 32);
}

export async function verifyNtfyActionSig(params: {
  action: 'approve' | 'reject';
  userId: string;
  courseSlug: string;
  utrNumber: string;
  amountInr: number;
  exp: number;
  sig?: string | null;
}): Promise<boolean> {
  if (!params.sig || typeof params.sig !== 'string') return false;
  const nowSec = Math.floor(Date.now() / 1000);
  if (!Number.isFinite(params.exp) || params.exp <= nowSec) return false;

  const expected = await createNtfyActionSig({
    action: params.action,
    userId: params.userId,
    courseSlug: params.courseSlug,
    utrNumber: params.utrNumber,
    amountInr: params.amountInr,
    exp: params.exp,
  });
  if (!expected) return false;
  return constantTimeEqual(expected, params.sig.trim());
}
