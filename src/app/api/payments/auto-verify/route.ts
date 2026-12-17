import { NextRequest, NextResponse } from 'next/server';
import {
  attemptAutomaticBankVerification,
  getAutoVerifyCapabilities,
  getRemoteRejectedRecord,
} from '@/lib/auto-payment-verifier';
import { validateUtrInput } from '@/lib/course-payments';
import { ADMIN_COOKIE_NAME, verifySignedAdminToken } from '@/lib/server-admin-auth';
import { createClient as createServerSupabase } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  let body: {
    userId?: string;
    userEmail?: string;
    userName?: string;
    courseSlug?: string;
    courseTitle?: string;
    orderRef?: string;
    utrNumber?: string;
  } = {};

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ verified: false, error: 'Invalid JSON body' }, { status: 400 });
  }

  const utrCheck = validateUtrInput(body.utrNumber || '');
  if (!utrCheck.ok) {
    return NextResponse.json(
      { verified: false, declined: true, error: utrCheck.error },
      { status: 400 }
    );
  }

  // Require verified Supabase user session or verified Admin cookie
  let resolvedUserId = '';
  try {
    const serverSupabase = await createServerSupabase();
    const {
      data: { user },
    } = await serverSupabase.auth.getUser();
    if (user?.id) {
      resolvedUserId = user.id;
    }
  } catch {
    // Checked below
  }

  if (!resolvedUserId) {
    const adminToken = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
    const verifiedAdmin = await verifySignedAdminToken(adminToken);
    if (verifiedAdmin && body.userId) {
      resolvedUserId = body.userId;
    }
  }

  if (!resolvedUserId) {
    return NextResponse.json(
      { verified: false, error: 'Authentication required' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  if (!body.courseSlug) {
    return NextResponse.json({ verified: false, error: 'Missing course' }, { status: 400 });
  }

  // 1. Check if Admin rejected/declined via ntfy action or Admin Panel
  const declinedRec = await getRemoteRejectedRecord(
    resolvedUserId,
    body.courseSlug,
    utrCheck.cleanUtr
  );
  if (declinedRec) {
    return NextResponse.json(
      {
        verified: false,
        declined: true,
        reason: `UTR (${utrCheck.cleanUtr}) was declined by Administrator. Please verify your payment and submit a valid UTR.`,
        serviceRoleSaved: false,
        record: declinedRec,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  }

  // 2. Check automatic bank feeds (Gmail IMAP, SMS Webhook, Statement Reconciler, or ntfy Approve action)
  const result = await attemptAutomaticBankVerification({
    userId: resolvedUserId,
    userEmail: body.userEmail || '',
    userName: body.userName || 'Student',
    courseSlug: body.courseSlug,
    courseTitle: body.courseTitle || '',
    orderRef: body.orderRef || '',
    utrNumber: utrCheck.cleanUtr,
  });

  if (result.verified && result.record) {
    return NextResponse.json(
      {
        verified: true,
        declined: false,
        autoVerifyConfigured: true,
        source: result.source || null,
        serviceRoleSaved: result.serviceRoleSaved,
        record: result.record,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const caps = getAutoVerifyCapabilities();
  const autoVerifyConfigured =
    caps.gmailConfigured || caps.webhookConfigured || caps.ntfyConfigured;

  return NextResponse.json(
    {
      verified: false,
      declined: false,
      autoVerifyConfigured,
      source: null,
      serviceRoleSaved: false,
      record: null,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
