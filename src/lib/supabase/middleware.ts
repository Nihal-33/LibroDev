import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { ADMIN_COOKIE_NAME, verifySignedAdminToken } from '@/lib/server-admin-auth';

function isProtectedUserPath(pathname: string): boolean {
  if (
    pathname === '/read' ||
    pathname.startsWith('/read/') ||
    pathname === '/dashboard' ||
    pathname.startsWith('/dashboard/')
  ) {
    return true;
  }
  // Catalog (/courses) & syllabus overview (/courses/:slug) are public preview-only;
  // course exams and checkouts require login.
  if (/^\/courses\/[^/]+\/(exam|checkout)(\/|$)/.test(pathname)) {
    return true;
  }
  return false;
}

function redirectToLogin(request: NextRequest, nextPath: string): NextResponse {
  const loginUrl = new URL('/login', request.url);
  loginUrl.searchParams.set('next', nextPath);
  const redirectRes = NextResponse.redirect(loginUrl);
  redirectRes.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  return redirectRes;
}

export async function updateSession(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const lowerPath = pathname.toLowerCase();

  // Never allow HTTP probes to read .env*, .git*, source, or internal SQL/config paths
  if (
    lowerPath.startsWith('/.env') ||
    lowerPath.includes('/.env.') ||
    lowerPath.startsWith('/.git') ||
    lowerPath.startsWith('/supabase/') ||
    lowerPath === '/supabase' ||
    lowerPath.startsWith('/src/') ||
    lowerPath.startsWith('/viva_docs/')
  ) {
    return new NextResponse('Not Found', {
      status: 404,
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  }

  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');
  const requiresAuth = isAdminRoute || isProtectedUserPath(pathname);

  // Fast-path: verify signed HttpOnly admin cookie locally before hitting Supabase over network
  if (requiresAuth) {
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

  const hasSupabaseCookie = request.cookies
    .getAll()
    .some((c) => c.name.startsWith('sb-'));

  if (requiresAuth && hasSupabaseEnv && supabaseUrl && supabaseKey && hasSupabaseCookie) {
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

      if (requiresAuth && !user?.id) {
        return redirectToLogin(request, `${pathname}${request.nextUrl.search}`);
      }

      if (isAdminRoute) {
        let isDbAdmin = false;
        if (user?.id) {
          const { data: dbUser } = await supabase
            .from('users')
            .select('role')
            .eq('id', user.id)
            .maybeSingle();
          isDbAdmin = dbUser?.role === 'admin';
        }

        if (!isDbAdmin) {
          return redirectToLogin(request, '/admin');
        }
      }

      if (requiresAuth) {
        supabaseResponse.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
      }
    } catch {
      if (requiresAuth) {
        return redirectToLogin(request, isAdminRoute ? '/admin' : `${pathname}${request.nextUrl.search}`);
      }
    }
  } else if (requiresAuth) {
    return redirectToLogin(request, isAdminRoute ? '/admin' : `${pathname}${request.nextUrl.search}`);
  }

  return supabaseResponse;
}
