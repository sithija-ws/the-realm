# PHASED IMPLEMENTATION PLAN & RISK MITIGATION: THE REALM

**Version:** 2.0.0-FINAL  
**Product Category:** Interactive Software Engineering Portfolio  
**Author:** Principal Software Architect & Release Engineer  
**Status:** Approved Architectural Direction  

---

## 1. Updated Implementation Roadmap Overview

To maintain engineering discipline and prevent monolithic regressions, THE REALM follows a **10-Phase Incremental Architecture Plan** (Phase 0 through Phase 9).

> [!IMPORTANT]
> **Continuous Usability Principle:**  
> **Professional Mode must never be postponed until the end.** It is constructed early (Phase 1) and must remain 100% usable, testable, and accessible throughout all subsequent development phases.

```mermaid
flowchart TD
    P0["Phase 0: Final Documentation & Architecture Alignment"]
    P1["Phase 1: Professional Mode IA & Shared Content Model"]
    P2["Phase 2: Third-Person Movement Prototype"]
    P3["Phase 3: Exploration World Engine & Interaction Framework"]
    P4["Phase 4: THE GATE Environment"]
    P5["Phase 5: THE ORIGIN & KNOWLEDGE ARCHIVE"]
    P6["Phase 6: WORLDS BUILT & Project Case Studies"]
    P7["Phase 7: ENGINEERING CHAMBER"]
    P8["Phase 8: EXPEDITION & FINAL PORTAL"]
    P9["Phase 9: Integration, Accessibility, Performance & Release"]

    P0 --> P1
    P1 --> P2
    P2 --> P3
    P3 --> P4
    P4 --> P5
    P5 --> P6
    P6 --> P7
    P7 --> P8
    P8 --> P9

    style P1 fill:#111116,stroke:#ff5c00,stroke-width:2px
    style P4 fill:#111116,stroke:#ff5c00,stroke-width:2px
    style P6 fill:#111116,stroke:#ff5c00,stroke-width:2px
    style P9 fill:#111116,stroke:#ff5c00,stroke-width:2px
```

---

## 2. Granular Phase Specifications & Definitions of Done (DoD)

### Phase 0: Final Documentation & Architecture Alignment
- **Focus:** Complete architectural synchronization across all documentation.
- **Deliverables:**
  - Comprehensive update of all 10 architecture and specification documents.
  - Finalized two-mode application architecture (Explore Mode + Professional Mode).
  - Defined shared content schema for all seven domains.
  - Pinned stable framework versions and reference hardware budgets.
- **Review Gate / DoD:**
  - Zero code modifications during Phase 0.
  - Explicit architectural approval from project owner.

### Phase 1: Professional Mode Information Architecture & Shared Content Model
- **Focus:** The practical, recruiter-first foundation and shared data layer.
- **Deliverables:**
  - Complete, responsive editorial layout for Professional Mode (`/` with 2D active).
  - Direct navigation system (`VIEW PORTFOLIO`, `EXPLORE WORLD`, `PROJECTS`, `RESUME`, `CONTACT`).
  - Strict typed data modules in `src/content/` for all 7 domains (verified Edvora details only).
  - Standalone `/resume` route with printable, ATS-friendly styling.
  - Zero-Three.js runtime isolation verified via bundle analysis (verified build requirement: 0 kB Three.js/WebGL in Professional Mode client bundle).
- **Review Gate / DoD:**
  - First Load JS $< 115\text{kB}$ target verified via production build stats.
  - Professional Mode fully accessible meeting WCAG 2.2 AA baseline and AAA contrast where practical.
  - Automated unit tests for all content access functions and schemas.

### Phase 2: Third-Person Movement Prototype
- **Focus:** Core character locomotion and camera physics in an isolated sandbox.
- **Deliverables:**
  - Kinematic avatar controller with smooth WASD/arrow locomotion.
  - Damped third-person orbit follow camera with mouse-look and touch-drag look.
  - Framerate-independent movement math (`velocity * delta`).
  - Virtual on-screen joystick for mobile touch devices.
  - Basic flat testing grid with collision boundaries.
- **Review Gate / DoD:**
  - Smooth 60 FPS movement without jitter or camera wall-clipping.
  - Automatic control hints appear and fade upon first input.

### Phase 3: Exploration World Engine & Interaction Framework
- **Focus:** The foundational subsystems that power all 3D realms.
- **Deliverables:**
  - Environment Manager supporting dynamic realm mounting and asset eviction.
  - Portal Subsystem: Architectural gateway triggers that transition avatar coordinates.
  - Discovery & Inspection Subsystem: Proximity detection ($< 2.5\text{m}$) triggering editorial case study overlays.
  - Contextual interaction prompts (`[E] Inspect Terminal` / Touch button).
  - Integration with Phase 2.1.2 Animation Scheduler (demand rendering, tab suspension).
- **Review Gate / DoD:**
  - Stepping into a portal cleanly unloads previous realm geometry from VRAM.
  - Opening an inspection modal pauses avatar locomotion and displays crystal-clear DOM text.

### Phase 4: THE GATE Environment
- **Focus:** First fully realized exploration realm.
- **Deliverables:**
  - Monumental brutalist obsidian monolith, lateral buttresses, and terraced foundation.
  - Emissive Forge Amber portal opening with ambient ember particles.
  - Welcome terminal revealing academic identity and engineering philosophy.
  - Physical exit portal leading to Domain 2 (The Origin).
  - Static 3D camera fallback for `prefers-reduced-motion` users.
- **Review Gate / DoD:**
  - Verified credentials display matches University of Kelaniya BICT (Hons).
  - Target benchmark performance: 45–60 FPS on mid-range laptop profile and 30–45 FPS on budget mobile profile under benchmark conditions.

### Phase 5: THE ORIGIN & KNOWLEDGE ARCHIVE
- **Focus:** Academic journey and the Three-Tier Competency Matrix realms.
- **Deliverables:**
  - **The Origin Realm:** Crystalline bedrock layered with computer science foundations.
  - **The Knowledge Archive Realm:** Four architectural sanctuaries (Languages, CS Foundations, Systems, AI).
  - Interactive data monoliths displaying competencies categorized strictly under the Honesty Protocol.
- **Review Gate / DoD:**
  - Zero unverified skill percentages or progress bars.
  - Each Applied skill links to a verified project or ADR artifact.

### Phase 6: WORLDS BUILT & Project Case Studies
- **Focus:** Real software systems showcase and forensic case studies.
- **Deliverables:**
  - Floating containment pods representing projects (including Edvora).
  - Interactive terminals launching the 8-part engineering case study modal.
  - Architectural topological diagrams (SVG / Mermaid).
  - Direct external links to verified GitHub repositories and live deployments.
- **Review Gate / DoD:**
  - Edvora case study contains only verified implementation facts.
  - Recruiter in Professional Mode can deep-link directly to any project case study.

### Phase 7: THE ENGINEERING CHAMBER
- **Focus:** Systems architecture laboratory and decision analysis.
- **Deliverables:**
  - Central engine core realm with mechanical schematics.
  - Architecture Decision Records (ADRs) inspection terminal.
  - Trade-off matrix visualizer (Consistency vs Availability, Build vs Buy).
  - Systems debugging concept sandbox.
- **Review Gate / DoD:**
  - ADR viewer operates seamlessly in both 3D modal and Professional Mode section.

### Phase 8: THE EXPEDITION & FINAL PORTAL
- **Focus:** Milestones and frictionless communication.
- **Deliverables:**
  - **The Expedition:** Chronological milestone wall etched into obsidian cliffs.
  - **The Final Portal:** Monumental cosmic threshold with transmission terminal.
  - One-click ATS resume download, verified LinkedIn/GitHub links, and PGP fingerprint.
- **Review Gate / DoD:**
  - Contact channels verified with visual copy feedback.
  - Print/PDF resume route renders cleanly across all modern browsers.

### Phase 9: Integration, Accessibility, Performance & Release
- **Focus:** End-to-end hardening, audit compliance, and deployment.
- **Deliverables:**
  - Full end-to-end testing suite (Explore Mode + Professional Mode).
  - Performance profiling on reference hardware (HP Pavilion 15, Redmi Note 10 Pro).
  - Lighthouse audit verification ($\ge 95$ Performance in Professional Mode, $\ge 90$ in Explore Mode).
  - WCAG 2.2 AA accessibility sign-off (with AAA contrast where practical).
  - Final documentation and production build release.
- **Review Gate / DoD:**
  - Zero console errors, zero memory leaks, zero horizontal overflow.
  - Explicit sign-off from project owner before production launch.

---

## 3. Comprehensive Risk Mitigation Matrix

| Risk Factor | Impact | Likelihood | Mitigation Strategy |
| :--- | :--- | :--- | :--- |
| **Recruiter Impatience with 3D** | High | High | **Persistent Navigation:** `VIEW PORTFOLIO` and `PROJECTS` shortcuts immediately bypass 3D with zero load delay. |
| **Low-End Mobile VRAM Crash** | Critical | Medium | **Realm Unloading & Tier 1:** Distant realms are evicted; DPR clamped to 1.0; auto-demotion to Professional Mode on context loss. |
| **Motion Sickness in 3D** | High | Low | **Reduced Motion Support:** Follow camera damping is disabled; static 3D hero framing or pure 2D editorial view. |
| **Out-of-Sync Content** | High | Low | **Single Source of Truth:** Both modes read from the identical typed `src/content/` modules and Supabase database. |
| **Browser Remote Debugging Flakiness**| Medium | Medium | **Dual-Engine Inspection:** Headless Chromium/Edge CDP CLI scripts for automated screenshotting + explicit manual verification steps. |
