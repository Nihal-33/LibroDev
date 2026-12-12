import { NextRequest, NextResponse } from 'next/server';
import { verifyPaymentApprovalSig } from '@/lib/server-admin-auth';

export async function POST(request: NextRequest) {
  let body: {
    userId?: string;
    courseSlug?: string;
    utrNumber?: string;
    verificationSig?: string;
  } = {};

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ verified: false }, { status: 400 });
  }

  const { userId = '', courseSlug = '', utrNumber = '', verificationSig = '' } = body;
  if (!userId || !courseSlug || !utrNumber || !verificationSig) {
    return NextResponse.json(
      { verified: false },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const valid = await verifyPaymentApprovalSig({
    userId,
    courseSlug,
    utrNumber,
    sig: verificationSig,
  });

  return NextResponse.json(
    { verified: valid },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
