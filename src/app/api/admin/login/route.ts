import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_USER_ID,
  checkAdminRateLimit,
  clearAdminLoginFailures,
  createSignedAdminToken,
  getAdminCookieOptions,
  recordAdminLoginFailure,
  verifyAdminCredentials,
} from '@/lib/server-admin-auth';

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rate = checkAdminRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: `Too many failed attempts. Try again in ${rate.retryAfterSec}s.` },
      {
        status: 429,
        headers: {
          'Retry-After': String(rate.retryAfterSec),
          'Cache-Control': 'no-store',
        },
      }
    );
  }

  let body: { username?: unknown; password?: unknown } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const username = typeof body.username === 'string' ? body.username : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!username || !password || !verifyAdminCredentials(username, password)) {
    recordAdminLoginFailure(ip);
    return NextResponse.json(
      { error: 'Invalid administrator credentials' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const token = await createSignedAdminToken(username.trim());
  if (!token) {
    return NextResponse.json(
      { error: 'Server admin session secret is not configured' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  clearAdminLoginFailures(ip);

  const response = NextResponse.json(
    {
      authenticated: true,
      user: {
        id: ADMIN_USER_ID,
        email: username.trim(),
        user_metadata: {
          full_name: 'Developer (Admin)',
          role: 'admin',
        },
      },
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );

  const cookieOpts = getAdminCookieOptions();
  response.cookies.set(cookieOpts.name, token, {
    httpOnly: cookieOpts.httpOnly,
    sameSite: cookieOpts.sameSite,
    secure: cookieOpts.secure,
    path: cookieOpts.path,
    maxAge: cookieOpts.maxAge,
  });

  return response;
}
