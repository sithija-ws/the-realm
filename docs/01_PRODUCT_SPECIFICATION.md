# PRODUCT SPECIFICATION: THE REALM (INTERACTIVE SOFTWARE ENGINEERING PORTFOLIO)

**Version:** 2.0.0-FINAL  
**Product Category:** Interactive Software Engineering Portfolio  
**Author:** Principal Software Architect & Lead Experience Engineer  
**Status:** Approved Architectural Direction  

---

## 1. Executive Summary & Vision

### 1.1 The Vision
**THE REALM** is a premium, cinematic, interactive software engineering portfolio designed to showcase the journey, engineering mindset, and architectural capability of a Computer Science / ICT undergraduate specializing in **Software Systems**.

> [!IMPORTANT]
> **Core Product Principle:**
> **THE REALM must feel like an unforgettable 3D exploration experience while functioning as a highly practical professional portfolio.**  
> It is **NOT** a video game (no combat, no weapons, no quests, no artificial scoring).  
> It is **NOT** a conventional developer portfolio with a passive 3D background.  
> It is a professional portfolio presented through an interactive cinematic world.

The experience prioritizes professional credibility, usability, speed, and accessibility above all else.

### 1.2 Opening Behavior: Instant Entry
- **Zero Mandatory Gatekeeping:** Visitors enter immediately upon arrival.
- **No Mandatory Boot Sequence or Intro Cinematic:** Eliminates forced wait times, artificial progress bars, and modal onboarding friction.
- **Dual-Mode Availability from Millisecond Zero:** Visitors can immediately explore the 3D world or instantly switch to the editorial, zero-GPU **Professional Mode** with a single click.

### 1.3 Core Communication Goals
The portfolio communicates with absolute clarity:
1. **Who I Am:** Identity, academic foundation at the University of Kelaniya (BICT Hons, Faculty of Computing & Technology, Software Systems specialization), and engineering philosophy.
2. **What I Build:** Real full-stack, distributed, and systems-level applications (e.g., Edvora tuition platform).
3. **What Technologies I Work With:** Transparently categorized under the strict Three-Tier Honesty Protocol (Applied, Foundational, Active Exploration).
4. **How I Approach Engineering Problems:** Architecture Decision Records (ADRs), trade-off analysis, defensive programming, and mechanical sympathy.
5. **What Projects I Have Completed:** Forensic project case studies detailing architecture, security, edge cases, and genuine contributions.
6. **How to Contact Me:** Frictionless access to ATS-friendly resume, GitHub, LinkedIn, and direct communication channels.

---

## 2. Two Presentation Modes

THE REALM provides two distinct ways to experience the identical verified portfolio content. Both modes share the same single source of truth data layer.

```mermaid
flowchart TD
    subgraph SharedContentLayer["Shared Verified Portfolio Content (Single Source of Truth)"]
        D1["Domain 1: THE GATE (Identity & Introduction)"]
        D2["Domain 2: THE ORIGIN (Journey & Mindset)"]
        D3["Domain 3: THE KNOWLEDGE ARCHIVE (Competencies)"]
        D4["Domain 4: THE WORLDS BUILT (Project Case Studies)"]
        D5["Domain 5: THE ENGINEERING CHAMBER (ADRs & System Architecture)"]
        D6["Domain 6: THE EXPEDITION (Milestones & Evolution)"]
        D7["Domain 7: THE FINAL PORTAL (CV, Contacts, Links)"]
    end

    subgraph Nav["Persistent Dual-Mode Navigation Bar (Always Visible)"]
        NB["THE REALM Logo | VIEW PORTFOLIO | EXPLORE WORLD | PROJECTS | RESUME | CONTACT | 3D/2D"]
    end

    Nav -->|Default Route / Active Switch| ModeA["EXPLORE MODE (Primary Signature Experience)"]
    Nav -->|Shortcut / Direct Route / Low-Spec| ModeB["PROFESSIONAL MODE (Direct Portfolio Access)"]

    ModeA --- SharedContentLayer
    ModeB --- SharedContentLayer

    subgraph ModeAFeatures["Explore Mode Capabilities"]
        M1["Third-Person Explorable Avatar"]
        M2["Bounded 3D Architectural Environments"]
        M3["Smooth Follow Camera & User Look"]
        M4["Physical Spatial Portals"]
        M5["Interactive Terminal Artifacts"]
    end

    subgraph ModeBFeatures["Professional Mode Capabilities"]
        P1["High-Performance Editorial Layout"]
        P2["Zero Three.js / Zero GPU Overhead"]
        P3["Direct ATS Resume & Deep-Link Navigation"]
        P4["Immediate Case Study Breakdown"]
        P5["100% Screen Reader & Keyboard Accessible"]
    end

    ModeA --> ModeAFeatures
    ModeB --> ModeBFeatures
```

### 2.1 Mode A: EXPLORE MODE — Primary Signature Experience
The flagship visual identity and interactive documentary:
- **Third-Person Avatar:** Smoothly controlled humanoid/engineer avatar with responsive movement mechanics.
- **Bounded Environments:** Carefully designed brutalist obsidian architectural spaces with physical environment boundaries (no infinite voids or disorienting fall-offs).
- **Follow Camera:** Damped third-person orbit follow camera with user-controlled look and spatial collision detection.
- **Physical Portals:** Architectural gateways connecting distinct environmental realms (e.g., Gate -> Origin -> Knowledge Archive -> Project Worlds).
- **Interactive Discoveries:** Interacting with environmental monoliths, terminals, and artifacts reveals deep professional case studies and technical data.
- **Atmospheric Visuals:** Obsidian architecture, Forge Amber lighting accents, atmospheric depth fog, and tier-budgeted ambient embers.
- **Subtle Contextual Hints:** On-screen controls are subtly hinted (WASD / Arrows / Touch Virtual Joystick) and dismiss automatically once movement is registered.

### 2.2 Mode B: PROFESSIONAL MODE — Direct Portfolio Access
The information-first, ultra-fast, professional document:
- **Immediate Utility:** Tailored specifically for recruiters, hiring managers, and clients requiring instant evaluation (15–45 seconds).
- **Editorial Architectural Layout:** Sophisticated typography, high-contrast dark palette, technical schematics, and concise documentation without rectangular card fatigue.
- **Zero 3D Overhead:** Three.js and React Three Fiber are completely unmounted and excluded from the runtime bundle, yielding zero GPU strain and instant load times.
- **Comprehensive Coverage:**
  1. Professional Introduction & verified academic background.
  2. About & systems engineering mindset.
  3. Three-Tier Competency Matrix (Languages, Systems, CS Foundations, AI).
  4. Featured Projects with forensic architecture case studies.
  5. Systems Architecture Crucible & Architecture Decision Records (ADRs).
  6. Milestone Expedition timeline.
  7. ATS-friendly Resume download, GitHub, LinkedIn, and direct email copy.

---

## 3. Persistent Dual-Mode Navigation

Navigation is persistent, unobtrusive, and accessible at all times across both desktop and mobile viewports.

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [● THE REALM]    [VIEW PORTFOLIO]  [EXPLORE WORLD]  [PROJECTS]  [RESUME]  [CONTACT]      [2D/3D] [AUDIO]│
└────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

### 3.1 Key Shortcuts & Actions
- **THE REALM Logo:** Returns to the current mode's root anchor.
- **`VIEW PORTFOLIO` Shortcut:** Immediately transitions to Professional Mode, focusing the content without 3D exploration.
- **`EXPLORE WORLD` Shortcut:** Transitions into Explore Mode, spawning the visitor at the current domain's architectural coordinates.
- **`PROJECTS` Shortcut:** Directly opens the project showcase (in Professional Mode: scrolls directly to `#projects`; in Explore Mode: positions player at the entrance of The Worlds Built portal).
- **`RESUME` Shortcut:** Immediately triggers ATS-friendly PDF download or opens the `/resume` printable document.
- **`CONTACT` Shortcut:** Directly targets the contact and communication channels (`#contact`).
- **Mode Preference (3D / 2D):** Allows explicit override between WebGL Canvas and Semantic 2D rendering.
- **Audio Control:** Optional ambient audio toggle (defaults strictly to **muted** adhering to Zero-Autoplay Protocol).

### 3.2 Mobile Responsiveness
On tablet and mobile screens ($\le 1024\text{px}$), the horizontal bar collapses into a compact, accessible navigation drawer with touch targets $\ge 44 \times 44\text{px}$ and zero horizontal overflow.

---

## 4. Professional Content Architecture

Content is structured across seven shared domains. Both Explore Mode and Professional Mode map 1:1 to these domains without data duplication.

| Domain | Content Scope | Explore Mode Metaphor | Professional Mode Presentation |
| :--- | :--- | :--- | :--- |
| **1. THE GATE** | Identity, institution, core philosophy. | Monumental obsidian gate monolith with glowing amber portal. | Editorial hero statement, verified credentials panel, status badge. |
| **2. THE ORIGIN** | Personal background, university, mindset. | Stepped crystalline bedrock layered with architectural foundations. | Narrative journey, academic coursework, mechanical sympathy manifesto. |
| **3. THE KNOWLEDGE ARCHIVE** | Technical competencies, tools, CS theory. | Four glowing architectural sanctuaries with interactive data monoliths. | Three-Tier Competency Matrix (Applied, Foundational, Active Exploration). |
| **4. THE WORLDS BUILT** | Forensic project case studies (e.g., Edvora). | Distinct spatial containment pods connected by gateway bridges. | Forensic case studies with architecture diagrams, trade-offs, and live links. |
| **5. THE ENGINEERING CHAMBER** | System architecture, ADRs, trade-offs. | Central engine core / observation laboratory with schematics. | Interactive Architecture Decision Records viewer and systems debugging sandbox. |
| **6. THE EXPEDITION** | Genuine academic and technical milestones. | Vertical crystalline timeline etched into the canyon cliffside. | Clean chronological engineering roadmap and milestone history. |
| **7. THE FINAL PORTAL** | ATS resume, GitHub, LinkedIn, contact. | Colossal cosmic threshold reflecting forge-amber starlight. | One-click resume download, PGP key, contact terminal, verified links. |

---

## 5. Project Presentation Requirements

Project presentations follow an exhaustive, authentic engineering case study format:

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Project Overview & Problem Statement                     │
│    What real problem does this solve? Who is the user?      │
├─────────────────────────────────────────────────────────────┤
│ 2. My Actual Contribution & Scope                           │
│    Exact ownership boundaries (Frontend, DB schema, auth)   │
├─────────────────────────────────────────────────────────────┤
│ 3. Architecture & Data Flow                                 │
│    Interactive SVG / Mermaid topological diagram            │
├─────────────────────────────────────────────────────────────┤
│ 4. Technology Stack & Technical Justifications              │
│    Why Next.js? Why Supabase? Trade-offs analyzed           │
├─────────────────────────────────────────────────────────────┤
│ 5. Defensive Engineering & Security                         │
│    RLS policies, input validation, token refresh, CSP       │
├─────────────────────────────────────────────────────────────┤
│ 6. Challenges & Complex Edge Cases Overcome                 │
│    Race conditions, query optimization, timeout handling    │
├─────────────────────────────────────────────────────────────┤
│ 7. Retrospective & Lessons Learned                          │
│    What would be redesigned today? Honest technical debt    │
├─────────────────────────────────────────────────────────────┤
│ 8. Verified Artifact Links                                  │
│    GitHub repository, live preview, technical docs          │
└─────────────────────────────────────────────────────────────┘
```

> [!CAUTION]
> **Honesty Constraint:** All metrics and implementation details for projects such as **Edvora** must reflect genuine implementation reality. No fabricated customer metrics, revenue statistics, or fake performance benchmarks are permitted.

---

## 6. Experience & Visual Rules

To preserve architectural sophistication and professional seriousness:
- **No Excessive Rectangular Cards:** Rely on typographic scale, whitespace, hairline conduit dividers, and editorial layouts.
- **No Text-Heavy Walls:** Break prose into digestible technical statements, bulleted trade-offs, and structured data tables.
- **No Generic Progress Bars:** Never use "90% JavaScript" or "75% Python" vanity meters. Use the Three-Tier Competency Model.
- **No Decorative 3D Without Purpose:** Every 3D structure must represent a concrete content domain or provide spatial orientation.
- **No Game Mechanics:** No weapons, combat, health bars, inventory systems, or quest logs. The player is an explorer of technical knowledge.
- **No Forced Gameplay:** Visitors must never be forced to walk or jump to access technical documentation.

---

## 7. Visitor Journeys

```mermaid
sequenceDiagram
    autonumber
    actor V as Visitor / Recruiter
    participant App as THE REALM Gateway
    participant Nav as Persistent Navigation
    participant Explore as Mode A: Explore Mode (3D)
    participant Pro as Mode B: Professional Mode (2D)

    V->>App: Navigates to website
    App->>Nav: Mounts navigation with immediate shortcuts
    alt Wants Instant Professional Review (Recruiter / Lead)
        V->>Nav: Clicks "VIEW PORTFOLIO" or "PROJECTS"
        Nav->>Pro: Immediately displays Editorial Portfolio Mode (Zero GPU)
        Pro->>V: Reads case studies, inspects ADRs, downloads ATS Resume
    else Wants Signature Immersive Experience (Explorer)
        App->>Explore: Spawns Third-Person Avatar at The Gate
        V->>Explore: Moves avatar via WASD / Touch joystick
        Explore->>V: Discovers architectural portals & interactive terminals
        V->>Nav: Can toggle "VIEW PORTFOLIO" at any moment
    end
```

---

## 8. Technical Architecture Summary

- **Framework:** Next.js App Router (React 19, TypeScript strict mode).
- **Styling:** Tailwind CSS with Obsidian Void (`#070709`), Forge Amber (`#ff5c00`), Solar Gold (`#f59e0b`), and Blueprint Blue (`#38bdf8`) design tokens.
- **3D Pipeline:** Three.js, React Three Fiber, and Drei loaded strictly via dynamic code-splitting (`LazyCanvas.tsx`).
- **State Management:** Zustand store managing avatar coordinates, active domain, visual mode preference, hardware tiering, and audio.
- **Data Layer:** Single source of truth in typed TypeScript data modules (`src/content/`) synced with Supabase for the private CMS.
- **Performance Benchmark Targets:** Initial First Load JS $< 160\text{kB}$ (Explore Mode) and $< 115\text{kB}$ (Professional Mode); target benchmarks subject to physical-device testing: 45–60 FPS on mid-range laptop (HP Pavilion 15 equivalent) and 30–45 FPS on budget mobile (Redmi Note 10 Pro equivalent); automated fallback to 2D when WebGL is unavailable or frame rate drops below 20 FPS. Target LCP $< 1.2\text{s}$ desktop and $< 1.8\text{s}$ mobile 4G, subject to lab and field measurement.
- **Bundle Isolation Acceptance Criteria:** Professional Mode must have 0 kB Three.js / WebGL code loaded into the client bundle, verified by production build bundle analysis. Route groups alone do not isolate bundles; strict barrier imports and dynamic client boundaries ensure no 3D dependencies are loaded into Professional Mode.
- **Accessibility Baseline:** WCAG 2.2 Level AA compliance across all components as the strict baseline, with Level AAA contrast ratios (minimum 7:1 for normal body text) achieved where practical, full screen-reader DOM tree, keyboard navigation, and instant reduced-motion static scene support.
