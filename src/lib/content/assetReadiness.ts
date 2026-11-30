// ==============================================================================
// THE REALM — Asset Readiness Evaluation Helpers (Zero 3D Dependencies)
// Summarizes verified vs missing owner evidence across the project catalog.
// ==============================================================================

import {
  PROJECT_ASSET_INVENTORY,
  type ProjectAssetChecklistItem,
  type ProjectAssetReadinessEntry,
} from '@/content/assetInventory';
import type { ProjectCaseStudy } from '@/types/content';

export interface ProjectReadinessSummary {
  totalProjects: number;
  verifiedAssetsCount: number;
  conceptualAssetsCount: number;
  awaitingOwnerEvidenceCount: number;
  missingScreenshotsProjects: string[];
  missingRepoProjects: string[];
}

export function getAssetReadinessForProject(
  projectSlug: string
): ProjectAssetReadinessEntry | null {
  return PROJECT_ASSET_INVENTORY.find((entry) => entry.projectSlug === projectSlug) ?? null;
}

export function getMissingOwnerAssetsForProject(
  projectSlug: string
): ProjectAssetChecklistItem[] {
  const entry = getAssetReadinessForProject(projectSlug);
  if (!entry) return [];

  return entry.checklist.filter(
    (item) =>
      item.status === 'awaiting-owner-capture' || item.status === 'not-provided'
  );
}

export function summarizePortfolioAssetReadiness(
  inventory: readonly ProjectAssetReadinessEntry[] = PROJECT_ASSET_INVENTORY
): ProjectReadinessSummary {
  let verifiedAssetsCount = 0;
  let conceptualAssetsCount = 0;
  let awaitingOwnerEvidenceCount = 0;
  const missingScreenshotsProjects: string[] = [];
  const missingRepoProjects: string[] = [];

  for (const project of inventory) {
    for (const item of project.checklist) {
      if (item.status === 'verified-asset') verifiedAssetsCount++;
      else if (item.status === 'conceptual-schematic') conceptualAssetsCount++;
      else {
        awaitingOwnerEvidenceCount++;
        if (item.category === 'ui-screenshots') {
          missingScreenshotsProjects.push(project.projectSlug);
        }
        if (item.category === 'github-repository') {
          missingRepoProjects.push(project.projectSlug);
        }
      }
    }
  }

  return {
    totalProjects: inventory.length,
    verifiedAssetsCount,
    conceptualAssetsCount,
    awaitingOwnerEvidenceCount,
    missingScreenshotsProjects,
    missingRepoProjects,
  };
}

export function validateInventoryCoverage(
  projects: readonly ProjectCaseStudy[],
  inventory: readonly ProjectAssetReadinessEntry[] = PROJECT_ASSET_INVENTORY
): { valid: boolean; missingSlugs: string[] } {
  const inventorySlugs = new Set(inventory.map((i) => i.projectSlug));
  const missingSlugs = projects
    .filter((p) => !inventorySlugs.has(p.slug))
    .map((p) => p.slug);

  return {
    valid: missingSlugs.length === 0,
    missingSlugs,
  };
}
