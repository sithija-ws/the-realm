# PHASED IMPLEMENTATION PLAN & RISK MITIGATION: THE REALM

**Version:** 1.0.0-PROPOSAL  
**Author:** Principal Software Architect & Release Engineer  
**Status:** Under Architectural Review  

---

## 1. Phased Implementation Roadmap

To avoid chaotic monolithic code generation and ensure zero regression at every stage, development is divided into **twelve sequential, verifiable phases**. Each phase has explicit prerequisites, deliverables, and verification criteria.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ PHASE 0: FOUNDATION, TOOLING & STRICT TYPE SYSTEM                          │
│ Initial Next.js 15, Strict TS, Tailwind 4 Tokens, Zustand Store, Git Hooks   │
├─────────────────────────────────────────────────────────────────────────────┤
│ PHASE 1: DUAL-TRACK ARCHITECTURE & DEVICE PROFILER                          │
│ Tier detection, WebGL probing, Semantic DOM layout, Accessible 2D Track     │
├─────────────────────────────────────────────────────────────────────────────┤
│ PHASE 2: CHAPTER 0 (BOOT) & ASSET PIPELINE                                  │
│ Telemetry initialization, real progressive asset loader, skip to 2D         │
├─────────────────────────────────────────────────────────────────────────────┤
│ PHASE 3: 3D CORE CANVAS & CHAPTER 1 (THE ENTRANCE)                          │
│ Fixed WebGL canvas, R3F Scene, GSAP Camera Spline Rig, Monolith environment │
├─────────────────────────────────────────────────────────────────────────────┤
│ PHASE 4: CHAPTER 2 (ORIGIN) & CHAPTER 3 (KNOWLEDGE REALM)                   │
│ Three-tier honest skill taxonomy, interactive constellation, story vignettes│
├─────────────────────────────────────────────────────────────────────────────┤
│ PHASE 5: CHAPTER 4 (WORLDS BUILT - PROJECTS SHOWCASE)                       │
│ Project portals, architecture diagrams, deep-dive forensic modals           │
├─────────────────────────────────────────────────────────────────────────────┤
│ PHASE 6: CHAPTER 5 (ENGINEERING CHAMBER) & CHAPTER 6 (EXPEDITION LOG)       │
│ ADR viewer, system sandbox, trade-off matrix, chronological timeline        │
├─────────────────────────────────────────────────────────────────────────────┤
│ PHASE 7: CHAPTER 7 (THE FINAL PORTAL) & TRANSMISSION CHANNELS               │
│ Closing gateway, contact terminal, ATS-friendly printable CV route          │
├─────────────────────────────────────────────────────────────────────────────┤
│ PHASE 8: SUPABASE DATA ARCHITECTURE, MIGRATIONS & RLS POLICIES              │
│ Declarative DDL migrations, tables, constraints, storage buckets, RLS rules │
├─────────────────────────────────────────────────────────────────────────────┤
│ PHASE 9: ADMIN AUTHENTICATION, EDGE MIDDLEWARE & CMS DASHBOARD              │
│ Supabase Auth setup, HTTP-only cookie session guard, clean admin UI shell   │
├─────────────────────────────────────────────────────────────────────────────┤
│ PHASE 10: CMS STUDIOS, MEDIA MANAGER & SECURE PREVIEW ENGINE                │
│ Projects CRUD, 10 case study fields, Next.js Draft Mode, revalidation hooks │
├─────────────────────────────────────────────────────────────────────────────┤
│ PHASE 11: PRODUCTION HOSTING, CI/CD PIPELINE & SECURITY HARDENING           │
│ Vercel + Supabase connection, GitHub Actions, RLS audit, Lighthouse >95/90  │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Granular Phase Specifications & Definitions of Done (DoD)

### Phase 0: Foundation, Tooling & Strict Type System
- **Deliverables**:
  - Clean Next.js App Router project initialized with TypeScript strict mode enabled (`noImplicitAny`, `strictNullChecks`).
  - Tailwind CSS configured with custom color palette (`obsidian`, `basalt`, `amber`, `gold`, `ash`).
  - Zustand stores created (`portfolioStore.ts` for active chapter, performance tier, audio state, 2D/3D toggle).
  - TypeScript interfaces for all content collections (`types/content.ts`).
  - Seed content files populated with honest placeholder schemas ready for user real data.
- **Verification / DoD**:
  - `npm run build` succeeds with zero TypeScript or lint errors.
  - Test suite passes.

### Phase 1: Dual-Track Architecture & Device Profiler
- **Deliverables**:
  - `useDeviceTier` hook implementing the hardware profiling engine (detecting WebGL2, CPU cores, RAM, reduced motion).
  - Persistent HUD component with Mode Switcher (3D vs 2D), Chapter quick-jump, and Tier indicator.
  - Pure semantic HTML5 layout for the **Accessible 2D Track**.
  - Skip-to-content links and keyboard focus trap primitives.
- **Verification / DoD**:
  - Site renders cleanly in pure 2D mode when JavaScript is enabled or disabled.
  - Mode toggle switches between 3D placeholder and 2D layout without page reload.
  - Tab navigation smoothly focuses through all HUD controls in logical order.

### Phase 2: Chapter 0 (System Boot) & Asset Pipeline
- **Deliverables**:
  - `BootOverlay.tsx` diagnostic console displaying real hardware telemetry and asset initialization.
  - Real `THREE.DefaultLoadingManager` hooks tracking actual bytes and shader compilation (no artificial timer).
  - "Bypass to 2D" button immediately interactive from millisecond 0.
- **Verification / DoD**:
  - Boot screen dismisses smoothly as soon as assets are ready.
  - Zero simulated percentage counters.

### Phase 3: 3D Core Canvas & Chapter 1 (The Entrance)
- **Deliverables**:
  - R3F Canvas container with `AdaptiveDpr` and demand-based frameloop.
  - `CameraRig` driven by GSAP ScrollTrigger along a smooth Bezier spline.
  - Procedural / optimized Monolith geometry with obsidian rock textures and glowing amber circuit filaments.
  - Subtle floating atmospheric dust particles.
- **Verification / DoD**:
  - Scrolling smoothly translates camera coordinates without jitter.
  - 60fps sustained on mobile; 120fps on desktop.
  - Three.js resource cleanup verified on component unmount.

### Phase 4: Chapter 2 (The Origin) & Chapter 3 (The Knowledge Realm)
- **Deliverables**:
  - Chapter 2 storytelling vignette highlighting education and systems engineering philosophy.
  - Chapter 3 interactive skill constellation representing 4 sanctuaries (Languages, CS Foundations, Systems, AI).
  - Visual badges enforcing the **Three-Tier Honesty Protocol** (Applied / Foundational / Exploring).
- **Verification / DoD**:
  - Every skill clearly displays its verified category and honest depth.
  - Selecting any node reveals evidence links or projects without blocking reading flow.

### Phase 5: Chapter 4 (The Worlds Built - Projects Showcase)
- **Deliverables**:
  - Floating 3D project portals reflecting individual project telemetry.
  - Comprehensive Project Deep-Dive Modal featuring all 10 architectural criteria (Problem, Architecture, Tech, Challenges, Solutions, Security, Testing, Metrics, Lessons, Links).
  - Interactive Mermaid or clean SVG architecture diagrams.
- **Verification / DoD**:
  - Case studies provide deep, credible technical substance.
  - Modals trap focus, close on `Esc`, and preserve scroll position.

### Phase 6: Chapter 5 (The Engineering Chamber) & Chapter 6 (The Expedition Log)
- **Deliverables**:
  - Interactive Architecture Decision Record (ADR) viewer.
  - Interactive systems demonstration (e.g., Cache Hit/Miss latency simulator or Debounce/Throttle visualizer).
  - Chronological Expedition Log timeline detailing education, milestones, and challenges overcome.
- **Verification / DoD**:
  - ADRs demonstrate genuine software engineering trade-off analysis.
  - Visualizer operates cleanly at 60fps without triggering React subtree re-renders.

### Phase 7: Chapter 7 (The Final Portal) & Transmission Channels
- **Deliverables**:
  - 3D Gateway Ring geometry with rotating volumetric event horizon shader.
  - Transmission terminal (contact form with instant validation, copy-to-clipboard email, PGP fingerprint).
  - Standalone, ATS-friendly printable resume route (`/resume`).
  - Direct verified links to GitHub, LinkedIn, and email.
- **Verification / DoD**:
  - Contact interaction works seamlessly with keyboard.
  - One-click copy email provides visual and accessible screen-reader feedback.

### Phase 8: Supabase Data Architecture, Migrations & RLS Policies
- **Deliverables**:
  - Declarative SQL migrations created in `supabase/migrations/` defining tables for Profiles, Projects, Skills, ADRs, Timeline, Media, and Site Configuration.
  - Custom Enums and Check constraints enforcing data integrity and the Three-Tier Honesty Protocol.
  - Strict Row Level Security (RLS) policies granting anonymous public read access ONLY to published records.
  - Storage bucket definitions (`portfolio-media`, `portfolio-documents`) with admin-only upload/delete RLS policies.
- **Verification / DoD**:
  - Migration script applies cleanly to Supabase without errors.
  - Automated RLS assertions confirm unauthenticated queries return 0 draft records.

### Phase 9: Admin Authentication, Edge Middleware & CMS Dashboard
- **Deliverables**:
  - Supabase Auth setup with disabled public registration and secure manual admin provisioning script.
  - Next.js Edge Middleware (`middleware.ts`) enforcing session validation and `is_admin` database checks on `/admin/*`.
  - Clean, modern enterprise dark CMS shell (`src/app/(admin)/layout.tsx`) with Sidebar, Topbar, and telemetry cards.
  - Login page (`/admin/login`) with rate-limiting, error handling, and password reset capability.
- **Verification / DoD**:
  - Unauthorized requests to `/admin/*` are immediately redirected to `/admin/login`.
  - Authenticated admin access displays live telemetry (project counts, draft counts, storage health).

### Phase 10: CMS Project Studio, Media Manager & Secure Preview Engine
- **Deliverables**:
  - Forensic Project Studio supporting all 10 case study fields, slug generator, and status transitions (Draft ➔ Published).
  - Skills Studio enforcing Three-Tier Honesty badges and relational project tagging.
  - Media Library with client-side image compression, alt text editor, and direct Supabase Storage integration.
  - Next.js Draft Mode preview engine (`/api/preview` and `/api/exit-preview`) allowing authenticated draft previews.
  - Server Action on-demand revalidation (`revalidateTag`, `revalidatePath`).
- **Verification / DoD**:
  - Admin can author a draft project and preview it securely in the public layout.
  - Publishing a project immediately updates the public portfolio without code deployment.
  - Deleting or editing content invalidates edge cache cleanly.

### Phase 11: Production Hosting, CI/CD Pipeline & Security Hardening
- **Deliverables**:
  - GitHub Actions deployment workflow automating linting, type-checking, unit tests, and Supabase migrations.
  - Vercel production hosting integration with custom domain, automated SSL/TLS, and security headers.
  - DevTools memory leak audit: 50 scroll cycles without detached DOM or uncollected WebGL textures.
  - Automated Axe-core scanner and Lighthouse audit across Desktop and Mobile.
  - Supabase 7-day inactivity mitigation keepalive cron job.
- **Verification / DoD**:
  - Lighthouse Accessibility score: **100**.
  - Lighthouse Performance score: **≥ 95 (Desktop) / ≥ 90 (Mobile)**.
  - Public initial bundle remains < 160 kB (zero CMS bundle contamination).
  - All 10 Production Verification Checklist gates pass.

---

## 3. CMS Testing Plan & Quality Assurance Gates

| Test Suite | Scope & Objective | Automation Tool / Target | Pass Criteria |
| :--- | :--- | :--- | :--- |
| **RLS Policy Suite** | Assert unauthenticated users cannot read draft projects or mutate any table. | Jest / Supabase Local Test Container | 100% assertions pass; 0 data leaks. |
| **Edge Auth Guard** | Verify unauthenticated or non-admin users cannot access `/admin/*`. | Playwright E2E / Next.js Test | Returns HTTP 307 redirect to `/admin/login`. |
| **Draft Mode Isolation** | Test `/api/preview` with invalid secrets and verify 401/403. | Integration Test | Invalid secret returns 401; unauthenticated returns 403. |
| **Cache Revalidation** | Verify `revalidateTag` purges Edge cache upon project publication. | Next.js Server Action Test | Public endpoint serves fresh data immediately. |
| **Bundle Isolation** | Ensure zero admin libraries (`zod`, table icons) leak into public JS. | `@next/bundle-analyzer` | Public JS bundle contains 0 admin modules. |

---

## 4. Architectural Risk Matrix & Mitigation Strategies

| Risk | Severity | Probability | Mitigation Strategy |
| :--- | :--- | :--- | :--- |
| **Mobile GPU Overheating & Battery Drain** | **HIGH** | HIGH | Implement `frameloop="demand"`. Pause canvas rendering completely when user is stationary or reading modals. Clamp mobile DPR to `1.0`. Eliminate real-time dynamic shadow passes on mobile. |
| **Scroll Desync between GSAP & R3F Canvas** | **HIGH** | MEDIUM | Avoid driving camera via React state hooks. Bind GSAP `ScrollTrigger` updates directly to mutable Three.js vector references (`camera.position.set(...)`) inside GSAP's internal render ticker. |
| **WebGL Context Loss on Mobile Tab Switch** | **HIGH** | HIGH | Catch `webglcontextlost` on `<canvas>` element. Prevent default, immediately fail over to the 2D Track, and display a non-intrusive recovery toast. When `webglcontextrestored` fires, rehydrate geometries safely. |
| **Large JavaScript Bundle Size** | **MEDIUM** | HIGH | Dynamically import Three.js, R3F, and Drei using `next/dynamic` with `ssr: false`. Ensure initial critical HTML payload contains only lightweight DOM, CSS, and boot logic (< 160 kB). Route groups `(public)` and `(admin)` guarantee zero CMS bundle leakage. |
| **Supabase Free-Tier Inactivity Auto-Pause** | **MEDIUM** | HIGH | Free-tier Supabase projects pause after 7 days without API requests. Mitigate via a scheduled GitHub Actions cron job hitting `/api/health` every 48 hours, or budget for Supabase Pro ($25/mo). |
| **Privileged Key Leakage (Service Role Key)** | **CRITICAL** | LOW | `SUPABASE_SERVICE_ROLE_KEY` is strictly a server-only environment variable. AST build assertion fails the build if prefixed with `NEXT_PUBLIC_` or found in client files. |
| **Screen Reader / Assistive Tech Inaccessibility** | **HIGH** | LOW | Completely decouple 3D visuals from the DOM content tree. Mark canvas as `aria-hidden="true"`. All engineering text, projects, and skills exist in semantic HTML tags (`<section>`, `<article>`, `<h1>`-`<h3>`, `<button>`). |
| **Three.js Memory Leaks on Chapter Transitions** | **HIGH** | MEDIUM | Implement a centralized `useDispose` lifecycle hook that traverses geometries, materials, and textures to call `.dispose()` upon unmount. Monitor heap snapshot in Chrome DevTools. |

---

## 4. User Collaboration & Content Intake Protocol

To ensure 100% authenticity and zero fabrication:
1. **Real Content Sourcing**: We will provide clearly commented, type-safe content template files in `src/content/`.
2. As we proceed through the implementation phases, the user will be asked to provide:
   - Specific project names, problem statements, and real architectures.
   - Real GitHub repository links and demo URLs.
   - Verified list of skills and their honest depth (Applied vs Foundational vs Exploring).
   - Real academic institutions, degree titles, and milestone dates.
3. If specific content is not yet available, standard, clearly designated schema placeholders (e.g., `[PROJECT_NAME_PENDING_INPUT]`) will be used with zero fabricated accomplishments.
