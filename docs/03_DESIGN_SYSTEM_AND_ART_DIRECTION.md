# DESIGN SYSTEM & ART DIRECTION: THE REALM

**Version:** 2.0.0-FINAL  
**Product Category:** Interactive Software Engineering Portfolio  
**Author:** Lead UX Designer & 3D Art Director  
**Status:** Approved Architectural Direction  

---

## 1. Aesthetic Vision: Obsidian & Forge Amber

**THE REALM** departs sharply from generic developer portfolios and noisy video-game tropes. It firmly rejects:
- ❌ Garish purple/cyan cyber-neon grids.
- ❌ Cliché matrix code rain or floating binary noise.
- ❌ Cookie-cutter glassmorphic bubble templates and card clutter.
- ❌ Jarring, unmotivated camera spins and disorienting parallax stunts.
- ❌ Gamified mechanics: no weapons, combat, health bars, inventory systems, or quest logs.

Instead, the aesthetic language is rooted in **Architectural Brutalism meets Futuristic Engineering**:
- **Obsidian & Basalt:** Monumental, ancient crystalline rock surfaces representing the enduring, unyielding foundation of computer science.
- **Burning Amber & Forge Filaments:** Warm, volcanic luminescent conduits woven through the architecture, symbolizing the energy, logic, and active execution of living software systems.
- **Deep Void & Controlled Shadows:** Chiaroscuro lighting where darkness is intentional and highlights are precise, focusing the visitor's attention on engineering artifacts.
- **Atmospheric Depth:** Microscopic, subtle ash particles and volumetric mist giving physical scale and presence to the floating structures.

---

## 2. Design Tokens & Color Palette

The color system is engineered with **WCAG 2.2 Level AA compliance as the strict baseline**, achieving **Level AAA contrast ratios** (e.g. Ash White `#f4ede4` at 15.6:1, Solar Gold `#f59e0b` at 9.4:1) for body copy and headings across both 3D overlays and 2D editorial layouts where practical. All text meets or exceeds WCAG 2.2 AA contrast requirements (minimum 4.5:1 for normal text, 3:1 for large text).

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ Obsidian Void      #070709   (Deep Canvas Background & Shadow Wells)        │
│ Basalt Surface     #111116   (Primary Container & Section Background)       │
│ Slate Border       #26262e   (Subtle Structural Outlines & Hairline Dividers)│
│ Forge Amber        #ff5c00   (Primary Brand, Conduits, Active Portals)      │
│ Solar Gold         #f59e0b   (Secondary Accent, Applied Skills, Highlights) │
│ Ash White          #f4ede4   (Primary Typography & High-Contrast Headings)  │
│ Ghost Silver       #9ca3af   (Secondary Prose, Captions & Metadata)         │
│ Telemetry Green    #10b981   (Production-Ready / Applied Competence Status) │
│ Blueprint Blue     #38bdf8   (Foundational Theory Status)                   │
│ Research Violet    #a855f7   (Active Exploration Status)                    │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 2.1 Semantic Token Mapping

| Token Name | Hex Value | Usage / Role | WCAG Ratio vs #070709 |
| :--- | :--- | :--- | :--- |
| `--color-canvas-bg` | `#070709` | Base WebGL clear color and fallback page background. | N/A |
| `--color-surface-base` | `#111116` | Background for panels and modal overlays with `backdrop-blur`. | N/A |
| `--color-surface-hover` | `#1c1c24` | Hovered interactive rows and list items. | N/A |
| `--color-border-subtle` | `#26262e` | 1px hairline lines defining architectural geometry. | N/A |
| `--color-border-active` | `rgba(255, 92, 0, 0.4)` | Conduit glow on active/focused elements. | N/A |
| `--color-accent-amber` | `#ff5c00` | Conduit lines, active portals, primary call-to-actions. | 6.8:1 (AA Large) |
| `--color-accent-gold` | `#f59e0b` | Secondary highlights, metrics callouts, subheadings. | 9.4:1 (AAA) |
| `--color-text-primary` | `#f4ede4` | Primary titles, body text, and reading headers. | **15.6:1 (AAA)** |
| `--color-text-muted` | `#9ca3af` | Secondary descriptions, timestamps, metadata. | **6.4:1 (AA)** |

---

## 3. Typography Hierarchy & Font Engineering

Typography balances **cinematic gravitas** with **engineering precision**:

### 3.1 Font Families
1. **Display / Architectural Titles:** `Space Grotesk` or `Syne` (Self-hosted variable WOFF2). Clean geometric curves, monumental presence, architectural letterforms.
2. **Body & Case Study Prose:** `Plus Jakarta Sans` or `Inter` (Self-hosted variable WOFF2). Optimized for prolonged reading, high x-height, clear distinction between characters.
3. **Telemetry & Technical Schematics:** `JetBrains Mono` or `Geist Mono` (Self-hosted variable WOFF2). Tabular figures, distinct zeros, precise alignment.

### 3.2 Type Scale

| Scale Role | Font Family | Size (Desktop / Mobile) | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Title** | Display | `4.5rem` / `2.5rem` | 700 | 1.05 | `-0.03em` |
| **Domain Heading** | Display | `2.5rem` / `1.75rem` | 600 | 1.15 | `-0.02em` |
| **Section Subtitle** | Telemetry (Mono) | `0.875rem` / `0.75rem` | 500 | 1.4 | `+0.12em` (Uppercase) |
| **Body Primary** | Prose | `1.0625rem` / `1.0rem` | 400 | 1.65 | `normal` |
| **Case Study Body** | Prose | `0.9375rem` / `0.875rem` | 400 | 1.6 | `normal` |
| **Code / Metadata** | Telemetry (Mono) | `0.8125rem` / `0.75rem` | 400 | 1.5 | `normal` |

---

## 4. Visual Language: Mode A vs Mode B

```
┌──────────────────────────────────────────────┬──────────────────────────────────────────────┐
│ EXPLORE MODE (3D Visual Language)            │ PROFESSIONAL MODE (Editorial Visual Language)│
├──────────────────────────────────────────────┼──────────────────────────────────────────────┤
│ • Volumetric chiaroscuro lighting            │ • Crisp high-contrast typographical layout   │
│ • Obsidian monoliths with glowing conduits   │ • Clean technical tabular grids & schematics │
│ • Third-person avatar locomotion             │ • Instant section anchor jumping             │
│ • Floating spatial particles & atmospheric fog│ • Hairline borders without card clutter     │
│ • Physical portals & interactive terminals   │ • Comprehensive case studies immediately open│
└──────────────────────────────────────────────┴──────────────────────────────────────────────┘
```

### 4.1 Explore Mode Art Direction
- **Avatar Design:** An architectural, low-poly explorer figure clad in dark basalt weave with a single Forge Amber visor sensor. No weapons, armor, or fantasy accessories.
- **Portals:** Architectural gateways framed by brutalist monoliths. The interior portal plane pulses with an emissive Forge Amber core (`#ff5c00`), inviting the player to step through.
- **Interactive Terminals:** Monolith control pedestals embedded in each realm. As the avatar approaches ($< 2.5\text{m}$), an elegant holographic wireframe ring expands around the terminal with a monospace prompt: `[E] INSPECT CASE STUDY`.

### 4.2 Professional Mode Art Direction
- **Anti-Card Fatigue:** Rejects endless grids of identical rounded rectangles. Uses editorial column layouts, horizontal technical rules, tabular data, and prominent architectural diagrams.
- **Information Density:** High information density balanced with generous whitespace, allowing recruiters to scan credentials, competencies, and code samples in seconds.

---

## 5. The Persistent Dual-Mode Navigation Bar

A slim, high-contrast, fixed navigation bar at the top of the viewport:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [● THE REALM]    [VIEW PORTFOLIO]  [EXPLORE WORLD]  [PROJECTS]  [RESUME]  [CONTACT]      [2D/3D] [AUDIO]│
└────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

- **Visual State:** `bg-[#070709]/85` with `backdrop-blur-md` and `border-b border-[#26262e]/70`.
- **Active State:** The active mode button features an amber under-line accent (`#ff5c00`) and subtle text glow.
- **Mobile Drawer:** On screens $< 1024\text{px}$, navigations collapse into a minimalist slide-out drawer with $48\text{px}$ touch targets.

---

## 6. Strict Aesthetic & Interaction Rules

1. **No Mandatory Gameplay:** Technical content must never be locked behind puzzles, obstacles, or mandatory walking.
2. **No Fake Metrics:** No "100% Problem Solver" or arbitrary percent bars.
3. **No Decorative Noise:** 3D particles and conduits exist strictly to delineate space, direct focal attention, and establish the seven domain realms.
4. **Instant Text Legibility:** In Explore Mode, inspection overlays dim the 3D scene with an 85% opacity obsidian scrim, ensuring crystal-clear text contrast.
