import { NextRequest, NextResponse } from 'next/server';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import {
  ADMIN_COOKIE_NAME,
  createPaymentApprovalSig,
  verifySignedAdminToken,
} from '@/lib/server-admin-auth';
import {
  stripPaymentMetaFromGoal,
  parsePaymentsFromGoalString,
  serializePaymentToken,
  UPI_MERCHANT_VPA,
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
    userId?: string;
    userEmail?: string;
    userName?: string;
    courseSlug?: string;
    courseTitle?: string;
    amountInr?: number;
    utrNumber?: string;
  } = {};

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const { userId, userEmail = '', userName = 'Student', courseSlug, courseTitle = '', amountInr = 50, utrNumber } = body;
  if (!userId || !courseSlug || !utrNumber) {
    return NextResponse.json({ error: 'Missing required grant parameters' }, { status: 400 });
  }

  const verificationSig = await createPaymentApprovalSig({
    userId,
    courseSlug,
    utrNumber: utrNumber.trim(),
  });
  if (!verificationSig) {
    return NextResponse.json({ error: 'Server signing secret is not configured' }, { status: 500 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json(
      { ok: true, serviceRoleConfigured: false, verificationSig },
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
    const paidAt = new Date().toISOString();
    const nextTokens = [
      ...existingTokens.filter((t) => t.courseSlug !== courseSlug),
      {
        id: `admin-${Date.now()}`,
        orderRef: `ADMIN-${courseSlug.toUpperCase().slice(0, 4)}`,
        userId,
        userEmail,
        userName,
        courseSlug,
        courseTitle,
        amountInr,
        upiId: UPI_MERCHANT_VPA,
        utrNumber,
        status: 'verified' as const,
        paidAt,
        verificationSig,
      },
    ];
    const serialized = nextTokens.map(serializePaymentToken).join(' ');
    const nextGoal = `${cleanGoal} ${serialized}`.trim();

    await adminClient
      .from('profiles')
      .upsert(
        {
          user_id: userId,
          learning_goal: nextGoal,
          updated_at: paidAt,
        },
        { onConflict: 'user_id' }
      );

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

    return NextResponse.json({ ok: true, serviceRoleConfigured: true, verificationSig });
  } catch (err) {
    console.error('Admin course grant error:', err);
    return NextResponse.json({ error: 'Failed to grant course remotely' }, { status: 500 });
  }
}
