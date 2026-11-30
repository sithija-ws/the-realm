# TECHNICAL ARCHITECTURE & STACK SPECIFICATION: THE REALM

**Version:** 2.0.0-FINAL  
**Product Category:** Interactive Software Engineering Portfolio  
**Author:** Principal Software Architect & 3D Web Experience Engineer  
**Status:** Approved Architectural Direction  

---

## 1. Technology Stack Evaluation & Pinned Dependencies

Every dependency in **THE REALM** is strictly evaluated against bundle weight, runtime overhead, memory profile, maintenance burden, and fallback reliability.

| Technology | Status | Role & Purpose | Performance Cost | Alternatives Considered & Rejection Rationale |
| :--- | :--- | :--- | :--- | :--- |
| **Next.js (v15 / App Router)** | **Essential** | Application framework, SSR/SSG for Professional Mode, route groups, server actions, metadata/SEO. | ~80kB runtime. Zero-JS RSC delivery for initial DOM tree. | **Vite + React SPA**: Lacks native React Server Components for zero-JS semantic content delivery to search engines & crawlers.<br>**Astro**: Good for static content, but harder to orchestrate unified continuous R3F state across routes. |
| **React 19 & TypeScript (Strict)** | **Essential** | Declarative component tree, typed content collections, strict null checking, concurrent action hooks. | Standard React footprint. | **Vanilla JS**: Too unwieldy for multi-chapter exploration state and reactive 3D scene graphs.<br>**Vue/Svelte**: Excellent, but Three.js ecosystem (R3F, Drei) is vastly superior in React. |
| **Three.js** | **Selective (Explore Mode Only)** | WebGL/WebGPU 3D graphics engine: scene graph, camera, matrix calculations, materials, lights, shaders. | ~160kB min+gzip. Isolated strictly to Explore Mode. **Never loaded in Professional Mode.** | **Babylon.js**: Larger bundle, less ecosystem synergy with React UI components.<br>**Pure WebGL**: Hundreds of lines of boilerplate per primitive; unmaintainable for rich exploration worlds. |
| **React Three Fiber (R3F)** | **Selective (Explore Mode Only)** | Declarative bridge binding Three.js to React lifecycle, canvas resizing, pointer events, and unmount cleanup. | ~20kB. Negligible CPU overhead (compiles to Three.js calls outside React render loop). | **Imperative Three.js in `useEffect`**: Highly error-prone, prone to memory leaks, spaghetti lifecycle code when coordinating UI overlays. |
| **@react-three/drei** | **Selective (Tree-shaken)** | Utility abstractions: `AdaptiveDpr`, `Preload`, `Float`, `Html`, `shaderMaterial`. | Tree-shaken strictly for necessary helpers. | **Hand-rolled Drei utilities**: Reinventing camera rigs and canvas helpers wastes time; selective imports give best of both worlds. |
| **Tailwind CSS (v4)** | **Essential** | Zero-runtime CSS engine for HUD, Professional Mode editorial layout, typography, responsive breakpoints. | 0kB runtime (pure compiled CSS < 15kB). | **Styled Components / Emotion**: Runtime CSS-in-JS creates unnecessary CPU parsing overhead and style recalculations during interaction. |
| **Zustand** | **Essential** | Lightweight global store: Active mode (Explore vs Professional), player position, hardware tier, sound mute. | ~1.5kB. Zero boilerplate, zero context-re-render thrash. | **Redux Toolkit**: Overkill, high bundle weight.<br>**React Context**: Triggers full subtree re-renders during high-frequency events (like avatar coordinates or mouse look). |
| **Supabase (PostgreSQL + Auth + Storage)** | **Essential (CMS Backend)** | Managed relational database, Row Level Security, secure JWT authentication, and media storage. | Server-side execution. Client SDK ~18kB (gzipped) loaded selectively. | **Firebase / Firestore**: NoSQL lacks relational modeling required for skills/project junctions and forensic case study integrity.<br>**Custom Express/Node Backend**: Increased maintenance overhead and operational cost. |
| **@supabase/ssr** | **Essential (Server Auth)** | Cookie-based session management across Next.js Server Components, Server Actions, and Edge Middleware. | ~4kB server-side footprint. | **Traditional JWT in LocalStorage**: Susceptible to XSS token theft; cannot be read in Next.js Server Components. |

### 1.1 Pinned Stable Framework & Dependency Versions

| Package | Version Pin | Compatibility Notes |
| :--- | :--- | :--- |
| `next` | `^15.2.0` (LTS/Stable) | App Router, Server Actions, Edge Middleware, async request APIs. |
| `react` & `react-dom` | `^19.0.0` | React 19 concurrent features, Server Components, Action hooks. |
| `three` | `^0.174.0` | Standardized WebGL2 rendering engine. |
| `@types/three` | `^0.174.0` | Strict type definitions for Three.js. |
| `@react-three/fiber` | `^9.0.0` | R3F v9: Purpose-built with peer dependency `react: ^19`. |
| `@react-three/drei` | `^10.0.0` | Drei v10: Purpose-built with peer dependency `r3f: ^9` & `react: ^19`. |
| `tailwindcss` | `^4.0.0` | Tailwind v4 with `@tailwindcss/postcss`. |
| `zustand` | `^5.0.3` | Lightweight global store for UI mode, tier, and audio state. |
| `@supabase/supabase-js`| `^2.49.1` | Supabase JavaScript client with full TypeScript support. |
| `@supabase/ssr` | `^0.5.2` | Universal cookie-based auth client for Next.js App Router. |
| `typescript` | `^5.7.0` | Strict compilation (`strictNullChecks`, `noImplicitAny`). |

---

## 2. Two-Mode Application Architecture

THE REALM establishes an uncompromising architectural partition between the immersive **Explore Mode** and the high-speed **Professional Mode**.

```mermaid
graph TD
    Client["Browser Client Entry (http://localhost:3000)"]
    Profiler["Device & Preference Profiler (Tier 0-3, Motion, Mode)"]
    Store["Zustand Global Experience Store"]
    Nav["Persistent Navigation HUD"]

    Client --> Profiler
    Profiler --> Store
    Store --> Nav

    subgraph ExploreMode["MODE A: EXPLORE MODE (Signature Experience)"]
        CanvasContainer["LazyCanvas (Dynamic Import)"]
        R3F["React Three Fiber Scene Graph"]
        PlayerEngine["Third-Person Player Controller & Follow Camera"]
        WorldManager["Environment Manager & Spatial Portals"]
        DiscoveryEngine["Interaction & Discovery System (Artifact Terminals)"]
        
        CanvasContainer --> R3F
        R3F --> PlayerEngine
        R3F --> WorldManager
        R3F --> DiscoveryEngine
    end

    subgraph ProMode["MODE B: PROFESSIONAL MODE (Direct Portfolio Access)"]
        EditorialView["Semantic Editorial Document (Zero Three.js / Zero GPU)"]
        ProHero["1. Professional Introduction & Verified Credentials"]
        ProOrigin["2. Academic Journey & Systems Mindset"]
        ProMatrix["3. Three-Tier Competency Matrix"]
        ProProjects["4. Forensic Project Case Studies"]
        ProADR["5. Architecture Decision Records (ADRs)"]
        ProTimeline["6. Milestone Expedition Log"]
        ProContact["7. ATS Resume Download & Contact Channels"]
        
        EditorialView --> ProHero
        EditorialView --> ProOrigin
        EditorialView --> ProMatrix
        EditorialView --> ProProjects
        EditorialView --> ProADR
        EditorialView --> ProTimeline
        EditorialView --> ProContact
    end

    Store -->|selectedMode === 'explore' && hasWebGL| ExploreMode
    Store -->|selectedMode === 'professional' || !hasWebGL| ProMode

    Nav -.->|VIEW PORTFOLIO Shortcut| ProMode
    Nav -.->|EXPLORE WORLD Shortcut| ExploreMode
    Nav -.->|PROJECTS / RESUME Shortcuts| ProProjects
```

---

## 3. Exploration World Engine Architecture

The 3D exploration runtime is designed as a modular, lightweight engine built directly on top of Three.js and React Three Fiber without bloatware game engines.

```mermaid
flowchart LR
    subgraph InputSubsystem["1. Input & Controls Subsystem"]
        KBD["Keyboard (WASD / Arrows)"]
        MOUSE["Mouse Look & Pointer Lock / Drag"]
        TOUCH["Virtual Touch Joystick & Drag Look"]
    end

    subgraph ControllerSubsystem["2. Player & Camera Controller"]
        Kinematics["Kinematic Movement (Velocity, Acceleration, Damping)"]
        FollowCam["Damped Spring Arm Follow Camera"]
        Bounds["Environment Boundary Collision (AABB / Spatial Spheres)"]
    end

    subgraph EnvironmentSubsystem["3. Environment & Portal Manager"]
        RealmManager["Active Realm Manager (Gate, Origin, Archive, Worlds)"]
        Streaming["Asset Streaming & Chunk Unloader"]
        PortalTrigger["Portal Distance Trigger & Seamless Transitions"]
    end

    subgraph DiscoverySubsystem["4. Interaction & Discovery System"]
        Proximity["Proximity Detector (Radius < 2.5m)"]
        ContextHint["Contextual HUD Prompt ('Inspect Terminal [E]')"]
        ModalReveal["Modal Case Study / Technical Artifact Reveal"]
    end

    InputSubsystem --> ControllerSubsystem
    ControllerSubsystem --> EnvironmentSubsystem
    ControllerSubsystem --> DiscoverySubsystem
```

### 3.1 Third-Person Player Controller
- **Avatar Representation:** Stylized brutalist explorer silhouette/android using procedural geometry and low-poly GLTF mesh.
- **Locomotion:** Smooth acceleration, deceleration, and rotation slerp toward input direction.
- **Framerate Independence:** Movement math uses delta time integration (`position += velocity * delta`) clamped to prevent frame-hiccup clipping.

### 3.2 Follow Camera & Collision
- **Camera Rig:** Damped third-person orbit follow camera positioned at fixed offset (`[0, 1.8, 4.2]`) behind the avatar.
- **Look Controls:** Right-click drag or pointer-lock on desktop; two-finger or right-screen drag on mobile.
- **Environment Collision:** Sphere-cast and ray-cast ground detection ensure the camera never clips through walls or floors.

### 3.3 Movement & Environment Boundaries
- **Physical Boundaries:** Every realm is bounded by architectural monoliths, obsidian pylons, or invisible collision planes.
- **Safety Fallback:** If coordinates exceed bounding box limits, the controller clamps or respawns the player at the realm's designated spawn node.

### 3.4 Environment & Portal Manager
- **Domain Realms:** Each of the 7 content areas occupies an isolated architectural realm.
- **Portals:** Physical architectural archways with swirling Forge Amber filaments. Walking through a portal triggers an instantaneous camera transition to the target realm's entrance coordinates.
- **Memory Management:** Distant realms are unmounted from the scene graph, releasing geometry and texture buffers from VRAM.

### 3.5 Interaction & Discovery System
- **Discovery Nodes:** Interactive consoles, holographic schematics, and monolith terminals embedded within the world.
- **Proximity Trigger:** When the player is within $2.5\text{m}$, a subtle, accessible hint appears (`[E] Inspect Systems Architecture`).
- **Inspection View:** Pressing `[E]` or tapping pauses world movement and opens an editorial modal overlay displaying the verified technical case study or ADR.

---

## 4. Professional Mode Architecture & Route Isolation

Professional Mode is engineered for instant hiring evaluation, low-bandwidth resilience, and zero WebGL overhead:
- **Strict Bundle Isolation & Zero-3D Verification Requirement**: Route groups alone (`(explore)` vs `(professional)`) do **not** guarantee bundle isolation if shared root layouts, shared client contexts, or barrel imports (`index.ts`) import Three.js modules. To ensure isolation:
  - The root layout (`src/app/layout.tsx`) contains only shared HTML shell, fonts, and metadata.
  - Three.js, React Three Fiber, Drei, and 3D scenes are **never** imported statically in shared components, providers, or hooks.
  - Explore Mode utilizes isolated route-specific providers and dynamic client boundaries (`next/dynamic` with `ssr: false`).
  - Professional Mode routes (`/(professional)` or `/portfolio`) import only semantic HTML components, Tailwind styling, and SVG icons.
  - **Verified Build Requirement**: Production build bundle analysis must confirm **0 kB Three.js / WebGL code** in the client chunks for Professional Mode routes.
- **Server-Rendered Semantic HTML**: Delivers 100% crawlable, accessible HTML directly from Next.js server components with no client-side WebGL runtime.
- **Editorial Design System**: High-density technical communication using tabular grids, ASCII/Mermaid schematics, and deep-linkable section anchors (`#projects`, `#knowledge`, `#chamber`, `#resume`).
- **ATS Resume Integration**: Direct download capability for verified resume document when available.

---

## 5. Performance Benchmarks & Hardware Tiering

Reference hardware profiles used as evaluation targets:
1. **HP Pavilion 15 (Mid-Range Laptop Benchmark Target):** Intel Core i7-8565U, Radeon 530 4GB GPU, 8GB RAM. Target: 45–60 FPS at 1080p, medium quality.
2. **Redmi Note 10 Pro (Mobile Benchmark Target):** Qualcomm Snapdragon 732G, Adreno 618 GPU, 6GB RAM. Target: 30–45 FPS at native resolution, simplified shaders.

> **Note on Benchmarks**: Performance metrics and FPS targets are design benchmarks requiring validation on physical hardware devices under real operating conditions (thermal dissipation, background tasks). They are not represented as achieved performance without empirical measurement.

| Metric / Parameter | Tier 3 (High-End Desktop) | Tier 2 (Balanced / HP Pavilion 15 Target) | Tier 1 (Constrained / Redmi Note 10 Pro Target) | Tier 0 (Professional Mode / 2D Fallback) |
| :--- | :--- | :--- | :--- | :--- |
| **Experience Mode** | Explore Mode (3D) | Explore Mode (3D) | Explore Mode (3D) | **Professional Mode (2D)** |
| **Device Pixel Ratio (DPR)** | `[1, 2.0]` | `[1, 1.5]` | Clamped to `1.0` | Native display DPR |
| **Max Draw Calls** | $< 45$ | $< 30$ | $< 18$ | **0 WebGL draw calls** |
| **Particle Budget** | 350 particles | 150 particles | 40 particles | **0 particles** |
| **Real-time Shadows** | Soft directional shadows | Disabled | Disabled | Disabled |
| **Antialiasing** | Enabled (`antialias: true`) | Enabled (`antialias: true`) | Disabled (`antialias: false`) | N/A |
| **Asset Strategy** | High-res procedural + GLB | Compressed GLB + procedural | Low-poly procedural | **0 3D assets loaded** |
| **Initial JS Budget** | $< 160\text{kB}$ | $< 160\text{kB}$ | $< 160\text{kB}$ | **$< 115\text{kB}$** (Verified Build Requirement) |

---

## 6. Route Group Bundle Isolation

Next.js Route Groups preserve strict bundle boundaries:

```
src/app/
├── (public)/                 # Public Portfolio Route Group
│   ├── layout.tsx            # Public Layout (Persistent HUD, LazyCanvas, Mode Provider)
│   ├── page.tsx              # Main Orchestrator (Explore Mode & Professional Mode)
│   ├── projects/             # Standalone Projects Archive
│   │   ├── page.tsx          # All Projects Index
│   │   └── [slug]/page.tsx   # Forensic Case Study Detail Page
│   └── resume/               # Standalone ATS Printable Resume
│       └── page.tsx          # Clean CV Document
├── (admin)/                  # Private Admin CMS Route Group (Code-split entirely)
│   ├── layout.tsx            # Admin Authentication Guard & CMS Shell
│   ├── admin/                # CMS Dashboard & Case Study Editor
│   └── login/                # Secure Admin Sign-In
└── api/                      # System & Preview Route Handlers
```
