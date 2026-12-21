import { NextRequest, NextResponse } from 'next/server';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { getAutoVerifyCapabilities } from '@/lib/auto-payment-verifier';
import { ADMIN_COOKIE_NAME, verifySignedAdminToken } from '@/lib/server-admin-auth';
import { createClient as createServerSupabase } from '@/lib/supabase/server';

async function isAuthorizedAdmin(request: NextRequest): Promise<boolean> {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const verified = await verifySignedAdminToken(token);
  if (verified) return true;

  try {
    const supabase = await createServerSupabase();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user?.id) {
      const { data: dbUser } = await supabase
        .from('users')
        .select('role')
        .eq('id', user.id)
        .maybeSingle();
      if (dbUser?.role === 'admin') return true;
    }
  } catch {
    // Ignore
  }
  return false;
}

export async function GET(request: NextRequest) {
  const allowed = await isAuthorizedAdmin(request);
  if (!allowed) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  const autoVerifyStatus = getAutoVerifyCapabilities();

  if (
    !supabaseUrl ||
    supabaseUrl.includes('placeholder') ||
    !serviceRoleKey ||
    serviceRoleKey.includes('placeholder')
  ) {
    return NextResponse.json(
      { serviceRoleConfigured: false, autoVerifyStatus },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  }

  try {
    const adminClient = createSupabaseClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const [
      authUsersRes,
      usersRes,
      profilesRes,
      enrollRes,
      certsRes,
      progressRes,
      bookmarksRes,
      coursesRes,
      activityRes,
      paymentsRes,
    ] = await Promise.all([
      adminClient.auth.admin.listUsers({ perPage: 1000 }),
      adminClient.from('users').select('*').order('created_at', { ascending: false }),
      adminClient.from('profiles').select('*'),
      adminClient.from('enrollments').select('*').order('enrolled_at', { ascending: false }),
      adminClient.from('certificates').select('*').order('issued_at', { ascending: false }),
      adminClient.from('lesson_progress').select('*'),
      adminClient.from('bookmarks').select('*'),
      adminClient.from('courses').select('*').order('order', { ascending: true }),
      adminClient.from('activity_logs').select('*').order('created_at', { ascending: false }).limit(150),
      adminClient.from('course_payments').select('*').order('paid_at', { ascending: false }),
    ]);

    const authUsers = (authUsersRes.data?.users || []).map((u) => ({
      id: u.id,
      email: u.email || '',
      full_name:
        (typeof u.user_metadata?.full_name === 'string' && u.user_metadata.full_name.trim()) ||
        (typeof u.user_metadata?.name === 'string' && u.user_metadata.name.trim()) ||
        (u.email ? u.email.split('@')[0] : '') ||
        'Student Account',
      role: typeof u.user_metadata?.role === 'string' ? u.user_metadata.role : 'student',
      created_at: u.created_at,
    }));

    // Auto-backfill missing public.users name/email from Supabase Auth when needed
    const existingUserMap = new Map(
      ((usersRes.data as Array<{ id: string; full_name?: string | null; email?: string | null }> | null) || []).map(
        (u) => [u.id, u]
      )
    );
    const usersToBackfill = authUsers.filter((au) => {
      const existing = existingUserMap.get(au.id);
      return !existing || !existing.email || !existing.full_name;
    });
    if (usersToBackfill.length > 0) {
      try {
        await adminClient.from('users').upsert(
          usersToBackfill.map((au) => ({
            id: au.id,
            email: au.email,
            full_name: au.full_name,
            role: au.role === 'admin' ? 'admin' : 'student',
          })),
          { onConflict: 'id' }
        );
      } catch {
        // Non-fatal backfill
      }
    }

    return NextResponse.json(
      {
        serviceRoleConfigured: true,
        autoVerifyStatus,
        authUsers,
        users: usersRes.data || [],
        profiles: profilesRes.data || [],
        enrollments: enrollRes.data || [],
        certificates: certsRes.data || [],
        lessonProgress: progressRes.data || [],
        bookmarks: bookmarksRes.data || [],
        courses: coursesRes.data || [],
        activityLogs: activityRes.data || [],
        coursePayments: paymentsRes.data || [],
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    console.error('Admin data fetch error:', err);
    return NextResponse.json(
      { serviceRoleConfigured: false, error: 'Failed to query Supabase admin data' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
