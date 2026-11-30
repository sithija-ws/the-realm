// ==============================================================================
// THE REALM — Unified Project Registry & Lookup System
// Single shared query & validation API consumed by 2D (THE SIGNAL),
// 3D (THE REALM), and validation tests. Zero Three.js dependencies.
// ==============================================================================

import { fallbackProjects } from '@/content/projects';
import type { ProjectCaseStudy, ProjectClassification } from '@/types/content';

export const PROJECT_REGISTRY: readonly ProjectCaseStudy[] = fallbackProjects;

export function getOrderedProjects(
  projects: readonly ProjectCaseStudy[] = PROJECT_REGISTRY
): ProjectCaseStudy[] {
  return [...projects].sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getPrimarySoftwareProjects(
  projects: readonly ProjectCaseStudy[] = PROJECT_REGISTRY
): ProjectCaseStudy[] {
  return getOrderedProjects(projects).filter(
    (p) => p.classification !== 'architecture-study'
  );
}

export function getProjectsByClassification(
  classification: ProjectClassification,
  projects: readonly ProjectCaseStudy[] = PROJECT_REGISTRY
): ProjectCaseStudy[] {
  return getOrderedProjects(projects).filter((p) => p.classification === classification);
}

export function getProjectBySlugFromRegistry(
  slug: string | null | undefined,
  projects: readonly ProjectCaseStudy[] = PROJECT_REGISTRY
): ProjectCaseStudy | null {
  if (!slug) return null;
  return projects.find((p) => p.slug === slug) ?? null;
}

export function getProjectsByTechnology(
  techQuery: string,
  projects: readonly ProjectCaseStudy[] = PROJECT_REGISTRY
): ProjectCaseStudy[] {
  const normalized = techQuery.trim().toLowerCase();
  if (!normalized) return [];

  return getOrderedProjects(projects).filter((project) =>
    project.techStack.some((t) => t.name.toLowerCase().includes(normalized))
  );
}

export interface ProjectCatalogValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateProjectCatalog(
  projects: readonly ProjectCaseStudy[]
): ProjectCatalogValidationResult {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();

  for (const project of projects) {
    if (!project.id?.trim()) {
      errors.push('Project entry is missing a valid id.');
    } else if (seenIds.has(project.id)) {
      errors.push(`Duplicate project id "${project.id}".`);
    } else {
      seenIds.add(project.id);
    }

    if (!project.slug?.trim()) {
      errors.push(`Project "${project.id}" is missing a valid slug.`);
    } else if (seenSlugs.has(project.slug)) {
      errors.push(`Duplicate project slug "${project.slug}".`);
    } else {
      seenSlugs.add(project.slug);
    }

    if (!project.title?.trim()) {
      errors.push(`Project "${project.id}" is missing a title.`);
    }

    if (!project.summary?.trim()) {
      errors.push(`Project "${project.id}" is missing a summary.`);
    }

    if (!Array.isArray(project.techStack) || project.techStack.length === 0) {
      errors.push(`Project "${project.id}" must specify at least one verified technology.`);
    }

    if (!project.verificationState) {
      errors.push(`Project "${project.id}" is missing an explicit verificationState.`);
    }

    if (project.linksStatus) {
      if (project.linksStatus.github === 'verified' && !project.githubUrl) {
        errors.push(`Project "${project.id}" claims verified github link without githubUrl.`);
      }
      if (project.linksStatus.liveDemo === 'verified' && !project.liveUrl) {
        errors.push(`Project "${project.id}" claims verified liveDemo link without liveUrl.`);
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
