import { NextRequest, NextResponse } from 'next/server';
import { resolvePublicOrigin, sendNtfyTestNotification } from '@/lib/ntfy-notifier';
import { ADMIN_COOKIE_NAME, verifySignedAdminToken } from '@/lib/server-admin-auth';

export async function POST(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const verified = await verifySignedAdminToken(token);
  if (!verified) {
    return NextResponse.json(
      { ok: false, error: 'Unauthorized' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const origin = resolvePublicOrigin(request.nextUrl.origin);
  const res = await sendNtfyTestNotification(origin);

  if (!res.ok) {
    return NextResponse.json(
      { ok: false, error: res.error || 'Could not send test notification' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  return NextResponse.json(
    { ok: true, message: 'Test ntfy SMS-style alert sent to your phone!' },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
