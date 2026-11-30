// ==============================================================================
// THE REALM — Narrative Discovery Engine Helpers
// Pure TypeScript catalog lookup, filtering, and schema validation.
// ==============================================================================

import { DISCOVERY_CATALOG } from '@/content/discoveries';
import type { WorldId } from './worldTypes';
import type { DiscoveryEntry } from '@/types/discovery';

export interface DiscoveryValidationResult {
  valid: boolean;
  errors: string[];
}

/**
 * Safely retrieves a discovery entry by ID. Returns null if missing or malformed
 * so UI components never crash on absent or stale references.
 */
export function getDiscoveryById(
  id: string | undefined | null,
  catalog: DiscoveryEntry[] = DISCOVERY_CATALOG
): DiscoveryEntry | null {
  if (!id || typeof id !== 'string') return null;
  const found = catalog.find((entry) => entry.id === id);
  if (!found || !found.title?.trim() || !found.briefContent?.trim()) {
    return null;
  }
  return found;
}

/**
 * Returns all valid discovery entries associated with a given world ID.
 */
export function getDiscoveriesForWorld(
  worldId: WorldId,
  catalog: DiscoveryEntry[] = DISCOVERY_CATALOG
): DiscoveryEntry[] {
  return catalog.filter(
    (entry) =>
      entry.worldId === worldId &&
      Boolean(entry.id?.trim()) &&
      Boolean(entry.title?.trim()) &&
      Boolean(entry.briefContent?.trim())
  );
}

/**
 * Validates uniqueness, required properties, and link safety across a discovery catalog.
 */
export function validateDiscoveryCatalog(
  catalog: DiscoveryEntry[] = DISCOVERY_CATALOG
): DiscoveryValidationResult {
  const errors: string[] = [];
  const seenIds = new Set<string>();

  for (let i = 0; i < catalog.length; i++) {
    const entry = catalog[i];
    if (!entry.id || !entry.id.trim()) {
      errors.push(`Discovery at index ${i} is missing a non-empty id.`);
      continue;
    }

    if (seenIds.has(entry.id)) {
      errors.push(`Duplicate discovery id "${entry.id}".`);
    }
    seenIds.add(entry.id);

    if (!entry.title || !entry.title.trim()) {
      errors.push(`Discovery "${entry.id}" is missing a title.`);
    }
    if (!entry.briefContent || !entry.briefContent.trim()) {
      errors.push(`Discovery "${entry.id}" is missing briefContent.`);
    }
    if (!entry.categoryLabel || !entry.categoryLabel.trim()) {
      errors.push(`Discovery "${entry.id}" is missing categoryLabel.`);
    }
    if (!entry.worldId) {
      errors.push(`Discovery "${entry.id}" is missing worldId.`);
    }

    if (entry.links) {
      for (const link of entry.links) {
        if (!link.label?.trim() || !link.href?.trim()) {
          errors.push(`Discovery "${entry.id}" contains an incomplete link.`);
        }
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
