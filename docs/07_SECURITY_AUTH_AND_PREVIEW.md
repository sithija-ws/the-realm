# SECURITY, AUTHENTICATION & PREVIEW SPECIFICATION: THE REALM

**Version:** 2.0.0-FINAL  
**Product Category:** Interactive Software Engineering Portfolio  
**Author:** Principal Security Architect & Lead Backend Engineer  
**Status:** Approved Architectural Direction  

---

## 1. Threat Model & Defensive Engineering Architecture

As an engineering portfolio and administrative console, THE REALM protects against deliberate penetration attempts, automated scrapers, and credential brute-forcing.

```
┌────────────────────────────────────────────────────────────────────────┐
│                        THREAT VECTOR MATRIX                            │
├──────────────────────────┬──────────────┬──────────────────────────────┤
│ Threat Vector            │ Risk Level   │ Defensive Countermeasure     │
├──────────────────────────┼──────────────┼──────────────────────────────┤
│ Unauthorized Admin Access│ CRITICAL     │ Zero public signup; Server-  │
│                          │              │ side RBAC; HttpOnly cookies. │
│ Unpublished Data Leakage │ HIGH         │ RLS database constraints;    │
│                          │              │ Draft Mode HMAC verification.│
│ Service-Role Key Leakage │ CRITICAL     │ Strict server-only env vars; │
│                          │              │ Static AST build assertions. │
│ Brute-Force Login Attack │ HIGH         │ IP & Account rate-limiting;  │
│                          │              │ Supabase exponential backoff.│
│ CSRF on CMS Mutations    │ HIGH         │ Next.js Server Actions with  │
│                          │              │ built-in host/origin checks. │
│ Insecure Direct Obj. Ref │ HIGH         │ Database-level RLS policies; │
│ (IDOR) on Media/Projects │              │ auth.uid() ownership checks. │
└──────────────────────────┴──────────────┴──────────────────────────────┘
```

### 1.1 The Golden Security Rules
1. **Never Trust the Client**: Hiding a UI button or obfuscating an admin URL is **not security**. Every query and mutation is verified server-side through Supabase Row Level Security (RLS) and Next.js Server Actions.
2. **Zero Public Registration**: Public self-signup is disabled at the Supabase project configuration level. No registration endpoint or UI exists in the application.
3. **Privilege Isolation**: The high-privilege `SUPABASE_SERVICE_ROLE_KEY` is **never** bundled into client code. It is accessible exclusively to server-side scripts and background migration workers. Client components only access `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

---

## 2. Admin Authentication Architecture (Supabase Auth)

Authentication is powered by **Supabase Auth**, utilizing standard JSON Web Tokens (JWT) and secure **HTTP-only, SameSite=Lax, Secure cookies** managed via `@supabase/ssr`.

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Authenticated Admin
    participant Browser as Browser Client
    participant MW as Next.js Middleware
    participant Auth as Supabase Auth Server
    participant DB as PostgreSQL (RLS)

    Admin->>Browser: Enters credentials on /admin/login
    Browser->>Auth: signInWithPassword(email, password)
    Auth-->>Browser: Issues Session & Sets Encrypted HttpOnly Cookies
    Browser->>MW: Requests /admin/projects
    MW->>Auth: Validate JWT Session & Token Expiry
    alt Invalid or Expired Session
        MW-->>Browser: Redirects to /admin/login?error=session_expired
    else Valid Session
        MW->>DB: Query is_admin(auth.uid())
        alt User not in admin_users table
            MW-->>Browser: Redirects to / 403 Forbidden
        else Verified Admin
            MW-->>Browser: Passes Request to Admin Page
        end
    end
```

### 2.1 Initial Admin Provisioning Protocol
Admin accounts cannot be registered via the web interface. Provisioning follows a controlled, deterministic procedure:

1. **Step 1 (User Creation)**: The administrator account is created directly via the Supabase Dashboard CLI or an automated seed script using the Admin API:
   ```bash
   # CLI provisioning (development/local)
   supabase auth admin create-user \
     --email admin@therealm.dev \
     --password "$SECURE_INITIAL_PASSWORD" \
     --confirm
   ```
2. **Step 2 (Role Authorization)**: The newly created `auth.users.id` is explicitly inserted into `public.admin_users`:
   ```sql
   INSERT INTO public.admin_users (auth_user_id, email, role)
   VALUES ('<auth-user-uuid>', 'admin@therealm.dev', 'superadmin');
   ```
3. **Step 3 (Immediate Password Rotation)**: Upon first login, the admin is required to rotate the initial password.

### 2.2 Secure Password Recovery
- Password recovery is initiated via an admin-only trigger: `supabase.auth.resetPasswordForEmail()`.
- The reset token is delivered via email with an encrypted redirect URL: `https://therealm.dev/admin/reset-password`.
- The recovery token is short-lived (15 minutes), single-use, and invalidates all existing active sessions upon completion.

---

## 3. Server-Side Authorization Pipeline

> [!IMPORTANT]
> **Edge Middleware is NOT the primary authorization boundary.**
> Middleware acts exclusively as a route-level filter and user-experience redirector (preventing unauthorized users from viewing admin UI shells).
> 
> In accordance with defense-in-depth principles, **every administrative operation and Server Action must independently verify**:
> 1. **Authenticated User**: Valid, unexpired session via `supabase.auth.getUser()`.
> 2. **Administrator Authorization**: Direct database verification via `is_admin(user.id)`.
> 3. **Validated Inputs**: Strict schema validation preventing injection or malformed data.
> 4. **Authorized Business Logic**: Checking resource ownership or operational state.
> 5. **Database-Level Policies**: PostgreSQL Row Level Security (RLS) remains the final, un-bypassable security enforcement layer.

### 3.1 Next.js Edge Middleware Route Filter
Route protection is enforced at the edge to handle clean redirects before rendering.

```typescript
// src/middleware.ts
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: { headers: request.headers },
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return request.cookies.getAll(); },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();

  // Guard all /admin routes (except /admin/login and /admin/reset-password)
  const isAdminPath = request.nextUrl.pathname.startsWith('/admin');
  const isAuthPath = request.nextUrl.pathname === '/admin/login' || 
                     request.nextUrl.pathname === '/admin/reset-password';

  if (isAdminPath && !isAuthPath) {
    if (!user) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('redirectTo', request.nextUrl.pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Verify Admin Role in Database
    const { data: isAdmin } = await supabase.rpc('is_admin', { user_id: user.id });
    if (!isAdmin) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  // If already logged in and visiting /admin/login, forward to /admin
  if (isAuthPath && user) {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  return response;
}

export const config = {
  matcher: ['/admin/:path*'],
};
```

### 3.2 Authorization on Server Actions & Mutations
Next.js Server Actions automatically verify user session and admin credentials on every mutation. No mutation relies solely on client state.

```typescript
// lib/auth/verifyAdmin.ts
import { createServerClient } from '@/lib/supabase/server';

export async function verifyAdminSession() {
  const supabase = await createServerClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error('UNAUTHORIZED: Authentication session required.');
  }

  const { data: isAdmin, error: roleError } = await supabase.rpc('is_admin', {
    user_id: user.id,
  });

  if (roleError || !isAdmin) {
    throw new Error('FORBIDDEN: Insufficient administrative privileges.');
  }

  return { user, supabase };
}
```

---

## 4. Secure Preview Engine (Next.js Draft Mode)

Administrators need to preview draft projects, unpublished case studies, and hidden timeline milestones exactly as they will appear in the public 3D/2D portfolio **without exposing unpublished data to the public internet**.

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Admin in CMS
    participant CMS as CMS Dashboard (/admin/projects)
    participant PreviewRoute as /api/preview (Route Handler)
    participant PublicPage as Public Portfolio (/projects/[slug])
    participant DB as Supabase DB

    Admin->>CMS: Clicks "Preview Project"
    CMS->>PreviewRoute: GET /api/preview?secret=SECRET&slug=my-draft&type=project
    PreviewRoute->>PreviewRoute: Validate cryptographic PREVIEW_SECRET
    PreviewRoute->>PreviewRoute: Verify caller has active Admin Session
    PreviewRoute->>PreviewRoute: draftMode().enable() (Sets __prerender_bypass cookie)
    PreviewRoute-->>CMS: Redirects to /projects/my-draft
    CMS->>PublicPage: Loads Project Page with Draft Cookie
    PublicPage->>PublicPage: Check draftMode().isEnabled
    alt Draft Mode Active & Admin Verified
        PublicPage->>DB: Fetch draft record using admin client
        PublicPage-->>Admin: Renders Draft Banner + Unpublished Content
    else Standard Public Request
        PublicPage->>DB: Fetch published record ONLY (RLS enforced)
        PublicPage-->>Admin: 404 Not Found (Unpublished)
    end
```

### 4.1 Implementation of `/api/preview`

```typescript
// src/app/api/preview/route.ts
import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/auth/verifyAdmin';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get('secret');
  const slug = searchParams.get('slug');
  const type = searchParams.get('type') || 'project';

  // 1. Verify Shared Preview Secret
  if (secret !== process.env.PREVIEW_SECRET) {
    return NextResponse.json({ message: 'Invalid preview token' }, { status: 401 });
  }

  // 2. Verify Active Admin Session (Draft mode is admin-only)
  try {
    await verifyAdminSession();
  } catch {
    return NextResponse.json({ message: 'Admin authentication required' }, { status: 403 });
  }

  // 3. Enable Next.js Draft Mode
  const draft = await draftMode();
  draft.enable();

  // 4. Redirect to the target page
  if (type === 'project' && slug) {
    redirect(`/projects/${slug}`);
  }

  redirect('/');
}
```

### 4.2 Implementation of `/api/exit-preview`

```typescript
// src/app/api/exit-preview/route.ts
import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';

export async function GET() {
  const draft = await draftMode();
  draft.disable();
  redirect('/');
}
```

---

## 5. Rate Limiting & Brute Force Countermeasures

To safeguard the admin authentication endpoint against brute-force password cracking:
1. **Supabase Built-in Rate Limiting**: Supabase Auth enforces IP and account-level rate limits on `signInWithPassword` (maximum 30 attempts per hour per IP address).
2. **Next.js Edge Rate Limiter**: On `/admin/login`, an edge middleware rate-limiter clamps requests to **5 attempts per minute** per client IP. Exceeding the threshold returns HTTP `429 Too Many Requests` with a `Retry-After` header.
3. **Audit Logging**: Every failed administrative authentication attempt logs the client IP, user agent, and timestamp to a secure audit stream.
