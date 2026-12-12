import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  createPaymentApprovalSig,
  verifySignedAdminToken,
} from '@/lib/server-admin-auth';
import { parseStatementCredits } from '@/lib/bank-alert-parser';
import {
  getAdminSupabaseClient,
  grantVerifiedPaymentInDb,
  recordObservedBankCredit,
} from '@/lib/auto-payment-verifier';
import {
  CoursePaymentRecord,
  parsePaymentsFromGoalString,
} from '@/lib/course-payments';

export async function POST(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const verified = await verifySignedAdminToken(token);
  if (!verified) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  let body: {
    statementText?: string;
    pendingPayments?: CoursePaymentRecord[];
    declineUnmatched?: boolean;
  } = {};

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const statementText = body.statementText || '';
  if (!statementText.trim()) {
    return NextResponse.json(
      { error: 'Please paste or upload bank statement CSV / transaction text.' },
      { status: 400 }
    );
  }

  const parsedCredits = parseStatementCredits(statementText);
  if (parsedCredits.length === 0) {
    return NextResponse.json(
      {
        error:
          'No valid 12-digit UTR credit lines found. Ensure each line contains a 12-digit UTR and credit amount (e.g. 50.00).',
      },
      { status: 400 }
    );
  }

  const creditByUtr = new Map(parsedCredits.map((c) => [c.utrNumber, c]));
  const nowIso = new Date().toISOString();

  // Save observed bank credits to Supabase / server memory so future student checks match instantly too
  for (const credit of parsedCredits) {
    await recordObservedBankCredit({
      utrNumber: credit.utrNumber,
      amountInr: credit.amountInr,
      sender: 'Admin Bank Statement Import',
      source: 'sms_webhook',
      observedAt: nowIso,
      rawSnippet: credit.rawLine,
    });
  }

  // Collect all pending payments from both client list and remote Supabase profiles
  const candidateMap = new Map<string, CoursePaymentRecord>();
  for (const p of body.pendingPayments || []) {
    if (p.status === 'pending' && p.userId && p.utrNumber) {
      candidateMap.set(`${p.userId}:${p.courseSlug}`, p);
    }
  }

  const adminClient = getAdminSupabaseClient();
  if (adminClient) {
    try {
      const { data: profiles } = await adminClient
        .from('profiles')
        .select('user_id, learning_goal');
      if (Array.isArray(profiles)) {
        for (const prof of profiles) {
          const parsed = parsePaymentsFromGoalString(prof.learning_goal, {
            userId: prof.user_id,
            userEmail: '',
            userName: 'Student',
          });
          for (const item of parsed) {
            if (item.status === 'pending') {
              const key = `${item.userId}:${item.courseSlug}`;
              if (!candidateMap.has(key)) {
                candidateMap.set(key, item);
              }
            }
          }
        }
      }
    } catch {
      // Continue with provided pendingPayments
    }
  }

  const updatedRecords: CoursePaymentRecord[] = [];
  let approvedCount = 0;
  let declinedCount = 0;

  for (const pending of candidateMap.values()) {
    const matchedCredit = creditByUtr.get(pending.utrNumber);
    if (matchedCredit && matchedCredit.amountInr >= pending.amountInr) {
      const sig = await createPaymentApprovalSig({
        userId: pending.userId,
        courseSlug: pending.courseSlug,
        utrNumber: pending.utrNumber,
      });
      if (sig) {
        const verifiedRec: CoursePaymentRecord = {
          ...pending,
          status: 'verified',
          verificationSig: sig,
          paidAt: nowIso,
        };
        await grantVerifiedPaymentInDb(verifiedRec);
        updatedRecords.push(verifiedRec);
        approvedCount += 1;
      }
    } else if (body.declineUnmatched) {
      const declinedRec: CoursePaymentRecord = {
        ...pending,
        status: 'rejected',
        verificationSig: undefined,
        paidAt: nowIso,
      };
      await grantVerifiedPaymentInDb(declinedRec);
      updatedRecords.push(declinedRec);
      declinedCount += 1;
    }
  }

  return NextResponse.json(
    {
      ok: true,
      parsedCreditsCount: parsedCredits.length,
      approvedCount,
      declinedCount,
      updatedRecords,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
