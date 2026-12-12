import { NextRequest, NextResponse } from 'next/server';
import { parseBankCreditAlert } from '@/lib/bank-alert-parser';
import {
  getAdminSupabaseClient,
  grantVerifiedPaymentInDb,
  recordObservedBankCredit,
} from '@/lib/auto-payment-verifier';
import { parsePaymentsFromGoalString } from '@/lib/course-payments';
import { createPaymentApprovalSig } from '@/lib/server-admin-auth';

function constantTimeCompare(a: string, b: string): boolean {
  const len = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < len; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

/**
 * Webhook endpoint for Android SMS / UPI Push Notification Forwarders
 * (MacroDroid, Tasker, SMS Forwarder, or YouPI Android Observer APK).
 *
 * Authentication: header `x-bank-alert-secret` matching `BANK_ALERT_SECRET`.
 */
export async function POST(request: NextRequest) {
  const configuredSecret = process.env.BANK_ALERT_SECRET?.trim();
  if (!configuredSecret || configuredSecret.length < 16) {
    return NextResponse.json(
      { ok: false, error: 'BANK_ALERT_SECRET is not configured on the server' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const providedSecret =
    request.headers.get('x-bank-alert-secret') ||
    request.nextUrl.searchParams.get('secret') ||
    '';

  if (!providedSecret || !constantTimeCompare(providedSecret.trim(), configuredSecret)) {
    return NextResponse.json(
      { ok: false, error: 'Unauthorized webhook secret' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  let body: {
    from?: string;
    sender?: string;
    subject?: string;
    body?: string;
    text?: string;
    message?: string;
    receivedAt?: string;
  } = {};

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload' }, { status: 400 });
  }

  const rawBody = body.body || body.text || body.message || '';
  const sender = body.from || body.sender || 'Android SMS/UPI Alert';

  const parsed = parseBankCreditAlert({
    from: sender,
    subject: body.subject || '',
    body: rawBody,
    receivedAt: body.receivedAt,
  });

  if (!parsed || !parsed.utrNumber) {
    return NextResponse.json(
      {
        ok: true,
        ignored: true,
        reason: 'Message was not a recognized INR credit alert with a 12-digit UTR.',
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  }

  await recordObservedBankCredit({
    utrNumber: parsed.utrNumber,
    amountInr: parsed.amountInr,
    sender,
    source: 'sms_webhook',
    observedAt: parsed.observedAt,
    rawSnippet: parsed.rawSnippet,
  });

  // Auto-reconcile any already-submitted pending student UTR in Supabase
  let autoApprovedUserId: string | null = null;
  const adminClient = getAdminSupabaseClient();
  if (adminClient) {
    try {
      const { data: profiles } = await adminClient
        .from('profiles')
        .select('user_id, learning_goal');

      if (Array.isArray(profiles)) {
        for (const prof of profiles) {
          const tokens = parsePaymentsFromGoalString(prof.learning_goal, {
            userId: prof.user_id,
            userEmail: '',
            userName: 'Student',
          });
          const pendingMatch = tokens.find(
            (t) =>
              t.utrNumber === parsed.utrNumber &&
              t.status === 'pending' &&
              parsed.amountInr >= t.amountInr
          );
          if (pendingMatch) {
            const sig = await createPaymentApprovalSig({
              userId: pendingMatch.userId,
              courseSlug: pendingMatch.courseSlug,
              utrNumber: pendingMatch.utrNumber,
            });
            if (sig) {
              await grantVerifiedPaymentInDb({
                ...pendingMatch,
                status: 'verified',
                verificationSig: sig,
                paidAt: parsed.observedAt,
              });
              autoApprovedUserId = pendingMatch.userId;
              break;
            }
          }
        }
      }
    } catch {
      // Non-fatal: bank credit is already recorded for next student auto-verify poll
    }
  }

  return NextResponse.json(
    {
      ok: true,
      observed: {
        utrNumber: parsed.utrNumber,
        amountInr: parsed.amountInr,
        observedAt: parsed.observedAt,
      },
      autoApprovedUserId,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
