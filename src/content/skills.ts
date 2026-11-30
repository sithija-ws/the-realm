// ==============================================================================
// THE REALM — Verified Technical Competency Catalog (Three-Tier Honesty Protocol)
// Strictly distinguishes applied project stacks, academic foundations, and
// active learning explorations without exaggerating proficiency.
// ==============================================================================

import type { SkillItem } from '@/types/content';

export const fallbackSkills: SkillItem[] = [
  // --- Tier 1: Applied in Projects (Backed by Verified Project Stacks) ---
  {
    id: 'skill-java-swing',
    name: 'Java & Swing',
    slug: 'java-swing',
    category: 'languages',
    level: 'applied',
    description:
      'Used to construct desktop application logic and graphical interfaces for the UnicolourLight Bookshop POS System.',
    evidenceLinks: [],
    isPublished: true,
    displayOrder: 1,
    associatedProjectSlugs: ['unicolourlight-bookshop-pos'],
  },
  {
    id: 'skill-sqlite3',
    name: 'SQLite3',
    slug: 'sqlite3',
    category: 'systems',
    level: 'applied',
    description:
      'Applied for embedded single-file relational data storage inside the UnicolourLight Bookshop POS System.',
    evidenceLinks: [],
    isPublished: true,
    displayOrder: 2,
    associatedProjectSlugs: ['unicolourlight-bookshop-pos'],
  },
  {
    id: 'skill-nextjs',
    name: 'Next.js & React',
    slug: 'nextjs-react',
    category: 'languages',
    level: 'applied',
    description:
      'Used across Edvora, Salon Neo, the UOK FCT Tutoring Center Website, and THE REALM for structured web routing and UI components.',
    evidenceLinks: [],
    isPublished: true,
    displayOrder: 3,
    associatedProjectSlugs: [
      'edvora-learning-platform',
      'salon-neo',
      'uok-fct-tutoring-center',
      'the-realm-portfolio',
    ],
  },
  {
    id: 'skill-supabase-postgres',
    name: 'PostgreSQL & Supabase',
    slug: 'postgresql-supabase',
    category: 'systems',
    level: 'applied',
    description:
      'Used for relational modeling and Row Level Security access control in Edvora, alongside PostgreSQL storage in Salon Neo.',
    evidenceLinks: [],
    isPublished: true,
    displayOrder: 4,
    associatedProjectSlugs: ['edvora-learning-platform', 'salon-neo', 'the-realm-portfolio'],
  },
  {
    id: 'skill-react-native-firebase',
    name: 'React Native & Firebase',
    slug: 'react-native-firebase',
    category: 'systems',
    level: 'applied',
    description:
      'Used together in EcoDrop for cross-platform mobile interface development connected to a Firebase cloud backend.',
    evidenceLinks: [],
    isPublished: true,
    displayOrder: 5,
    associatedProjectSlugs: ['ecodrop'],
  },
  {
    id: 'skill-python-web',
    name: 'Python, HTML & CSS3',
    slug: 'python-html-css3',
    category: 'languages',
    level: 'applied',
    description:
      'Started programming with Python in Grade 9 and applied HTML, CSS3, and Python together in NoteVault.',
    evidenceLinks: [],
    isPublished: true,
    displayOrder: 6,
    associatedProjectSlugs: ['notevault'],
  },
  {
    id: 'skill-mern',
    name: 'MongoDB, Express.js & Node.js',
    slug: 'mongodb-express-node',
    category: 'systems',
    level: 'applied',
    description:
      'Applied as part of the MERN full-stack architecture powering the UOK FCT Tutoring Center Website.',
    evidenceLinks: [],
    isPublished: true,
    displayOrder: 7,
    associatedProjectSlugs: ['uok-fct-tutoring-center'],
  },
  {
    id: 'skill-ts',
    name: 'TypeScript',
    slug: 'typescript',
    category: 'languages',
    level: 'applied',
    description:
      'Applied in Edvora and THE REALM for strict interface contracts, state typing, and compile-time safety.',
    evidenceLinks: [],
    isPublished: true,
    displayOrder: 8,
    associatedProjectSlugs: ['edvora-learning-platform', 'the-realm-portfolio'],
  },
  {
    id: 'skill-tailwind',
    name: 'Tailwind CSS',
    slug: 'tailwind-css',
    category: 'languages',
    level: 'applied',
    description:
      'Used for responsive UI layout and tokenized styling in Edvora and THE REALM.',
    evidenceLinks: [],
    isPublished: true,
    displayOrder: 9,
    associatedProjectSlugs: ['edvora-learning-platform', 'the-realm-portfolio'],
  },
  {
    id: 'skill-git',
    name: 'Git & Version Control',
    slug: 'git-version-control',
    category: 'tools',
    level: 'applied',
    description:
      'Practiced across university and independent software builds for source history, branching, and codebase organization.',
    evidenceLinks: [],
    isPublished: true,
    displayOrder: 10,
    associatedProjectSlugs: ['the-realm-portfolio', 'edvora-learning-platform'],
  },

  // --- Tier 2: Foundational Knowledge (University Coursework & Early Languages) ---
  {
    id: 'skill-c-lang',
    name: 'C Programming',
    slug: 'c-programming',
    category: 'foundations',
    level: 'foundational',
    description:
      'Explored during early multi-language programming study alongside Python, JavaScript, and Java to understand procedural memory and control flow.',
    evidenceLinks: [],
    isPublished: true,
    displayOrder: 11,
  },
  {
    id: 'skill-dsa',
    name: 'Data Structures & Algorithms',
    slug: 'data-structures-algorithms',
    category: 'foundations',
    level: 'foundational',
    description:
      'Undergraduate study covering complexity reasoning, arrays, linked structures, trees, graphs, sorting, and searching.',
    evidenceLinks: [],
    isPublished: true,
    displayOrder: 12,
  },
  {
    id: 'skill-dbms',
    name: 'Database Management Systems',
    slug: 'database-management-systems',
    category: 'foundations',
    level: 'foundational',
    description:
      'Academic grounding in relational modeling, normalization, ACID semantics, and SQL querying alongside practical SQLite3 and PostgreSQL usage.',
    evidenceLinks: [],
    isPublished: true,
    displayOrder: 13,
  },
  {
    id: 'skill-os-networks',
    name: 'Operating Systems & Computer Networks',
    slug: 'operating-systems-networks',
    category: 'foundations',
    level: 'foundational',
    description:
      'Undergraduate foundations in process scheduling, concurrency concepts, HTTP/TCP-IP layering, and client-server communication.',
    evidenceLinks: [],
    isPublished: true,
    displayOrder: 14,
  },

  // --- Tier 3: Active Exploration (Ongoing Study & Direction) ---
  {
    id: 'skill-system-design',
    name: 'System Architecture & Trade-Off Analysis',
    slug: 'system-architecture-tradeoffs',
    category: 'systems',
    level: 'exploring',
    description:
      'Actively studying how components interact across embedded, client-server, and cloud architectures, and learning how constraints shape design.',
    evidenceLinks: [],
    isPublished: true,
    displayOrder: 15,
    associatedProjectSlugs: ['the-realm-portfolio', 'edvora-learning-platform'],
  },
  {
    id: 'skill-webgl-3d',
    name: 'Interactive 3D Web Systems (WebGL / Three.js)',
    slug: 'webgl-threejs-systems',
    category: 'languages',
    level: 'exploring',
    description:
      'Exploring React Three Fiber scene architecture, render-budget optimization, and bundle isolation in THE REALM.',
    evidenceLinks: [],
    isPublished: true,
    displayOrder: 16,
    associatedProjectSlugs: ['the-realm-portfolio'],
  },
  {
    id: 'skill-ai-exploration',
    name: 'Intelligent Systems & Applied AI',
    slug: 'intelligent-systems-ai',
    category: 'ai',
    level: 'exploring',
    description:
      'Learning core concepts behind intelligent software systems and modern AI integration patterns.',
    evidenceLinks: [],
    isPublished: true,
    displayOrder: 17,
  },
];
