import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { ADMIN_COOKIE_NAME, verifySignedAdminToken } from '@/lib/server-admin-auth';

export async function updateSession(request: NextRequest) {
  const isAdminRoute = request.nextUrl.pathname.startsWith('/admin');

  // Fast-path: verify signed HttpOnly admin cookie locally before hitting Supabase over network
  if (isAdminRoute) {
    const adminToken = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
    const verifiedAdmin = await verifySignedAdminToken(adminToken);
    if (verifiedAdmin) {
      const res = NextResponse.next({ request });
      res.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
      return res;
    }
  }

  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const hasSupabaseEnv =
    Boolean(supabaseUrl && !supabaseUrl.includes('placeholder')) &&
    Boolean(supabaseKey && !supabaseKey.includes('placeholder'));

  // Skip Supabase network refresh when no Supabase auth cookie exists on non-admin routes
  const hasSupabaseCookie = request.cookies
    .getAll()
    .some((c) => c.name.startsWith('sb-'));

  let supabaseUserId: string | null = null;

  if (hasSupabaseEnv && supabaseUrl && supabaseKey && (isAdminRoute || hasSupabaseCookie)) {
    try {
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

      if (isAdminRoute) {
        let isDbAdmin = false;
        if (supabaseUserId) {
          const { data: dbUser } = await supabase
            .from('users')
            .select('role')
            .eq('id', supabaseUserId)
            .maybeSingle();
          isDbAdmin = dbUser?.role === 'admin';
        }

        if (!isDbAdmin) {
          const loginUrl = new URL('/login', request.url);
          loginUrl.searchParams.set('next', '/admin');
          const redirectRes = NextResponse.redirect(loginUrl);
          redirectRes.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
          return redirectRes;
        }

        supabaseResponse.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
      }
    } catch {
      if (isAdminRoute) {
        const loginUrl = new URL('/login', request.url);
        loginUrl.searchParams.set('next', '/admin');
        const redirectRes = NextResponse.redirect(loginUrl);
        redirectRes.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
        return redirectRes;
      }
    }
  } else if (isAdminRoute) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('next', '/admin');
    const redirectRes = NextResponse.redirect(loginUrl);
    redirectRes.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    return redirectRes;
  }

  return supabaseResponse;
}
