// ==============================================================================
// THE REALM — Phase 2: Third-Person Locomotion, Collision & Isolation Tests
// ==============================================================================

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ARENA_BOUNDS,
  ARENA_COLLIDERS,
  PLAYER_RADIUS,
  PLAYER_SPAWN,
} from '../src/lib/explore/arenaLayout.ts';
import {
  dampAngle,
  normalizeAngle,
  resolveCameraOcclusion,
  resolveCharacterCollision,
} from '../src/lib/explore/collision.ts';
import { computeMovementAxes } from '../src/lib/explore/inputState.ts';
import {
  computeFollowCameraTarget,
  stepLocomotion,
} from '../src/lib/explore/locomotionMath.ts';

function createSpawnState() {
  return {
    x: PLAYER_SPAWN.x,
    y: PLAYER_SPAWN.y,
    z: PLAYER_SPAWN.z,
    vx: 0,
    vz: 0,
    yaw: PLAYER_SPAWN.yaw,
    speed: 0,
    camYaw: PLAYER_SPAWN.yaw,
    camPitch: 0.34,
  };
}

describe('Phase 2: Third-Person Character Locomotion & Rotation', () => {
  test('Character starts inside playable bounds without overlapping any obstacle', () => {
    const res = resolveCharacterCollision(
      PLAYER_SPAWN.x,
      PLAYER_SPAWN.z,
      PLAYER_RADIUS,
      ARENA_COLLIDERS,
      ARENA_BOUNDS
    );
    assert.equal(res.collided, false);
    assert.equal(res.hitBounds, false);
  });

  test('WASD forward/strafe movement translates character cleanly and stops smoothly', () => {
    const state = createSpawnState();
    const initialZ = state.z;

    // Walk forward (-Z) for ~0.5s
    for (let i = 0; i < 30; i++) {
      stepLocomotion(
        state,
        { moveX: 0, moveZ: 1, isSprinting: false, lookDeltaX: 0, lookDeltaY: 0 },
        1 / 60
      );
    }

    assert.ok(state.z < initialZ - 1.5, 'Forward input must move character toward -Z');
    assert.ok(state.speed > 3.0, 'Character must reach steady walking speed');

    // Release keys and let braking settle
    for (let i = 0; i < 45; i++) {
      stepLocomotion(
        state,
        { moveX: 0, moveZ: 0, isSprinting: false, lookDeltaX: 0, lookDeltaY: 0 },
        1 / 60
      );
    }
    assert.equal(state.vx, 0);
    assert.equal(state.vz, 0);
  });

  test('Character rotates toward movement direction relative to camera yaw', () => {
    const state = createSpawnState();

    // Rotate camera 90 degrees left (camYaw = +PI/2, camera looks toward -X)
    state.camYaw = Math.PI / 2;

    // Press forward: should move toward -X and rotate avatar yaw toward +PI/2
    for (let i = 0; i < 30; i++) {
      stepLocomotion(
        state,
        { moveX: 0, moveZ: 1, isSprinting: false, lookDeltaX: 0, lookDeltaY: 0 },
        1 / 60
      );
    }

    assert.ok(state.x < -1.0, 'Forward with rotated camera must travel in camera forward (-X)');
    assert.ok(
      Math.abs(normalizeAngle(state.yaw - Math.PI / 2)) < 0.15,
      'Avatar yaw must rotate to face movement heading'
    );
  });

  test('Sprint increases movement speed over normal walking', () => {
    const walkState = createSpawnState();
    const sprintState = createSpawnState();

    for (let i = 0; i < 30; i++) {
      stepLocomotion(
        walkState,
        { moveX: 0, moveZ: 1, isSprinting: false, lookDeltaX: 0, lookDeltaY: 0 },
        1 / 60
      );
      stepLocomotion(
        sprintState,
        { moveX: 0, moveZ: 1, isSprinting: true, lookDeltaX: 0, lookDeltaY: 0 },
        1 / 60
      );
    }

    assert.ok(sprintState.speed > walkState.speed + 1.5, 'Sprinting must noticeably outpace walk');
  });

  test('Shortest-path angular damping avoids 360-degree spin across -PI/+PI seam', () => {
    const start = Math.PI - 0.1;
    const target = -Math.PI + 0.1;
    const mid = dampAngle(start, target, 10, 0.05);
    assert.ok(Math.abs(Math.abs(mid) - Math.PI) < 0.2, 'Angle must cross shortest seam via PI');
  });

  test('Normalized diagonal input magnitude never exceeds 1.0', () => {
    const axes = computeMovementAxes({
      forward: true,
      backward: false,
      left: false,
      right: true,
      sprint: false,
      touchMoveX: 0,
      touchMoveY: 0,
      lookDeltaX: 0,
      lookDeltaY: 0,
      hasMoved: true,
    });
    const mag = Math.hypot(axes.moveX, axes.moveZ);
    assert.ok(Math.abs(mag - 1.0) < 1e-6);
  });
});

describe('Phase 2: Collision Detection, Wall Sliding & World Bounds', () => {
  test('Character cannot walk through central landmark plinth', () => {
    const state = createSpawnState();
    state.x = 0;
    state.z = -1.0; // Just south of landmark plinth (center z=-4, depth=4.8 => maxZ = -1.6)

    // Sprint straight north into the plinth for 2 seconds
    for (let i = 0; i < 120; i++) {
      stepLocomotion(
        state,
        { moveX: 0, moveZ: 1, isSprinting: true, lookDeltaX: 0, lookDeltaY: 0 },
        1 / 60
      );
    }

    // Landmark maxZ is -1.6; character radius is 0.42 => z must stay >= -1.6 + 0.42 = -1.18
    assert.ok(state.z >= -1.18 - 1e-4, `Expected z >= -1.18, got ${state.z}`);
  });

  test('Diagonal movement against a solid wall slides smoothly instead of getting stuck', () => {
    const state = createSpawnState();
    state.x = 0;
    state.z = -1.18; // Touching south face of landmark plinth

    // Push diagonally forward-right
    for (let i = 0; i < 30; i++) {
      stepLocomotion(
        state,
        { moveX: 0.7, moveZ: 0.7, isSprinting: false, lookDeltaX: 0, lookDeltaY: 0 },
        1 / 60
      );
    }

    assert.ok(state.x > 0.5, 'Character must slide smoothly right along wall face');
    assert.ok(state.z >= -1.18 - 1e-4, 'Character must not penetrate wall while sliding');
  });

  test('World boundaries contain player strictly inside playable arena', () => {
    const state = createSpawnState();
    // Run south toward +Z boundary for 5 seconds
    for (let i = 0; i < 300; i++) {
      stepLocomotion(
        state,
        { moveX: 0, moveZ: -1, isSprinting: true, lookDeltaX: 0, lookDeltaY: 0 },
        1 / 60
      );
    }
    assert.ok(
      state.z <= ARENA_BOUNDS.maxZ - PLAYER_RADIUS + 1e-4,
      `Character escaped south boundary: ${state.z}`
    );
  });
});

describe('Phase 2: Third-Person Follow Camera & Wall Occlusion Guard', () => {
  test('Follow camera stays behind and above character with no obstacles', () => {
    const state = createSpawnState();
    const { pivot, cameraPos } = computeFollowCameraTarget(state);
    assert.ok(cameraPos.y > pivot.y, 'Camera must sit above character pivot');
    assert.ok(cameraPos.z > state.z, 'Camera at yaw=0 must sit behind character (+Z)');
  });

  test('Occlusion raycast pulls camera forward when a solid wall sits behind avatar', () => {
    // Place avatar directly north of a solid wall (wall-north-sanctuary is at z=-15.5, depth=1.4 => minZ=-16.2, maxZ=-14.8)
    const state = createSpawnState();
    state.x = 0;
    state.z = -17.0;
    state.camYaw = 0; // Camera wants to sit at +Z (~ -11.7), right behind the backdrop wall!

    const { pivot, cameraPos } = computeFollowCameraTarget(state);
    // Camera must be pulled forward to stay north of the wall maxZ/minZ (-16.2)
    assert.ok(
      cameraPos.z < -15.5,
      `Camera should pull inside/north of backdrop wall to avoid clipping; got z=${cameraPos.z}, pivot=${pivot.z}`
    );
  });

  test('Camera occlusion prevents camera from clipping outside outer perimeter walls', () => {
    const pivot = { x: 0, y: 1.48, z: 20.8 };
    const desired = { x: 0, y: 3.2, z: 26.0 }; // Outside maxZ = 21.5
    const resolved = resolveCameraOcclusion(pivot, desired, ARENA_COLLIDERS, ARENA_BOUNDS);
    assert.ok(resolved.z <= ARENA_BOUNDS.maxZ, 'Camera must stay inside perimeter walls');
  });
});

describe('Phase 2: Route & Bundle Isolation Verification', () => {
  test('Professional Mode layout and HUD do not statically import Explore 3D modules', () => {
    const publicLayout = fs.readFileSync(path.resolve('src/app/(public)/layout.tsx'), 'utf8');
    const hud = fs.readFileSync(path.resolve('src/components/dom/HUD.tsx'), 'utf8');
    const portfolio2d = fs.readFileSync(
      path.resolve('src/components/fallback/SemanticPortfolio2D.tsx'),
      'utf8'
    );

    for (const src of [publicLayout, hud, portfolio2d]) {
      assert.ok(!src.includes('ExploreExperience'));
      assert.ok(!src.includes('TestArenaWorld'));
      assert.ok(!src.includes('@react-three/fiber'));
      assert.ok(!src.includes("from 'three'"));
    }

    assert.ok(hud.includes('href="/explore"'));
    assert.ok(hud.includes('prefetch={false}'));
  });

  test('ExploreExperience provides return navigation to Professional Mode', () => {
    const exploreSrc = fs.readFileSync(
      path.resolve('src/components/explore/ExploreExperience.tsx'),
      'utf8'
    );
    assert.ok(exploreSrc.includes('href="/"'));
    assert.ok(exploreSrc.includes('VIEW PORTFOLIO (2D)'));
  });
});
