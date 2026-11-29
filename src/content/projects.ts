import type { ProjectCaseStudy } from '@/types/content';

export const fallbackProjects: ProjectCaseStudy[] = [
  {
    id: 'proj-the-realm',
    title: 'The Realm: Interactive Engineering Portfolio',
    slug: 'the-realm-portfolio',
    summary: 'A dual-track interactive portfolio architecture featuring adaptive quality tiering and a semantic 2D fallback.',
    description: 'An architectural exploration in Next.js 15, strict TypeScript, and Zustand, engineered to deliver an interactive experience with an accessible semantic fallback for low-power devices and assistive technology.',
    category: 'system-architecture',
    coverImageUrl: '/assets/images/projects/the-realm-cover.webp',
    problemStatement: 'Many interactive web portfolios rely heavily on heavy WebGL canvases without providing an accessible fallback for low-power devices, screen readers, or users who prefer reduced motion.',
    objectives: 'Design an accessible dual-track system where visitors with low-end hardware, missing WebGL, or reduced-motion preferences receive a clean, semantic 2D experience, with initial JavaScript kept lightweight.',
    architectureSummary: 'Dual-track rendering pipeline decoupled via Next.js Route Groups. WebGL capability is probed with immediate context disposal to prevent memory leaks. Visual modes (3D vs 2D) adapt based on hardware hints and user choice.',
    techStack: [
      { name: 'Next.js 15', role: 'Full-Stack Framework', justification: 'App Router architecture with React Server Components for zero-JS initial HTML rendering.' },
      { name: 'TypeScript', role: 'Language & Type Safety', justification: 'Strict type checking across data schemas, state stores, and device profiling interfaces.' },
      { name: 'Tailwind CSS', role: 'Design System & Styling', justification: 'Utility-first styling with high-contrast Obsidian and Forge Amber color palette.' },
      { name: 'Zustand', role: 'Client State Store', justification: 'Predictable, decoupled state management for navigation HUD and rendering preferences.' },
      { name: 'Supabase SSR', role: 'Backend Integration', justification: 'Server-side data client with static fallback resilience and circuit breaker handling.' },
    ],
    challenges: [
      {
        challenge: 'Ensuring device capability detection does not leak GPU contexts or exhaust mobile browser resources.',
        solution: 'Implemented an off-screen canvas check that calls WEBGL_lose_context immediately after capability probing and caches the result.',
        technicalImpact: 'Zero open WebGL context leaks during client profiling.',
      },
      {
        challenge: 'Preventing layout shifts and hydration mismatches between server-rendered HTML and client-side hardware state.',
        solution: 'Configured a stable SSR default profile matching Tier 2 Balanced with Auto mode so server HTML matches initial client hydration.',
        technicalImpact: 'Consistent hydration with no cumulative layout shift on page mount.',
      },
    ],
    securityPractices: [
      'Isolated administrative routes and logic via Next.js Route Groups.',
      'Server-side authentication and session verification for all mutations.',
      'Strict search_path configuration on database-level security definer functions.',
      'Resilient circuit breaker fallback when backend services are unreachable.',
    ],
    testingStrategy: [
      {
        type: 'unit',
        description: 'Automated unit tests covering WebGL detection, hardware tier mapping, reduced motion fallback, and preference storage.',
        tools: ['Node.js Test Runner', 'tsx'],
      },
      {
        type: 'integration',
        description: 'Next.js production build verification ensuring static page generation and bundle constraints.',
        tools: ['next build', 'tsc --noEmit', 'next lint'],
      },
    ],
    performanceMetrics: [
      { metric: 'Initial First Load JS', value: '114 kB', context: 'Measured production build for public homepage' },
      { metric: 'Automated Tests', value: '12 Passing', context: 'Device profiler and storage test suite' },
      { metric: 'Static Routes', value: '13 Pages', context: 'Pre-rendered static HTML pages at build time' },
    ],
    lessonsLearned: [
      'Always design web experiences with an accessible semantic document structure before layering advanced interactive elements.',
      'Hardware capability profiling must fail safely and never block content rendering if browser APIs are restricted.',
    ],
    futureRoadmap: [
      'Incorporate Chapter 0 3D boot scene and camera spline orchestration in Phase 2.',
      'Implement private administrative CMS modules with Supabase authentication in Phase 5.',
    ],
    githubUrl: 'https://github.com/[your-github-username]/the-realm',
    publicationStatus: 'published',
    isFeatured: true,
    displayOrder: 1,
  },
  {
    id: 'proj-edvora',
    title: 'Edvora: Tuition Learning Platform',
    slug: 'edvora-learning-platform',
    summary: 'A centralized educational web platform built with Next.js and Supabase for tuition course management and student learning resources.',
    description: 'Developed to streamline the management of tuition classes, Edvora provides a structured web interface for organizing course schedules, lecture materials, and authenticated student enrollments backed by Supabase PostgreSQL.',
    category: 'full-stack',
    problemStatement: 'Tuition classes often manage student communications, class schedules, and study materials through fragmented chat groups and insecure file links, making tracking enrollments and resource access disorganized and prone to unauthorized sharing.',
    objectives: 'Build a centralized, easy-to-use web platform where educators can publish course materials and announcements, while students can access their enrolled class resources through an authenticated, secure portal.',
    architectureSummary: 'Full-stack web application built on the Next.js App Router. Features server-rendered dashboards for quick navigation, backed by Supabase for authentication and PostgreSQL database storage with Row Level Security enforcing access boundaries.',
    techStack: [
      { name: 'Next.js', role: 'Full-Stack Framework', justification: 'Modern React framework providing server-rendered pages and fast routing.' },
      { name: 'Supabase', role: 'Backend & Authentication', justification: 'Managed authentication, PostgreSQL database, and Row Level Security for course data isolation.' },
      { name: 'PostgreSQL', role: 'Relational Database', justification: 'Structured relational schema for student profiles, courses, enrollments, and class materials.' },
      { name: 'Tailwind CSS', role: 'User Interface', justification: 'Clean, responsive UI components tailored for both desktop and mobile student access.' },
      { name: 'TypeScript', role: 'Type Safety', justification: 'End-to-end typing for database schemas and component props to reduce runtime bugs.' },
    ],
    challenges: [
      {
        challenge: 'Restricting access so students can only view study materials for the specific courses they are enrolled in.',
        solution: 'Implemented PostgreSQL Row Level Security (RLS) policies in Supabase that verify student enrollment records before granting read access to course materials.',
        technicalImpact: 'Enforced database-level authorization preventing unauthorized resource access.',
      },
      {
        challenge: 'Ensuring smooth usability and readability for students accessing class schedules on mobile devices.',
        solution: 'Designed a mobile-first responsive navigation structure with clear typography and prioritized course updates.',
        technicalImpact: 'Accessible and fast layout on mobile web browsers.',
      },
    ],
    securityPractices: [
      'Supabase Row Level Security (RLS) policies enforced on courses, enrollments, and learning resources.',
      'User authentication sessions managed securely via HTTP-only session cookies.',
      'Input validation on student enrollment forms to protect data integrity.',
      'Separation of student and instructor role permissions.',
    ],
    testingStrategy: [
      {
        type: 'integration',
        description: 'Manual and integration testing of student authentication, course enrollment status, and material access.',
        tools: ['Browser Testing', 'Supabase Dashboard'],
      },
      {
        type: 'unit',
        description: 'Validation of helper functions, date formatting for class schedules, and type checking.',
        tools: ['tsc', 'npm test'],
      },
    ],
    performanceMetrics: [
      { metric: 'Database Security', value: 'RLS Enforced', context: 'Row-level access policies on all course tables' },
      { metric: 'Architecture', value: 'Server-Rendered', context: 'Next.js App Router for responsive page loads' },
    ],
    lessonsLearned: [
      'Implementing database-level access policies (RLS) early provides much higher security confidence than relying solely on frontend checks.',
      'Keeping the database schema normalized from the start makes adding features like attendance or announcements much cleaner.',
    ],
    futureRoadmap: [
      'Add automated notifications for upcoming class schedules and new material uploads.',
      'Expand student progress tracking and assignment submission workflows.',
    ],
    githubUrl: 'https://github.com/[your-github-username]/edvora',
    publicationStatus: 'published',
    isFeatured: true,
    displayOrder: 2,
  },
];
