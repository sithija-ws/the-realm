// ==============================================================================
// THE REALM — Engineering Decisions & Architectural Explorations
// Every record is explicitly labeled as either grounded in a verified repo/project
// implementation OR framed transparently as an undergraduate learning exploration.
// ==============================================================================

import type { ArchitectureDecisionRecord } from '@/types/content';

export const fallbackADRs: ArchitectureDecisionRecord[] = [
  {
    id: 'adr-001',
    title: 'ADR-001: Dual-Track Architecture for 3D Portfolio Accessibility',
    slug: 'adr-001-dual-track-architecture',
    dateDisplay: 'Project-Grounded // THE REALM',
    status: 'accepted',
    decisionType: 'project-grounded',
    groundedProjectSlugs: ['the-realm-portfolio'],
    context:
      '3D WebGL experiences introduce navigation and performance barriers for recruiters on tight schedules, screen readers, and lower-power devices. THE REALM needed cinematic spatial exploration without compromising semantic 2D clarity.',
    decision:
      'Implement a strict Dual-Track Architecture: Track B (Professional Mode / THE SIGNAL) delivers pure semantic HTML5 and Server Components with 0 kB Three.js, while Track A (Explore Mode / THE REALM) dynamically mounts Three.js/R3F on its dedicated route.',
    alternativesConsidered: [
      'Single WebGL canvas rendering portfolio text on 3D planes (hurts accessibility, SEO, and battery life).',
      'Static 2D site only (loses interactive spatial architecture showcase).',
    ],
    consequences: {
      positive: [
        'Verified 0 kB Three.js/WebGL in Professional Mode client bundles.',
        'Accessible semantic structure for keyboard and assistive technologies.',
      ],
      negative: [
        'Requires a shared single source of truth content registry so 2D and 3D stay synchronized.',
      ],
    },
    testingEvidence: [
      'Automated route-isolation tests in Phase 1 and Phase 4 suites verify zero Three.js imports on public routes.',
    ],
    performanceImprovements: ['Zero idle WebGL overhead when viewing Professional Mode.'],
    securityPractices: ['Decoupled DOM overlays from canvas pointer/keyboard capture via explicit input locks.'],
    displayOrder: 1,
    isPublished: true,
  },
  {
    id: 'adr-002',
    title: 'ADR-002: Route Group Isolation for Public vs CMS & 3D Bundles',
    slug: 'adr-002-route-group-bundle-isolation',
    dateDisplay: 'Project-Grounded // THE REALM',
    status: 'accepted',
    decisionType: 'project-grounded',
    groundedProjectSlugs: ['the-realm-portfolio'],
    context:
      'Next.js App Router layouts share client dependencies downward. Importing Three.js or admin CMS libraries in a shared layout would inflate the initial public route payload.',
    decision:
      'Partition the App Router into isolated Route Groups—`(public)`, `(explore)`, and `(admin)`—paired with strict import boundaries enforced in automated tests.',
    alternativesConsidered: [
      'Separate repositories/deployments for 2D and 3D tracks (adds deployment and content sync overhead).',
      'Single shared root client wrapper (causes unintended bundle leakage).',
    ],
    consequences: {
      positive: [
        'Production build confirms `/`, `/projects`, and `/resume` remain lean without 3D chunk bloat.',
        'Unified Next.js deployment with clean separation of concerns.',
      ],
      negative: [
        'Requires maintaining separate route-group layout shells.',
      ],
    },
    testingEvidence: ['Verified via `next build` route output analysis and Phase 1 isolation checks.'],
    performanceImprovements: ['Prevents 3D engine chunks from loading until `/explore` is requested.'],
    securityPractices: ['Admin routes guarded independently via middleware and server session validation.'],
    displayOrder: 2,
    isPublished: true,
  },
  {
    id: 'adr-003',
    title: 'ADR-003: Database-Level Row Level Security for Student Course Isolation',
    slug: 'adr-003-rls-database-isolation',
    dateDisplay: 'Project-Grounded // Edvora',
    status: 'accepted',
    decisionType: 'project-grounded',
    groundedProjectSlugs: ['edvora-learning-platform'],
    context:
      'In a multi-course tuition platform, hiding course links only in frontend UI components risks exposing study materials if direct API or database queries are inspected.',
    decision:
      'Enforce PostgreSQL Row Level Security (RLS) policies in Supabase tied to authenticated student enrollment records so unauthorized rows cannot be read at the database boundary.',
    alternativesConsidered: [
      'Client-side conditional rendering alone (insufficient security guarantee).',
    ],
    consequences: {
      positive: [
        'Defense-in-depth authorization enforced consistently inside PostgreSQL.',
        'Cleaner separation between UI views and enrollment access guarantees.',
      ],
      negative: [
        'Requires disciplined SQL policy design and testing across student and instructor roles.',
      ],
    },
    testingEvidence: ['Verified conceptual RLS model and role separation documented in Edvora case study.'],
    performanceImprovements: [],
    securityPractices: ['Database-level row filtering verified against authenticated user IDs.'],
    displayOrder: 3,
    isPublished: true,
  },
  {
    id: 'adr-004',
    title: 'Learning Exploration: Choosing Persistence Models Across Problem Contexts',
    slug: 'adr-004-persistence-tradeoffs-exploration',
    dateDisplay: 'Learning Exploration // Undergraduate Study',
    status: 'accepted',
    decisionType: 'learning-exploration',
    groundedProjectSlugs: [
      'unicolourlight-bookshop-pos',
      'edvora-learning-platform',
      'salon-neo',
      'ecodrop',
      'uok-fct-tutoring-center',
    ],
    context:
      'Building software across desktop, web, and mobile projects provided an undergraduate opportunity to contrast embedded SQL (SQLite3), client-server relational SQL (PostgreSQL), managed mobile cloud (Firebase), and document storage (MongoDB).',
    decision:
      'Explore matching persistence engines to deployment constraints rather than forcing one database onto every project—using embedded SQLite3 for local-first desktop POS, PostgreSQL for structured relational web apps, and Firebase/MongoDB where document or mobile sync workflows apply.',
    alternativesConsidered: [
      'Using a single remote database for offline/local desktop environments (adds unnecessary network dependency).',
    ],
    consequences: {
      positive: [
        'Developed clearer intuition around relational integrity vs document flexibility vs local-first reliability.',
      ],
      negative: [
        'Comparative trade-off understanding remains an ongoing undergraduate learning focus rather than large-scale production mastery.',
      ],
    },
    testingEvidence: [],
    performanceImprovements: [],
    securityPractices: [],
    displayOrder: 4,
    isPublished: true,
  },
];
