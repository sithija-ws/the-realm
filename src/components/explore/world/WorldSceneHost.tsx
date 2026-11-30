// ==============================================================================
// THE REALM — World Scene Host & Dynamic Environment Loader
// Dynamically loads only the active world module and unmounts distant worlds.
// ==============================================================================

'use client';

import React, { Suspense } from 'react';
import type { WorldDefinition, WorldId } from '@/lib/explore/worldTypes';
import type { PerformanceTier } from '@/types/store';

const LazyGateCourtyard = React.lazy(
  () => import('../environments/GateCourtyardEnvironment')
);
const LazySanctumAntechamber = React.lazy(
  () => import('../environments/SanctumAntechamberEnvironment')
);

/**
 * Preloads the chunk for a destination world prior to committing transition.
 */
export async function preloadWorldModule(worldId: WorldId): Promise<void> {
  switch (worldId) {
    case 'gate-courtyard':
      await import('../environments/GateCourtyardEnvironment');
      return;
    case 'sanctum-antechamber':
      await import('../environments/SanctumAntechamberEnvironment');
      return;
  }
}

interface WorldSceneHostProps {
  world: WorldDefinition;
  tier: PerformanceTier;
  isReducedMotion: boolean;
  activeInteractableId: string | null;
  visitedDiscoveryIds: ReadonlySet<string>;
  isTransitioning: boolean;
}

export function WorldSceneHost({
  world,
  tier,
  isReducedMotion,
  activeInteractableId,
  visitedDiscoveryIds,
  isTransitioning,
}: WorldSceneHostProps) {
  return (
    <Suspense fallback={null}>
      {world.id === 'gate-courtyard' && (
        <LazyGateCourtyard
          world={world}
          tier={tier}
          isReducedMotion={isReducedMotion}
          activeInteractableId={activeInteractableId}
          visitedDiscoveryIds={visitedDiscoveryIds}
          isTransitioning={isTransitioning}
        />
      )}
      {world.id === 'sanctum-antechamber' && (
        <LazySanctumAntechamber
          world={world}
          tier={tier}
          isReducedMotion={isReducedMotion}
          activeInteractableId={activeInteractableId}
          visitedDiscoveryIds={visitedDiscoveryIds}
          isTransitioning={isTransitioning}
        />
      )}
    </Suspense>
  );
}
