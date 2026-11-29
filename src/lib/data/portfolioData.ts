// ==============================================================================
// THE REALM — Resilient Portfolio Data Access Layer
// ==============================================================================

import { createServerClient } from '@/lib/supabase/server';
import { fallbackProfile } from '@/content/profile';
import { fallbackSkills } from '@/content/skills';
import { fallbackProjects } from '@/content/projects';
import { fallbackTimeline } from '@/content/timeline';
import { fallbackADRs } from '@/content/adrs';
import { fallbackSiteConfig } from '@/content/siteConfig';
import type { 
  ProfileData, 
  SkillItem, 
  ProjectCaseStudy, 
  TimelineEntry, 
  ArchitectureDecisionRecord, 
  SiteConfiguration 
} from '@/types/content';
import type { Database } from '@/types/database';

type ProfileRow = Database['public']['Tables']['profiles']['Row'];
type SkillRow = Database['public']['Tables']['skills']['Row'];
type ProjectRow = Database['public']['Tables']['projects']['Row'];
type TimelineRow = Database['public']['Tables']['timeline_entries']['Row'];
type ADRRow = Database['public']['Tables']['engineering_case_studies']['Row'];
type SiteConfigRow = Database['public']['Tables']['site_configuration']['Row'];

/**
 * Resilient fetch wrapper with a strict timeout to prevent slow database queries
 * from blocking page renders if the free-tier Supabase project is paused or slow.
 */
async function withTimeout<T>(promiseLike: PromiseLike<T>, timeoutMs: number = 2500): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('DATABASE_TIMEOUT')), timeoutMs);
    Promise.resolve(promiseLike).then(
      (res) => {
        clearTimeout(timer);
        resolve(res);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

/**
 * Get Profile Data with seamless static fallback.
 */
export async function getProfile(): Promise<ProfileData> {
  try {
    const supabase = await createServerClient();
    if (!supabase) return fallbackProfile;

    const res = await withTimeout(
      supabase.from('profiles').select('*').limit(1).single()
    );
    const { data, error } = res as { data: ProfileRow | null; error: unknown };

    if (error || !data) return fallbackProfile;

    return {
      fullName: data.full_name,
      title: data.title,
      headline: data.headline,
      bio: data.bio,
      engineeringPhilosophy: data.engineering_philosophy,
      education: {
        institution: data.education_institution,
        degree: data.education_degree,
        specialization: data.specialization,
      },
      contactEmail: data.contact_email,
      githubUrl: data.github_url ?? fallbackProfile.githubUrl,
      linkedinUrl: data.linkedin_url ?? fallbackProfile.linkedinUrl,
      location: data.location ?? fallbackProfile.location,
      resumePdfUrl: data.resume_pdf_url ?? fallbackProfile.resumePdfUrl,
    };
  } catch {
    // Graceful fallback to bundled static profile
    return fallbackProfile;
  }
}

/**
 * Get Published Skills with seamless static fallback.
 */
export async function getSkills(): Promise<SkillItem[]> {
  try {
    const supabase = await createServerClient();
    if (!supabase) return fallbackSkills;

    const res = await withTimeout(
      supabase
        .from('skills')
        .select('*')
        .eq('is_published', true)
        .order('display_order', { ascending: true })
    );

    if (res.error || !res.data || res.data.length === 0) return fallbackSkills;
    const rows = res.data as SkillRow[];

    return rows.map((s) => ({
      id: s.id,
      name: s.name,
      slug: s.slug,
      category: s.category_id as SkillItem['category'],
      level: s.level as SkillItem['level'],
      experienceYears: s.experience_years ? Number(s.experience_years) : undefined,
      description: s.description,
      evidenceLinks: Array.isArray(s.evidence_links) ? (s.evidence_links as unknown as SkillItem['evidenceLinks']) : [],
      isPublished: s.is_published,
      displayOrder: s.display_order,
    }));
  } catch {
    return fallbackSkills;
  }
}

/**
 * Get Published Projects with seamless static fallback.
 * NOTE: Draft projects are strictly filtered out; draft privacy is never compromised.
 */
export async function getProjects(): Promise<ProjectCaseStudy[]> {
  try {
    const supabase = await createServerClient();
    if (!supabase) return fallbackProjects;

    const res = await withTimeout(
      supabase
        .from('projects')
        .select('*')
        .eq('publication_status', 'published')
        .order('display_order', { ascending: true })
    );

    if (res.error || !res.data || res.data.length === 0) return fallbackProjects;
    const rows = res.data as ProjectRow[];

    return rows.map((p) => ({
      id: p.id,
      title: p.title,
      slug: p.slug,
      summary: p.summary,
      description: p.description,
      category: p.category as ProjectCaseStudy['category'],
      coverImageUrl: p.cover_image_url ?? undefined,
      problemStatement: p.problem_statement,
      objectives: p.objectives,
      architectureSummary: p.architecture_summary,
      architectureDiagramUrl: p.architecture_diagram_url ?? undefined,
      techStack: Array.isArray(p.tech_stack) ? (p.tech_stack as unknown as ProjectCaseStudy['techStack']) : [],
      challenges: Array.isArray(p.challenges) ? (p.challenges as unknown as ProjectCaseStudy['challenges']) : [],
      securityPractices: Array.isArray(p.security_practices) ? (p.security_practices as unknown as string[]) : [],
      testingStrategy: Array.isArray(p.testing_strategy) ? (p.testing_strategy as unknown as ProjectCaseStudy['testingStrategy']) : [],
      performanceMetrics: Array.isArray(p.performance_metrics) ? (p.performance_metrics as unknown as ProjectCaseStudy['performanceMetrics']) : [],
      lessonsLearned: Array.isArray(p.lessons_learned) ? (p.lessons_learned as unknown as string[]) : [],
      futureRoadmap: Array.isArray(p.future_roadmap) ? (p.future_roadmap as unknown as string[]) : [],
      githubUrl: p.github_url ?? undefined,
      liveUrl: p.live_url ?? undefined,
      publicationStatus: p.publication_status as ProjectCaseStudy['publicationStatus'],
      isFeatured: p.is_featured,
      displayOrder: p.display_order,
    }));
  } catch {
    return fallbackProjects;
  }
}

/**
 * Get Single Project by Slug with static fallback.
 */
export async function getProjectBySlug(slug: string): Promise<ProjectCaseStudy | null> {
  const allProjects = await getProjects();
  return allProjects.find((p) => p.slug === slug) ?? null;
}

/**
 * Get Published Timeline Entries with static fallback.
 */
export async function getTimeline(): Promise<TimelineEntry[]> {
  try {
    const supabase = await createServerClient();
    if (!supabase) return fallbackTimeline;

    const res = await withTimeout(
      supabase
        .from('timeline_entries')
        .select('*')
        .eq('is_published', true)
        .order('event_date', { ascending: false })
    );

    if (res.error || !res.data || res.data.length === 0) return fallbackTimeline;
    const rows = res.data as TimelineRow[];

    return rows.map((t) => ({
      id: t.id,
      category: t.category as TimelineEntry['category'],
      title: t.title,
      dateDisplay: t.date_display,
      eventDate: t.event_date,
      description: t.description,
      takeaway: t.takeaway,
      associatedMediaUrl: t.associated_media_url ?? undefined,
      displayOrder: t.display_order,
      isPublished: t.is_published,
    }));
  } catch {
    return fallbackTimeline;
  }
}

/**
 * Get Architecture Decision Records (ADRs) with static fallback.
 */
export async function getADRs(): Promise<ArchitectureDecisionRecord[]> {
  try {
    const supabase = await createServerClient();
    if (!supabase) return fallbackADRs;

    const res = await withTimeout(
      supabase
        .from('engineering_case_studies')
        .select('*')
        .eq('is_published', true)
        .order('display_order', { ascending: true })
    );

    if (res.error || !res.data || res.data.length === 0) return fallbackADRs;
    const rows = res.data as ADRRow[];

    return rows.map((a) => ({
      id: a.id,
      title: a.title,
      slug: a.slug,
      dateDisplay: a.date_display,
      status: a.status as ArchitectureDecisionRecord['status'],
      context: a.context,
      decision: a.decision,
      alternativesConsidered: Array.isArray(a.alternatives_considered) ? (a.alternatives_considered as unknown as string[]) : [],
      consequences: typeof a.consequences === 'object' && a.consequences !== null
        ? (a.consequences as unknown as ArchitectureDecisionRecord['consequences'])
        : { positive: [], negative: [] },
      testingEvidence: Array.isArray(a.testing_evidence) ? (a.testing_evidence as unknown as string[]) : [],
      performanceImprovements: Array.isArray(a.performance_improvements) ? (a.performance_improvements as unknown as string[]) : [],
      securityPractices: Array.isArray(a.security_practices) ? (a.security_practices as unknown as string[]) : [],
      displayOrder: a.display_order,
      isPublished: a.is_published,
    }));
  } catch {
    return fallbackADRs;
  }
}

/**
 * Get Site Configuration with static fallback.
 */
export async function getSiteConfig(): Promise<SiteConfiguration> {
  try {
    const supabase = await createServerClient();
    if (!supabase) return fallbackSiteConfig;

    const res = await withTimeout(
      supabase.from('site_configuration').select('*').limit(1).single()
    );
    const { data, error } = res as { data: SiteConfigRow | null; error: unknown };

    if (error || !data) return fallbackSiteConfig;

    return {
      heroTitle: data.hero_title,
      heroSubtitle: data.hero_subtitle,
      heroPhilosophy: data.hero_philosophy,
      chapterVisibility: typeof data.chapter_visibility === 'object' && data.chapter_visibility !== null
        ? (data.chapter_visibility as unknown as SiteConfiguration['chapterVisibility'])
        : fallbackSiteConfig.chapterVisibility,
      seoTitle: data.seo_title,
      seoDescription: data.seo_description,
      ogImageUrl: data.og_image_url ?? fallbackSiteConfig.ogImageUrl,
      contactEmail: data.contact_email,
      githubUrl: data.github_url ?? fallbackSiteConfig.githubUrl,
      linkedinUrl: data.linkedin_url ?? fallbackSiteConfig.linkedinUrl,
      is3dEnabledDefault: data.is_3d_enabled_default,
    };
  } catch {
    return fallbackSiteConfig;
  }
}
