# THE REALM — Interactive Software Engineering Portfolio

> An extraordinary, cinematic, interactive software engineering portfolio and private administrative CMS representing the engineering journey of a Computer Science / ICT undergraduate specializing in Software Systems.

---

## 🏛️ Project Identity & Core Principle

**THE REALM** is neither a video game nor a conventional developer portfolio with a passive 3D background.

> [!IMPORTANT]
> **Core Product Principle:**
> **THE REALM must feel like an unforgettable 3D exploration experience while functioning as a highly practical professional portfolio.**  
> It communicates with absolute clarity: Who I am, What I build, What technologies I work with, How I approach engineering problems, and How to contact me.

### Opening Behavior: Instant Entry
Visitors enter immediately upon arrival. There are **zero mandatory boot sequences, zero forced wait times, and zero onboarding tutorials**. Visitors can immediately explore the 3D world or instantly switch to the zero-GPU **Professional Mode** with a single click.

---

## 🎭 Two Presentation Modes

THE REALM provides two ways to experience the identical verified portfolio content:

### Mode A: EXPLORE MODE (Primary Signature Experience)
- **Third-Person Avatar:** Smoothly controlled avatar with responsive locomotion.
- **Bounded Environments:** Monumental brutalist obsidian architectural realms.
- **Follow Camera:** Damped third-person follow camera with user-controlled look and collision detection.
- **Physical Portals:** Architectural gateways connecting distinct environmental realms.
- **Interactive Discoveries:** Discovering environmental monoliths reveals deep technical case studies.
- **Atmospheric Visuals:** Obsidian architecture, Forge Amber lighting, atmospheric fog, and ambient embers.

### Mode B: PROFESSIONAL MODE (Direct Portfolio Access)
- **Recruiter & Hiring First:** Instant access to all professional information in 15–45 seconds.
- **Editorial Architectural Layout:** High-density typography, technical schematics, and zero card clutter.
- **Zero Three.js Overhead:** Route and bundle isolation ensures no 3D JS is loaded in Professional Mode (verified build requirement: 0 kB Three.js in client bundle).
- **Comprehensive Coverage:** Verified credentials, about, Three-Tier Competency Matrix, forensic case studies, ADRs, timeline, and ATS-friendly resume download.

---

## 🧭 Persistent Navigation & Seven Content Domains

The navigation bar is permanently visible across both modes:
```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [● THE REALM]    [VIEW PORTFOLIO]  [EXPLORE WORLD]  [PROJECTS]  [RESUME]  [CONTACT]      [2D/3D] [AUDIO]│
└────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

Both modes map 1:1 to the **Seven Shared Content Domains**:
1. **THE GATE:** Identity, institution (University of Kelaniya BICT Hons), and engineering philosophy.
2. **THE ORIGIN:** Personal background, academic journey, and systems mindset.
3. **THE KNOWLEDGE ARCHIVE:** Technologies and competencies categorized under the Three-Tier Honesty Protocol.
4. **THE WORLDS BUILT:** Forensic software project case studies (including real-world platform **Edvora**).
5. **THE ENGINEERING CHAMBER:** System architecture, Architecture Decision Records (ADRs), and trade-offs.
6. **THE EXPEDITION:** Genuine academic and technical milestones.
7. **THE FINAL PORTAL:** ATS-friendly printable resume, GitHub, LinkedIn, and direct contact channels.

---

## 🛠️ Technology Stack Summary

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js 15 (App Router) | React 19 Server Components, SSR/SSG, route groups, server actions |
| **Language** | TypeScript (Strict) | Compile-time verification (`strictNullChecks`, `noImplicitAny`) |
| **3D Rendering** | Three.js + React Three Fiber + Drei | WebGL2 exploration engine (Explore Mode only, dynamically isolated) |
| **Styling** | Tailwind CSS v4 | Zero-runtime CSS tokens for HUD, editorial layout, and responsive UI |
| **Global State** | Zustand | 1.5kB store syncing mode preference, player state, tier, and audio |
| **Database & Auth** | Supabase (PostgreSQL + Auth) | RLS data protection, secure JWT cookie sessions, normalized schema |
| **Storage** | Supabase Storage | Edge-cached public media bucket + private document storage |
| **Deployment** | Vercel Edge Network | Edge caching, immutable static assets, global low-latency delivery |

---

## 🚀 Updated Phased Implementation Roadmap

- [x] **Phase 0: Final Documentation & Architecture Alignment** (Current)
- [ ] **Phase 1: Professional Mode Information Architecture & Shared Content Model**
- [ ] **Phase 2: Third-Person Movement Prototype**
- [ ] **Phase 3: Exploration World Engine & Interaction Framework**
- [ ] **Phase 4: THE GATE Environment**
- [ ] **Phase 5: THE ORIGIN & KNOWLEDGE ARCHIVE**
- [ ] **Phase 6: WORLDS BUILT & Project Case Studies**
- [ ] **Phase 7: ENGINEERING CHAMBER**
- [ ] **Phase 8: EXPEDITION & FINAL PORTAL**
- [ ] **Phase 9: Integration, Accessibility, Performance & Release**

---

## 📚 Architectural Documentation Suite

Detailed engineering blueprints are maintained in the [`docs/`](./docs/) directory:
- [01_PRODUCT_SPECIFICATION.md](./docs/01_PRODUCT_SPECIFICATION.md)
- [02_ARCHITECTURE_AND_TECH_STACK.md](./docs/02_ARCHITECTURE_AND_TECH_STACK.md)
- [03_DESIGN_SYSTEM_AND_ART_DIRECTION.md](./docs/03_DESIGN_SYSTEM_AND_ART_DIRECTION.md)
- [04_PERFORMANCE_ACCESSIBILITY_AND_FALLBACK.md](./docs/04_PERFORMANCE_ACCESSIBILITY_AND_FALLBACK.md)
- [05_PHASED_IMPLEMENTATION_PLAN.md](./docs/05_PHASED_IMPLEMENTATION_PLAN.md)
- [06_CMS_AND_DATA_ARCHITECTURE.md](./docs/06_CMS_AND_DATA_ARCHITECTURE.md)
- [07_SECURITY_AUTH_AND_PREVIEW.md](./docs/07_SECURITY_AUTH_AND_PREVIEW.md)
- [08_HOSTING_AND_DEPLOYMENT_STRATEGY.md](./docs/08_HOSTING_AND_DEPLOYMENT_STRATEGY.md)
- [DEVELOPMENT_GUIDE.md](./docs/DEVELOPMENT_GUIDE.md)
- [docs/README.md](./docs/README.md)
