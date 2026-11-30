// ==============================================================================
// THE REALM — General World Interaction & Proximity Solver
// Supports portals, discovery nodes, terminals, and interactive landmarks.
// ==============================================================================

import type { WorldInteractable } from './worldTypes';

export interface ProximityMatch {
  interactable: WorldInteractable;
  distance: number;
}

/**
 * Evaluates all interactables in the active world and returns the highest-priority
 * target currently within interaction radius of the character's XZ position.
 *
 * Returns null if the character is outside every target's radius, preventing
 * accidental remote activations.
 */
export function findNearestInteractable(
  playerX: number,
  playerZ: number,
  interactables: WorldInteractable[]
): ProximityMatch | null {
  let bestMatch: ProximityMatch | null = null;
  let bestScore = Infinity;

  for (let i = 0; i < interactables.length; i++) {
    const item = interactables[i];
    if (item.kind === 'portal' && item.portalConfig && item.portalConfig.isEnabled === false) {
      continue;
    }

    const dx = playerX - item.x;
    const dz = playerZ - item.z;
    const dist = Math.hypot(dx, dz);

    if (dist <= item.radius) {
      // Lower score wins; higher explicit priority shifts score downward cleanly
      const priorityBias = (item.priority ?? 0) * 10;
      const score = dist - priorityBias;
      if (score < bestScore) {
        bestScore = score;
        bestMatch = { interactable: item, distance: dist };
      }
    }
  }

  return bestMatch;
}
