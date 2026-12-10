import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  ADMIN_FULL_NAME,
  verifySignedAdminToken,
} from '@/lib/server-admin-auth';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const verified = await verifySignedAdminToken(token);

  if (verified) {
    return NextResponse.json(
      {
        authenticated: true,
        user: {
          id: verified.sub,
          email: verified.email,
          user_metadata: {
            full_name: verified.fullName || ADMIN_FULL_NAME,
            role: 'admin',
          },
        },
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  }

  // Fallback check: authenticated Supabase user whose DB role is explicitly 'admin'
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user?.id) {
      const { data: dbUser } = await supabase
        .from('users')
        .select('role, full_name, email')
        .eq('id', user.id)
        .maybeSingle();

      if (dbUser?.role === 'admin') {
        return NextResponse.json(
          {
            authenticated: true,
            user: {
              id: user.id,
              email: dbUser.email || user.email || '',
              user_metadata: {
                full_name: dbUser.full_name || ADMIN_FULL_NAME,
                role: 'admin',
              },
            },
          },
          { headers: { 'Cache-Control': 'no-store' } }
        );
      }
    }
  } catch {
    // Ignore if Supabase is unconfigured
  }

  return NextResponse.json(
    { authenticated: false, user: null },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
