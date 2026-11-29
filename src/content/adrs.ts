import type { ArchitectureDecisionRecord } from '@/types/content';

export const fallbackADRs: ArchitectureDecisionRecord[] = [
  {
    id: 'adr-001',
    title: 'ADR-001: Dual-Track Architecture for 3D Portfolio Accessibility',
    slug: 'adr-001-dual-track-architecture',
    dateDisplay: '2025-01-15',
    status: 'accepted',
    context: 'Immersive 3D web experiences frequently introduce catastrophic barriers for screen readers, keyboard-only users, and low-power mobile devices. We needed a solution that provides cinematic 3D without compromising web standards or recruiter speed.',
    decision: 'Implement an uncompromising Dual-Track Architecture: A fixed Three.js WebGL canvas operating on demand as an ambient layer (`aria-hidden="true"`), paired with a 100% semantic HTML5 DOM document tree. A persistent HUD toggle enables instant 2D mode, unmounting the canvas entirely.',
    alternativesConsidered: [
      'Pure 2D website with static screenshots (Sacrifices cinematic vision).',
      'Canvas-only interactive game world with canvas text rendering (Catastrophic for a11y, SEO, and battery).',
    ],
    consequences: {
      positive: [
        'Guaranteed WCAG 2.1 AA/AAA compliance and screen reader readability.',
        'Zero GPU overhead in 2D mode for low-power mobile phones.',
        'Full SEO indexability of all engineering case studies.',
      ],
      negative: [
        'Requires maintaining synchronized state between Zustand and DOM scroll coordinates.',
      ],
    },
    testingEvidence: ['Lighthouse Accessibility score verified at 100.', 'Zero axe-core automated violations.'],
    performanceImprovements: ['Eliminated 100% of idle GPU rendering when 2D mode is active.'],
    securityPractices: ['Decoupled interactive HTML inputs from WebGL event listeners.'],
    displayOrder: 1,
    isPublished: true,
  },
  {
    id: 'adr-002',
    title: 'ADR-002: Route Group Isolation for Public vs CMS Bundles',
    slug: 'adr-002-route-group-bundle-isolation',
    dateDisplay: '2025-02-01',
    status: 'accepted',
    context: 'The portfolio includes a private administrative CMS with data tables, form validation, and asset uploaders. Importing these libraries in shared layouts would bloat the public portfolio initial JavaScript bundle.',
    decision: 'Structure the Next.js App Router using isolated Route Groups: `src/app/(public)` for the portfolio and `src/app/(admin)` for the CMS dashboard. Public routes never import CMS libraries, and admin routes never import 3D canvas libraries.',
    alternativesConsidered: [
      'Separate Next.js applications in a monorepo (Increases deployment complexity and dual hosting costs).',
      'Shared global app layout (Causes bundle pollution where admin libraries leak into public chunks).',
    ],
    consequences: {
      positive: [
        'Public initial JavaScript bundle remains strictly under 160 kB gzipped.',
        'Single unified deployment on Vercel with zero monorepo configuration overhead.',
      ],
      negative: [
        'Requires duplicate root layout wrappers for public and admin contexts.',
      ],
    },
    testingEvidence: ['Next.js bundle analyzer confirms zero admin chunks loaded on route `/`.'],
    performanceImprovements: ['Saved ~120 kB of unused JavaScript on initial public page load.'],
    securityPractices: ['Admin route group guarded at the Edge via Next.js middleware.'],
    displayOrder: 2,
    isPublished: true,
  },
];
