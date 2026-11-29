# DEVELOPMENT & TOOLING GUIDE: THE REALM

**Version:** 1.0.0-PHASE0  
**Status:** Phase 0 Verified  

---

## 1. Quick Start & Prerequisites

### Prerequisites
- **Node.js**: `v20.x` or higher (verified on Node `v24.x`).
- **Package Manager**: `npm` (v10+).
- **Git**: v2.40+.

### Installation
Clone the repository and install the pinned dependencies:
```bash
npm install
```

---

## 2. Available Scripts

| Command | Purpose | Verification Gate |
| :--- | :--- | :--- |
| `npm run dev` | Starts local Next.js development server at `http://localhost:3000`. | Interactive local testing. |
| `npm run typecheck` | Runs strict TypeScript compiler check (`tsc --noEmit`). | **Must pass with 0 errors**. |
| `npm run lint` | Runs Next.js ESLint validation. | **Must pass with 0 warnings/errors**. |
| `npm run build` | Compiles production assets and route bundles. | **Must pass with 0 errors**. |
| `npm run start` | Serves the compiled production build locally. | Production parity verification. |

---

## 3. Environment Configuration

Copy `.env.example` to `.env.local` for local development:
```bash
cp .env.example .env.local
```

### Key Environment Variables
- `NEXT_PUBLIC_SUPABASE_URL`: Public URL of the Supabase project.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Public anonymous API key (safe for client).
- `SUPABASE_SERVICE_ROLE_KEY`: Server-only high-privilege key (never expose to client).
- `PREVIEW_SECRET`: Secret token for accessing Next.js Draft Mode preview.

> **Resilience Guarantee**: If Supabase variables are left empty during initial development, THE REALM seamlessly falls back to bundled static content in `src/content/`. The application will never crash or present an error screen due to missing database credentials.

---

## 4. Route Group Boundaries & Bundle Discipline

The application strictly isolates public and administrative code using Next.js Route Groups:
- **`src/app/(public)`**: Public portfolio pages. Bundles 3D graphics libraries (Three.js, R3F, GSAP). Excludes all admin and form libraries.
- **`src/app/(admin)`**: Private administrative CMS. Bundles data tables, forms, and administrative controls. Excludes all 3D canvas libraries.
