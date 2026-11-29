# PERFORMANCE, ACCESSIBILITY & FALLBACK SPECIFICATION: THE REALM

**Version:** 1.0.0-PROPOSAL  
**Author:** Principal Performance Engineer & Accessibility Specialist  
**Status:** Under Architectural Review  

---

## 1. Core Web Vitals Targets & Aggressive Performance Budgets

To ensure that **THE REALM** achieves world-class performance across both high-end gaming rigs and entry-level mobile devices, we enforce strict quantitative budgets:

### 1.1 Core Web Vitals Budgets (Mobile 4G & Low-Tier Devices)

| Metric | Google Standard | **THE REALM Target** | Enforcement Mechanism |
| :--- | :--- | :--- | :--- |
| **LCP (Largest Contentful Paint)** | ≤ 2.5 s | **≤ 1.6 s** | Critical text & HUD rendered via SSR/SSG before 3D loads. |
| **INP (Interaction to Next Paint)** | ≤ 200 ms | **≤ 80 ms** | Off-main-thread GSAP updates; no heavy React state in scroll loop. |
| **CLS (Cumulative Layout Shift)** | ≤ 0.1 | **≤ 0.02** | Fixed viewport canvas; reserved aspect-ratio shells for cards. |
| **FCP (First Contentful Paint)** | ≤ 1.8 s | **≤ 0.9 s** | Self-hosted subset fonts, inline critical CSS, zero render-blocking JS. |
| **TTFB (Time to First Byte)** | ≤ 800 ms | **≤ 150 ms** | Edge caching via Vercel Edge Network. |

### 1.2 Byte & Memory Budgets

| Asset Category | Maximum Compressed Budget | Strategy / Compression Format |
| :--- | :--- | :--- |
| **Initial Critical JS (HTML + CSS + Boot)** | **< 160 kB** (gzipped) | Route-level code splitting, dynamic imports for R3F. |
| **3D Engine Bundle (Three + R3F + Drei)** | **< 190 kB** (gzipped) | Tree-shaken imports, deferred until boot completes. |
| **3D Geometry / Meshes (All chapters)** | **< 1.8 MB** total | Draco / Meshopt compressed glTF/GLB binary. |
| **Textures (Environment maps & normal maps)** | **< 2.5 MB** total | KTX2 / Basis Universal GPU-compressed textures. |
| **Fonts (Display + Body + Monospace)** | **< 90 kB** total | WOFF2 variable format, Latin-1 character subset. |
| **Total Memory Allocation (VRAM / Heap)** | **< 180 MB** on mobile | Strict geometry instancing, low-res shadow maps. |

---

## 2. Adaptive Hardware Tiering Engine

Rather than forcing every device to render the same scene, an automatic hardware profiler classifies the client during Chapter 0 (System Boot) into one of four **Performance Tiers**:

```
                              ┌─────────────────────────────┐
                              │     HARDWARE PROFILER       │
                              │ (WebGL2, Memory, Cores, DPR)│
                              └──────────────┬──────────────┘
                                             │
             ┌────────────────┬──────────────┴────────────────┬────────────────┐
             ▼                ▼                               ▼                ▼
      [TIER 0: FALLBACK] [TIER 1: LOW MOBILE]          [TIER 2: BALANCED] [TIER 3: HIGH DESKTOP]
       No WebGL / A11y    Budget Mobile / Battery Mode  Modern Laptops     Gaming / High-End
```

### 2.1 Hardware Profiling Metrics

The profiler runs synchronously during Chapter 0 using non-blocking browser APIs:
- WebGL 2.0 availability and renderer string (detecting SwiftShader / software renderers).
- `navigator.hardwareConcurrency` (CPU cores).
- `navigator.deviceMemory` (RAM indicator).
- `window.devicePixelRatio`.
- Network connection downlink (`navigator.connection?.effectiveType`).
- Battery status & low-power mode (`navigator.getBattery()`).
- `window.matchMedia('(prefers-reduced-motion: reduce)')`.

### 2.2 Tier Configuration Matrix

| Feature | Tier 0 (Fallback 2D) | Tier 1 (Low Mobile) | Tier 2 (Balanced) | Tier 3 (Ultra / Desktop) |
| :--- | :--- | :--- | :--- | :--- |
| **Rendering Engine** | Semantic HTML5/CSS | Three.js WebGL2 | Three.js WebGL2 | Three.js WebGL2 |
| **Device Pixel Ratio (DPR)** | Native | Clamped to `1.0` | Dynamic `[1.0, 1.5]` | Dynamic `[1.0, 2.0]` |
| **Frameloop Mode** | N/A | Demand (`render on scroll`) | Demand / 60fps cap | Always / 120fps sync |
| **Real-time Shadows** | None | Disabled | Directional (1024²) | Soft PCF (2048²) |
| **Post-Processing (Bloom)** | None | Disabled | Selective Bloom | Full Bloom + Lens Noise |
| **Particle Count** | 0 | 250 (CPU instanced) | 1,500 (Instanced) | 6,000 (Shader compute) |
| **Geometry Level of Detail (LOD)**| None | Low-poly simplified | Standard | High-definition |
| **Texture Resolution** | None | 512×512 WebP | 1024×1024 KTX2 | 2048×2048 KTX2 |

Visitors can manually override their tier at any time via the persistent HUD quality selector.

---

## 3. WebGL Context Loss, Throttling & Graceful 2D Degradation

### 3.1 Failure Modes Handled
1. **No WebGL Support**: Automatically switches to Tier 0 without throwing uncaught exceptions.
2. **Context Loss (VRAM Eviction)**:
   - On mobile, switching tabs or receiving a phone call can cause the GPU process to kill WebGL.
   - We capture the `webglcontextlost` event:
     ```typescript
     canvas.addEventListener('webglcontextlost', (e) => {
       e.preventDefault();
       portfolioStore.getState().setContextLost(true);
       portfolioStore.getState().setMode('2d');
     }, false);
     ```
   - A non-intrusive HUD toast notifies the user: *"3D canvas paused to preserve memory. Viewing in 2D Mode."*
3. **Severe Frame Drops (Dynamic Jitter Recovery)**:
   - If the render loop detects frame times consistently exceeding 33ms (< 30fps) over 40 consecutive frames:
     - The engine automatically demotes the tier from Tier 3 → Tier 2, or Tier 2 → Tier 1.
     - Particle counts and DPR are halved on the fly without refreshing the page.

---

## 4. Accessibility (A11y) & Semantic Architecture

**THE REALM** is built on the principle that **3D must never be an obstacle to human or machine readers**.

### 4.1 Separation of Canvas & Content Tree
- The `<canvas>` element is strictly an ambient visual background:
  ```html
  <canvas aria-hidden="true" tabindex="-1" role="presentation" />
  ```
- All headings, biographies, skill taxonomies, project case studies, timelines, and contact channels are rendered as **first-class semantic HTML5**:
  ```html
  <main id="main-content" tabIndex="-1">
    <section id="entrance" aria-labelledby="heading-entrance">
      <h1 id="heading-entrance">...</h1>
    </section>
    <section id="knowledge" aria-labelledby="heading-knowledge">
      <h2 id="heading-knowledge">...</h2>
      <!-- Semantic Description Lists & Badges -->
    </section>
    <section id="projects" aria-labelledby="heading-projects">
      <h2 id="heading-projects">...</h2>
      <article id="project-1" aria-labelledby="proj-1-title">
        ...
      </article>
    </section>
  </main>
  ```

### 4.2 Keyboard Navigation & Focus Management
- **Skip Links**: The very first focusable element is a `<a href="#main-content" class="sr-only focus:not-sr-only">Skip to Primary Content</a>`.
- **Keyboard Traps Eliminated**:
  - Modal drawers (such as Project Case Study deep dives) trap focus properly via `aria-modal="true"`.
  - Pressing `Escape` closes any open drawer or modal and returns focus to the trigger button.
  - Arrow keys and `Tab` allow navigating between chapters, project cards, and skills.

### 4.3 Reduced Motion Protocol (`prefers-reduced-motion`)
- When the visitor has enabled reduced motion in their OS:
  - All GSAP scroll-jacking and camera spline dollies are disabled.
  - The site defaults directly into the **Accessible 2D Track**.
  - All CSS transitions are clamped to simple opacity fades (`duration: 150ms`).
  - Three.js particle simulations and rotating geometries are completely halted.

---

## 5. Asset Pipeline & Optimization Protocol

To prevent megabyte bloat, all 3D assets adhere to a strict production pipeline before entering the repository:

```
[Blender / CAD Model]
         │
         ▼
[glTF 2.0 Export (.glb)]
         │
         ▼
[glTF-Transform CLI Pipeline]
   ├── prune (remove unused nodes, textures, materials)
   ├── dedup (merge identical geometries and accessors)
   ├── resample (optimize animation keyframes)
   ├── draco or meshopt (compress vertex streams by 70–85%)
   └── to-ktx2 (convert textures to Basis Universal GPU format)
         │
         ▼
[Optimized Output: < 350 kB per chapter model]
```

### 5.1 Optimization Script Standard
Every model checked into `public/assets/3d/` must be processed via:
```bash
npx gltf-transform optimize input.glb output.glb \
  --draco \
  --texture-compress webp \
  --texture-size 1024 \
  --prune \
  --dedup
```

### 5.2 Shader Complexity Guidelines
- Custom fragment shaders must avoid heavy trigonometric functions inside nested loops.
- Avoid multiple dependent texture lookups in fragment shaders.
- Raymarching and screen-space reflections are strictly prohibited; ambient lighting is solved via pre-filtered cube environment maps and analytical point sources.

---

## 6. Admin CMS Performance Isolation & Caching Strategy

The introduction of an administrative CMS must **never degrade the public portfolio's performance budgets**.

### 6.1 Zero Bundle Contamination
1. **Route Group Isolation**: Because the public portfolio lives in `(public)` and the CMS lives in `(admin)`, Next.js outputs distinct JavaScript dependency chunks.
2. **Strict Boundary Enforcement**:
   - CMS form validation libraries (`zod`, `react-hook-form`), data table components, and image cropping utilities are **never imported in public routes**.
   - 3D dependencies (`three`, `@react-three/fiber`, `@react-three/drei`, `gsap`) are **never imported in admin routes**.
3. **AST Bundle Auditing**: Automated CI bundle analyzers verify that no admin chunk is downloaded during initial visitor page load.

### 6.2 On-Demand ISR & Cache Invalidation
- The public portfolio uses Next.js static data fetching (`fetch(..., { next: { tags: ['projects'] } })`) cached at the Vercel Edge.
- When an admin updates or publishes a project in the CMS, a Server Action invokes `revalidateTag('projects')` and `revalidatePath('/')`.
- The Edge cache is purged instantaneously (< 300ms globally), serving the new content to subsequent visitors with zero client-side lag and zero need to re-render the 3D scene from scratch.

### 6.3 Admin Dashboard Accessibility
- All CMS form inputs possess explicit `<label>` tags with matching `htmlFor` identifiers.
- Data tables support standard keyboard navigation (`Tab`, `Shift+Tab`, `Enter` to select row).
- Destructive modal dialogs enforce focus trapping and return focus to the trigger button upon dismissal.
