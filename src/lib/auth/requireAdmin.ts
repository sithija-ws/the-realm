import { redirect } from 'next/navigation';
import { createServerClient } from '@/lib/supabase/server';

/**
 * Server-Side Authorization Boundary for Admin Operations.
 * 
 * In accordance with defense-in-depth principles, this function independently
 * verifies both user session and administrator status inside Server Components
 * and Server Actions, guaranteeing that route-level middleware is never treated
 * as the sole authorization boundary.
 */
export async function requireAdminSession() {
  const supabase = await createServerClient();

  if (!supabase) {
    // If Supabase credentials are not configured (e.g. initial dev before Phase 9),
    // redirect to admin login
    redirect('/admin/login');
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect('/admin/login');
  }

  // Identity-bound check against PostgreSQL security function
  const { data: isAdmin, error: roleError } = await supabase.rpc('is_admin');

  if (roleError || !isAdmin) {
    // Authenticated non-admin: redirect away from admin console to public home
    redirect('/');
  }

  return { user, supabase };
}
