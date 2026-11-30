# ARCHITECTURAL BLUEPRINT & MASTER SYSTEM SPECIFICATION (v2.0.0-FINAL)
## Project Codename: THE REALM — Interactive Software Engineering Portfolio & CMS

> **Engineering Roles**: Principal Software Architect, Senior 3D Web Experience Engineer, Performance Engineer, Accessibility Specialist, Systems Designer.

---

## 1. Executive Summary: The Dual-Mode Portfolio Paradigm

**THE REALM** is a high-performance interactive software engineering portfolio built on Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, and React Three Fiber (R3F).

### Core Product Principle
**THE REALM must feel like an unforgettable 3D exploration experience while functioning as a highly practical professional portfolio.** It is not a video game (zero combat, zero quests, zero health bars, zero game mechanics) and not a passive 3D background gimmick. It is an engineering portfolio presented through an interactive architectural world.

### Two Presentation Modes

```mermaid
graph TD
    subgraph Gateway["Instant Entry (No Mandatory Boot Gate)"]
        Req[Visitor Enters Website] --> RouteGuard{Routing & Hardware Tiering}
    end

    subgraph Modes["Dual Presentation Architecture"]
        RouteGuard -->|Default Desktop / User Opt-in| ModeA["MODE A: EXPLORE MODE (3D World Engine)"]
        RouteGuard -->|Direct Link / Mobile / Recruiter Toggle| ModeB["MODE B: PROFESSIONAL MODE (2D Direct)"]
        
        ModeA <-->|Persistent Navigation Switcher| ModeB
    end

    subgraph WorldEngine["Mode A: Exploration World Engine"]
        ModeA --> Controller["Kinematic Third-Person Controller (WASD/Arrows/Stick)"]
        ModeA --> Camera["Follow Camera (Third-Person, Spring Arm, Occlusion Guard)"]
        ModeA --> Environment["Seven Interconnected Architectural Realms"]
        ModeA --> Interactivity["Proximity Terminals & Portals (Interaction Raycaster)"]
    end

    subgraph ProfessionalDoc["Mode B: Editorial Document"]
        ModeB --> Recruiter["Recruiter-First Scannable Layout"]
        ModeB --> CaseStudies["Deep Forensic Case Studies (Edvora, etc.)"]
        ModeB --> ArchDiagrams["Architecture SVGs, ADRs & Failure Post-mortems"]
        ModeB --> PerfZero["Verified Build Requirement: 0 kB Three.js in Client Bundle"]
    end

    subgraph SharedData["Shared Content Domain Model"]
        SharedDataStore[(Supabase PostgreSQL + Bundled Static JSON Fallback)]
        WorldEngine -.->|Terminal Content Overlay| SharedDataStore
        ProfessionalDoc -.->|Direct Editorial Content| SharedDataStore
    end
```

---

## 2. Route Architecture & Bundle Partitioning

Route groups alone do not isolate client bundles if shared root layouts or client providers import Three.js modules. Therefore, bundle isolation is enforced via:
- Clean root layout containing only document metadata and fonts.
- Strict import boundaries (no barrel files importing R3F or Three.js into shared contexts).
- Dynamic code splitting (`next/dynamic` with `ssr: false`) strictly confined to Explore Mode routes.
- **Verified Build Requirement**: Zero Three.js/WebGL modules loaded into Professional Mode client bundles, verified via production bundle analysis.

| Route Path | Experience Mode | Bundle Inclusions | Bundle Exclusions | Target Load Time (Throttled Benchmark) |
| :--- | :--- | :--- | :--- | :--- |
| `/` or `/(explore)` | **Explore Mode** | Three.js, R3F, Drei, Spring Arm, Player Controller, Shaders | **Zero CMS / Admin / Form modules** | Target LCP $< 2.0\text{s}$ (Throttled) |
| `/portfolio` or `/(professional)` | **Professional Mode** | Semantic HTML5, Tailwind CSS, Architecture SVGs, Lucide | **Zero Three.js / WebGL (Verified Build Req)** | Target LCP $< 1.2\text{s}$ Desktop / $< 1.8\text{s}$ Mobile |
| `/projects/[slug]` | **Forensic Case Study** | Deep Technical Editorial, ADRs, SVG Diagrams | **Zero 3D Engine Modules** | Target LCP $< 1.2\text{s}$ |
| `/resume` | **ATS Resume View** | Printable Clean Typography, ATS Formatting | **Zero 3D, Zero Heavy Scripts** | Target LCP $< 0.8\text{s}$ |
| `/admin/*` | **Private Admin CMS** | Supabase Auth, React Hook Form, Zod, CMS Studios | **Zero 3D World Engine Modules** | Authenticated |
| `/api/exit-preview` | **Draft Mode Clearer** | Next.js Serverless Handler | N/A | Edge Execution |

---

## 3. Exploration World Engine Architecture (Mode A)

### 3.1 Kinematic Player Controller
- **Locomotion**: Third-person bounded navigation using `WASD` / Arrow keys, virtual analog stick on touch devices, and gamepad support (`standard` mapping).
- **Physics Simplicity**: Custom kinematic bounding sphere/capsule and raycast collision detection against simplified floor/wall meshes; no heavyweight physics engine (Ammo.js/Cannon.js) required.
- **Velocity Smoothing**: Smooth acceleration and deceleration damping with variable movement speeds (walk: $3.2\text{ m/s}$, sprint: $6.0\text{ m/s}$).

### 3.2 Follow Camera System
- **Positioning**: Spherical coordinate orbital spring arm positioned behind and slightly above the avatar (default distance: $4.5\text{m}$, height offset: $1.8\text{m}$, target look offset: $1.2\text{m}$).
- **Mouse / Touch Look**: Right-drag or look stick rotates camera azimuth and elevation independently of character forward vector.
- **Occlusion Damping**: Camera raycasts toward the avatar; when architectural geometry intervenes, the spring arm pulls inward smoothly to prevent wall clipping.

### 3.3 Architectural Realms & Portals
- **Physical Realms**: Seven interconnected monolithic obsidian environments:
  1. **The Gate**: Monolithic threshold, ambient embers, identity reveal.
  2. **The Origin**: Brutalist foundations, Kelaniya BICT timeline, architectural pillar.
  3. **The Knowledge Archive**: Monolithic columns of engineering competencies with evidence links.
  4. **The Worlds Built**: Monumental project monoliths and portals leading to project case studies.
  5. **The Engineering Chamber**: Interactive laboratory showcasing architecture philosophies and ADRs.
  6. **The Expedition**: Timeline gallery of engineering milestones and certifications.
  7. **The Final Portal**: Monolithic transmission beacon, direct contact dispatch terminal.
- **Realm Portals**: Monumental archways with amber volumetric event horizons. Walking into a portal triggers smooth camera alignment and seamless realm streaming.

### 3.4 Proximity Discovery & Interaction Subsystem
- **Proximity Radii**: Terminals and monoliths radiate interaction trigger zones ($r \le 2.5\text{m}$).
- **Prompt UI**: When within range, an amber HUD prompt appears: `[E] ACCESS ARCHIVE` or touch tap.
- **Content Overlay**: Activating a terminal freezes avatar locomotion and slides open a high-legibility typographic terminal overlay detailing the project/skill without navigating away.

---

## 4. Professional Mode Architecture (Mode B)

- **Pure Editorial Experience**: Built for technical recruiters, hiring managers, and low-bandwidth environments.
- **Zero 3D JS (Verified Build Requirement)**: Next.js route isolation and strict import boundaries ensure `@react-three/fiber` and `three` are never requested or parsed.
- **Scannable Structure**:
  - **Hero Identity**: University of Kelaniya, BICT (Hons), Software Systems specialization, core stack.
  - **Forensic Case Studies**: Production platforms (e.g., Edvora Next.js/Supabase platform), architecture diagrams, performance metrics, and ADRs.
  - **Competency Matrix**: Grouped engineering skills with experience, categorized levels, and tangible evidence links.
  - **Engineering Philosophy**: Architecture principles, trade-offs, testing strategies, and post-mortems.
  - **Resume & Contact**: Direct PDF download (when verified file is present) and verified transmission channels.
- **Accessibility & Contrast**: Strict compliance with WCAG 2.2 AA as the baseline, with Level AAA contrast ratios (minimum 7:1) achieved where practical on body copy and headings. Full keyboard navigable landmark hierarchy.

---

## 5. Shared Content Domain Model

A single source of truth powers both presentation modes. Neither mode duplicates text or data:

```
┌────────────────────────────────────────────────────────────────────────┐
│                   SHARED CONTENT DATA LAYER (Supabase / JSON)          │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
         ┌──────────────────────────┴──────────────────────────┐
         ▼                                                     ▼
┌────────────────────────────────┐            ┌────────────────────────────────┐
│      MODE A: EXPLORE MODE      │            │   MODE B: PROFESSIONAL MODE    │
│  - Spatial 3D Monolith Meshes  │            │  - Semantic HTML5 Typography   │
│  - Proximity HUD Terminals     │            │  - Forensic Case Study Pages   │
│  - Volumetric Realm Atmosphere │            │  - Interactive Filtering Grid  │
│  - Ambient Audio Triggers      │            │  - Printable ATS Resume        │
└────────────────────────────────┘            └────────────────────────────────┘
```

### Content Domains
1. **Identity & Bio**: Software Systems undergraduate, University of Kelaniya, verified core facts.
2. **Projects & Case Studies**: Edvora platform, problem statements, architectures, ADRs, verified outcomes.
3. **Skill Matrix**: Systems engineering, TypeScript, React, Next.js, Go/Node, PostgreSQL, Docker, AWS.
4. **Timeline & Milestones**: Verified academic timeline, real-world development milestones.
5. **Architectural Decisions**: Engineering principles, trade-offs, concurrency models, security practices.
6. **Contact Channels**: Email, GitHub, LinkedIn, direct inquiry transmission form.

---

## 6. Performance Engineering & Reference Hardware Targets

### Reference Hardware Baselines (Benchmark Evaluation Targets)
1. **Mid-Range Laptop (Tier 2 Target)**: HP Pavilion 15 (Intel Core i7-8565U, AMD Radeon 530 4GB GPU, 8GB RAM). Target benchmark: 45–60 FPS at 1080p, medium tiering.
2. **Mobile Baseline (Tier 1 Target)**: Xiaomi Redmi Note 10 Pro (Snapdragon 732G, Adreno 618, 6GB RAM). Target benchmark: 30–45 FPS at native resolution, simplified shaders.
3. **Low-Tier Fallback (Tier 0 Target)**: Automatic recommendation and fallback to Professional Mode (Semantic 2D) if WebGL fails, frame rate $< 20\text{ fps}$ persistently, or low memory detected.

> *Note*: Frame rates are target benchmarks subject to physical-device testing under varying workloads; they are not represented as achieved performance without empirical measurement.

### Asset Streaming & VRAM Management
- Only the **active realm and immediate adjacent realm** exist in memory.
- When traversing a portal, distant realm meshes and textures are disposed of via `.dispose()` to prevent memory leaks and VRAM exhaustion.
- `frameloop="demand"` renders frames only upon player movement, camera pan, or particle delta.

---

## 7. Revised 10-Phase Implementation Roadmap

| Phase | Title | Core Deliverable | Mode Availability |
| :---: | :--- | :--- | :--- |
| **0** | **Architecture & Shared Content Model** | Comprehensive documentation, database schema, data models | Spec Complete |
| **1** | **Professional Mode & Shared Content Integration** | Fast, scannable, recruiter-first 2D portfolio with full project case studies | **Professional Mode LIVE** |
| **2** | **Third-Person Movement & Locomotion Prototype** | Kinematic character controller, follow camera, bounded collision arena | Prototype Canvas |
| **3** | **Exploration World Engine & Interaction Framework** | Proximity terminals, portal transitions, multi-realm streaming, HUD | World Engine Alpha |
| **4** | **Realm 1: The Gate** | Monolithic threshold environment, ambient embers, identity reveal terminal | Gate Realm Live |
| **5** | **Realm 2 & 3: The Origin & The Knowledge Archive** | Kelaniya academic timeline monoliths, competency matrix pillars | Realms 1-3 Linked |
| **6** | **Realm 4: The Worlds Built (Case Studies)** | Project monoliths, interactive deep-dive terminals, Edvora showcase | Realms 1-4 Linked |
| **7** | **Realm 5: The Engineering Chamber** | Systems architecture laboratory, interactive ADR selector | Realms 1-5 Linked |
| **8** | **Realm 6 & 7: The Expedition & The Final Portal** | Engineering milestones gallery, monolithic transmission terminal | Full World Connected |
| **9** | **Integration, Polish, Accessibility & Release** | Audio engine, cross-device profiling, bundle audit, release hardening | Production Release |

---

## 8. Permanent Architectural Guardrails

1. **Recruiter Accessibility Guarantee**: Professional Mode is fully realized in Phase 1 and remains permanently accessible throughout all future phases via direct URL and persistent UI toggle.
2. **Bundle Discipline**: Professional Mode routes shall never bundle Three.js, R3F, or WebGL libraries.
3. **Content Truth**: Zero invented statistics, unverified client names, or exaggerated employment histories.
4. **No Mandatory Boot Gate**: Visitors enter the application immediately; exploration is invited, never forced.
