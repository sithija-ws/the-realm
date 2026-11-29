import type { SiteConfiguration } from '@/types/content';

export const fallbackSiteConfig: SiteConfiguration = {
  heroTitle: 'THE REALM',
  heroSubtitle: 'Software Systems Undergraduate Portfolio',
  heroPhilosophy: 'Grounded in computer science foundations, developing real-world software systems.',
  chapterVisibility: {
    entrance: true,
    origin: true,
    knowledge: true,
    projects: true,
    chamber: true,
    timeline: true,
    portal: true,
  },
  seoTitle: 'THE REALM — Interactive Engineering Portfolio',
  seoDescription: 'An interactive portfolio presenting software engineering projects, system architecture studies, and academic foundations.',
  ogImageUrl: '/assets/images/og-image.png',
  contactEmail: '[email-placeholder@domain.com]',
  githubUrl: 'https://github.com/[your-github-username]',
  linkedinUrl: 'https://linkedin.com/in/[your-linkedin-username]',
  is3dEnabledDefault: true,
};
