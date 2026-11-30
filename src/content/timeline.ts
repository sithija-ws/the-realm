// ==============================================================================
// THE REALM — Authentic Chronological Journey & Learning Progression
// Aligned across THE SIGNAL (2D Timeline) and THE REALM (3D Threshold/Horizon).
// Zero fabricated commercial employment or exaggerated milestones.
// ==============================================================================

import type { TimelineEntry } from '@/types/content';

export const fallbackTimeline: TimelineEntry[] = [
  {
    id: 'time-grade9-start',
    category: 'milestone',
    stageOrder: 1,
    title: 'Started Learning Programming',
    dateDisplay: 'Grade 9',
    eventDate: '2018-01-01',
    description:
      'Began learning programming in Grade 9, discovering how logical instructions and structured problem-solving translate ideas into working programs.',
    takeaway:
      'Curiosity about how software works under the hood sparked a lasting focus on building real systems.',
    technologiesIntroduced: ['Logic & Problem Solving'],
    displayOrder: 1,
    isPublished: true,
  },
  {
    id: 'time-early-python',
    category: 'education',
    stageOrder: 2,
    title: 'Early Programming Foundations with Python',
    dateDisplay: 'Early Programming',
    eventDate: '2019-01-01',
    description:
      'Built early programming fluency in Python—practicing control flow, functions, data structures, and foundational scripting before branching into broader tools.',
    takeaway:
      'Starting with readable syntax made it natural to concentrate on algorithmic logic and program structure first.',
    technologiesIntroduced: ['Python'],
    associatedProjectSlugs: ['notevault'],
    displayOrder: 2,
    isPublished: true,
  },
  {
    id: 'time-language-exploration',
    category: 'research',
    stageOrder: 3,
    title: 'Multi-Paradigm Exploration: C, JavaScript & Java',
    dateDisplay: 'Programming Exploration',
    eventDate: '2021-01-01',
    description:
      'Expanded beyond Python into C, JavaScript, and Java to understand procedural memory, browser interactivity, and object-oriented desktop application design.',
    takeaway:
      'Comparing C, JavaScript, and Java clarified how language trade-offs align with system, web, and desktop problem domains.',
    technologiesIntroduced: ['C', 'JavaScript', 'Java', 'Swing', 'SQLite3'],
    associatedProjectSlugs: ['unicolourlight-bookshop-pos'],
    displayOrder: 3,
    isPublished: true,
  },
  {
    id: 'time-2022-uok-selection',
    category: 'education',
    stageOrder: 4,
    title: 'A/L Examination & Selection to University of Kelaniya (BICT Hons)',
    dateDisplay: '2022 — Present',
    eventDate: '2022-08-01',
    description:
      'Sat for the 2022 G.C.E. A/L examination and was selected for the Bachelor of Information and Communication Technology (Honours) degree at the Faculty of Computing & Technology, University of Kelaniya, specializing in Software Systems.',
    takeaway:
      'Formal computing studies strengthened theoretical discipline across databases, operating systems, networks, and software engineering.',
    technologiesIntroduced: ['Software Systems', 'DBMS', 'DSA'],
    displayOrder: 4,
    isPublished: true,
  },
  {
    id: 'time-university-independent-builds',
    category: 'project',
    stageOrder: 5,
    title: 'University & Independent Software Product Development',
    dateDisplay: 'University & Independent Builds',
    eventDate: '2024-01-01',
    description:
      'Progressed from standalone exercises into building complete software products across desktop, web, and mobile platforms—including UnicolourLight Bookshop POS, Edvora, Salon Neo, EcoDrop, NoteVault, and the UOK FCT Tutoring Center Website.',
    takeaway:
      'Shipping full applications across Java/SQLite, Next.js/PostgreSQL, React Native/Firebase, Python, and MERN taught practical architectural integration.',
    technologiesIntroduced: ['Next.js', 'PostgreSQL', 'Supabase', 'React Native', 'Firebase', 'MERN'],
    associatedProjectSlugs: [
      'unicolourlight-bookshop-pos',
      'edvora-learning-platform',
      'salon-neo',
      'ecodrop',
      'notevault',
      'uok-fct-tutoring-center',
      'the-realm-portfolio',
    ],
    displayOrder: 5,
    isPublished: true,
  },
  {
    id: 'time-next-horizon',
    category: 'research',
    stageOrder: 6,
    title: 'Next Horizon: Software Engineering & System Design',
    dateDisplay: 'Next Horizon',
    eventDate: '2025-01-01',
    description:
      'Focused on continuous growth toward becoming a strong Software Engineer and System Designer—studying system architecture, reliability trade-offs, and maintainable software craftsmanship.',
    takeaway:
      'Great software engineering is a steady discipline of understanding problems deeply and designing clear, resilient systems.',
    technologiesIntroduced: ['System Design', 'Architecture Trade-Offs'],
    associatedProjectSlugs: ['the-realm-portfolio'],
    displayOrder: 6,
    isPublished: true,
  },
];
