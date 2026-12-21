import { NextRequest, NextResponse } from 'next/server';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import {
  attemptAutomaticBankVerification,
  getAutoVerifyCapabilities,
} from '@/lib/auto-payment-verifier';
import { resolvePublicOrigin, sendNtfyPaymentApprovalAlert } from '@/lib/ntfy-notifier';
import {
  UPI_MERCHANT_VPA,
  getCoursePriceInr,
  parsePaymentsFromGoalString,
  serializePaymentToken,
  stripPaymentMetaFromGoal,
  validateCustomerUpiInput,
  validateUtrInput,
} from '@/lib/course-payments';
import { ADMIN_COOKIE_NAME, verifySignedAdminToken } from '@/lib/server-admin-auth';
import { createClient as createServerSupabase } from '@/lib/supabase/server';
import { logPlatformActivity } from '@/lib/activity-logger';

export async function POST(request: NextRequest) {
  let body: {
    userId?: string;
    userEmail?: string;
    userName?: string;
    courseSlug?: string;
    courseTitle?: string;
    orderRef?: string;
    utrNumber?: string;
    customerUpiId?: string;
  } = {};

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body' }, { status: 400 });
  }

  const {
    userId: bodyUserId,
    userEmail = '',
    userName = 'Student',
    courseSlug = '',
    courseTitle = '',
    orderRef = '',
    utrNumber = '',
    customerUpiId = '',
  } = body;

  let cleanCustomerUpi = '';
  if (customerUpiId.trim()) {
    const upiCheck = validateCustomerUpiInput(customerUpiId);
    if (!upiCheck.ok) {
      return NextResponse.json({ ok: false, error: upiCheck.error }, { status: 400 });
    }
    cleanCustomerUpi = upiCheck.cleanUpi;
  }

  const utrCheck = validateUtrInput(utrNumber);
  if (!utrCheck.ok) {
    return NextResponse.json({ ok: false, error: utrCheck.error }, { status: 400 });
  }
  const cleanUtr = utrCheck.cleanUtr;

  const priceInr = getCoursePriceInr(courseSlug);
  if (!courseSlug || priceInr <= 0) {
    return NextResponse.json(
      { ok: false, error: 'Invalid paid course selected.' },
      { status: 400 }
    );
  }

  // Require verified Supabase user session or verified Admin cookie (never trust raw body.userId)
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
    if (verifiedAdmin && bodyUserId) {
      resolvedUserId = bodyUserId;
    }
  }

  if (!resolvedUserId) {
    return NextResponse.json(
      { ok: false, error: 'Authentication required before submitting UTR.' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const paidAt = new Date().toISOString();
  const pendingRecord = {
    id: `pay-${Date.now()}`,
    orderRef: orderRef || `VR-${courseSlug.toUpperCase().slice(0, 4)}-${priceInr}INR`,
    userId: resolvedUserId,
    userEmail,
    userName,
    courseSlug,
    courseTitle: courseTitle || (courseSlug === 'blockchain' ? 'Blockchain Technology' : courseSlug),
    amountInr: priceInr,
    upiId: UPI_MERCHANT_VPA,
    customerUpiId: cleanCustomerUpi || undefined,
    utrNumber: cleanUtr,
    status: 'pending' as const,
    paidAt,
  };

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const serviceRoleReady = Boolean(
    supabaseUrl && serviceRoleKey && !serviceRoleKey.includes('placeholder')
  );

  // If service role is configured, check global duplicate UTR across all students first
  if (serviceRoleReady && supabaseUrl && serviceRoleKey) {
    try {
      const adminClient = createSupabaseClient(supabaseUrl, serviceRoleKey, {
        auth: { autoRefreshToken: false, persistSession: false },
      });
      const { data: allProfiles } = await adminClient
        .from('profiles')
        .select('user_id, learning_goal');

      if (Array.isArray(allProfiles)) {
        for (const prof of allProfiles) {
          const parsed = parsePaymentsFromGoalString(prof.learning_goal, {
            userId: prof.user_id,
            userEmail: '',
            userName: '',
          });
          const dup = parsed.find(
            (p) =>
              p.utrNumber === cleanUtr &&
              !(p.userId === resolvedUserId && p.courseSlug === courseSlug)
          );
          if (dup) {
            return NextResponse.json(
              {
                ok: false,
                error: 'This 12-digit UTR number has already been submitted by another account.',
              },
              { status: 409 }
            );
          }
        }
      }
    } catch {
      // Non-fatal; continue to automatic verification & pending save
    }
  }

  // Attempt instant automatic verification via bank credit webhook or Gmail IMAP bank email
  const autoMatch = await attemptAutomaticBankVerification({
    userId: resolvedUserId,
    userEmail,
    userName,
    courseSlug,
    courseTitle,
    orderRef: pendingRecord.orderRef,
    utrNumber: cleanUtr,
  });

  const caps = getAutoVerifyCapabilities();
  const autoVerifyConfigured = caps.gmailConfigured || caps.webhookConfigured;

  if (autoMatch.verified && autoMatch.record) {
    if (serviceRoleReady && supabaseUrl && serviceRoleKey) {
      try {
        const adminClient = createSupabaseClient(supabaseUrl, serviceRoleKey, {
          auth: { autoRefreshToken: false, persistSession: false },
        });
        await logPlatformActivity(adminClient, {
          userId: resolvedUserId,
          userEmail,
          userName,
          eventType: 'payment_verified',
          courseId: courseSlug,
          courseTitle,
          details: `Auto-verified ₹${priceInr} UPI payment (UTR ${cleanUtr}${cleanCustomerUpi ? `, Customer UPI ${cleanCustomerUpi}` : ''})`,
          metadata: { utrNumber: cleanUtr, customerUpiId: cleanCustomerUpi, amountInr: priceInr, source: autoMatch.source || 'auto' },
        });
      } catch {
        // Non-fatal activity log
      }
    }
    return NextResponse.json(
      {
        ok: true,
        autoVerified: true,
        autoVerifyConfigured,
        verificationSource: autoMatch.source || null,
        serviceRoleConfigured: serviceRoleReady,
        record: autoMatch.record,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  }

  // Send instant SMS-style push alert to Admin via ntfy with 1-tap Approve / Decline buttons
  const ntfyOrigin = resolvePublicOrigin(request.nextUrl.origin);
  const ntfyResult = await sendNtfyPaymentApprovalAlert({
    origin: ntfyOrigin,
    userId: resolvedUserId,
    userName,
    userEmail,
    courseSlug,
    courseTitle: pendingRecord.courseTitle,
    amountInr: priceInr,
    utrNumber: cleanUtr,
    customerUpiId: cleanCustomerUpi || undefined,
  });

  if (!serviceRoleReady || !supabaseUrl || !serviceRoleKey) {
    return NextResponse.json(
      {
        ok: true,
        autoVerified: false,
        autoVerifyConfigured,
        ntfySent: ntfyResult.sent,
        serviceRoleConfigured: false,
        record: pendingRecord,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  }

  try {
    const adminClient = createSupabaseClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const { data: ownProf } = await adminClient
      .from('profiles')
      .select('learning_goal')
      .eq('user_id', resolvedUserId)
      .maybeSingle();

    const existingOwn = parsePaymentsFromGoalString(ownProf?.learning_goal, {
      userId: resolvedUserId,
      userEmail,
      userName,
    });
    const alreadyVerified = existingOwn.find(
      (p) => p.courseSlug === courseSlug && p.status === 'verified' && Boolean(p.verificationSig)
    );
    if (alreadyVerified) {
      return NextResponse.json(
        {
          ok: true,
          serviceRoleConfigured: true,
          record: alreadyVerified,
        },
        { headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const cleanGoal = stripPaymentMetaFromGoal(ownProf?.learning_goal) || 'Master Software Engineering';
    const nextTokens = [
      ...existingOwn.filter((t) => t.courseSlug !== courseSlug),
      pendingRecord,
    ];
    const serialized = nextTokens.map(serializePaymentToken).join(' ');
    const nextGoal = `${cleanGoal} ${serialized}`.trim();

    await adminClient
      .from('profiles')
      .upsert(
        {
          user_id: resolvedUserId,
          learning_goal: nextGoal,
          updated_at: paidAt,
        },
        { onConflict: 'user_id' }
      );

    try {
      await adminClient.from('course_payments').upsert(
        {
          user_id: resolvedUserId,
          course_id: courseSlug,
          course_slug: courseSlug,
          amount_inr: priceInr,
          upi_id: UPI_MERCHANT_VPA,
          payer_upi_id: cleanCustomerUpi,
          user_email: userEmail,
          user_name: userName,
          utr_number: cleanUtr,
          status: 'pending',
          paid_at: paidAt,
        },
        { onConflict: 'utr_number' }
      );
    } catch {
      // Optional course_payments table / columns
    }

    await logPlatformActivity(adminClient, {
      userId: resolvedUserId,
      userEmail,
      userName,
      eventType: 'payment_submit',
      courseId: courseSlug,
      courseTitle: pendingRecord.courseTitle,
      details: `Submitted ₹${priceInr} UPI UTR ${cleanUtr}${cleanCustomerUpi ? ` from ${cleanCustomerUpi}` : ''}`,
      metadata: { utrNumber: cleanUtr, customerUpiId: cleanCustomerUpi, amountInr: priceInr, orderRef: pendingRecord.orderRef },
    });

    return NextResponse.json(
      {
        ok: true,
        autoVerified: false,
        autoVerifyConfigured,
        ntfySent: ntfyResult.sent,
        serviceRoleConfigured: true,
        record: pendingRecord,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    console.error('Payment submit error:', err);
    return NextResponse.json(
      { ok: true, serviceRoleConfigured: false, record: pendingRecord },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
