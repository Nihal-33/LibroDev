import { NextRequest, NextResponse } from 'next/server';
import {
  attemptAutomaticBankVerification,
  getAutoVerifyCapabilities,
} from '@/lib/auto-payment-verifier';
import { validateUtrInput } from '@/lib/course-payments';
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

  // Keep course safely LOCKED (`pending`) when no SMS/Gmail bank alert has arrived yet.
  // We do NOT auto-reject genuine-format 12-digit UTRs after 24s because Indian banks
  // sometimes suppress or delay SMS/email/UPI push alerts for Rs.50 transfers; Admin
  // Bank Statement Reconciliation or manual review can verify or reject them safely.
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
