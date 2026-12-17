import { NextRequest, NextResponse } from 'next/server';
import { getAdminSupabaseClient } from '@/lib/auto-payment-verifier';
import { coursesMeta } from '@/lib/courses-meta';
import { resolveBestStudentName } from '@/lib/certificate-verify';

export async function GET(request: NextRequest) {
  const certId = request.nextUrl.searchParams.get('certId')?.trim();
  if (!certId) {
    return NextResponse.json({ ok: false, error: 'Missing certId' }, { status: 400 });
  }

  const adminClient = getAdminSupabaseClient();
  if (!adminClient) {
    return NextResponse.json(
      { ok: false, serviceRoleConfigured: false },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  }

  try {
    const { data: certRow, error } = await adminClient
      .from('certificates')
      .select('id, certificate_id, user_id, course_id, issued_at')
      .eq('certificate_id', certId)
      .maybeSingle();

    if (error || !certRow) {
      return NextResponse.json(
        { ok: false, serviceRoleConfigured: true },
        { headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const [{ data: userRow }, authLookup, { data: dbCourse }] = await Promise.all([
      adminClient
        .from('users')
        .select('full_name, email')
        .eq('id', certRow.user_id)
        .maybeSingle(),
      adminClient.auth.admin.getUserById(certRow.user_id).catch(() => ({ data: { user: null } })),
      adminClient
        .from('courses')
        .select('title')
        .eq('id', certRow.course_id)
        .maybeSingle(),
    ]);

    const authUser = authLookup?.data?.user;
    const studentName = resolveBestStudentName([
      userRow?.full_name,
      typeof authUser?.user_metadata?.full_name === 'string' ? authUser.user_metadata.full_name : '',
      typeof authUser?.user_metadata?.name === 'string' ? authUser.user_metadata.name : '',
      userRow?.email,
      authUser?.email,
    ]);

    const courseMatch = coursesMeta.find((c) => c.id === certRow.course_id);
    const courseName = courseMatch?.title || dbCourse?.title || 'Technology Course';

    return NextResponse.json(
      {
        ok: true,
        serviceRoleConfigured: true,
        cert: {
          id: certRow.id,
          certId: certRow.certificate_id,
          userId: certRow.user_id,
          studentName,
          courseName,
          issuedAt: new Date(certRow.issued_at).toLocaleDateString(),
        },
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch {
    return NextResponse.json(
      { ok: false },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
