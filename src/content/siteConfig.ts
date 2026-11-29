import type { SiteConfiguration } from '@/types/content';

export const fallbackSiteConfig: SiteConfiguration = {
  heroTitle: 'THE REALM',
  heroSubtitle: 'Software Systems Engineer & Architectural Craftsman',
  heroPhilosophy: 'Engineering resilient, high-performance systems from foundational principles to interactive reality.',
  chapterVisibility: {
    entrance: true,
    origin: true,
    knowledge: true,
    projects: true,
    chamber: true,
    timeline: true,
    portal: true,
  },
  seoTitle: 'The Realm — Cinematic Software Engineering Portfolio',
  seoDescription: 'An interactive cinematic journey and technical documentary representing the software engineering craftsmanship of a Computer Science & ICT undergraduate.',
  ogImageUrl: '/assets/images/og-image.png',
  contactEmail: 'contact@therealm.dev',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://linkedin.com',
  is3dEnabledDefault: true,
};
