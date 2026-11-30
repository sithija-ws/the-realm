// ==============================================================================
// THE REALM — Interaction & Player Input Safety Guards
// Prevents conflicting activations, background movement while reading, and
// invalid discovery resolution.
// ==============================================================================

import { getDiscoveryById } from './discoverySystem';
import type { WorldInteractable } from './worldTypes';
import type { DiscoveryEntry } from '@/types/discovery';

export interface InteractionGuardState {
  isTransitioning: boolean;
  activeDiscoveryId: string | null;
}

/**
 * Player locomotion and camera orbit must lock while reading a discovery
 * or traversing a portal.
 */
export function isPlayerInputLocked(state: InteractionGuardState): boolean {
  return state.isTransitioning || state.activeDiscoveryId !== null;
}

/**
 * Guards against activating portals or secondary discoveries while another
 * discovery or portal transition is already active.
 */
export function canActivateInteractable(
  target: WorldInteractable | null,
  state: InteractionGuardState
): boolean {
  if (!target) return false;
  if (state.isTransitioning) return false;
  if (state.activeDiscoveryId !== null) return false;
  if (target.kind === 'portal' && target.portalConfig?.isEnabled === false) {
    return false;
  }
  return true;
}

/**
 * Safely resolves a DiscoveryEntry from a world interactable node.
 */
export function resolveDiscoveryForInteractable(
  target: WorldInteractable | null,
  catalog?: DiscoveryEntry[]
): DiscoveryEntry | null {
  if (!target || target.kind !== 'discovery') return null;
  return getDiscoveryById(target.discoveryId, catalog);
}
