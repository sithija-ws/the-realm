// ==============================================================================
// THE REALM — Phase 3: Exploration World Engine, Portals & Transition Tests
// ==============================================================================

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PLAYER_RADIUS } from '../src/lib/explore/arenaLayout.ts';
import { resolveCharacterCollision } from '../src/lib/explore/collision.ts';
import { exploreInput } from '../src/lib/explore/inputState.ts';
import { findNearestInteractable } from '../src/lib/explore/interactionSystem.ts';
import { stepLocomotion } from '../src/lib/explore/locomotionMath.ts';
import {
  createInitialTransitionState,
  executePortalTransition,
  resolvePortalDestination,
} from '../src/lib/explore/transitionManager.ts';
import {
  getWorldDefinition,
  resolveSafeSpawn,
  WORLD_REGISTRY,
} from '../src/lib/explore/worldRegistry.ts';

describe('Phase 3: Multi-World Registry & Safe Spawn Verification', () => {
  test('Gate Courtyard and Obsidian Sanctum exist with distinct atmospheres and portals', () => {
    const courtyard = getWorldDefinition('gate-courtyard');
    const sanctum = getWorldDefinition('sanctum-antechamber');

    assert.notEqual(courtyard.id, sanctum.id);
    assert.notEqual(courtyard.atmosphere.backgroundColor, sanctum.atmosphere.backgroundColor);
    assert.ok(courtyard.portals.length >= 1);
    assert.ok(sanctum.portals.length >= 1);
  });

  test('Every spawn point across all worlds lies outside solid geometry and inside bounds', () => {
    for (const world of Object.values(WORLD_REGISTRY)) {
      for (const [spawnId, spawn] of Object.entries(world.spawns)) {
        const res = resolveCharacterCollision(
          spawn.x,
          spawn.z,
          PLAYER_RADIUS,
          world.colliders,
          world.bounds
        );
        assert.equal(
          res.collided,
          false,
          `Spawn "${spawnId}" in "${world.id}" overlaps a collider`
        );
        assert.equal(
          res.hitBounds,
          false,
          `Spawn "${spawnId}" in "${world.id}" is outside bounds`
        );
      }
    }
  });

  test('Portal arrival spawns lie outside portal trigger radii to prevent instant re-triggering', () => {
    const courtyard = getWorldDefinition('gate-courtyard');
    const returnArrival = courtyard.spawns['from-sanctum'];
    const matchInCourtyard = findNearestInteractable(
      returnArrival.x,
      returnArrival.z,
      courtyard.interactables
    );
    assert.equal(
      matchInCourtyard,
      null,
      'Returning to Courtyard should land outside the portal trigger zone'
    );

    const sanctum = getWorldDefinition('sanctum-antechamber');
    const sanctumArrival = sanctum.spawns['from-courtyard'];
    const matchInSanctum = findNearestInteractable(
      sanctumArrival.x,
      sanctumArrival.z,
      sanctum.interactables
    );
    assert.equal(
      matchInSanctum,
      null,
      'Arriving in Sanctum should land outside the return portal trigger zone'
    );
  });
});

describe('Phase 3: General Proximity Interaction & Portal Framework', () => {
  test('Approaching Courtyard portal detects portal interactable within radius', () => {
    const courtyard = getWorldDefinition('gate-courtyard');
    const portalInteractable = courtyard.interactables.find((i) => i.id === 'portal-to-sanctum');
    assert.ok(portalInteractable);

    const match = findNearestInteractable(
      portalInteractable.x,
      portalInteractable.z + 1.2,
      courtyard.interactables
    );
    assert.ok(match);
    assert.equal(match.interactable.id, 'portal-to-sanctum');
    assert.equal(match.interactable.kind, 'portal');
  });

  test('Far distance prevents accidental portal activation', () => {
    const courtyard = getWorldDefinition('gate-courtyard');
    const match = findNearestInteractable(0, 18.5, courtyard.interactables);
    assert.equal(match, null);
  });

  test('Approaching Courtyard discovery artifact detects non-portal discovery interactable', () => {
    const courtyard = getWorldDefinition('gate-courtyard');
    const discoveryNode = courtyard.interactables.find((i) => i.kind === 'discovery');
    assert.ok(discoveryNode);

    const match = findNearestInteractable(
      discoveryNode.x + 1.1,
      discoveryNode.z,
      courtyard.interactables
    );
    assert.ok(match);
    assert.equal(match.interactable.kind, 'discovery');
    assert.ok(match.interactable.discoveryId);
  });

  test('Disabled portals are ignored by proximity solver', () => {
    const match = findNearestInteractable(0, 0, [
      {
        id: 'disabled-portal',
        kind: 'portal',
        title: 'Locked',
        actionLabel: 'Locked',
        x: 0,
        y: 0,
        z: 0,
        radius: 3.0,
        portalConfig: {
          id: 'disabled-portal',
          label: 'Locked',
          x: 0,
          y: 0,
          z: 0,
          rotationY: 0,
          interactionRadius: 3.0,
          targetWorldId: 'sanctum-antechamber',
          targetSpawnId: 'from-courtyard',
          isEnabled: false,
        },
      },
    ]);
    assert.equal(match, null);
  });
});

describe('Phase 3: Bidirectional Portal Transitions & Post-Transition Locomotion', () => {
  test('Courtyard -> Sanctum -> Courtyard transition resolves safely and clears stuck keys', async () => {
    const initial = createInitialTransitionState('gate-courtyard');
    assert.equal(initial.activeWorldId, 'gate-courtyard');

    const courtyard = getWorldDefinition('gate-courtyard');
    const toSanctum = courtyard.portals[0];

    // Simulate held key before transition
    exploreInput.forward = true;
    exploreInput.sprint = true;

    const phases = [];
    let committedWorld = null;
    let committedSpawn = null;

    const ok1 = await executePortalTransition(toSanctum, {
      isReducedMotion: true,
      preloadWorldModule: async () => Promise.resolve(),
      onPhaseChange: (p) => phases.push(p),
      onWorldCommit: (wId, sp) => {
        committedWorld = wId;
        committedSpawn = sp;
      },
      onError: (msg) => assert.fail(`Unexpected transition error: ${msg}`),
    });

    assert.equal(ok1, true);
    assert.equal(committedWorld, 'sanctum-antechamber');
    assert.ok(committedSpawn);
    assert.equal(exploreInput.forward, false, 'Held forward key must clear on transition');
    assert.equal(exploreInput.sprint, false, 'Held sprint key must clear on transition');
    assert.ok(phases.includes('fading-out'));
    assert.ok(phases.includes('loading'));
    assert.ok(phases.includes('fading-in'));
    assert.equal(phases[phases.length - 1], 'idle');

    // Simulate character movement inside destination Sanctum world
    const sanctum = getWorldDefinition('sanctum-antechamber');
    const loco = {
      x: committedSpawn.x,
      y: committedSpawn.y,
      z: committedSpawn.z,
      vx: 0,
      vz: 0,
      yaw: committedSpawn.yaw,
      speed: 0,
      camYaw: committedSpawn.yaw,
      camPitch: 0.34,
    };

    for (let i = 0; i < 30; i++) {
      stepLocomotion(
        loco,
        { moveX: 0, moveZ: 1, isSprinting: false, lookDeltaX: 0, lookDeltaY: 0 },
        1 / 60,
        sanctum.colliders,
        sanctum.bounds
      );
    }
    assert.ok(loco.z < committedSpawn.z - 1.0, 'Character must move freely after arriving in Sanctum');

    // Now test return portal back to Gate Courtyard
    const returnPortal = sanctum.portals[0];
    const dest = resolvePortalDestination(returnPortal);
    assert.equal(dest.targetWorldId, 'gate-courtyard');
    assert.equal(dest.targetSpawn.id, 'from-sanctum');

    const safeBack = resolveSafeSpawn(getWorldDefinition(dest.targetWorldId), dest.targetSpawn.id);
    assert.equal(safeBack.yaw, Math.PI);
  });

  test('Transition handles destination preload errors gracefully without breaking state', async () => {
    const courtyard = getWorldDefinition('gate-courtyard');
    const toSanctum = courtyard.portals[0];

    let capturedError = null;
    const phases = [];

    const ok = await executePortalTransition(toSanctum, {
      isReducedMotion: true,
      preloadWorldModule: async () => {
        throw new Error('Simulated chunk failure');
      },
      onPhaseChange: (p) => phases.push(p),
      onWorldCommit: () => assert.fail('Should not commit world when preload throws'),
      onError: (msg) => {
        capturedError = msg;
      },
    });

    assert.equal(ok, false);
    assert.equal(capturedError, 'Simulated chunk failure');
    assert.equal(phases[phases.length - 1], 'idle');
  });
});

describe('Phase 3: Professional Mode Bundle Isolation Remains Intact', () => {
  test('Public routes do not import WorldEngine, environments, or Three.js', () => {
    const publicLayout = fs.readFileSync(path.resolve('src/app/(public)/layout.tsx'), 'utf8');
    const hud = fs.readFileSync(path.resolve('src/components/dom/HUD.tsx'), 'utf8');
    const portfolio2d = fs.readFileSync(
      path.resolve('src/components/fallback/SemanticPortfolio2D.tsx'),
      'utf8'
    );

    for (const src of [publicLayout, hud, portfolio2d]) {
      assert.ok(!src.includes('WorldSceneHost'));
      assert.ok(!src.includes('GateCourtyardEnvironment'));
      assert.ok(!src.includes('SanctumAntechamberEnvironment'));
      assert.ok(!src.includes('PortalStructure'));
      assert.ok(!src.includes('@react-three/fiber'));
      assert.ok(!src.includes("from 'three'"));
    }
  });
});
