import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import type { Database } from '@/types/database';

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    // If Supabase is not configured yet (e.g. initial dev), pass through
    return response;
  }

  const supabase = createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet: { name: string; value: string; options?: CookieOptions }[]) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
      },
    },
  });

  // IMPORTANT: Do NOT run code between createServerClient and
  // supabase.auth.getUser().
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAdminPath = request.nextUrl.pathname.startsWith('/admin');
  const isAuthPath =
    request.nextUrl.pathname === '/admin/login' ||
    request.nextUrl.pathname === '/admin/reset-password';

  // Guard admin routes (except login/reset-password)
  if (isAdminPath && !isAuthPath) {
    if (!user) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('redirectTo', request.nextUrl.pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Role verification against database function
    const { data: isAdmin, error } = await supabase.rpc('is_admin', {
      user_id: user.id,
    } as never);

    if (error || !isAdmin) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  // If already authenticated and visiting /admin/login, redirect to /admin dashboard
  if (isAuthPath && user) {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  return response;
}
