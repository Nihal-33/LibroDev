import { NextRequest, NextResponse } from 'next/server';
import {
  attemptAutomaticBankVerification,
  createDeclinedPaymentRecord,
  getAutoVerifyCapabilities,
} from '@/lib/auto-payment-verifier';
import { validateUtrInput } from '@/lib/course-payments';
import { createClient as createServerSupabase } from '@/lib/supabase/server';

const AUTO_DECLINE_GRACE_MS = 24_000;

export async function POST(request: NextRequest) {
  let body: {
    userId?: string;
    userEmail?: string;
    userName?: string;
    courseSlug?: string;
    courseTitle?: string;
    orderRef?: string;
    utrNumber?: string;
    submittedAt?: string;
    finalAttempt?: boolean;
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

  let resolvedUserId = body.userId || '';
  try {
    const serverSupabase = await createServerSupabase();
    const {
      data: { user },
    } = await serverSupabase.auth.getUser();
    if (user?.id) {
      resolvedUserId = user.id;
    }
  } catch {
    // Allow fallback userId when session is managed client-side
  }

  if (!resolvedUserId || !body.courseSlug) {
    return NextResponse.json({ verified: false, error: 'Missing user or course' }, { status: 400 });
  }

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
  const autoVerifyConfigured = caps.gmailConfigured || caps.webhookConfigured;

  // When automatic bank feed is configured and UTR still isn't matched after grace window, decline automatically
  if (autoVerifyConfigured) {
    const submittedMs = body.submittedAt ? new Date(body.submittedAt).getTime() : NaN;
    const elapsedMs = Number.isFinite(submittedMs) ? Date.now() - submittedMs : 0;

    if (body.finalAttempt || elapsedMs >= AUTO_DECLINE_GRACE_MS) {
      const declined = await createDeclinedPaymentRecord({
        userId: resolvedUserId,
        userEmail: body.userEmail || '',
        userName: body.userName || 'Student',
        courseSlug: body.courseSlug,
        courseTitle: body.courseTitle || '',
        orderRef: body.orderRef || '',
        utrNumber: utrCheck.cleanUtr,
      });

      return NextResponse.json(
        {
          verified: false,
          declined: true,
          autoVerifyConfigured: true,
          reason: `Wrong or unmatched UTR (${utrCheck.cleanUtr}). No matching bank credit was found — course access declined.`,
          serviceRoleSaved: declined.serviceRoleSaved,
          record: declined.record,
        },
        { headers: { 'Cache-Control': 'no-store' } }
      );
    }
  }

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
