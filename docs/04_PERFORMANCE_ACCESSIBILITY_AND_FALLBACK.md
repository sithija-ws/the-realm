# PERFORMANCE, ACCESSIBILITY & FALLBACK SPECIFICATION: THE REALM

**Version:** 2.0.0-FINAL  
**Product Category:** Interactive Software Engineering Portfolio  
**Author:** Principal Performance Engineer & Accessibility Specialist  
**Status:** Approved Architectural Direction  

---

## 1. Reference Hardware Targets & Core Web Vitals Benchmarks

To establish concrete engineering benchmarks for **THE REALM**, all performance modeling and budget targets are anchored against two specific reference device profiles for lab and physical-device testing:

1. **Mid-Range Laptop Profile (Benchmark Target):** HP Pavilion 15 (Intel Core i7-8565U, AMD Radeon 530 4GB, 8GB RAM). Target benchmark: 45–60 FPS at 1080p under medium tiering.
2. **Constrained Mobile Profile (Benchmark Target):** Redmi Note 10 Pro (Qualcomm Snapdragon 732G, Adreno 618 GPU, 6GB RAM). Target benchmark: 30–45 FPS at native resolution under constrained tiering.

> **Evaluation Rule**: Performance metrics and FPS targets are design benchmarks requiring physical-device testing under real operating conditions (thermal dissipation, OS background processes). No performance targets are represented as achieved results without documented empirical evidence.

### 1.1 Core Web Vitals Targets (Measured under Standard Conditions)

| Metric | Google "Good" Standard | Professional Mode Target (Standard 4G / Desktop) | Explore Mode Target (Throttled / 3D Canvas) | Measurement Condition & Enforcement |
| :--- | :--- | :--- | :--- | :--- |
| **LCP (Largest Contentful Paint)** | $\le 2.5\text{s}$ | **$\le 1.2\text{s}$** (Desktop) / **$\le 1.8\text{s}$** (Mobile) | **$\le 2.0\text{s}$** | Critical typography & DOM rendered via SSR/SSG prior to 3D. Measured under standard throttling; not a universal guarantee. |
| **INP (Interaction to Next Paint)** | $\le 200\text{ms}$ | **$\le 50\text{ms}$** | **$\le 100\text{ms}$** | Off-main-thread player movement; zero heavy React state in loops. |
| **CLS (Cumulative Layout Shift)**| $\le 0.1$ | **$\le 0.02$** | **$\le 0.05$** | Fixed viewport canvas; reserved aspect-ratio shells. |
| **FCP (First Contentful Paint)** | $\le 1.8\text{s}$ | **$\le 0.8\text{s}$** | **$\le 1.2\text{s}$** | Self-hosted variable WOFF2 fonts, inline critical CSS. |
| **TTFB (Time to First Byte)** | $\le 800\text{ms}$ | **$\le 200\text{ms}$** | **$\le 200\text{ms}$** | Edge caching & static generation. |

### 1.2 Byte & Memory Budgets (Verified Build Requirements)

| Asset Category | Professional Mode Budget | Explore Mode Budget | Strategy / Verification Mechanism |
| :--- | :--- | :--- | :--- |
| **Initial Critical JS** | **$< 115\text{kB}$** (gzipped) | **$< 160\text{kB}$** (gzipped) | Route-level splitting; Three.js dynamically deferred. |
| **3D Engine Bundle** | **0 kB (Verified Build Requirement)** | **$< 190\text{kB}$** (gzipped) | Tree-shaken R3F, Drei, Three.js modules. Verified by production bundle analysis. |
| **3D Geometry / Meshes** | **0 kB (Not loaded)** | **$< 1.2\text{MB}$** per realm | Draco / Meshopt compressed glTF/GLB binary. |
| **Textures & Shaders** | **0 kB (Not loaded)** | **$< 1.5\text{MB}$** total | WebP / KTX2 GPU-compressed textures. |
| **Fonts (Display + Prose + Mono)**| **$< 85\text{kB}$** total | **$< 85\text{kB}$** total | WOFF2 variable format, Latin character subset. |
| **VRAM / Heap Allocation** | **$< 35\text{MB}$** | **$< 160\text{MB}$** on mobile | Strict realm unmounting, procedural primitives first. |

---

## 2. Adaptive Hardware Tiering Engine

An automatic hardware profiler evaluates client capabilities on initial load and assigns an optimal **Performance Tier**:

```mermaid
graph TD
    Probe["Hardware & Preference Profiling"]
    Probe --> WGL{"WebGL 2.0 Available?"}
    WGL -- No --> Tier0["Tier 0: Professional Mode (Semantic 2D Fallback)"]
    WGL -- Yes --> Pref{"User Prefers 2D or Reduced Motion?"}
    Pref -- Yes --> Tier0
    Pref -- No --> Score{"Hardware Capability Score"}
    Score -- Low Mobile (Redmi Note 10 Pro) --> Tier1["Tier 1: Constrained 3D Mobile"]
    Score -- Mid-Range (HP Pavilion 15) --> Tier2["Tier 2: Balanced 3D Laptop"]
    Score -- High-End GPU --> Tier3["Tier 3: High-Performance Desktop"]
```

### 2.1 Tier Configuration Matrix

| Feature | Tier 0 (Professional Mode) | Tier 1 (Redmi Note 10 Pro) | Tier 2 (HP Pavilion 15) | Tier 3 (High-End Desktop) |
| :--- | :--- | :--- | :--- | :--- |
| **Rendering Engine** | Semantic HTML5/CSS | Three.js WebGL2 | Three.js WebGL2 | Three.js WebGL2 |
| **Device Pixel Ratio (DPR)**| Native | Clamped strictly to `1.0`| Dynamic `[1.0, 1.5]` | Dynamic `[1.0, 2.0]` |
| **Frameloop Mode** | N/A | Demand (`scheduleAmbientFrame`) | Demand (`scheduleAmbientFrame`) | Demand / 60 FPS cap |
| **Draw Calls** | **0 draw calls** | $< 18$ | $< 30$ | $< 45$ |
| **Real-time Shadows** | None | Disabled | Disabled | Soft directional shadows |
| **Portal Point Lights** | None | Disabled (emissive only) | Enabled (intensity 2.2) | Enabled (intensity 2.5) |
| **Particle Budget** | **0 particles** | 40 particles | 150 particles | 350 particles |
| **Post-Processing (Bloom)** | None | Disabled | Disabled | Subtle single-pass bloom |
| **Distant Monoliths** | None | 2 silhouettes | 4 silhouettes | 4 silhouettes |

---

## 3. Multi-Realm Asset Streaming & Memory Management

To prevent VRAM exhaustion and out-of-memory crashes on 6GB/8GB devices:
- **Active Realm Isolation:** Only the current realm (e.g., The Gate, The Worlds Built) is loaded into active memory.
- **Distant Realm Eviction:** When stepping through a portal, the previous realm's mesh buffers and materials are disposed of via `geometry.dispose()` and `material.dispose()`.
- **Procedural First:** Architectural structures are procedurally constructed using Three.js buffer geometries before introducing external asset binaries.

---

## 4. Animation Scheduling & Inactivity Suspension

Governed by the Phase 2.1.2 animation scheduling policy:
1. **Demand Rendering:** Ambient particles and breathing only request frames when actively moving via `scheduleAmbientFrame`.
2. **Hidden Tab Suspension:** When `document.hidden === true`, the Canvas frameloop automatically switches to `'never'`, disconnecting from `requestAnimationFrame` and yielding **0% CPU/GPU consumption**.
3. **Visibility Restoration:** When the user returns to the tab, the frameloop restores to `'demand'` and requests a fresh render frame.

---

## 5. WebGL Context Loss Recovery Policy

1. **Context Loss (`webglcontextlost`):**
   - Invokes `e.preventDefault()`.
   - Dispatches `setContextLost(true, false)`.
   - Instantly falls back to **Professional Mode** without crashing or displaying black screens.
2. **Context Restored (`webglcontextrestored`):**
   - Records `isContextRestorable: true`.
   - Preserves the safe 2D view and provides a persistent "Restore 3D Scene ↺" retry action.
   - Deliberate user retry increments `canvasKey`, mounting a fresh `<Canvas />` instance without memory leaks.

---

## 6. Accessibility & Inclusivity Specification

### 6.1 Reduced Motion (`prefers-reduced-motion: reduce`)
- **Explore Mode:** Automatically halts camera orbit damping, camera sway, and particle drift. Locks the camera at a static architectural vantage point (`[0, 0.5, 7.2]`).
- **Professional Mode:** Eliminates all spring animations, transitions become instant (`duration-0`), and all case studies are immediately readable.

### 6.2 Screen Reader & Keyboard Architecture
- Canvas elements are marked `aria-hidden="true"` and `pointer-events-none`.
- The semantic DOM tree mirrors all professional content with semantic headings (`<h1>` through `<h3>`), `<article>`, `<nav>`, and `<main>`.
- Skip link (`Skip to main content`) allows immediate jump to `#main-content`.
- Keyboard navigation supports `Tab`, `Shift+Tab`, `Enter`, `Escape`, and `WASD` / arrow keys.

### 6.3 Accessibility Compliance Standard
- **Baseline**: Full compliance with **WCAG 2.2 Level AA** across all pages, forms, navigation elements, and interactive components.
- **Enhanced Contrast (AAA where practical)**: All primary headings (`#f4ede4` at 15.6:1) and highlight tokens (`#f59e0b` at 9.4:1) achieve WCAG AAA contrast ratios against the dark obsidian background (`#070709`). Secondary elements meet WCAG AA (minimum 4.5:1 for body text, 3:1 for large text).
- **Focus Indicators**: High-contrast, non-obtrusive 2px focus rings with 2px offset on all interactive buttons, links, and form fields.

> [!NOTE]
> Physical device testing must be explicitly verified and documented; never claim physical hardware testing without real execution.
