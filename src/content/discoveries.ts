// ==============================================================================
// THE REALM — Narrative Discovery Content Catalog
// Strictly verified personal story, education, learning path, and engineering vision.
// Completely decoupled from Three.js and 3D world geometry.
// ==============================================================================

import type { DiscoveryEntry } from '@/types/discovery';

export const DISCOVERY_CATALOG: DiscoveryEntry[] = [
  {
    id: 'discovery-the-vision',
    category: 'vision',
    categoryLabel: '01 // The Vision',
    title: "THE ARCHITECT'S AMBITION",
    subtitle: 'Designing Systems, Not Merely Writing Code',
    briefContent:
      'My goal is to become an expert in Software Engineering and System Design — building meaningful, reliable software systems.',
    extendedContent: [
      'I do not want to simply write code. I want to understand how software systems are designed, how their components work together, how engineering decisions shape them, and how reliable systems evolve over time.',
      'THE REALM reflects this ambition: approaching software not as isolated scripts, but as deliberate architecture built to endure.',
    ],
    artifactStyle: 'monolith-stele',
    accentColor: '#ff5c00',
    hint: 'Approach the standing Obsidian Stele near the South Plaza',
    worldId: 'gate-courtyard',
    metadata: {
      chapterTag: 'Core Ambition',
    },
  },
  {
    id: 'discovery-the-origin',
    category: 'origin',
    categoryLabel: '02 // The Origin',
    title: 'THE BEGINNING OF THE JOURNEY',
    subtitle: 'University of Kelaniya — Faculty of Computing & Technology',
    briefContent:
      'In 2022, I sat for my A/L examinations and was subsequently selected for the BICT (Hons) degree at the Faculty of Computing and Technology, University of Kelaniya.',
    extendedContent: [
      'Entering the Faculty of Computing and Technology marked the formal beginning of my university education in computing, opening the path toward deeper study in Software Systems.',
    ],
    artifactStyle: 'architectural-plinth',
    accentColor: '#f59e0b',
    hint: 'Inspect the Threshold Lectern along the eastern avenue',
    worldId: 'gate-courtyard',
    metadata: {
      chapterTag: 'University Selection',
      timeframe: '2022 — Present',
    },
  },
  {
    id: 'discovery-first-spark',
    category: 'learning',
    categoryLabel: '03 // The First Spark',
    title: 'WHERE IT BEGAN',
    subtitle: 'From Grade 9 Curiosity to Building Real Products',
    briefContent:
      'I began learning programming in Grade 9 with Python — gradually growing from core fundamentals into exploring frameworks and building complete applications.',
    extendedContent: [
      'Starting with Python taught me how instructions and logic flow. From there, learning C, JavaScript, and Java broadened how I think about programming across paradigms before moving into frameworks and development tools to create actual software products.',
    ],
    highlights: [
      'Learning fundamentals → Understanding programming → Exploring technologies → Building products',
    ],
    techTags: ['Python', 'C', 'JavaScript', 'Java'],
    artifactStyle: 'suspended-prism',
    accentColor: '#38bdf8',
    hint: 'Investigate the suspended Prism in the West Sanctum alcove',
    worldId: 'sanctum-antechamber',
    metadata: {
      chapterTag: 'Early Foundations',
      timeframe: 'Grade 9 Onward',
    },
  },
  {
    id: 'discovery-engineering-mindset',
    category: 'engineering',
    categoryLabel: '04 // The Engineering Mindset',
    title: 'BEYOND THE CODE',
    subtitle: 'Principles I Am Learning to Embrace',
    briefContent:
      'Growing as a software engineer means learning to look beyond syntax toward problem clarity, component interaction, and thoughtful architectural trade-offs.',
    highlights: [
      'Understand the problem before building the solution.',
      'Think about architecture before complexity grows.',
      'Understand how independent components interact.',
      'Balance performance, maintainability, and practical constraints.',
      'Build systems focused on solving real problems.',
    ],
    artifactStyle: 'conduit-beacon',
    accentColor: '#38bdf8',
    hint: 'Approach the Conduit Beacon in the East Sanctum alcove',
    worldId: 'sanctum-antechamber',
    metadata: {
      chapterTag: 'Aspirational Principles',
    },
  },
  {
    id: 'discovery-next-horizon',
    category: 'horizon',
    categoryLabel: '05 // The Next Horizon',
    title: 'WHAT LIES AHEAD',
    subtitle: 'Toward Software Engineering & System Design',
    briefContent:
      'The path forward is driven by steady, continuous learning — building increasingly complex software systems and strengthening architectural mastery.',
    extendedContent: [
      'My direction is clear: become an expert Software Engineer and System Designer, explore emerging engineering technologies, and solve meaningful problems through carefully engineered software.',
    ],
    links: [
      {
        label: 'View Verified Projects (2D Mode)',
        href: '/projects',
      },
    ],
    artifactStyle: 'horizon-crest',
    accentColor: '#f59e0b',
    hint: 'Inspect the North Horizon Crest beyond the Astrolabe Vault',
    worldId: 'sanctum-antechamber',
    metadata: {
      chapterTag: 'Future Direction',
    },
  },
];
