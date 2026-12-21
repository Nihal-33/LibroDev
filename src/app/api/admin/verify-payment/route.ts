import { NextRequest, NextResponse } from 'next/server';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import {
  ADMIN_COOKIE_NAME,
  createPaymentApprovalSig,
  verifySignedAdminToken,
} from '@/lib/server-admin-auth';
import {
  UPI_MERCHANT_VPA,
  getCoursePriceInr,
  parsePaymentsFromGoalString,
  serializePaymentToken,
  stripPaymentMetaFromGoal,
} from '@/lib/course-payments';
import { logPlatformActivity } from '@/lib/activity-logger';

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
    action?: 'approve' | 'reject';
    userId?: string;
    userEmail?: string;
    userName?: string;
    courseSlug?: string;
    courseTitle?: string;
    amountInr?: number;
    utrNumber?: string;
    customerUpiId?: string;
  } = {};

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const {
    action = 'approve',
    userId,
    userEmail = '',
    userName = 'Student',
    courseSlug,
    courseTitle = '',
    amountInr,
    utrNumber,
    customerUpiId = '',
  } = body;

  if (!userId || !courseSlug || !utrNumber || !/^\d{12}$/.test(utrNumber.trim())) {
    return NextResponse.json(
      { error: 'Missing or invalid payment verification parameters' },
      { status: 400 }
    );
  }

  const cleanUtr = utrNumber.trim();
  const resolvedAmount = Number(amountInr || getCoursePriceInr(courseSlug) || 50);
  const nowIso = new Date().toISOString();

  const verificationSig =
    action === 'approve'
      ? await createPaymentApprovalSig({ userId, courseSlug, utrNumber: cleanUtr })
      : null;

  if (action === 'approve' && !verificationSig) {
    return NextResponse.json(
      { error: 'Server signing secret is not configured' },
      { status: 500 }
    );
  }

  const updatedRecord = {
    id: `pay-${action}-${Date.now()}`,
    orderRef: `VR-${courseSlug.toUpperCase().slice(0, 4)}-${resolvedAmount}INR`,
    userId,
    userEmail,
    userName,
    courseSlug,
    courseTitle: courseTitle || (courseSlug === 'blockchain' ? 'Blockchain Technology' : courseSlug),
    amountInr: resolvedAmount,
    upiId: UPI_MERCHANT_VPA,
    customerUpiId: customerUpiId.trim() || undefined,
    utrNumber: cleanUtr,
    status: (action === 'approve' ? 'verified' : 'rejected') as 'verified' | 'rejected',
    paidAt: nowIso,
    verificationSig: verificationSig || undefined,
  };

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey || serviceRoleKey.includes('placeholder')) {
    return NextResponse.json(
      {
        ok: true,
        serviceRoleConfigured: false,
        record: updatedRecord,
        verificationSig: verificationSig || undefined,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  }

  try {
    const adminClient = createSupabaseClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const { data: prof } = await adminClient
      .from('profiles')
      .select('learning_goal')
      .eq('user_id', userId)
      .maybeSingle();

    const cleanGoal = stripPaymentMetaFromGoal(prof?.learning_goal) || 'Master Software Engineering';
    const existingTokens = parsePaymentsFromGoalString(prof?.learning_goal, {
      userId,
      userEmail,
      userName,
    });
    const matchedPrev = existingTokens.find((t) => t.courseSlug === courseSlug);
    const mergedRecord = {
      ...updatedRecord,
      customerUpiId: updatedRecord.customerUpiId || matchedPrev?.customerUpiId,
    };
    const nextTokens = [
      ...existingTokens.filter((t) => t.courseSlug !== courseSlug),
      mergedRecord,
    ];
    const serialized = nextTokens.map(serializePaymentToken).join(' ');
    const nextGoal = `${cleanGoal} ${serialized}`.trim();

    await adminClient
      .from('profiles')
      .upsert(
        {
          user_id: userId,
          learning_goal: nextGoal,
          updated_at: nowIso,
        },
        { onConflict: 'user_id' }
      );

    try {
      await adminClient.from('course_payments').upsert(
        {
          user_id: userId,
          course_id: courseSlug,
          course_slug: courseSlug,
          amount_inr: resolvedAmount,
          upi_id: UPI_MERCHANT_VPA,
          payer_upi_id: mergedRecord.customerUpiId || '',
          user_email: userEmail,
          user_name: userName,
          utr_number: cleanUtr,
          status: mergedRecord.status,
          paid_at: nowIso,
        },
        { onConflict: 'utr_number' }
      );
    } catch {
      // Optional table
    }

    await logPlatformActivity(adminClient, {
      userId,
      userEmail,
      userName,
      eventType: action === 'approve' ? 'payment_verified' : 'admin_action',
      courseId: courseSlug,
      courseTitle: mergedRecord.courseTitle,
      details:
        action === 'approve'
          ? `Admin approved ₹${resolvedAmount} UPI payment (UTR ${cleanUtr}${mergedRecord.customerUpiId ? `, Customer UPI ${mergedRecord.customerUpiId}` : ''})`
          : `Admin declined UTR ${cleanUtr}`,
      metadata: {
        action,
        utrNumber: cleanUtr,
        customerUpiId: mergedRecord.customerUpiId || '',
        amountInr: resolvedAmount,
      },
    });

    if (action === 'approve') {
      const { data: dbCourse } = await adminClient
        .from('courses')
        .select('id')
        .eq('slug', courseSlug)
        .maybeSingle();
      if (dbCourse?.id) {
        await adminClient
          .from('enrollments')
          .upsert(
            { user_id: userId, course_id: dbCourse.id, progress: 0.0, completed: false },
            { onConflict: 'user_id,course_id' }
          );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        serviceRoleConfigured: true,
        record: mergedRecord,
        verificationSig: verificationSig || undefined,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    console.error('Admin verify-payment error:', err);
    return NextResponse.json(
      { error: 'Failed to update remote payment status' },
      { status: 500 }
    );
  }
}
