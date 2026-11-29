# THE REALM — Architecture & Planning Documentation Suite

This directory contains the engineering specification, architectural blueprints, design system, performance budgets, CMS data architecture, security models, hosting strategies, and implementation plans for **THE REALM: Cinematic Engineering Portfolio & Private Admin CMS**.

## Documentation Index

1. **[01_PRODUCT_SPECIFICATION.md](./01_PRODUCT_SPECIFICATION.md)**
   - Project Vision & Dual Experience Overview (Public Portfolio + Private CMS)
   - Visitor & Administrator Personas & Intent Mapping
   - The Engineering Honesty Protocol
   - Chapter-by-Chapter Functional & Narrative Architecture (Chapters 0 through 7)
   - Clean Routing Structure & Content Schemas

2. **[02_ARCHITECTURE_AND_TECH_STACK.md](./02_ARCHITECTURE_AND_TECH_STACK.md)**
   - Technical Stack Rationale & Evaluation Matrix (Next.js, Three.js, R3F, GSAP, Tailwind, Zustand, Supabase)
   - Dual-Track Architecture (Immersive 3D Experience vs High-Speed Accessible 2D Engine)
   - Route Group Bundle Isolation (`(public)` vs `(admin)`)
   - Render Loop & State Synchronization Paradigm (ScrollTrigger + WebGL + React DOM)
   - Memory Management & Three.js Resource Lifecycle (Disposal, Leaks, Context Recovery)
   - Repository Structure & Modular Component Boundaries

3. **[03_DESIGN_SYSTEM_AND_ART_DIRECTION.md](./03_DESIGN_SYSTEM_AND_ART_DIRECTION.md)**
   - Aesthetic Pillars: *Obsidian Monolith & Burning Amber* for Public Portfolio
   - Dedicated Admin CMS Design System (*Clean Dark Charcoal & Subtle Amber Accent*)
   - Design Tokens (Color Palette, Typography, Spatial Units, Contrast Ratios)
   - Diegetic HUD & Micro-Interaction Guidelines
   - Cinematic Camera Choreography & Spatial Blocking
   - Audio Philosophy & Zero-Autoplay Protocol

4. **[04_PERFORMANCE_ACCESSIBILITY_AND_FALLBACK.md](./04_PERFORMANCE_ACCESSIBILITY_AND_FALLBACK.md)**
   - Core Web Vitals Targets & Aggressive Performance Budgets
   - Zero Bundle Contamination Policy (Complete isolation of CMS from Public 3D)
   - 4-Tier Adaptive Hardware Profiling (Tier 0 Fallback through Tier 3 High-End)
   - WebGL Context Loss, Throttling & Graceful Degradation
   - Accessibility Architecture (WCAG 2.1 AA/AAA, Semantic Screen Reader Tree, Keyboard Navigation)
   - Asset Optimization Pipeline (Draco/Meshopt, KTX2/WebP, Dynamic LOD)

5. **[05_PHASED_IMPLEMENTATION_PLAN.md](./05_PHASED_IMPLEMENTATION_PLAN.md)**
   - Granular Phased Implementation Roadmap (Phases 0 through 11)
   - Public Portfolio & CMS Verification Checklists with Definitions of Done (DoD)
   - Architectural Risk Matrix & Mitigation Strategies
   - Testing, Profiling & Audit Strategy

6. **[06_CMS_AND_DATA_ARCHITECTURE.md](./06_CMS_AND_DATA_ARCHITECTURE.md)**
   - Dual Experience Architecture & Routing Model
   - Normalized Supabase PostgreSQL Schema (Profiles, Projects, Skills, ADRs, Timeline, Media)
   - Declarative SQL Migrations (DDL, Check Constraints, Enums, Indexes)
   - Comprehensive Row Level Security (RLS) Policies (Public read published; Admin full CRUD)
   - Supabase Storage Architecture (Buckets, Folders, RLS, MIME validation)
   - Content Workflow & On-Demand Revalidation (`revalidateTag`, `revalidatePath`)

7. **[07_SECURITY_AUTH_AND_PREVIEW.md](./07_SECURITY_AUTH_AND_PREVIEW.md)**
   - Security Threat Model & Defense-in-Depth Protections
   - Admin Authentication via Supabase Auth (Zero public registration, secure provisioning)
   - Server-Side Authorization Pipeline (Next.js Edge Middleware, Server Actions, `is_admin`)
   - Secure Preview Engine (Next.js Draft Mode, Cryptographic Preview Secret, `/api/preview`)
   - Rate Limiting, Brute Force Countermeasures & Audit Logging

8. **[08_HOSTING_AND_DEPLOYMENT_STRATEGY.md](./08_HOSTING_AND_DEPLOYMENT_STRATEGY.md)**
   - Production Hosting Topology: Vercel (Edge/Serverless) + Supabase (DB/Auth/Storage) + GitHub
   - Free-Tier Analysis & Reality Check (Supabase 7-day inactivity pause mitigation, Vercel quotas)
   - Environment Architecture & Secret Matrix (Client public vs Server private)
   - Database Migration & Versioning Pipeline via GitHub Actions
   - Backup, Disaster Recovery & Point-In-Time Recovery (PITR) Strategy
   - Domain Setup, HTTPS, Security Headers & Production Verification Checklist

---
*Maintained under strict architectural discipline. All implementation phases proceed sequentially against these specifications.*
