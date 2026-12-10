import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { ADMIN_COOKIE_NAME, verifySignedAdminToken } from '@/lib/server-admin-auth';

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const hasSupabaseEnv =
    Boolean(supabaseUrl && !supabaseUrl.includes('placeholder')) &&
    Boolean(supabaseKey && !supabaseKey.includes('placeholder'));

  let supabaseUserId: string | null = null;

  if (hasSupabaseEnv && supabaseUrl && supabaseKey) {
    const supabase = createServerClient(supabaseUrl, supabaseKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    });

    const {
      data: { user },
    } = await supabase.auth.getUser();
    supabaseUserId = user?.id || null;

    if (request.nextUrl.pathname.startsWith('/admin')) {
      const adminToken = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
      const verifiedAdmin = await verifySignedAdminToken(adminToken);

      let isDbAdmin = false;
      if (!verifiedAdmin && supabaseUserId) {
        const { data: dbUser } = await supabase
          .from('users')
          .select('role')
          .eq('id', supabaseUserId)
          .maybeSingle();
        isDbAdmin = dbUser?.role === 'admin';
      }

      if (!verifiedAdmin && !isDbAdmin) {
        const loginUrl = new URL('/login', request.url);
        loginUrl.searchParams.set('next', '/admin');
        const redirectRes = NextResponse.redirect(loginUrl);
        redirectRes.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
        return redirectRes;
      }

      supabaseResponse.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    }
  } else if (request.nextUrl.pathname.startsWith('/admin')) {
    const adminToken = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
    const verifiedAdmin = await verifySignedAdminToken(adminToken);
    if (!verifiedAdmin) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('next', '/admin');
      const redirectRes = NextResponse.redirect(loginUrl);
      redirectRes.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
      return redirectRes;
    }
    supabaseResponse.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  }

  return supabaseResponse;
}
