# CMS & DATA ARCHITECTURE SPECIFICATION: THE REALM

**Version:** 1.0.0-CMS-PROPOSAL  
**Author:** Principal Software Architect & Database Systems Engineer  
**Status:** Under Architectural Review  

---

## 1. Dual Experience System Architecture

**THE REALM** is engineered as a unified Next.js application housing two strictly separated application tiers:
1. **The Public Portfolio**: A unified public experience providing two complementary presentation modes over the same verified content:
   - **Mode A: Explore Mode (Primary Experience):** A third-person, freely explorable 3D architectural world with physical portals, follow camera, and interactive terminal discoveries.
   - **Mode B: Professional Mode (Direct Access):** An editorial, high-speed, accessible document view (zero Three.js overhead) engineered for rapid recruiter evaluation.
2. **The Private Admin CMS**: A high-efficiency, secure administrative dashboard designed for content management, forensic case study authoring, media orchestration, and site configuration without touching code. Both public modes consume the identical verified data layer.

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                               NEXT.JS APP ROUTER UNIFIED APP                           │
├───────────────────────────────────────────┬────────────────────────────────────────────┤
│         PUBLIC PORTFOLIO (Client)         │            ADMIN CMS (Private)             │
│   Route Group: src/app/(public)/          │      Route Group: src/app/(admin)/         │
│   • / (Explore Mode & Professional Mode)  │      • /admin/login                        │
│   • /projects                             │      • /admin (Dashboard Telemetry)        │
│   • /projects/[slug]                      │      • /admin/projects (CRUD & Workflow)   │
│   • /resume (ATS Printable CV)            │      • /admin/skills (Honesty Matrix)      │
│   • /api/preview (Draft Mode Engine)      │      • /admin/profile                      │
│   • /api/exit-preview                     │      • /admin/timeline                     │
│                                           │      • /admin/engineering (ADR Studio)     │
│   Explore: R3F, Three.js, Follow Camera   │      • /admin/media (Asset Manager)        │
│   Professional: Zero 3D / Zero GPU Draw   │      • /admin/settings                     │
│   Shared Typed Data Layer: src/content/   │      Dependencies: Table/Form/UI Controls  │
│   Zero Admin/CMS bundle contamination     │      Zero 3D/Canvas contamination          │
└───────────────────────────────────────────┴────────────────────────────────────────────┘
                                     │
                     ┌───────────────┴───────────────┐
                     ▼                               ▼
       ┌───────────────────────────┐   ┌───────────────────────────┐
       │   SUPABASE POSTGRESQL     │   │     SUPABASE STORAGE      │
       │  • Normalized Relational  │   │  • portfolio-media (Imgs) │
       │  • Strict Row Level Sec.  │   │  • portfolio-docs (PDFs)  │
       │  • Public: Published Only │   │  • Admin RLS Upload/Del   │
       │  • Admin: Full CRUD       │   │  • Edge CDN Cached        │
       └───────────────────────────┘   └───────────────────────────┘
```

---

## 2. Supabase PostgreSQL Schema Design

The database schema is strictly normalized, strongly typed via PostgreSQL `ENUM`s, protected with database-level constraints, indexed for high-speed querying, and locked down via **Row Level Security (RLS)**.

The schema comprises exactly **10 tables** (9 primary domain entity tables plus 1 relational junction table):
1. `admin_users` — Identity mapping linking `auth.users` to administrative roles (`admin`, `superadmin`).
2. `profiles` — Core biographical, philosophical, and education profile data.
3. `skill_categories` — Domain classification (Runtime, CS Foundations, Systems, AI).
4. `skills` — Granular competencies enforcing the Three-Tier Honesty Protocol.
5. `projects` — Forensic case studies supporting all 10 engineering technical fields.
6. `project_skills` — Relational junction table mapping projects to verified skills.
7. `engineering_case_studies` — Architecture Decision Records (ADRs) and problem-solving studies.
8. `timeline_entries` — Expedition Log milestones and achievements.
9. `media_assets` — Supabase Storage asset metadata with mandatory alt tags.
10. `site_configuration` — Dynamic hero text, chapter visibility toggles, and SEO metadata.

```mermaid
erDiagram
    ADMIN_USERS ||--o{ PROFILES : manages
    SKILL_CATEGORIES ||--o{ SKILLS : contains
    SKILLS ||--o{ PROJECT_SKILLS : tags
    PROJECTS ||--o{ PROJECT_SKILLS : utilizes
    PROJECTS ||--o{ MEDIA_ASSETS : displays
    TIMELINE_ENTRIES }o--o| MEDIA_ASSETS : attaches
    ENGINEERING_CASE_STUDIES }o--o| PROJECTS : references

    ADMIN_USERS {
        uuid id PK
        uuid auth_user_id FK
        text email
        text role
        timestamp created_at
    }

    PROFILES {
        uuid id PK
        text full_name
        text title
        text headline
        text bio
        text engineering_philosophy
        text education_institution
        text education_degree
        text specialization
        text avatar_url
        text resume_pdf_url
        text contact_email
        text github_url
        text linkedin_url
        text location
        timestamp updated_at
    }

    SKILL_CATEGORIES {
        uuid id PK
        text name
        text slug UK
        int display_order
        text description
    }

    SKILLS {
        uuid id PK
        uuid category_id FK
        text name
        text slug UK
        competency_level level
        int experience_years
        text description
        jsonb evidence_links
        boolean is_published
        int display_order
        timestamp created_at
        timestamp updated_at
    }

    PROJECTS {
        uuid id PK
        text title
        text slug UK
        text summary
        text description
        project_category category
        text cover_image_url
        jsonb gallery_urls
        text problem_statement
        text objectives
        text architecture_summary
        text architecture_diagram_url
        jsonb tech_stack
        jsonb challenges
        jsonb solutions
        jsonb security_practices
        jsonb testing_strategy
        jsonb performance_metrics
        jsonb lessons_learned
        jsonb future_roadmap
        text github_url
        text live_url
        publication_status publication_status
        boolean is_featured
        int display_order
        timestamp created_at
        timestamp updated_at
        timestamp published_at
    }

    ENGINEERING_CASE_STUDIES {
        uuid id PK
        text title
        text slug UK
        text date_display
        adr_status status
        text context
        text decision
        jsonb alternatives_considered
        jsonb consequences
        jsonb testing_evidence
        jsonb performance_improvements
        jsonb security_practices
        int display_order
        boolean is_published
        timestamp created_at
        timestamp updated_at
    }

    TIMELINE_ENTRIES {
        uuid id PK
        timeline_category category
        text title
        text date_display
        date event_date
        text description
        text takeaway
        text associated_media_url
        int display_order
        boolean is_published
        timestamp created_at
        timestamp updated_at
    }

    MEDIA_ASSETS {
        uuid id PK
        text filename
        text storage_path UK
        text public_url
        text mime_type
        int file_size_bytes
        text alt_text
        text caption
        storage_bucket bucket
        int width
        int height
        timestamp created_at
    }

    SITE_CONFIGURATION {
        uuid id PK
        text hero_title
        text hero_subtitle
        text hero_philosophy
        jsonb chapter_visibility
        text seo_title
        text seo_description
        text og_image_url
        text contact_email
        text github_url
        text linkedin_url
        boolean is_3d_enabled_default
        timestamp updated_at
    }
```

---

## 3. Declarative SQL Migrations (DDL)

Below is the production DDL specification for the database migration (`supabase/migrations/20261129000000_init_realm_schema.sql`):

```sql
-- ============================================================================
-- THE REALM: Core Schema, Custom Types & Role Infrastructure
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Custom Enums
CREATE TYPE competency_level AS ENUM ('applied', 'foundational', 'exploring');
CREATE TYPE project_category AS ENUM ('system-architecture', 'full-stack', 'ai-systems', 'mobile-systems');
CREATE TYPE publication_status AS ENUM ('draft', 'published', 'archived');
CREATE TYPE adr_status AS ENUM ('accepted', 'superseded', 're-evaluated');
CREATE TYPE timeline_category AS ENUM ('education', 'project', 'milestone', 'hurdle', 'research');
CREATE TYPE storage_bucket AS ENUM ('portfolio-media', 'portfolio-documents');

-- ----------------------------------------------------------------------------
-- 1. Admin Users & Security Helper Function
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    auth_user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'superadmin')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Identity-Bound Security Definer Function to check Admin status
-- NOTE: search_path explicitly empty ('') with fully qualified references (public.admin_users, auth.uid)
-- to eliminate search_path hijacking, arbitrary user ID probing, and administrative enumeration.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = ''
STABLE
AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.admin_users
        WHERE auth_user_id = auth.uid() AND role IN ('admin', 'superadmin')
    );
$$;

-- Restrict execution permissions: revoke public execution, grant strictly to authenticated and service_role
REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated, service_role;

-- ----------------------------------------------------------------------------
-- 2. Profile Table (Single Row Engineered)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL,
    title TEXT NOT NULL,
    headline TEXT NOT NULL,
    bio TEXT NOT NULL,
    engineering_philosophy TEXT NOT NULL,
    education_institution TEXT NOT NULL,
    education_degree TEXT NOT NULL,
    specialization TEXT NOT NULL,
    avatar_url TEXT,
    resume_pdf_url TEXT,
    contact_email TEXT NOT NULL,
    github_url TEXT,
    linkedin_url TEXT,
    location TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- ----------------------------------------------------------------------------
-- 3. Skill Categories & Skills (Honesty Protocol Enforced)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.skill_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    display_order INT NOT NULL DEFAULT 0 CHECK (display_order >= 0),
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.skills (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID NOT NULL REFERENCES public.skill_categories(id) ON DELETE RESTRICT,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    level competency_level NOT NULL DEFAULT 'exploring',
    experience_years NUMERIC(3,1),
    description TEXT NOT NULL,
    evidence_links JSONB NOT NULL DEFAULT '[]'::jsonb,
    is_published BOOLEAN NOT NULL DEFAULT true,
    display_order INT NOT NULL DEFAULT 0 CHECK (display_order >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- ----------------------------------------------------------------------------
-- 4. Projects Showcase (Forensic Case Study Architecture)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    summary TEXT NOT NULL,
    description TEXT NOT NULL,
    category project_category NOT NULL,
    cover_image_url TEXT,
    gallery_urls JSONB NOT NULL DEFAULT '[]'::jsonb,
    problem_statement TEXT NOT NULL,
    objectives TEXT NOT NULL,
    architecture_summary TEXT NOT NULL,
    architecture_diagram_url TEXT,
    tech_stack JSONB NOT NULL DEFAULT '[]'::jsonb,
    challenges JSONB NOT NULL DEFAULT '[]'::jsonb,
    solutions JSONB NOT NULL DEFAULT '[]'::jsonb,
    security_practices JSONB NOT NULL DEFAULT '[]'::jsonb,
    testing_strategy JSONB NOT NULL DEFAULT '[]'::jsonb,
    performance_metrics JSONB NOT NULL DEFAULT '[]'::jsonb,
    lessons_learned JSONB NOT NULL DEFAULT '[]'::jsonb,
    future_roadmap JSONB NOT NULL DEFAULT '[]'::jsonb,
    github_url TEXT,
    live_url TEXT,
    publication_status publication_status NOT NULL DEFAULT 'draft',
    is_featured BOOLEAN NOT NULL DEFAULT false,
    display_order INT NOT NULL DEFAULT 0 CHECK (display_order >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    published_at TIMESTAMPTZ
);

-- Junction Table: Project-Skill Relationships
CREATE TABLE IF NOT EXISTS public.project_skills (
    project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
    skill_id UUID NOT NULL REFERENCES public.skills(id) ON DELETE CASCADE,
    PRIMARY KEY (project_id, skill_id)
);

-- ----------------------------------------------------------------------------
-- 5. Engineering Showcase (ADRs & Technical Case Studies)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.engineering_case_studies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    date_display TEXT NOT NULL,
    status adr_status NOT NULL DEFAULT 'accepted',
    context TEXT NOT NULL,
    decision TEXT NOT NULL,
    alternatives_considered JSONB NOT NULL DEFAULT '[]'::jsonb,
    consequences JSONB NOT NULL DEFAULT '{"positive": [], "negative": []}'::jsonb,
    testing_evidence JSONB NOT NULL DEFAULT '[]'::jsonb,
    performance_improvements JSONB NOT NULL DEFAULT '[]'::jsonb,
    security_practices JSONB NOT NULL DEFAULT '[]'::jsonb,
    display_order INT NOT NULL DEFAULT 0 CHECK (display_order >= 0),
    is_published BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- ----------------------------------------------------------------------------
-- 6. Expedition Log (Timeline Milestones)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.timeline_entries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category timeline_category NOT NULL,
    title TEXT NOT NULL,
    date_display TEXT NOT NULL,
    event_date DATE NOT NULL,
    description TEXT NOT NULL,
    takeaway TEXT NOT NULL,
    associated_media_url TEXT,
    display_order INT NOT NULL DEFAULT 0 CHECK (display_order >= 0),
    is_published BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- ----------------------------------------------------------------------------
-- 7. Media Library Metadata
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.media_assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    filename TEXT NOT NULL,
    storage_path TEXT NOT NULL UNIQUE,
    public_url TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    file_size_bytes INT NOT NULL CHECK (file_size_bytes > 0),
    alt_text TEXT NOT NULL,
    caption TEXT,
    bucket storage_bucket NOT NULL DEFAULT 'portfolio-media',
    width INT,
    height INT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- ----------------------------------------------------------------------------
-- 8. Site Configuration
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.site_configuration (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    hero_title TEXT NOT NULL,
    hero_subtitle TEXT NOT NULL,
    hero_philosophy TEXT NOT NULL,
    chapter_visibility JSONB NOT NULL DEFAULT '{
        "entrance": true,
        "origin": true,
        "knowledge": true,
        "projects": true,
        "chamber": true,
        "timeline": true,
        "portal": true
    }'::jsonb,
    seo_title TEXT NOT NULL,
    seo_description TEXT NOT NULL,
    og_image_url TEXT,
    contact_email TEXT NOT NULL,
    github_url TEXT,
    linkedin_url TEXT,
    is_3d_enabled_default BOOLEAN NOT NULL DEFAULT true,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- ----------------------------------------------------------------------------
-- Indexes for High-Velocity Public Reads
-- ----------------------------------------------------------------------------
CREATE INDEX idx_projects_pub_order ON public.projects(publication_status, display_order);
CREATE INDEX idx_projects_slug ON public.projects(slug);
CREATE INDEX idx_skills_cat_pub ON public.skills(category_id, is_published, display_order);
CREATE INDEX idx_timeline_date ON public.timeline_entries(event_date DESC, display_order);
CREATE INDEX idx_case_studies_pub ON public.engineering_case_studies(is_published, display_order);
CREATE INDEX idx_media_bucket ON public.media_assets(bucket, created_at DESC);
```

---

## 4. Row Level Security (RLS) Policy Specifications

To guarantee that **unpublished/draft content is never exposed to public requests**, RLS is enabled on every table.

```sql
-- Enable RLS across all tables
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skill_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.engineering_case_studies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.timeline_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_configuration ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------------------------------------------
-- PUBLIC POLICIES (Unauthenticated Anonymous Access)
-- ----------------------------------------------------------------------------

-- Public can read Profile & Site Config
CREATE POLICY "Public profiles are viewable by everyone" 
    ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Public site config is viewable by everyone" 
    ON public.site_configuration FOR SELECT USING (true);

-- Public can read published Skill Categories & Skills
CREATE POLICY "Public skill categories are viewable by everyone" 
    ON public.skill_categories FOR SELECT USING (true);

CREATE POLICY "Public skills are viewable if published" 
    ON public.skills FOR SELECT USING (is_published = true);

-- Public can read Projects ONLY IF publication_status is 'published'
CREATE POLICY "Public projects are viewable if published" 
    ON public.projects FOR SELECT USING (publication_status = 'published');

CREATE POLICY "Public project skills are viewable for published projects" 
    ON public.project_skills FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.projects 
            WHERE id = project_skills.project_id AND publication_status = 'published'
        )
    );

-- Public can read Engineering Case Studies & Timeline ONLY IF published
CREATE POLICY "Public case studies are viewable if published" 
    ON public.engineering_case_studies FOR SELECT USING (is_published = true);

CREATE POLICY "Public timeline entries are viewable if published" 
    ON public.timeline_entries FOR SELECT USING (is_published = true);

CREATE POLICY "Public media assets are viewable by everyone" 
    ON public.media_assets FOR SELECT USING (true);

-- ----------------------------------------------------------------------------
-- ADMIN POLICIES (Full CRUD access restricted via is_admin)
-- ----------------------------------------------------------------------------

CREATE POLICY "Admin full access on profiles" 
    ON public.profiles FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Admin full access on skill_categories" 
    ON public.skill_categories FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Admin full access on skills" 
    ON public.skills FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Admin full access on projects" 
    ON public.projects FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Admin full access on project_skills" 
    ON public.project_skills FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Admin full access on engineering_case_studies" 
    ON public.engineering_case_studies FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Admin full access on timeline_entries" 
    ON public.timeline_entries FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Admin full access on media_assets" 
    ON public.media_assets FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Admin full access on site_configuration" 
    ON public.site_configuration FOR ALL TO authenticated USING (public.is_admin());

-- Non-recursive RLS policy on admin_users (prevents circular is_admin recursion)
CREATE POLICY "Admins can view their own record" 
    ON public.admin_users FOR SELECT TO authenticated 
    USING (auth.uid() = auth_user_id);

CREATE POLICY "Superadmins can view all admin records" 
    ON public.admin_users FOR SELECT TO authenticated 
    USING (
        EXISTS (
            SELECT 1 FROM public.admin_users 
            WHERE auth_user_id = auth.uid() AND role = 'superadmin'
        )
    );

-- Mutations strictly prohibited through standard client access (provisioned via CLI/seed only)
```

---

## 5. Storage Architecture (Supabase Storage)

### 5.1 Storage Buckets
1. **`portfolio-media`**: Public bucket for optimized imagery (project covers, architecture diagrams, gallery assets, profile avatar). Max file size: **5MB**. Allowed MIME types: `image/webp`, `image/png`, `image/jpeg`, `image/svg+xml`.
2. **`portfolio-documents`**: Public bucket for technical documents and ATS resume PDFs. Max file size: **10MB**. Allowed MIME types: `application/pdf`.

### 5.2 Storage Folder Hierarchy
```
portfolio-media/
├── profile/
│   └── avatar-current.webp
├── projects/
│   ├── [project-slug]/
│   │   ├── cover.webp
│   │   ├── architecture-diagram.svg
│   │   └── gallery-01.webp
├── engineering/
│   └── [case-study-slug]/
└── system/
    └── og-image.png

portfolio-documents/
└── resume/
    └── resume-[year]-[month].pdf
```

### 5.3 Storage Security & Access Policy
- **Public Read Access**: Standard HTTPS Edge CDN URLs (`https://<project-ref>.supabase.co/storage/v1/object/public/portfolio-media/...`). This allows Next.js `<Image />` optimizer and global browser caches to serve images at zero compute cost.
- **Upload & Deletion Permissions**: Restricted strictly to authenticated admin users via Supabase Storage RLS policies.
- **Orphan Cleanup**: Deleting a project or media asset in the CMS invokes a server action that deletes the corresponding file from Supabase Storage, preventing dangling storage bloat.

---

## 6. Content Workflow & Next.js Revalidation Architecture

To eliminate the need for redeploying the website whenever content is created or edited, mutations trigger **On-Demand Cache Revalidation** via Next.js Server Actions:

```
┌─────────────────┐       Server Action       ┌────────────────────────┐
│   ADMIN CMS     │ ────────────────────────> │  Supabase DB Mutation  │
│ (Publish/Edit)  │                           │   (Status: published)  │
└─────────────────┘                           └───────────┬────────────┘
                                                          │ Success
                                                          ▼
                                              ┌────────────────────────┐
                                              │  Next.js Revalidation  │
                                              │ • revalidateTag('proj')│
                                              │ • revalidatePath('/')  │
                                              └───────────┬────────────┘
                                                          │ Instant Cache Purge
                                                          ▼
                                              ┌────────────────────────┐
                                              │   PUBLIC PORTFOLIO     │
                                              │ (Serves Fresh Content) │
                                              └────────────────────────┘
```

### 6.1 Server Action Revalidation Implementation Pattern

```typescript
// src/app/(admin)/admin/projects/actions.ts
'use server';

import { createServerClient } from '@/lib/supabase/server';
import { revalidatePath, revalidateTag } from 'next/cache';

export async function publishProject(projectId: string) {
  const supabase = await createServerClient();

  // 1. Authorization check verified on server
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Unauthorized');

  // 2. Perform Mutation
  const { error } = await supabase
    .from('projects')
    .update({ 
      publication_status: 'published', 
      published_at: new Date().toISOString() 
    })
    .eq('id', projectId);

  if (error) throw error;

  // 3. Selective Tag & Path Invalidation
  revalidateTag('projects');
  revalidateTag('featured_projects');
  revalidatePath('/');
  revalidatePath('/projects');

  return { success: true };
}
```

---

## 7. Administrative CMS Modules & User Workflows

### 7.1 Dashboard
- **Telemetry Cards**: Active published projects count, draft projects count, active skills count, timeline milestones, total storage used.
- **Quick Actions**: "New Project Case Study", "Add Skill", "Update Resume PDF", "Preview Live Site".
- **Recent Audit Log**: Table of the last 10 mutations (who, what, timestamp).

### 7.2 Projects Studio
- Full CRUD, slug generation from title with collision detection, drag-and-drop display reordering.
- Forensic editor mapping directly to the 10 case study fields (Problem, Objectives, Architecture, Tech Stack, Challenges, Solutions, Security, Testing, Performance, Lessons).
- Status toggles: Draft ➔ Preview ➔ Published ➔ Archived.

### 7.3 Skills & Competency Matrix
- Explicit category assignment (Runtime, Foundations, Systems, AI).
- Competency badge assignment enforcing the **Three-Tier Honesty Protocol** (`applied`, `foundational`, `exploring`).
- Relational link selector associating skills with specific project IDs.

### 7.4 Engineering Chamber (ADRs)
- Editor for Architecture Decision Records (Context, Decision, Consequences, Testing Evidence, Security Practices).

### 7.5 Media Library
- Multi-file drag-and-drop uploader with client-side image compression and format conversion (PNG/JPEG ➔ WebP) before upload.
- Metadata editor: Alt text (mandatory for accessibility), caption, asset category.
- Copy CDN URL button and usage counter (shows which projects reference this asset).
