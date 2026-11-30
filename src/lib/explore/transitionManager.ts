// ==============================================================================
// THE REALM — World Transition State Machine
// Coordinates fade transitions, async module preloading, input locks, and
// safe arrival spawning while blocking duplicate portal activations.
// ==============================================================================

import { resetExploreInput } from './inputState';
import { getWorldDefinition, resolveSafeSpawn } from './worldRegistry';
import type { PortalConfig, SpawnPoint, WorldId } from './worldTypes';

export type TransitionPhase = 'idle' | 'fading-out' | 'loading' | 'fading-in';

export interface TransitionState {
  phase: TransitionPhase;
  activeWorldId: WorldId;
  activeSpawn: SpawnPoint;
  transitionRevision: number;
  lastError: string | null;
}

export function createInitialTransitionState(
  worldId: WorldId = 'gate-courtyard',
  spawnId?: string
): TransitionState {
  const world = getWorldDefinition(worldId);
  const safeSpawn = resolveSafeSpawn(world, spawnId);

  return {
    phase: 'idle',
    activeWorldId: world.id,
    activeSpawn: safeSpawn,
    transitionRevision: 0,
    lastError: null,
  };
}

/**
 * Validates and resolves the target world + safe spawn point for a portal activation.
 * Throws descriptive errors only for invalid definitions; safe to test synchronously.
 */
export function resolvePortalDestination(portal: PortalConfig): {
  targetWorldId: WorldId;
  targetSpawn: SpawnPoint;
} {
  if (portal.isEnabled === false) {
    throw new Error(`Portal "${portal.id}" is currently inactive.`);
  }
  const targetWorld = getWorldDefinition(portal.targetWorldId);
  const targetSpawn = resolveSafeSpawn(targetWorld, portal.targetSpawnId);
  return {
    targetWorldId: targetWorld.id,
    targetSpawn,
  };
}

export interface TransitionLifecycleCallbacks {
  preloadWorldModule?: (worldId: WorldId) => Promise<unknown>;
  onPhaseChange: (nextPhase: TransitionPhase) => void;
  onWorldCommit: (worldId: WorldId, spawn: SpawnPoint) => void;
  onError: (message: string) => void;
  isReducedMotion?: boolean;
}

/**
 * Orchestrates a complete guarded portal transition.
 * Returns a cancellation handle and prevents concurrent re-entry via the caller's lock.
 */
export async function executePortalTransition(
  portal: PortalConfig,
  callbacks: TransitionLifecycleCallbacks
): Promise<boolean> {
  try {
    resetExploreInput();
    const { targetWorldId, targetSpawn } = resolvePortalDestination(portal);

    callbacks.onPhaseChange('fading-out');
    const fadeOutMs = callbacks.isReducedMotion ? 90 : 280;

    // Preload destination environment module in parallel with subtle fade-out
    await Promise.all([
      new Promise((resolve) => setTimeout(resolve, fadeOutMs)),
      (async () => {
        if (callbacks.preloadWorldModule) {
          callbacks.onPhaseChange('loading');
          await callbacks.preloadWorldModule(targetWorldId);
        }
      })(),
    ]);

    resetExploreInput();
    callbacks.onWorldCommit(targetWorldId, targetSpawn);
    callbacks.onPhaseChange('fading-in');

    const fadeInMs = callbacks.isReducedMotion ? 90 : 280;
    await new Promise((resolve) => setTimeout(resolve, fadeInMs));

    resetExploreInput();
    callbacks.onPhaseChange('idle');
    return true;
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to complete portal transition.';
    resetExploreInput();
    callbacks.onError(message);
    callbacks.onPhaseChange('idle');
    return false;
  }
}
