// ==============================================================================
// THE REALM — Typed Content Models & Three-Tier Honesty Protocol
// ==============================================================================

export type HonestyLevel = 'applied' | 'foundational' | 'exploring';

export type SkillCategory = 'languages' | 'foundations' | 'systems' | 'ai' | 'tools';

export type ProjectCategory = 'system-architecture' | 'full-stack' | 'ai-systems' | 'mobile-systems';

export type PublicationStatus = 'draft' | 'published' | 'archived';

export type ADRStatus = 'accepted' | 'superseded' | 're-evaluated';

export type TimelineCategory = 'education' | 'project' | 'milestone' | 'hurdle' | 'research';

export interface ProfileData {
  fullName: string;
  title: string;
  headline: string;
  bio: string;
  engineeringPhilosophy: string;
  education: {
    institution: string;
    degree: string;
    specialization: string;
  };
  contactEmail: string;
  githubUrl?: string;
  linkedinUrl?: string;
  location?: string;
  resumePdfUrl?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  slug: string;
  category: SkillCategory;
  level: HonestyLevel;
  experienceYears?: number;
  description: string;
  evidenceLinks: {
    title: string;
    url: string;
  }[];
  isPublished: boolean;
  displayOrder: number;
  associatedProjectSlugs?: string[];
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  category: ProjectCategory;
  coverImageUrl?: string;
  galleryUrls?: string[];
  problemStatement: string;
  objectives: string;
  architectureSummary: string;
  architectureDiagramUrl?: string;
  techStack: {
    name: string;
    role: string;
    justification: string;
  }[];
  challenges: {
    challenge: string;
    solution: string;
    technicalImpact: string;
  }[];
  securityPractices: string[];
  testingStrategy: {
    type: 'unit' | 'integration' | 'e2e' | 'benchmarking';
    description: string;
    tools: string[];
  }[];
  performanceMetrics?: {
    metric: string;
    value: string;
    context: string;
  }[];
  lessonsLearned: string[];
  futureRoadmap: string[];
  githubUrl?: string;
  liveUrl?: string;
  publicationStatus: PublicationStatus;
  isFeatured: boolean;
  displayOrder: number;
}

export interface ArchitectureDecisionRecord {
  id: string;
  title: string;
  slug: string;
  dateDisplay: string;
  status: ADRStatus;
  context: string;
  decision: string;
  alternativesConsidered: string[];
  consequences: {
    positive: string[];
    negative: string[];
  };
  testingEvidence?: string[];
  performanceImprovements?: string[];
  securityPractices?: string[];
  displayOrder: number;
  isPublished: boolean;
}

export interface TimelineEntry {
  id: string;
  category: TimelineCategory;
  title: string;
  dateDisplay: string;
  eventDate: string;
  description: string;
  takeaway: string;
  associatedMediaUrl?: string;
  displayOrder: number;
  isPublished: boolean;
}

export interface SiteConfiguration {
  heroTitle: string;
  heroSubtitle: string;
  heroPhilosophy: string;
  chapterVisibility: {
    entrance: boolean;
    origin: boolean;
    knowledge: boolean;
    projects: boolean;
    chamber: boolean;
    timeline: boolean;
    portal: boolean;
  };
  seoTitle: string;
  seoDescription: string;
  ogImageUrl?: string;
  contactEmail: string;
  githubUrl?: string;
  linkedinUrl?: string;
  is3dEnabledDefault: boolean;
}
