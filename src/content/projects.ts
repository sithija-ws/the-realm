// ==============================================================================
// THE REALM — Unified Verified Project Catalog (2D + 3D Single Source of Truth)
// Strictly preserves verified facts and marks missing screenshots/URLs/scopes
// explicitly as awaiting owner confirmation. Zero fabricated metrics or claims.
// ==============================================================================

import type { ProjectCaseStudy } from '@/types/content';

export const fallbackProjects: ProjectCaseStudy[] = [
  // ----------------------------------------------------------------------------
  // 01. UnicolourLight Bookshop POS System (Desktop Systems — Java / Swing / SQLite3)
  // ----------------------------------------------------------------------------
  {
    id: 'proj-unicolourlight-pos',
    title: 'UnicolourLight Bookshop POS System',
    slug: 'unicolourlight-bookshop-pos',
    classification: 'flagship',
    tagline: 'Desktop Point-of-Sale Application with Embedded Local Persistence',
    summary:
      'A desktop point-of-sale software system for UnicolourLight Bookshop built with Java, Java Swing, and an embedded SQLite3 database.',
    description:
      'Desktop software built with Java, Swing for the graphical interface, and SQLite3 for local relational storage tailored to a bookshop POS context. Specific implemented screens, database schema details, and repository links are marked pending owner-supplied verification.',
    category: 'desktop-systems',
    problemStatement:
      'A bookshop point-of-sale counter requires a local desktop interface and embedded relational storage capable of operating directly on local workstation hardware without cloud dependency. Detailed problem constraints and workflow specifics from the project implementation await owner confirmation.',
    objectives:
      'Deliver a desktop Java Swing application connected to an embedded SQLite3 database for bookshop POS operations. Exact functional scope awaits owner verification.',
    architectureSummary:
      'Conceptual 3-tier desktop architecture derived from verified stack: Java Swing desktop interface layer communicating with Java application logic and local SQLite3 embedded database storage.',
    architectureDiagram: {
      mode: 'interactive-layers',
      label: 'Conceptual System Illustration (Awaiting Schema Verification)',
      summary:
        'Illustrative desktop layering across Java Swing UI, Java business logic, and embedded SQLite3 local file persistence.',
      status: 'conceptual-schematic',
    },
    interactiveLayers: [
      {
        id: 'unicolour-ui',
        layerName: 'Desktop UI Layer',
        technology: 'Java Swing',
        summary:
          'Native desktop GUI components for operator interaction inside a local workstation window (exact screen views awaiting owner screenshots).',
        verificationStatus: 'partial-awaiting-evidence',
      },
      {
        id: 'unicolour-logic',
        layerName: 'Application Logic Layer',
        technology: 'Java',
        summary:
          'Desktop application runtime coordinating UI events and local data operations (exact class topology awaiting repo verification).',
        verificationStatus: 'partial-awaiting-evidence',
      },
      {
        id: 'unicolour-db',
        layerName: 'Persistence Layer',
        technology: 'SQLite3',
        summary:
          'Embedded single-file relational database storing local application records without requiring an external database server.',
        verificationStatus: 'partial-awaiting-evidence',
      },
    ],
    screenshots: [
      {
        id: 'unicolour-shot-1',
        caption: 'Desktop Swing POS workstation interface (awaiting owner-supplied screenshot).',
        alt: 'UnicolourLight Bookshop POS desktop interface placeholder awaiting real screenshot',
        aspect: 'landscape',
        status: 'awaiting-owner-capture',
      },
    ],
    verifiedFeatures: [],
    techStack: [
      {
        name: 'Java',
        role: 'Application Language & Runtime',
        justification: 'Verified project programming language powering the desktop POS runtime.',
      },
      {
        name: 'Swing',
        role: 'Desktop Graphical Interface',
        justification: 'Verified Java GUI toolkit used to construct the desktop POS interface.',
      },
      {
        name: 'SQLite3',
        role: 'Embedded Relational Database',
        justification: 'Verified local embedded SQL database for self-contained workstation persistence.',
      },
    ],
    challenges: [],
    securityPractices: [],
    testingStrategy: [],
    lessonsLearned: [],
    futureRoadmap: [],
    linksStatus: {
      github: 'unprovided',
      liveDemo: 'unprovided',
    },
    verificationState: 'partial-awaiting-evidence',
    verificationNotes:
      'Verified core technology stack (Java, Swing, SQLite3) and UnicolourLight Bookshop POS domain. Implemented feature scope, code repository link, schema diagram, and UI screenshots are pending owner confirmation.',
    exploreStation: {
      targetSpaceId: 'foundry',
      dioramaStyle: 'desktop-terminal',
      accentColor: '#E5A93C',
      shortHook: 'Local-first Java Swing workstation & embedded SQLite3 persistence',
    },
    publicationStatus: 'published',
    isFeatured: true,
    displayOrder: 1,
  },

  // ----------------------------------------------------------------------------
  // 02. Edvora (Full-Stack Web SaaS — Next.js / PostgreSQL / Supabase / Tailwind)
  // ----------------------------------------------------------------------------
  {
    id: 'proj-edvora',
    title: 'Edvora: Tuition Learning Platform',
    slug: 'edvora-learning-platform',
    classification: 'flagship',
    tagline: 'Centralized Tuition & Student Management SaaS with Row-Level Isolation',
    summary:
      'A centralized educational web platform built with Next.js, PostgreSQL, Supabase, and Tailwind CSS for tuition course management and student learning resources.',
    description:
      'Developed to streamline tuition class organization, Edvora provides structured course workflows and authenticated student access backed by Next.js, PostgreSQL, Supabase, and Tailwind CSS. UI screenshots, repository links, and live deployment URLs await owner confirmation.',
    category: 'full-stack',
    problemStatement:
      'Tuition classes often manage student communications, class schedules, and study materials through fragmented chat groups and informal file links, making tracking enrollments and resource access disorganized.',
    objectives:
      'Build a centralized web platform where instructors organize course materials and announcements while students access enrolled resources through an authenticated portal.',
    architectureSummary:
      'Full-stack Next.js web application paired with Tailwind CSS UI and backed by Supabase authentication and PostgreSQL database storage with Row Level Security access boundaries.',
    architectureDiagram: {
      mode: 'interactive-layers',
      label: 'Conceptual System Illustration (RLS Architecture)',
      summary:
        'Next.js App Router tiers communicating via Supabase SSR with PostgreSQL Row Level Security isolating enrolled student materials.',
      svgComponentKey: 'edvora',
      status: 'verified-asset',
    },
    interactiveLayers: [
      {
        id: 'edvora-ui',
        layerName: 'Client / UI Layer',
        technology: 'Next.js & Tailwind CSS',
        summary:
          'Responsive web interfaces for student and instructor views (real UI captures awaiting owner upload).',
        verificationStatus: 'partial-awaiting-evidence',
      },
      {
        id: 'edvora-auth',
        layerName: 'Application & Auth Layer',
        technology: 'Next.js + Supabase SSR',
        summary:
          'Server-rendered routing and authenticated session handling gating course access.',
        verificationStatus: 'verified',
      },
      {
        id: 'edvora-db',
        layerName: 'Persistence & Isolation Layer',
        technology: 'PostgreSQL + Supabase RLS',
        summary:
          'Relational schema across courses, student enrollments, and materials governed by Row Level Security policies.',
        verificationStatus: 'verified',
      },
    ],
    screenshots: [
      {
        id: 'edvora-shot-1',
        caption: 'Edvora student & course dashboard UI (awaiting owner-supplied screenshot).',
        alt: 'Edvora learning platform interface awaiting real screenshot',
        aspect: 'landscape',
        status: 'awaiting-owner-capture',
      },
    ],
    verifiedFeatures: [
      'Course organization and student management workflows',
      'Authenticated access via Supabase and PostgreSQL Row Level Security',
    ],
    techStack: [
      {
        name: 'Next.js',
        role: 'Full-Stack React Framework',
        justification: 'Provides App Router architecture, server rendering, and structured web routing.',
      },
      {
        name: 'PostgreSQL',
        role: 'Relational Database',
        justification: 'Relational storage for courses, enrollments, and educational resources.',
      },
      {
        name: 'Supabase',
        role: 'Backend & Authentication',
        justification: 'Managed authentication and PostgreSQL Row Level Security integration.',
      },
      {
        name: 'Tailwind CSS',
        role: 'Design & Responsive UI',
        justification: 'Utility styling across desktop and mobile screen widths.',
      },
    ],
    challenges: [
      {
        challenge: 'Restricting access so students can only view study materials for the specific courses they are enrolled in.',
        solution: 'Implemented PostgreSQL Row Level Security (RLS) policies in Supabase verifying enrollment records before returning course materials.',
        technicalImpact: 'Database-level authorization boundary independent of frontend state.',
      },
      {
        challenge: 'Maintaining clean usability for students checking schedules on smaller mobile screens.',
        solution: 'Structured responsive Tailwind CSS layouts prioritizing readable course schedules.',
        technicalImpact: 'Consistent mobile web layout without desktop-only overflow.',
      },
    ],
    securityPractices: [
      'Supabase Row Level Security (RLS) policies enforced on courses, enrollments, and learning resources.',
      'Authenticated session management handled outside client-only checks.',
    ],
    testingStrategy: [
      {
        type: 'integration',
        description: 'Verification of authentication, enrollment boundaries, and course material access flows.',
        tools: ['Browser Testing', 'Supabase Dashboard'],
      },
    ],
    performanceMetrics: [
      {
        metric: 'Database Security',
        value: 'RLS Enforced',
        context: 'Row-level access policies on course tables',
      },
      {
        metric: 'Architecture',
        value: 'Server-Rendered',
        context: 'Next.js App Router web application',
      },
    ],
    lessonsLearned: [
      'Enforcing database-level Row Level Security early provides stronger isolation guarantees than relying exclusively on UI route checks.',
      'Normalizing relational tables cleanly simplifies adding future course workflows.',
    ],
    futureRoadmap: [],
    linksStatus: {
      github: 'unprovided',
      liveDemo: 'unprovided',
    },
    verificationState: 'partial-awaiting-evidence',
    verificationNotes:
      'Verified stack (Next.js, PostgreSQL, Supabase, Tailwind CSS) and RLS architecture model. Real UI screenshots, live demo link, and repository URL await owner upload.',
    exploreStation: {
      targetSpaceId: 'foundry',
      dioramaStyle: 'tiered-gateway',
      accentColor: '#60A5FA',
      shortHook: 'Multi-tenant tuition SaaS guarded by PostgreSQL Row Level Security',
    },
    publicationStatus: 'published',
    isFeatured: true,
    displayOrder: 2,
  },

  // ----------------------------------------------------------------------------
  // 03. Salon Neo (Web Application — Next.js / PostgreSQL)
  // ----------------------------------------------------------------------------
  {
    id: 'proj-salon-neo',
    title: 'Salon Neo',
    slug: 'salon-neo',
    classification: 'flagship',
    tagline: 'Relational Full-Stack Web Platform on Next.js & PostgreSQL',
    summary:
      'A full-stack web application built with Next.js and PostgreSQL for Salon Neo. Implemented workflows, screenshots, and links are awaiting owner verification.',
    description:
      'Full-stack web platform engineered with Next.js and backed by PostgreSQL. Specific implemented domain workflows, relational table structure, visual UI screenshots, and deployment/repository links await owner confirmation.',
    category: 'web-platform',
    problemStatement:
      'Salon operations benefit from a structured web interface backed by relational data integrity. Exact operational problem scope and client requirements implemented in Salon Neo await owner confirmation.',
    objectives:
      'Construct a reliable Next.js web application backed by a PostgreSQL database. Exact feature milestones await owner verification.',
    architectureSummary:
      'Conceptual two-layer web topology derived from verified stack: Next.js full-stack interface & server handlers paired with PostgreSQL relational persistence.',
    architectureDiagram: {
      mode: 'interactive-layers',
      label: 'Conceptual System Illustration (Awaiting Detailed Flows)',
      summary:
        'Illustrative Next.js full-stack application tier interfacing with PostgreSQL relational storage.',
      status: 'conceptual-schematic',
    },
    interactiveLayers: [
      {
        id: 'salon-neo-ui',
        layerName: 'Client / UI View Layer',
        technology: 'Next.js & React Views',
        summary:
          'Presentation components and responsive web interfaces (exact views and captures awaiting owner upload).',
        verificationStatus: 'partial-awaiting-evidence',
      },
      {
        id: 'salon-neo-server',
        layerName: 'Server Routing & Logic Layer',
        technology: 'Next.js Server Endpoints',
        summary:
          'Server-side request routing and input validation boundaries handling salon operations.',
        verificationStatus: 'partial-awaiting-evidence',
      },
      {
        id: 'salon-neo-db',
        layerName: 'Relational Database Layer',
        technology: 'PostgreSQL',
        summary:
          'Structured SQL storage ensuring relational data integrity across application records (exact tables awaiting confirmation).',
        verificationStatus: 'partial-awaiting-evidence',
      },
    ],
    screenshots: [
      {
        id: 'salon-neo-shot-1',
        caption: 'Salon Neo web application view (awaiting owner-supplied screenshot).',
        alt: 'Salon Neo interface placeholder awaiting real screenshot',
        aspect: 'landscape',
        status: 'awaiting-owner-capture',
      },
    ],
    verifiedFeatures: [],
    techStack: [
      {
        name: 'Next.js',
        role: 'Full-Stack Web Framework',
        justification: 'Verified framework providing routing, UI rendering, and server handling.',
      },
      {
        name: 'PostgreSQL',
        role: 'Relational Database',
        justification: 'Verified relational database storing structured application data.',
      },
    ],
    challenges: [],
    securityPractices: [],
    testingStrategy: [],
    lessonsLearned: [],
    futureRoadmap: [],
    linksStatus: {
      github: 'unprovided',
      liveDemo: 'unprovided',
    },
    verificationState: 'partial-awaiting-evidence',
    verificationNotes:
      'Verified project identity and technology stack (Next.js, PostgreSQL). Exact implemented features, DB schema, real UI screenshots, and links await owner confirmation.',
    exploreStation: {
      targetSpaceId: 'foundry',
      dioramaStyle: 'pavilion-frame',
      accentColor: '#E5A93C',
      shortHook: 'Full-stack Next.js web application paired with PostgreSQL storage',
    },
    publicationStatus: 'published',
    isFeatured: true,
    displayOrder: 3,
  },

  // ----------------------------------------------------------------------------
  // 04. EcoDrop (Cross-Platform Mobile App — React Native / Firebase)
  // ----------------------------------------------------------------------------
  {
    id: 'proj-ecodrop',
    title: 'EcoDrop',
    slug: 'ecodrop',
    classification: 'flagship',
    tagline: 'Cross-Platform Mobile Application with Cloud Backend Sync',
    summary:
      'A mobile software application built with React Native and Firebase. Specific implemented screens, Firebase services, and captures await owner verification.',
    description:
      'Cross-platform mobile application developed with React Native and connected to Firebase cloud services. Exact implemented user flows, specific Firebase products used, device captures, and repository details await owner confirmation.',
    category: 'mobile-systems',
    problemStatement:
      'Mobile-first workflows require cross-platform native UI responsiveness paired with managed cloud persistence and synchronization. Specific field problem and implemented mobile workflows await owner confirmation.',
    objectives:
      'Develop a cross-platform mobile client using React Native integrated with Firebase. Specific feature deliverables await owner confirmation.',
    architectureSummary:
      'Conceptual mobile-cloud architecture derived from verified stack: React Native mobile client communicating with Firebase managed cloud backend services.',
    architectureDiagram: {
      mode: 'interactive-layers',
      label: 'Conceptual System Illustration (Awaiting Mobile Capture)',
      summary:
        'Illustrative cross-platform React Native client connected to Firebase backend services.',
      status: 'conceptual-schematic',
    },
    interactiveLayers: [
      {
        id: 'ecodrop-ui',
        layerName: 'Mobile Client UI Layer',
        technology: 'React Native Views',
        summary:
          'Cross-platform mobile UI components tailored for touch interaction and waste submission (device captures pending).',
        verificationStatus: 'partial-awaiting-evidence',
      },
      {
        id: 'ecodrop-logic',
        layerName: 'Client Logic & State Layer',
        technology: 'React Native Runtime',
        summary:
          'Mobile runtime coordinating user inputs, form validation, and upload state dispatch.',
        verificationStatus: 'partial-awaiting-evidence',
      },
      {
        id: 'ecodrop-cloud',
        layerName: 'Cloud Backend & Storage Layer',
        technology: 'Firebase Services',
        summary:
          'Managed cloud backend providing document persistence and storage services (exact modules awaiting owner confirmation).',
        verificationStatus: 'partial-awaiting-evidence',
      },
    ],
    screenshots: [
      {
        id: 'ecodrop-shot-1',
        caption: 'EcoDrop mobile screen capture (awaiting owner-supplied emulator/device screenshot).',
        alt: 'EcoDrop mobile screen placeholder awaiting real capture',
        aspect: 'portrait',
        status: 'awaiting-owner-capture',
      },
    ],
    verifiedFeatures: [],
    techStack: [
      {
        name: 'React Native',
        role: 'Cross-Platform Mobile Framework',
        justification: 'Verified framework used to build the mobile user interface.',
      },
      {
        name: 'Firebase',
        role: 'Managed Cloud Backend',
        justification: 'Verified cloud backend platform supporting the mobile application.',
      },
    ],
    challenges: [],
    securityPractices: [],
    testingStrategy: [],
    lessonsLearned: [],
    futureRoadmap: [],
    linksStatus: {
      github: 'unprovided',
      liveDemo: 'unprovided',
    },
    verificationState: 'partial-awaiting-evidence',
    verificationNotes:
      'Verified project identity and stack (React Native, Firebase). Implemented workflows, specific Firebase modules, mobile screenshots, and repo link await owner confirmation.',
    exploreStation: {
      targetSpaceId: 'foundry',
      dioramaStyle: 'mobile-totem',
      accentColor: '#34D399',
      shortHook: 'Cross-platform React Native mobile application & Firebase backend',
    },
    publicationStatus: 'published',
    isFeatured: true,
    displayOrder: 4,
  },

  // ----------------------------------------------------------------------------
  // 05. NoteVault (Foundational Web Build — HTML / CSS3 / Python)
  // ----------------------------------------------------------------------------
  {
    id: 'proj-notevault',
    title: 'NoteVault',
    slug: 'notevault',
    classification: 'focused-build',
    tagline: 'Fundamentals-First Note Storage Web App with HTML, CSS3 & Python',
    summary:
      'A web-based note application built directly with HTML, CSS3, and Python without heavy frontend framework abstractions.',
    description:
      'Focused full-stack build combining semantic HTML markup, CSS3 styling, and a Python backend. Specific Python library details, persistence format, UI captures, and repository URL await owner confirmation.',
    category: 'web-platform',
    problemStatement:
      'Managing structured personal notes through a clean browser interface while practicing HTTP handling and server-side storage using foundational web and Python technologies.',
    objectives:
      'Build a functional browser-based note tool using HTML, CSS3, and Python. Exact feature scope and storage format await owner confirmation.',
    architectureSummary:
      'Conceptual fundamentals-first stack: semantic HTML and CSS3 client views served and processed by Python backend logic.',
    architectureDiagram: {
      mode: 'interactive-layers',
      label: 'Conceptual System Illustration (Awaiting Backend Specifics)',
      summary:
        'Illustrative request-response cycle between semantic HTML/CSS3 views and Python server/persistence logic.',
      status: 'conceptual-schematic',
    },
    interactiveLayers: [
      {
        id: 'notevault-client',
        layerName: 'Semantic Web Markup & Styling',
        technology: 'HTML & CSS3',
        summary:
          'Direct browser markup and stylesheets built without frontend JavaScript framework overhead.',
        verificationStatus: 'partial-awaiting-evidence',
      },
      {
        id: 'notevault-server',
        layerName: 'Backend Logic & Storage',
        technology: 'Python',
        summary:
          'Python-powered request processing and persistence (exact framework/storage module awaiting owner verification).',
        verificationStatus: 'partial-awaiting-evidence',
      },
    ],
    screenshots: [
      {
        id: 'notevault-shot-1',
        caption: 'NoteVault browser interface capture (awaiting owner-supplied screenshot).',
        alt: 'NoteVault web interface placeholder awaiting real screenshot',
        aspect: 'landscape',
        status: 'awaiting-owner-capture',
      },
    ],
    verifiedFeatures: [],
    techStack: [
      {
        name: 'HTML',
        role: 'Document Structure',
        justification: 'Verified semantic markup powering the web interface.',
      },
      {
        name: 'CSS3',
        role: 'Layout & Visual Styling',
        justification: 'Verified stylesheet system controlling presentation without CSS framework abstractions.',
      },
      {
        name: 'Python',
        role: 'Backend Runtime',
        justification: 'Verified server language handling note application logic.',
      },
    ],
    challenges: [],
    securityPractices: [],
    testingStrategy: [],
    lessonsLearned: [],
    futureRoadmap: [],
    linksStatus: {
      github: 'unprovided',
      liveDemo: 'unprovided',
    },
    verificationState: 'partial-awaiting-evidence',
    verificationNotes:
      'Verified stack (HTML, CSS3, Python). Specific Python backend framework/storage mechanism, implemented features, screenshots, and repository URL await owner confirmation.',
    exploreStation: {
      targetSpaceId: 'foundry',
      dioramaStyle: 'twin-blade-vault',
      accentColor: '#EFE9E0',
      shortHook: 'Fundamentals-first HTML, CSS3 & Python web build',
    },
    publicationStatus: 'published',
    isFeatured: false,
    displayOrder: 5,
  },

  // ----------------------------------------------------------------------------
  // 06. UOK FCT Tutoring Center Website (University Web Platform — MERN Stack)
  // ----------------------------------------------------------------------------
  {
    id: 'proj-uok-fct-tutoring',
    title: 'UOK FCT Tutoring Center Website',
    slug: 'uok-fct-tutoring-center',
    classification: 'focused-build',
    tagline: 'University Faculty Tutoring Web Platform Built on the MERN Stack',
    summary:
      'A full-stack web platform for the University of Kelaniya Faculty of Computing & Technology (FCT) Tutoring Center using MongoDB, Express.js, React, and Node.js.',
    description:
      'Campus-focused web application developed for the UOK FCT Tutoring Center context using the MERN stack (MongoDB, Express.js, React, Node.js). Exact implemented modules, individual/team contribution boundaries, screenshots, and links await owner confirmation.',
    category: 'full-stack',
    problemStatement:
      'Supporting academic tutoring coordination within the Faculty of Computing & Technology context using a full-stack JavaScript web platform. Specific feature requirements and contribution boundaries await owner confirmation.',
    objectives:
      'Deliver a web portal built with MongoDB, Express.js, React, and Node.js supporting the UOK FCT Tutoring Center context.',
    architectureSummary:
      'Conceptual MERN full-stack topology: React client interface communicating with an Express.js / Node.js REST API layer and MongoDB document persistence.',
    architectureDiagram: {
      mode: 'interactive-layers',
      label: 'Conceptual System Illustration (MERN Topology)',
      summary:
        'Illustrative MERN flow across React frontend, Express/Node API server, and MongoDB document storage.',
      status: 'conceptual-schematic',
    },
    interactiveLayers: [
      {
        id: 'uok-react',
        layerName: 'Frontend Client Layer',
        technology: 'React',
        summary:
          'Component-driven browser UI (exact implemented pages and screens awaiting owner captures).',
        verificationStatus: 'partial-awaiting-evidence',
      },
      {
        id: 'uok-api',
        layerName: 'API & Server Runtime Layer',
        technology: 'Express.js & Node.js',
        summary:
          'HTTP routing and server-side application logic handling client requests.',
        verificationStatus: 'partial-awaiting-evidence',
      },
      {
        id: 'uok-db',
        layerName: 'Document Persistence Layer',
        technology: 'MongoDB',
        summary:
          'NoSQL document storage persisting application collections (exact collections awaiting verification).',
        verificationStatus: 'partial-awaiting-evidence',
      },
    ],
    screenshots: [
      {
        id: 'uok-shot-1',
        caption: 'UOK FCT Tutoring Center web interface capture (awaiting owner-supplied screenshot).',
        alt: 'UOK FCT Tutoring Center Website placeholder awaiting real screenshot',
        aspect: 'landscape',
        status: 'awaiting-owner-capture',
      },
    ],
    verifiedFeatures: [],
    techStack: [
      {
        name: 'MongoDB',
        role: 'Document Database (M)',
        justification: 'Verified database component of the MERN stack.',
      },
      {
        name: 'Express.js',
        role: 'Web API Framework (E)',
        justification: 'Verified Node.js server framework handling HTTP routes.',
      },
      {
        name: 'React',
        role: 'Frontend UI Library (R)',
        justification: 'Verified client-side component framework.',
      },
      {
        name: 'Node.js',
        role: 'Server Runtime (N)',
        justification: 'Verified JavaScript runtime executing the backend server.',
      },
    ],
    challenges: [],
    securityPractices: [],
    testingStrategy: [],
    lessonsLearned: [],
    futureRoadmap: [],
    linksStatus: {
      github: 'unprovided',
      liveDemo: 'unprovided',
    },
    verificationState: 'partial-awaiting-evidence',
    verificationNotes:
      'Verified UOK FCT Tutoring Center project and MERN stack (MongoDB, Express.js, React, Node.js). Implemented modules, solo vs team contribution scope, screenshots, and links await owner confirmation.',
    exploreStation: {
      targetSpaceId: 'foundry',
      dioramaStyle: 'campus-conduit-ring',
      accentColor: '#FF5C00',
      shortHook: 'MERN campus web platform for UOK FCT Tutoring Center',
    },
    publicationStatus: 'published',
    isFeatured: false,
    displayOrder: 6,
  },

  // ----------------------------------------------------------------------------
  // 07. THE REALM Portfolio (Architecture Study — Preserved Lower Priority)
  // ----------------------------------------------------------------------------
  {
    id: 'proj-the-realm',
    title: 'The Realm: Interactive Engineering Portfolio',
    slug: 'the-realm-portfolio',
    classification: 'architecture-study',
    tagline: 'Dual-Track Route-Isolated Architecture (2D Signal + 3D Realm)',
    summary:
      'A dual-track interactive portfolio architecture featuring bundle-isolated Next.js App Router tracks, adaptive hardware tiering, and accessible semantic fallback.',
    description:
      'Architectural implementation in Next.js 15, strict TypeScript, Tailwind CSS, Zustand, and React Three Fiber designed so Professional Mode carries zero Three.js overhead while Explore Mode provides an interactive third-person 3D environment.',
    category: 'system-architecture',
    problemStatement:
      'Many interactive web portfolios couple WebGL runtimes directly into the main landing bundle, introducing heavy GPU strain and barriers for low-power devices, screen readers, and reduced-motion preferences.',
    objectives:
      'Engineer a dual-track route architecture where Professional Mode delivers zero-WebGL semantic clarity while Explore Mode dynamically loads Three.js/R3F only when explicitly entered.',
    architectureSummary:
      'Dual-track rendering pipeline decoupled via Next.js Route Groups (`(public)` vs `(explore)`). WebGL capability is probed safely with immediate context disposal (`WEBGL_lose_context`), sharing one typed content foundation without bundling Three.js into public routes.',
    architectureDiagram: {
      mode: 'verified-topology',
      label: 'Verified Repository Architecture Topology',
      summary:
        'Next.js App Router separating Track B (0 kB Three.js Professional Mode) and Track A (Lazy Explore Mode) over a unified content registry.',
      svgComponentKey: 'realm',
      status: 'verified-asset',
    },
    interactiveLayers: [
      {
        id: 'realm-track-2d',
        layerName: 'Professional Track (2D)',
        technology: 'Next.js 15 App Router + Tailwind CSS',
        summary: 'Server-rendered semantic routes preserving 0 kB Three.js in client chunks.',
        verificationStatus: 'verified',
      },
      {
        id: 'realm-track-3d',
        layerName: 'Explore Track (3D)',
        technology: 'React Three Fiber + Three.js',
        summary: 'Dynamically code-split third-person exploration engine with quality tiers and collision bounds.',
        verificationStatus: 'verified',
      },
      {
        id: 'realm-shared-data',
        layerName: 'Unified Content Layer',
        technology: 'TypeScript + Supabase SSR',
        summary: 'Single source of truth typed registry with static fallback resilience.',
        verificationStatus: 'verified',
      },
    ],
    verifiedFeatures: [
      'Route-group isolation keeping Professional Mode at 0 kB Three.js',
      'Third-person Explore Mode engine with AABB collisions, portals, and input safety locks',
    ],
    techStack: [
      {
        name: 'Next.js 15',
        role: 'Full-Stack Framework',
        justification: 'App Router architecture with Server Components and route-group bundle separation.',
      },
      {
        name: 'TypeScript',
        role: 'Type Safety',
        justification: 'Strict interface contracts across content registries, collision math, and store state.',
      },
      {
        name: 'Tailwind CSS',
        role: 'Design System',
        justification: 'Basalt Workbench utility tokens and high-contrast accessible styling.',
      },
      {
        name: 'Zustand',
        role: 'Client State Store',
        justification: 'Decoupled state management for hardware profile and presentation preferences.',
      },
      {
        name: 'Three.js / R3F',
        role: 'Explore Mode 3D Runtime',
        justification: 'Isolated exclusively inside /explore dynamic client boundaries.',
      },
    ],
    challenges: [
      {
        challenge: 'Preventing WebGL context probing from leaking GPU contexts on page mount.',
        solution: 'Executed an off-screen probe that immediately calls WEBGL_lose_context and caches device tier metadata.',
        technicalImpact: 'Zero lingering probe WebGL contexts.',
      },
      {
        challenge: 'Keeping Three.js completely out of Professional Mode client bundles.',
        solution: 'Separated 3D components strictly into the (explore) route group and guarded imports via automated tests.',
        technicalImpact: 'Verified 0 kB Three.js in /, /projects, and /resume client chunks.',
      },
    ],
    securityPractices: [
      'Isolated admin routes via Next.js Route Groups and server-side verification.',
      'Resilient circuit-breaker fallback when backend services are unavailable.',
    ],
    testingStrategy: [
      {
        type: 'unit',
        description: 'Automated Node.js test suites validating content integrity, collisions, and bundle isolation.',
        tools: ['Node.js Test Runner', 'tsx'],
      },
      {
        type: 'integration',
        description: 'Production build, lint, typecheck, and headless Edge WebGL walkthrough checks.',
        tools: ['next build', 'tsc --noEmit', 'next lint'],
      },
    ],
    lessonsLearned: [
      'Accessible document structure and bundle isolation are far cleaner when designed up front rather than patched onto a WebGL canvas later.',
    ],
    futureRoadmap: [],
    linksStatus: {
      github: 'unprovided',
      liveDemo: 'unprovided',
    },
    verificationState: 'verified',
    verificationNotes:
      'Verified in-repository codebase architecture; included as secondary meta architecture study below primary software builds.',
    publicationStatus: 'published',
    isFeatured: false,
    displayOrder: 7,
  },
];
