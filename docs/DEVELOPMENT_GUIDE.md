# DEVELOPMENT & TOOLING GUIDE: THE REALM

**Version:** 2.0.0-FINAL  
**Product Category:** Interactive Software Engineering Portfolio  
**Status:** Approved Architectural Direction  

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
| `npm test` | Runs the automated unit and integration test suite via `tsx --test`. | **Must pass with 0 failures**. |
| `npm run typecheck` | Runs strict TypeScript compiler check (`tsc --noEmit`). | **Must pass with 0 errors**. |
| `npm run lint` | Runs Next.js ESLint validation. | **Must pass with 0 warnings/errors**. |
| `npm run build` | Compiles production assets and route bundles. | **Must pass with 0 errors**. |
| `npm run start` | Serves the compiled production build locally. | Production parity verification. |

---

## 3. Testing Both Presentation Modes

### Testing Mode A: Explore Mode (3D Exploration)
1. Run `npm run dev` and navigate to `http://localhost:3000`.
2. On devices with WebGL 2.0 and normal motion, Explore Mode activates automatically.
3. Controls:
   - **Keyboard:** `W`, `A`, `S`, `D` or Arrow keys to move avatar.
   - **Mouse:** Click and drag or right-click to control camera orientation.
   - **Touch:** Virtual touch joystick on left side, drag on right side to look.
   - **Interact:** Approach any terminal or portal ($< 2.5\text{m}$) and press `E` or tap prompt.

### Testing Mode B: Professional Mode (Direct Editorial Access)
1. Click **`VIEW PORTFOLIO`** in the persistent navigation bar, or click **`MODE: 3D`** to select **`Semantic 2D Mode`**.
2. Alternatively, force 2D mode in DevTools console:
   ```javascript
   localStorage.setItem('the-realm-mode-pref', '2d');
   location.reload();
   ```
3. Observe:
   - Three.js and `<canvas>` are completely unmounted (0 GPU draw calls).
   - High-contrast editorial layout renders immediately.
   - All 7 domains are directly accessible via section links and navigation shortcuts.

---

## 4. Environment Configuration

Copy `.env.example` to `.env.local` for local development:
```bash
cp .env.example .env.local
```

### Key Environment Variables
- `NEXT_PUBLIC_SUPABASE_URL`: Public URL of the Supabase project.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Public anonymous API key (safe for client).
- `SUPABASE_SERVICE_ROLE_KEY`: Server-only high-privilege key (never expose to client).
- `PREVIEW_SECRET`: Secret token for accessing Next.js Draft Mode preview.

> [!NOTE]
> **Resilience Guarantee**: If Supabase variables are left empty during initial development, THE REALM seamlessly falls back to bundled static content in `src/content/`. The application will never crash or present an error screen due to missing database credentials.

---

## 5. Route Group Boundaries & Bundle Discipline

The application strictly isolates public and administrative code using Next.js Route Groups:
- **`src/app/(public)`**: Public portfolio pages housing both Explore Mode and Professional Mode.
  - Three.js, R3F, and Drei are dynamically loaded strictly when Explore Mode is active.
  - Zero admin or CMS libraries are bundled into public routes.
  - Public initial First Load JS must remain $< 160\text{kB}$ ($< 115\text{kB}$ in Professional Mode).
- **`src/app/(admin)`**: Private administrative CMS. Bundles data tables, forms, and administrative controls. Excludes all 3D canvas libraries.
