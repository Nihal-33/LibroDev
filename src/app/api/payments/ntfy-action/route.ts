import { NextRequest, NextResponse } from 'next/server';
import {
  createDeclinedPaymentRecord,
  grantVerifiedPaymentInDb,
  recordMemoryDecline,
  recordObservedBankCredit,
} from '@/lib/auto-payment-verifier';
import { CoursePaymentRecord, UPI_MERCHANT_VPA, getCoursePriceInr } from '@/lib/course-payments';
import { createPaymentApprovalSig, verifyNtfyActionSig } from '@/lib/server-admin-auth';

/**
 * Signed HTTP action endpoint triggered when Admin taps
 * "Approve & Unlock" or "Decline UTR" inside the ntfy phone notification.
 */
export async function POST(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const actionRaw = sp.get('action');
  const userId = sp.get('userId') || '';
  const courseSlug = sp.get('courseSlug') || '';
  const utrNumber = sp.get('utr') || '';
  const amountInr = Number(sp.get('amt') || getCoursePriceInr(courseSlug) || 50);
  const exp = Number(sp.get('exp') || 0);
  const sig = sp.get('sig') || '';
  const userName = sp.get('name') || 'Student';
  const userEmail = sp.get('email') || '';

  if (actionRaw !== 'approve' && actionRaw !== 'reject') {
    return NextResponse.json({ ok: false, error: 'Invalid action' }, { status: 400 });
  }

  const validSig = await verifyNtfyActionSig({
    action: actionRaw,
    userId,
    courseSlug,
    utrNumber,
    amountInr,
    exp,
    sig,
  });

  if (!validSig) {
    return NextResponse.json(
      { ok: false, error: 'Invalid or expired approval signature' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const nowIso = new Date().toISOString();
  const courseTitle =
    courseSlug === 'blockchain' ? 'Blockchain Technology' : courseSlug;

  if (actionRaw === 'approve') {
    const verificationSig = await createPaymentApprovalSig({
      userId,
      courseSlug,
      utrNumber,
    });

    if (!verificationSig) {
      return NextResponse.json(
        { ok: false, error: 'Server signing secret is not configured' },
        { status: 500 }
      );
    }

    await recordObservedBankCredit({
      utrNumber,
      amountInr,
      sender: 'Admin ntfy Phone Approval',
      source: 'sms_webhook',
      observedAt: nowIso,
      rawSnippet: `Approved via ntfy by Admin for ${userName} (${utrNumber})`,
      claimedByUserId: userId,
    });

    const verifiedRecord: CoursePaymentRecord = {
      id: `ntfy-approve-${Date.now()}`,
      orderRef: `VR-${courseSlug.toUpperCase().slice(0, 4)}-${amountInr}INR`,
      userId,
      userEmail,
      userName,
      courseSlug,
      courseTitle,
      amountInr,
      upiId: UPI_MERCHANT_VPA,
      utrNumber,
      status: 'verified',
      paidAt: nowIso,
      verificationSig,
    };

    await grantVerifiedPaymentInDb(verifiedRecord);

    return NextResponse.json(
      {
        ok: true,
        status: 'verified',
        message: `Approved UTR ${utrNumber} & unlocked ${courseTitle} for ${userName}.`,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const declined = await createDeclinedPaymentRecord({
    userId,
    userEmail,
    userName,
    courseSlug,
    courseTitle,
    orderRef: `VR-${courseSlug.toUpperCase().slice(0, 4)}-${amountInr}INR`,
    utrNumber,
  });
  recordMemoryDecline(declined.record);

  return NextResponse.json(
    {
      ok: true,
      status: 'rejected',
      message: `Declined UTR ${utrNumber} for ${userName}. Course remains locked.`,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
