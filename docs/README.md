# THE REALM — Architecture & Planning Documentation Suite

**Version:** 2.0.0-FINAL  
**Product Category:** Interactive Software Engineering Portfolio  
**Status:** Approved Architectural Direction  

This directory contains the engineering specification, architectural blueprints, design system, performance budgets, CMS data architecture, security models, hosting strategies, and implementation plans for **THE REALM: Interactive Software Engineering Portfolio**.

---

## Documentation Index

1. **[01_PRODUCT_SPECIFICATION.md](./01_PRODUCT_SPECIFICATION.md)**
   - Product Identity & Core Principle (Interactive Portfolio, not a game or background gimmick)
   - Opening Behavior: Instant Entry (No mandatory boot sequence or onboarding tutorial)
   - Two Presentation Modes: **Mode A (Explore Mode - 3D Signature Experience)** and **Mode B (Professional Mode - Direct Portfolio Access)**
   - Persistent Navigation Design (`VIEW PORTFOLIO`, `EXPLORE WORLD`, `PROJECTS`, `RESUME`, `CONTACT`)
   - Seven Shared Professional Content Domains
   - Forensic Project Case Study Anatomy & Edvora Honesty Rules
   - Strict Visual & Experience Rules

2. **[02_ARCHITECTURE_AND_TECH_STACK.md](./02_ARCHITECTURE_AND_TECH_STACK.md)**
   - Pinned Stack: Next.js 15, React 19, TypeScript strict, Three.js, R3F, Drei, Tailwind 4, Zustand, Supabase
   - Two-Mode Application Architecture & Code-Splitting Strategy
   - Exploration World Engine: Third-person player controller, follow camera, boundary collision, environment manager, physical portals, interaction & discovery system
   - Professional Mode Architecture (Zero Three.js / Zero GPU overhead)
   - Performance Tiers & Memory Profiling

3. **[03_DESIGN_SYSTEM_AND_ART_DIRECTION.md](./03_DESIGN_SYSTEM_AND_ART_DIRECTION.md)**
   - Aesthetic Pillars: *Obsidian Monolith & Forge Amber*
   - Explore Mode Visual Language (Volumetric lighting, brutalist avatar, physical portals, contextual cues)
   - Professional Mode Visual Language (Editorial layout, high-density typography, tabular data, zero card fatigue)
   - Design Tokens & WCAG 2.2 AA Baseline (AAA Contrast where practical)
   - Persistent Dual-Mode Navigation Bar Styling

4. **[04_PERFORMANCE_ACCESSIBILITY_AND_FALLBACK.md](./04_PERFORMANCE_ACCESSIBILITY_AND_FALLBACK.md)**
   - Reference Hardware Budgets & Benchmarks: HP Pavilion 15 (Laptop) & Redmi Note 10 Pro (Mobile)
   - Multi-Realm Asset Streaming & Memory Management (Unloading distant realms from VRAM)
   - Demand Rendering & Tab Inactivity Suspension (Phase 2.1.2 Animation Scheduler)
   - WebGL Context Loss & Safe Recovery Policy
   - Accessibility Specification (WCAG 2.2 AA Baseline, Reduced-Motion Static Scene, Screen-Reader Tree, Touch Controls)

5. **[05_PHASED_IMPLEMENTATION_PLAN.md](./05_PHASED_IMPLEMENTATION_PLAN.md)**
   - 10-Phase Incremental Architecture Plan (Phase 0 through Phase 9)
   - Continuous Usability Rule: Professional Mode constructed in Phase 1 and usable throughout
   - Phase-by-Phase Deliverables, Verification Checklists & Definitions of Done (DoD)
   - Comprehensive Risk Mitigation Matrix

6. **[06_CMS_AND_DATA_ARCHITECTURE.md](./06_CMS_AND_DATA_ARCHITECTURE.md)**
   - Dual Experience Architecture: Public Portfolio (Explore & Professional) + Private Admin CMS
   - Normalized Supabase PostgreSQL Schema (10 Tables)
   - Single Source of Truth Mapping for All 7 Domains
   - Declarative DDL Migrations & Row Level Security (RLS) Policies
   - Resilient Circuit-Breaker Data Fetching Layer

7. **[07_SECURITY_AUTH_AND_PREVIEW.md](./07_SECURITY_AUTH_AND_PREVIEW.md)**
   - Security Threat Model & Defense-in-Depth
   - Admin Authentication via Supabase Auth (Zero public signup)
   - Server-Side Authorization Pipeline (Edge Middleware, Server Actions, `is_admin`)
   - Next.js Draft Mode HMAC Preview Engine

8. **[08_HOSTING_AND_DEPLOYMENT_STRATEGY.md](./08_HOSTING_AND_DEPLOYMENT_STRATEGY.md)**
   - Serverless Triad: Vercel Edge + Supabase Cloud + GitHub Actions
   - Free-Tier Analysis & Auto-Pause Resilience (Static Fallback Strategy)
   - Database Migration & Versioning Pipeline

9. **[DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)**
   - Quick Start, Testing Instructions (`npm test`, `npm run typecheck`, `npm run lint`, `npm run build`)
   - Guidelines for testing both Explore Mode and Professional Mode

---
*Maintained under strict architectural discipline. All implementation phases proceed sequentially against these specifications.*
