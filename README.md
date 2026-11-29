# THE REALM — Cinematic Engineering Portfolio & Private Admin CMS

> An extraordinary, cinematic, story-driven interactive portfolio website and private administrative CMS representing the engineering journey of a Computer Science / ICT undergraduate specializing in Software Systems.

---

## 🏛️ Project Overview

**THE REALM** is not a conventional portfolio website, a generic developer template, or an AI-generated site. It is designed as an interactive software engineering documentary and content management platform combining:
- **Cinematic Atmosphere**: Ancient obsidian monoliths, volcanic burning amber filaments, and subtle atmospheric depth.
- **Engineering Documentary**: An honest narrative chronicling systems thinking, architectural trade-offs, defensive engineering, and hands-on software development.
- **Dual-Track Architecture**: A parallel rendering engine pairing an immersive 3D spatial experience (Three.js / React Three Fiber / GSAP) with an ultra-fast, accessible 2D editorial track.
- **Private Administrative CMS**: A secure, isolated administrative console allowing dynamic management of projects, skills, media, and site configuration without code edits.
- **Zero Fabrication**: Strict adherence to a three-tier honesty protocol distinguishing *Applied Competence*, *Foundational Knowledge*, and *Active Exploration*.

---

## 📚 Architectural Documentation Suite

Before beginning large-scale code implementation, comprehensive engineering specifications and design blueprints have been established in the [`docs/`](./docs/) directory:

1. **[01_PRODUCT_SPECIFICATION.md](./docs/01_PRODUCT_SPECIFICATION.md)**
   - Project Vision & Persona Mapping (Recruiters, Engineering Managers, Staff Engineers, Site Owner)
   - Three-Tier Competency Model (Honesty Protocol)
   - Detailed Narrative & Functional Breakdown for Chapters 0 through 7
   - Clean Routing Structure & Content Collection Schemas

2. **[02_ARCHITECTURE_AND_TECH_STACK.md](./docs/02_ARCHITECTURE_AND_TECH_STACK.md)**
   - Technology Stack Evaluation Matrix (Next.js 15, React 19, Three.js, R3F, GSAP, Tailwind, Zustand, Supabase)
   - Dual-Track Rendering Architecture (3D Spatial Canvas vs Semantic 2D Document View)
   - Route Group Bundle Isolation (`(public)` vs `(admin)`)
   - Render Loop Optimization (`frameloop="demand"`) & State Synchronization
   - Complete Modular Directory Structure

3. **[03_DESIGN_SYSTEM_AND_ART_DIRECTION.md](./docs/03_DESIGN_SYSTEM_AND_ART_DIRECTION.md)**
   - Public Aesthetic Foundations: Obsidian Monoliths, Basalt, and Forge Amber Filaments
   - Dedicated Admin CMS Design System (*Clean Dark Charcoal & Subtle Technical Amber*)
   - Color Tokens & Contrast Matrix (WCAG AAA compliant text)
   - Typography Scale (Display, Prose, and Monospace Telemetry)
   - Diegetic Heads-Up Display (HUD) Specifications & Zero-Autoplay Audio Protocol

4. **[04_PERFORMANCE_ACCESSIBILITY_AND_FALLBACK.md](./docs/04_PERFORMANCE_ACCESSIBILITY_AND_FALLBACK.md)**
   - Core Web Vitals Targets (LCP < 1.6s, INP < 80ms, CLS < 0.02)
   - Zero Bundle Contamination Policy (Complete isolation of CMS from Public 3D)
   - 4-Tier Adaptive Hardware Profiling (Tier 0 Fallback through Tier 3 High-End)
   - WebGL Context Loss Recovery and Dynamic Frame Jitter Throttling
   - Accessibility Architecture (Screen Reader Decoupling, Keyboard Navigation, `prefers-reduced-motion`)

5. **[05_PHASED_IMPLEMENTATION_PLAN.md](./docs/05_PHASED_IMPLEMENTATION_PLAN.md)**
   - Twelve Sequential Implementation Phases with explicit Definitions of Done (DoD)
   - CMS Testing Plan & Quality Assurance Gates
   - Architectural Risk Matrix & Concrete Mitigations
   - Content Intake & User Collaboration Protocol

6. **[06_CMS_AND_DATA_ARCHITECTURE.md](./docs/06_CMS_AND_DATA_ARCHITECTURE.md)**
   - Normalized Supabase PostgreSQL Schema (Profiles, Projects, Skills, ADRs, Timeline, Media)
   - Declarative SQL Migrations (DDL, Check Constraints, Enums, High-Velocity Indexes)
   - Comprehensive Row Level Security (RLS) Policies (Public read published; Admin full CRUD)
   - Supabase Storage Architecture (Buckets, Folders, RLS, MIME validation)
   - Content Workflow & On-Demand Revalidation (`revalidateTag`, `revalidatePath`)

7. **[07_SECURITY_AUTH_AND_PREVIEW.md](./docs/07_SECURITY_AUTH_AND_PREVIEW.md)**
   - Security Threat Model & Defense-in-Depth Protections
   - Admin Authentication via Supabase Auth (Zero public registration, secure provisioning)
   - Server-Side Authorization Pipeline (Next.js Edge Middleware, Server Actions, `is_admin`)
   - Secure Preview Engine (Next.js Draft Mode, Cryptographic Preview Secret, `/api/preview`)
   - Rate Limiting, Brute Force Countermeasures & Audit Logging

8. **[08_HOSTING_AND_DEPLOYMENT_STRATEGY.md](./docs/08_HOSTING_AND_DEPLOYMENT_STRATEGY.md)**
   - Production Hosting Topology: Vercel (Edge/Serverless) + Supabase (DB/Auth/Storage) + GitHub
   - Free-Tier Analysis & Reality Check (Supabase 7-day inactivity pause mitigation, Vercel quotas)
   - Environment Architecture & Secret Matrix (Client public vs Server private)
   - Database Migration & Versioning Pipeline via GitHub Actions
   - Backup, Disaster Recovery & Point-In-Time Recovery (PITR) Strategy
   - Domain Setup, HTTPS, Security Headers & Production Verification Checklist

---

## 🛠️ Technology Stack Summary

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js 15 (App Router) | SSR/SSG for 2D fallback, Server Actions, route groups, edge middleware |
| **Language** | TypeScript (Strict) | Type safety, typed content schemas, compile-time verification |
| **3D Rendering** | Three.js + React Three Fiber | WebGL2 scene graph, custom GLSL shaders, camera orchestration |
| **Animation Engine** | GSAP + ScrollTrigger | Scrubbed, jitter-free 3D camera timeline synced to scroll |
| **Styling** | Tailwind CSS v4 | Zero-runtime CSS tokens for HUD, CMS, and responsive layouts |
| **Global State** | Zustand | 1.5kB store syncing active chapter, graphics tier, and UI modes |
| **Database & Auth** | Supabase (PostgreSQL + Auth) | RLS data protection, secure JWT cookie sessions, normalized schema |
| **Storage** | Supabase Storage | Edge-cached public media bucket + private document storage |
| **Deployment** | Vercel Edge Network | Edge caching, immutable static assets, global low-latency delivery |

---

## 🚀 Development Roadmap

- [x] **Planning & Architectural Specification Phase**
  - Requirements analysis & vision definition
  - Dual experience architecture (Public Portfolio + Private Admin CMS)
  - Supabase PostgreSQL schema, RLS policies, and storage design
  - Security model, edge middleware, and Next.js Draft Mode preview engine
  - Production hosting topology, free-tier analysis, and migration pipeline
  - Phased implementation roadmap (Phases 0 through 11)
- [ ] **Phase 0**: Project Scaffolding, Strict TypeScript, Tailwind Tokens, Zustand Store
- [ ] **Phase 1**: Dual-Track Architecture & Hardware Profiler
- [ ] **Phase 2**: Chapter 0 (System Boot) & Progressive Asset Loader
- [ ] **Phase 3**: 3D Canvas Rig & Chapter 1 (The Entrance)
- [ ] **Phase 4**: Chapter 2 (The Origin) & Chapter 3 (The Knowledge Realm)
- [ ] **Phase 5**: Chapter 4 (The Worlds Built - Forensic Case Studies)
- [ ] **Phase 6**: Chapter 5 (The Engineering Chamber) & Chapter 6 (The Expedition Log)
- [ ] **Phase 7**: Chapter 7 (The Final Portal) & Transmission Gateway
- [ ] **Phase 8**: Supabase Data Architecture, Migrations & RLS Policies
- [ ] **Phase 9**: Admin Authentication, Edge Middleware & CMS Dashboard Shell
- [ ] **Phase 10**: CMS Project Studio, Media Manager & Secure Preview Engine
- [ ] **Phase 11**: Production Hosting Setup, CI/CD Automation & Security Hardening
