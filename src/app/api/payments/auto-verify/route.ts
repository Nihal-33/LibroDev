import { NextRequest, NextResponse } from 'next/server';
import { attemptAutomaticBankVerification } from '@/lib/auto-payment-verifier';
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
    return NextResponse.json({ verified: false, error: utrCheck.error }, { status: 400 });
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

  return NextResponse.json(
    {
      verified: result.verified,
      source: result.source || null,
      serviceRoleSaved: result.serviceRoleSaved,
      record: result.record || null,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
