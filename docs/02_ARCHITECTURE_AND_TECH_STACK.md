# TECHNICAL ARCHITECTURE & STACK EVALUATION: THE REALM

**Version:** 1.0.0-PROPOSAL  
**Author:** Principal Software Architect & 3D Web Experience Engineer  
**Status:** Under Architectural Review  

---

## 1. Technology Stack Evaluation & Trade-Off Matrix

We do not adopt technologies because they are trendy. Every dependency in **THE REALM** is evaluated against bundle weight, runtime overhead, memory profile, maintenance burden, and fallback reliability.

| Technology | Status | Role & Purpose | Performance Cost / Overhead | Alternatives Considered & Rejection Rationale |
| :--- | :--- | :--- | :--- | :--- |
| **Next.js (v15 / App Router)** | **Essential** | Application framework, SSR/SSG for 2D fallback, metadata/SEO, edge caching, static asset serving. | ~80kB runtime. Fast initial server render. | **Vite + React SPA**: Lacks native React Server Components for zero-JS semantic content delivery to search engines & a11y crawlers.<br>**Astro**: Good for content, but harder to orchestrate unified React Three Fiber + GSAP continuous state. |
| **React 19 & TypeScript (Strict)** | **Essential** | Declarative component tree, typed content collections, strict null checking, modern concurrent features. | Standard React footprint. | **Vanilla JS**: Too unwieldy for multi-chapter state and reactive 3D scene graphs.<br>**Vue/Svelte**: Excellent, but Three.js ecosystem (R3F, Drei) is vastly superior in React. |
| **Three.js** | **Essential** | WebGL/WebGPU 3D graphics engine: scene graph, camera, matrix calculations, materials, lights, shaders. | ~160kB min+gzip. Moderate GPU memory if unmanaged. | **Babylon.js**: Larger bundle, less ecosystem synergy with React UI components.<br>**Pure WebGL**: Hundreds of lines of boilerplate per primitive; unmaintainable for rich cinematic worlds. |
| **React Three Fiber (R3F)** | **Essential** | Declarative bridge binding Three.js to React lifecycle, canvas resizing, pointer events, and component unmount cleanup. | ~20kB. Negligible CPU overhead (compiles to Three.js calls outside React render loop). | **Imperative Three.js in `useEffect`**: Highly error-prone, prone to memory leaks, spaghetti lifecycle code when coordinating multi-chapter UI overlays. |
| **@react-three/drei** | **Selective (Tree-shaken)** | Utility abstractions: `AdaptiveDpr`, `Preload`, `Float`, `Html`, `shaderMaterial`. | Can bloat bundle if entire package imported blindly. Must use selective tree-shaking. | **Hand-rolled Drei utilities**: Reinventing camera rigs and canvas helpers wastes time; selective imports give best of both worlds. |
| **GSAP & ScrollTrigger** | **Essential** | 60/120fps scrubbed camera timeline, spatial chapter transitions, scroll velocity dampening. | ~45kB. Exceptionally optimized DOM & variable interpolation. | **Framer Motion for scroll**: Framer Motion uses React state updates or springs that can jitter or drop frames when driving continuous Three.js camera coordinate scrub. GSAP runs directly in micro-RAF outside React render cycle.<br>**Native CSS Scroll-driven animations**: Insufficient cross-browser support (Safari lacks full support) and cannot easily bind to 3D matrix math. |
| **Framer Motion** | **Selective (UI Only)** | Micro-interactions in 2D DOM: chapter modal reveals, HUD drawer toggles, tooltip spring physics. | ~32kB. | **CSS Transitions / Tailwind animate**: Used for 80% of simple hover/fade transitions. Framer Motion is restricted to complex layout animations (e.g., project modal expand). |
| **Tailwind CSS (v4)** | **Essential** | Zero-runtime CSS engine for HUD, semantic 2D view, typography, responsive breakpoints. | 0kB runtime (pure compiled CSS < 15kB). | **Styled Components / Emotion**: Runtime CSS-in-JS creates unnecessary CPU parsing overhead and style recalculations during scroll. |
| **Zustand** | **Essential** | Ultra-lightweight reactive global state (Active chapter, GPU quality tier, sound mute, 2D/3D mode). | ~1.5kB. Zero boilerplate, zero context-re-render thrash. | **Redux Toolkit**: Overkill, high bundle weight.<br>**React Context**: Triggers full subtree re-renders during high-frequency events (like scroll position or mouse hover coordinates). |
| **Supabase (PostgreSQL + Auth + Storage)** | **Essential (CMS Backend)** | Managed relational database, Row Level Security, secure JWT authentication, and media storage. | Server-side execution. Client SDK ~18kB (gzipped) loaded selectively. | **Firebase / Firestore**: NoSQL lacks relational modeling required for skills/project junctions and forensic case study integrity.<br>**Custom Express/Node Backend**: Increased maintenance overhead and operational cost. |
| **@supabase/ssr** | **Essential (Server Auth)** | Cookie-based session management across Next.js Server Components, Server Actions, and Edge Middleware. | ~4kB server-side footprint. | **Traditional JWT in LocalStorage**: Susceptible to XSS token theft; cannot be read in Next.js Server Components. |

### 1.1 Pinned Stable Framework & Dependency Versions

To ensure deterministic builds, zero dependency drift, and proven peer-dependency compatibility across React 19, R3F, Drei, and Next.js, the following stable versions are selected and pinned:

| Package | Version Pin | Compatibility Notes |
| :--- | :--- | :--- |
| `next` | `^15.2.0` (LTS/Stable) | App Router, Server Actions, Edge Middleware, async request APIs. |
| `react` & `react-dom` | `^19.0.0` | React 19 concurrent features, Server Components, Action hooks. |
| `three` | `^0.174.0` | Standardized WebGL2 rendering engine. |
| `@types/three` | `^0.174.0` | Strict type definitions for Three.js. |
| `@react-three/fiber` | `^9.0.0` | R3F v9: Purpose-built with peer dependency `react: ^19`. |
| `@react-three/drei` | `^10.0.0` | Drei v10: Purpose-built with peer dependency `r3f: ^9` & `react: ^19`. |
| `gsap` | `^3.12.5` | ScrollTrigger, sub-pixel camera scrub outside React render cycle. |
| `tailwindcss` | `^4.0.0` | Tailwind v4 with `@tailwindcss/postcss`. |
| `zustand` | `^5.0.3` | Lightweight global store for UI mode, tier, and audio state. |
| `@supabase/supabase-js`| `^2.49.1` | Supabase JavaScript client with full TypeScript support. |
| `@supabase/ssr` | `^0.5.2` | Universal cookie-based auth client for Next.js App Router. |
| `typescript` | `^5.7.0` | Strict compilation (`strictNullChecks`, `noImplicitAny`). |

---

## 2. Dual-Track Architecture: The Parallel Pipeline

To guarantee 100% accessibility, recruiter efficiency, and zero-compromise performance, THE REALM implements a **Dual-Track Rendering Pipeline**:

```
                                    ┌───────────────────────┐
                                    │    NEXT.JS SERVER     │
                                    │  (SSR / SSG Content)  │
                                    └───────────┬───────────┘
                                                │ HTML + JSON
                                                ▼
                                    ┌───────────────────────┐
                                    │   BROWSER CLIENT      │
                                    │   (Feature Probing)   │
                                    └───────────┬───────────┘
                                                │
                 ┌──────────────────────────────┴──────────────────────────────┐
                 ▼                                                             ▼
     [WebGL 2.0 Supported +                                       [Low-End Device /
      Reduced Motion NOT requested +                               Prefers-Reduced-Motion /
      3D Mode Active]                                              No WebGL / User Chose 2D]
                 │                                                             │
                 ▼                                                             ▼
  ┌─────────────────────────────┐                               ┌─────────────────────────────┐
  │      3D SPATIAL TRACK       │                               │     ACCESSIBLE 2D TRACK     │
  │                             │                               │                             │
  │ • <canvas> Fixed Background │                               │ • Semantic HTML5 Page Flow  │
  │ • R3F Dynamic Scene Graph   │                               │ • Standard CSS Layout       │
  │ • GSAP Camera Timelines     │        SYNCED VIA             │ • Zero WebGL / GPU Draw     │
  │ • Floating Diegetic Overlays│ ◄───────────────────────────► │ • Instant Search & Scan     │
  │ • Shaders & Particle System │       ZUSTAND STORE           │ • 100% Screen Reader Tree   │
  │ • Adaptive Quality Scaling  │                               │ • Print / PDF Friendly      │
  └─────────────────────────────┘                               └─────────────────────────────┘
```

### 2.1 The Two Tracks Defined
1. **The 3D Spatial Track**:
   - A single, persistently mounted WebGL canvas (`position: fixed; inset: 0; z-index: 0; pointer-events: none`).
   - Interactive DOM layers live in an overlay container (`pointer-events: auto`).
   - As the visitor scrolls, GSAP ScrollTrigger updates camera vectors, shader uniforms, and chapter visibility based on scroll progress.
2. **The Accessible 2D Track**:
   - The DOM tree is rendered semantically with `<header>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>`.
   - Content is visible and styled beautifully even if JavaScript or WebGL fails entirely.
   - When the user clicks the **"2D Mode"** HUD toggle or when `prefers-reduced-motion` is detected, the WebGL canvas is safely paused/unmounted, releasing all GPU resources, and the layout shifts into a pristine, editorial-grade document view.

### 2.2 Route Group Bundle Isolation: Public vs Admin CMS
To strictly preserve the public portfolio's performance budget (< 160 kB initial JS), the application is partitioned using Next.js **Route Groups**:

```
src/app/
├── (public)/                 # Public Portfolio Route Group
│   ├── layout.tsx            # Public Layout (Canvas Mount, HUD, Theme Scripts)
│   ├── page.tsx              # Main Cinematic Orchestrator
│   ├── projects/             # Public Case Study Details
│   └── resume/               # Standalone ATS Resume
│   # BUNDLE INCLUDES: R3F, Three.js, GSAP, Canvas Shaders
│   # BUNDLE EXCLUDES: Any CMS, Form Editor, or Table Libraries
│
└── (admin)/                  # Private Admin CMS Route Group
    ├── layout.tsx            # Clean Admin Layout (Sidebar, Topbar, Auth Context)
    ├── admin/
    │   ├── login/            # Dedicated Auth Page
    │   ├── page.tsx          # Telemetry Dashboard
    │   ├── projects/         # Project Studio & Editor
    │   ├── skills/           # Skill Matrix Studio
    │   ├── profile/          # Profile & Bio Studio
    │   ├── timeline/         # Expedition Log Studio
    │   ├── engineering/      # ADR Studio
    │   ├── media/            # Supabase Storage Asset Manager
    │   └── settings/         # Site Configuration
    # BUNDLE INCLUDES: Admin UI controls, Data tables, Form validators
    # BUNDLE EXCLUDES: Zero Three.js, Zero R3F, Zero GSAP, Zero Shaders
```

---

## 3. WebGL Render Loop & State Synchronization

### 3.1 The Performance Trap to Avoid
The most common flaw in 3D websites is running an unconditional `requestAnimationFrame` loop at continuous 60/120fps while rendering static geometry, heating up mobile phones and draining battery.

### 3.2 Demand-Driven Rendering Strategy (`frameloop="demand"`)
- When the visitor is stationary and reading a case study, rendering is paused or throttled to idle mode (0–1 fps or idle particle drift).
- During scroll events, mouse movements over interactive 3D nodes, or active camera transitions, the canvas shifts to `frameloop="always"`.
- As soon as the animation settles (via GSAP `onComplete` or a 500ms debounce after scroll cessation), the loop gracefully throttles down to save battery.

```typescript
// Conceptual Synchronization Pattern
import { useFrame, useThree } from '@react-three/fiber';
import { usePortfolioStore } from '@/stores/portfolioStore';

export function SceneOrchestrator() {
  const isInteracting = usePortfolioStore((s) => s.isInteracting);
  const isScrolling = usePortfolioStore((s) => s.isScrolling);
  const { invalidate } = useThree();

  // Invalidate canvas frame whenever state requires visual refresh
  useEffect(() => {
    if (isInteracting || isScrolling) {
      invalidate();
    }
  }, [isInteracting, isScrolling, invalidate]);

  return <WorldEnvironment />;
}
```

### 3.3 State Synchronization between DOM & WebGL
To prevent React re-renders from polluting the WebGL render loop:
- High-frequency data (scroll offset, camera target coordinates, pointer NDC `(x, y)`) are stored in **mutable references** or direct Zustand transient subscriptions (`subscribeWithSelector`), bypassing React state setters.
- Low-frequency data (active chapter ID, audio mute state, graphics tier, project modal open) are stored in the Zustand store and trigger standard component re-renders only where needed.

---

## 4. Resource Lifecycle & Memory Management

Memory leaks in Three.js will crash browser tabs on mobile devices within minutes. We enforce a strict **Zero-Leak Discipline**:

### 4.1 Disposal Rules
1. **Geometries**: Every custom or standard `BufferGeometry` must have `.dispose()` called upon component unmount.
2. **Materials**: Every material and custom `ShaderMaterial` must be explicitly disposed.
3. **Textures**: Every image, envmap, or normal map texture must have `.dispose()` called on its WebGL texture handle.
4. **Render Targets**: Any custom `WebGLRenderTarget` used for post-processing must be explicitly freed.

```typescript
// hooks/useDispose.ts
import { useEffect } from 'react';
import * as THREE from 'three';

export function useDispose(objectRef: React.RefObject<THREE.Object3D>) {
  useEffect(() => {
    return () => {
      const obj = objectRef.current;
      if (!obj) return;

      obj.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
    };
  }, [objectRef]);
}
```

### 4.2 WebGL Context Loss & Recovery
Mobile operating systems will reclaim the WebGL context if backgrounded or if VRAM spikes.
- We attach listeners to `webglcontextlost` and `webglcontextrestored` on the canvas element.
- `webglcontextlost`: Event is prevented (`event.preventDefault()`), scene graph is safely suspended, and the UI seamlessly falls back to 2D Track with an informative banner.
- `webglcontextrestored`: Textures and shaders are safely re-instantiated without reloading the entire web page.

---

## 5. Proposed Repository Directory Structure

A clean, modular architecture separating 3D canvas components, DOM overlay components, content collections, and architectural hooks:

```
f:\PROJECTS\Cinematic Portfolio\
├── .github/
│   └── workflows/
│       ├── ci.yml                 # Lint, Typecheck, Unit Tests
│       └── lighthouse.yml         # Lighthouse CI Performance & A11y gate
├── docs/                          # Comprehensive Architectural Documentation
│   ├── README.md
│   ├── 01_PRODUCT_SPECIFICATION.md
│   ├── 02_ARCHITECTURE_AND_TECH_STACK.md
│   ├── 03_DESIGN_SYSTEM_AND_ART_DIRECTION.md
│   ├── 04_PERFORMANCE_ACCESSIBILITY_AND_FALLBACK.md
│   ├── 05_PHASED_IMPLEMENTATION_PLAN.md
│   ├── 06_CMS_AND_DATA_ARCHITECTURE.md
│   ├── 07_SECURITY_AUTH_AND_PREVIEW.md
│   └── 08_HOSTING_AND_DEPLOYMENT_STRATEGY.md
├── supabase/                      # Supabase Database Migrations & Config
│   ├── config.toml
│   ├── migrations/
│   │   ├── 20261129000000_init_realm_schema.sql
│   │   ├── 20261129000001_enable_rls_policies.sql
│   │   └── 20261129000002_storage_buckets.sql
│   └── seed.sql
├── public/
│   ├── assets/
│   │   ├── 3d/                    # Draco/Meshopt compressed GLB models
│   │   ├── audio/                 # Low-bitrate ambient spatial audio (< 150kB total)
│   │   ├── fonts/                 # Self-hosted WOFF2 variable fonts
│   │   └── textures/              # KTX2 / Basis Universal / WebP textures
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── app/                       # Next.js App Router (Partitioned via Route Groups)
│   │   ├── (public)/              # Public Portfolio (Zero CMS Bundle Contamination)
│   │   │   ├── layout.tsx         # Public Shell, Canvas Container, Theme
│   │   │   ├── page.tsx           # Main Cinematic Orchestrator (Chapters 0-7)
│   │   │   ├── projects/          # Dedicated Project Index & Case Study Detail
│   │   │   │   └── [slug]/page.tsx
│   │   │   └── resume/            # ATS-friendly Printable Resume
│   │   ├── (admin)/               # Private Admin CMS (Zero 3D Bundle Contamination)
│   │   │   ├── layout.tsx         # Enterprise Dark Admin Layout, Sidebar, Topbar
│   │   │   └── admin/
│   │   │       ├── login/         # Admin Login & Recovery
│   │   │       ├── page.tsx       # Telemetry Dashboard
│   │   │       ├── projects/      # Forensic Project Studio
│   │   │       ├── skills/        # Competency Matrix Studio
│   │   │       ├── profile/       # Bio & Philosophy Studio
│   │   │       ├── timeline/      # Milestone Log Studio
│   │   │       ├── engineering/   # ADR Studio
│   │   │       ├── media/         # Supabase Storage Media Library
│   │   │       └── settings/      # Site Configuration
│   │   ├── api/                   # System Route Handlers
│   │   │   ├── preview/route.ts   # Secure Next.js Draft Mode Activator
│   │   │   ├── exit-preview/route.ts
│   │   │   └── health/route.ts    # Inactivity Keepalive Endpoint
│   │   └── globals.css            # Tailwind directives, CSS variables & typography
│   ├── components/
│   │   ├── canvas/                # WebGL / Three.js / R3F Components (Public Only)
│   │   ├── dom/                   # Overlay UI, HUD & Chapter Content Cards (Public)
│   │   ├── fallback/              # High-Speed Semantic 2D Mode Components (Public)
│   │   ├── admin/                 # Admin CMS UI Components (Admin Only)
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Topbar.tsx
│   │   │   ├── DataTable.tsx
│   │   │   ├── FormField.tsx
│   │   │   ├── MediaUploader.tsx
│   │   │   └── ConfirmDialog.tsx
│   │   └── common/                # Shared UI Primitives (Buttons, Badges, Tooltips)
│   ├── content/                   # Typed Fallback Content & Initial Seeding
│   ├── hooks/
│   ├── lib/
│   │   ├── supabase/              # Supabase Client & Server Utilities
│   │   │   ├── client.ts          # Browser Client (Anon Key Only)
│   │   │   ├── server.ts          # Server Component Client (Cookie Auth)
│   │   │   ├── middleware.ts      # Edge Session Refresh Helper
│   │   │   └── admin.ts           # Server-only Admin Client (Service Role Key)
│   │   ├── constants.ts
│   │   ├── gsap.ts
│   │   └── telemetry.ts
│   ├── middleware.ts              # Edge Route Guard Protecting /admin
│   ├── shaders/
│   ├── stores/
│   └── types/
│       ├── content.ts
│       ├── database.ts            # Supabase Auto-Generated Schema Types
│       └── store.ts
├── .eslintrc.json
├── .gitignore
├── next.config.ts                 # Next.js Config (Transpile R3F, GLSL loader, security headers)
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts             # Custom Design Tokens & Typography Scale
└── tsconfig.json                  # Strict TypeScript Config
```

---

## 6. Deployment & Hosting Architecture (Vercel)

- **Edge Network**: Static assets (`.glb`, `.woff2`, `.webp`, `.svg`) are cached at the edge with immutable headers (`Cache-Control: public, max-age=31536000, immutable`).
- **Compression**: Brotli and Gzip automatic compression for JS/CSS chunks.
- **Security Headers**:
  - `Content-Security-Policy`: Disallowing unverified scripts and framing.
  - `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload`.
  - `X-Content-Type-Options: nosniff`.
  - `Referrer-Policy: strict-origin-when-cross-origin`.
- **Environment Parity**: Zero hardcoded credentials or API keys. Contact form integrates with a rate-limited edge serverless function or static mailto/encrypted channels.
