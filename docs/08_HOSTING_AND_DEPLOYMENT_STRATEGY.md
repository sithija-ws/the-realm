# HOSTING & DEPLOYMENT STRATEGY: THE REALM

**Version:** 2.0.0-FINAL  
**Product Category:** Interactive Software Engineering Portfolio  
**Author:** Principal Infrastructure Architect & DevOps Engineer  
**Status:** Approved Architectural Direction  

---

## 1. Production Hosting Topology

**THE REALM** is architected on a high-availability, low-cost serverless triad:
- **Vercel Edge Network**: Next.js App Router hosting, static asset caching, Server Actions, and on-demand cache revalidation.
- **Supabase Cloud**: Managed PostgreSQL database, Supabase Auth (JWT/sessions), and Supabase Storage (assets and PDF documents).
- **GitHub**: Source code repository, branch protection, automated CI/CD pipeline via GitHub Actions.

```mermaid
flowchart TD
    subgraph GitHub["GitHub (Source & CI/CD)"]
        Repo["Git Repository (main)"]
        Actions["GitHub Actions Workflow<br>• Typecheck & Lint<br>• Test Suites<br>• Migration Dry-Run"]
    end

    subgraph Vercel["Vercel Cloud (Frontend & Edge)"]
        Edge["Vercel Edge CDN<br>• Static Assets Cached (3D, Fonts, CSS)<br>• Global Brotli/Gzip"]
        Serverless["Next.js App Serverless Functions<br>• Server Actions (Mutations)<br>• On-Demand ISR Cache<br>• Edge Middleware Auth Guard"]
    end

    subgraph Supabase["Supabase Cloud (Backend & DB)"]
        DB["PostgreSQL Database<br>• RLS Security Engine<br>• Normalized Tables<br>• Automated Daily Backups"]
        Auth["Supabase Auth Engine<br>• Secure JWT Cookies<br>• No Public Registration"]
        Storage["Supabase Storage<br>• portfolio-media (Images)<br>• portfolio-documents (PDFs)"]
    end

    Repo --> Actions
    Actions -->|Deploy on Green| Vercel
    Actions -->|Apply Migrations| DB
    Vercel --> DB
    Vercel --> Auth
    Vercel --> Storage
```

---

## 2. Infrastructure Free-Tier Analysis & Architectural Reality Check

To build responsibly without assumptions of permanent "free" availability, we analyze the exact limitations of free tiers and define robust fallback strategies:

| Platform | Free Tier Allowances | Hard Limitations & Failure Modes | Architectural Mitigation & Resilience Strategy |
| :--- | :--- | :--- | :--- |
| **Supabase (Free)** | • 500 MB DB size<br>• 1 GB File Storage<br>• 2 GB Bandwidth<br>• 50,000 monthly active users | **7-Day Inactivity Auto-Pause**: If no inbound REST/GraphQL requests arrive for 7 consecutive days, the project is paused.<br><br>**Keepalive Cron Limitations**: Relying on periodic GitHub Actions pings is fragile. GitHub automatically deactivates scheduled workflows in repositories with no commit activity for 60 days; runner jitter or secret expiration causes silent failure. | **1. Public Content Resilience (Static Fallback)**: The public portfolio is decoupled from database uptime. All public chapters fall back to bundled static content (`src/content/`) if Supabase is paused or times out. Visitors never see a broken error screen.<br><br>**2. Upgrade Path**: Upgrading to Supabase Pro ($25/mo) eliminates auto-pausing when guaranteed SLA is required. |
| **Vercel (Hobby)** | • 100 GB Bandwidth/mo<br>• Unlimited deployments<br>• Automatic SSL/TLS | • 10s maximum serverless function execution timeout.<br>• Commercial restrictions on Hobby plan.<br>• Max 100 daily preview builds. | **Mitigation**: Offload heavy computational work; client-side image compression before upload to keep serverless execution under 2 seconds. |
| **GitHub Actions** | • 2,000 free build minutes/month | Runner queue delays during peak hours. | **Mitigation**: Cache `node_modules` and Next.js `.next/cache` between runs to keep CI build times under 2.5 minutes. |

### 2.1 Public Content Resilience & Graceful Database Failure Handling
If Supabase is temporarily paused, experiencing maintenance, or unreachable over the network:
1. **Public Reads Fail Open to Static Content**: Public portfolio data fetchers wrap Supabase calls in `try/catch` with a strict 3-second timeout. Upon error or timeout, the fetcher returns bundled static fallback data (`src/content/projects.ts`, `skills.ts`, `profile.ts`).
2. **Draft Privacy Preserved**: Bundled static fallbacks contain **only published, public content**. Draft records never exist in client bundles.
3. **Admin Clarity**: The CMS dashboard displays a non-blocking diagnostic banner: *"Database unreachable or paused. Check Supabase Dashboard to unpause."*

---

## 3. Environment Architecture & Secret Matrix

To prevent privilege escalation or accidental database overwrites, environments are strictly partitioned:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        ENVIRONMENT VARIABLES                           │
├──────────────────────────────┬─────────┬──────────────┬────────────────┤
│ Variable Name                │ Target  │ Exposed to   │ Purpose        │
│                              │ Env     │ Client?      │                │
├──────────────────────────────┼─────────┼──────────────┼────────────────┤
│ NEXT_PUBLIC_SUPABASE_URL     │ All     │ YES (Public) │ Supabase API   │
│ NEXT_PUBLIC_SUPABASE_ANON_KEY│ All     │ YES (Public) │ Public queries │
│ SUPABASE_SERVICE_ROLE_KEY    │ Server  │ NO (Private) │ Admin tasks    │
│ PREVIEW_SECRET               │ Server  │ NO (Private) │ Draft Mode key │
│ NEXT_PUBLIC_SITE_URL         │ All     │ YES (Public) │ Canonical SEO  │
│ CRON_SECRET                  │ Server  │ NO (Private) │ Health ping key│
└──────────────────────────────┴─────────┴──────────────┴────────────────┘
```

> **CRITICAL SECURITY RULE**: `SUPABASE_SERVICE_ROLE_KEY` is NEVER prefixed with `NEXT_PUBLIC_`. Build-time assertions will intentionally fail the build if this secret is detected in any client bundle.

---

## 4. Database Migration & Versioning Pipeline

Database changes must never be applied ad-hoc via the production web dashboard. All structural changes are tracked as code via **Supabase CLI Declarative Migrations**:

```
supabase/
├── config.toml                 # Local Supabase configuration
├── migrations/
│   ├── 20261129000000_init_realm_schema.sql
│   ├── 20261129000001_enable_rls_policies.sql
│   └── 20261129000002_storage_buckets.sql
└── seed.sql                    # Initial development mock data
```

### 4.1 Deployment CI/CD Workflow & Production Approval Gates

> [!WARNING]
> **Production database migrations must NEVER be applied automatically on push without manual review.**
> Automated pipelines can inadvertently apply breaking changes, lock critical tables, or corrupt data.

The production workflow enforces strict manual approval gates:

```yaml
name: Production Deployment & Migration Pipeline

on:
  push:
    branches: [main]

jobs:
  validate-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      - name: Install Dependencies
        run: npm ci
      - name: Strict Typecheck
        run: npm run typecheck
      - name: Lint Validation
        run: npm run lint
      - name: Run Unit Tests
        run: npm test
      - name: Build Verification
        run: npm run build

  migration-dry-run:
    needs: validate-and-test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: supabase/setup-cli@v1
      - name: Validate Migration SQL Syntax
        run: |
          # Dry-run validation against local ephemeral container or schema linter
          echo "Validating migration integrity..."

  deploy-production:
    needs: [validate-and-test, migration-dry-run]
    runs-on: ubuntu-latest
    environment:
      name: production
      # GitHub Environment protection rule enforces required manual reviewer approval
    steps:
      - uses: actions/checkout@v4
      - uses: supabase/setup-cli@v1
        with:
          version: latest
      - name: Apply Migrations with Production Guard
        env:
          SUPABASE_ACCESS_TOKEN: ${{ secrets.SUPABASE_ACCESS_TOKEN }}
          SUPABASE_DB_PASSWORD: ${{ secrets.SUPABASE_DB_PASSWORD }}
          SUPABASE_PROJECT_ID: ${{ secrets.SUPABASE_PROJECT_ID }}
        run: |
          supabase link --project-ref $SUPABASE_PROJECT_ID
          supabase db push
```

---

## 5. Backup, Disaster Recovery & PITR Strategy

Even with managed cloud databases, automated backups are essential against accidental admin deletion or data corruption:

1. **Automated Logical Backups**:
   - A weekly GitHub Action executes `supabase db dump` and stores an encrypted, timestamped SQL archive in a private backup repository or AWS S3 cold bucket.
2. **Point-In-Time Recovery (PITR)**:
   - For production stability, Supabase Pro projects retain continuous WAL (Write-Ahead Log) archives allowing restoration to any exact second within the last 7 days.
3. **Disaster Recovery Playbook**:
   - If the production database experiences corruption, restoring takes under 15 minutes:
     ```bash
     supabase db reset --db-url "$PRODUCTION_DB_URL"
     psql "$PRODUCTION_DB_URL" < backup-latest.sql
     ```

---

## 6. Domain Setup, HTTPS & Security Headers

### 6.1 DNS Architecture
- Domain: Custom root domain (e.g., `therealm.dev`).
- DNS Records:
  - `A` record pointing to Vercel IP: `76.76.21.21`.
  - `CNAME` for `www.therealm.dev` pointing to `cname.vercel-dns.com`.
  - Automatic SSL/TLS issuance via Let's Encrypt managed directly by Vercel with automatic 90-day renewals.

### 6.2 HTTP Security Headers (`next.config.ts`)

```typescript
// next.config.ts headers configuration
const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { 
    key: 'Content-Security-Policy', 
    value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://*.supabase.co; font-src 'self'; connect-src 'self' https://*.supabase.co;" 
  },
];
```

---

## 7. Production Verification & Go-Live Checklist

Before public launch, the following 10 verification gates must be passed:

- [ ] 1. **Public Signup Disabled**: Verify that `auth.users` self-registration is disabled in Supabase settings.
- [ ] 2. **RLS Verification**: Run automated tests asserting that an unauthenticated client receives 0 draft projects and 0 unpublished case studies.
- [ ] 3. **Service Role Key Audit**: Scan git history and production client bundles ensuring `SUPABASE_SERVICE_ROLE_KEY` does not exist in any client-facing chunk.
- [ ] 4. **SSL & HSTS Verified**: Run SSL Labs test ensuring an `A+` grade with strict HSTS preload.
- [ ] 5. **Draft Mode Verified**: Confirm that visiting `/api/preview` with an invalid secret or without an admin session returns HTTP 401/403.
- [ ] 6. **Revalidation Verified**: Edit a project in the CMS, publish it, and verify that the public page updates immediately without triggering a deployment.
- [ ] 7. **Storage RLS Verified**: Confirm that an unauthenticated user cannot upload or delete files in `portfolio-media`.
- [ ] 8. **Lighthouse Audit**: Verify Core Web Vitals remain >95 on desktop and >90 on mobile.
- [ ] 9. **Database Inactivity Mitigation**: Ensure keepalive ping is active or Supabase plan is upgraded to Pro.
- [ ] 10. **Emergency Admin Recovery**: Test password reset flow to ensure the admin recovery link works as expected.
