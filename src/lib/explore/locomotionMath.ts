// ==============================================================================
// THE REALM — Pure Kinematic Locomotion & Camera Math
// Deterministic step simulation usable both inside R3F useFrame and unit tests.
// ==============================================================================

import {
  ARENA_BOUNDS,
  ARENA_COLLIDERS,
  PLAYER_RADIUS,
  type ArenaBounds,
  type ColliderBox,
} from './arenaLayout';
import {
  dampAngle,
  normalizeAngle,
  resolveCameraOcclusion,
  resolveCharacterCollision,
  type Vec3Tuple,
} from './collision';

export interface LocomotionState {
  x: number;
  y: number;
  z: number;
  vx: number;
  vz: number;
  yaw: number;
  speed: number;
  camYaw: number;
  camPitch: number;
}

export interface LocomotionInput {
  moveX: number; // +1 right, -1 left
  moveZ: number; // +1 forward, -1 backward
  isSprinting: boolean;
  lookDeltaX: number;
  lookDeltaY: number;
}

export const WALK_SPEED = 4.5; // m/s
export const SPRINT_SPEED = 7.2; // m/s
export const CAMERA_DISTANCE = 5.6;
export const CAMERA_PIVOT_HEIGHT = 1.48;
export const MIN_PITCH = 0.06;
export const MAX_PITCH = 1.05;

export function dampScalar(current: number, target: number, lambda: number, dt: number): number {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

/**
 * Advances third-person character position, velocity, rotation, and camera angles
 * by `dt` seconds against world colliders and bounds.
 */
export function stepLocomotion(
  state: LocomotionState,
  input: LocomotionInput,
  dt: number,
  colliders: ColliderBox[] = ARENA_COLLIDERS,
  bounds: ArenaBounds = ARENA_BOUNDS,
  playerRadius: number = PLAYER_RADIUS
): { collided: boolean; hitBounds: boolean } {
  const safeDt = Math.min(Math.max(dt, 0), 0.05);

  // 1. Update camera orbit angles from look deltas
  if (input.lookDeltaX !== 0 || input.lookDeltaY !== 0) {
    state.camYaw = normalizeAngle(state.camYaw - input.lookDeltaX);
    state.camPitch = Math.min(MAX_PITCH, Math.max(MIN_PITCH, state.camPitch + input.lookDeltaY));
  }

  // 2. Camera-relative horizontal basis in XZ
  const camForwardX = -Math.sin(state.camYaw);
  const camForwardZ = -Math.cos(state.camYaw);
  const camRightX = Math.cos(state.camYaw);
  const camRightZ = -Math.sin(state.camYaw);

  let wishX = camForwardX * input.moveZ + camRightX * input.moveX;
  let wishZ = camForwardZ * input.moveZ + camRightZ * input.moveX;
  const wishMag = Math.hypot(wishX, wishZ);

  if (wishMag > 1) {
    wishX /= wishMag;
    wishZ /= wishMag;
  }

  // 3. Velocity damping for responsive starts & crisp stops
  const maxSpeed = input.isSprinting ? SPRINT_SPEED : WALK_SPEED;
  const targetVx = wishX * maxSpeed;
  const targetVz = wishZ * maxSpeed;
  const lambda = wishMag > 0.05 ? 14 : 16;

  state.vx = dampScalar(state.vx, targetVx, lambda, safeDt);
  state.vz = dampScalar(state.vz, targetVz, lambda, safeDt);

  // Snap negligible drift to exact zero
  if (wishMag < 0.05 && Math.hypot(state.vx, state.vz) < 0.03) {
    state.vx = 0;
    state.vz = 0;
  }

  // 4. Integrate & resolve collisions
  const prevX = state.x;
  const prevZ = state.z;
  const proposedX = state.x + state.vx * safeDt;
  const proposedZ = state.z + state.vz * safeDt;

  const res = resolveCharacterCollision(proposedX, proposedZ, playerRadius, colliders, bounds);
  state.x = res.x;
  state.z = res.z;

  // True traveled ground speed (prevents walk-in-place legs when blocked flat against a wall)
  state.speed = safeDt > 1e-6 ? Math.hypot(state.x - prevX, state.z - prevZ) / safeDt : 0;

  // Zero out blocked velocity component so player doesn't accumulate wall pressure
  if (res.collided || res.hitBounds) {
    if (Math.abs(state.x - proposedX) > 1e-4) state.vx = 0;
    if (Math.abs(state.z - proposedZ) > 1e-4) state.vz = 0;
  }

  // 5. Smooth character rotation toward movement heading (-Z forward)
  if (wishMag > 0.08) {
    const targetYaw = Math.atan2(-wishX, -wishZ);
    state.yaw = dampAngle(state.yaw, targetYaw, 12, safeDt);
  }

  return { collided: res.collided, hitBounds: res.hitBounds };
}

/**
 * Computes desired third-person camera position and resolves occlusion against walls.
 */
export function computeFollowCameraTarget(
  state: Pick<LocomotionState, 'x' | 'y' | 'z' | 'camYaw' | 'camPitch'>,
  distance: number = CAMERA_DISTANCE,
  colliders: ColliderBox[] = ARENA_COLLIDERS,
  bounds: ArenaBounds = ARENA_BOUNDS
): { pivot: Vec3Tuple; cameraPos: Vec3Tuple } {
  const pivot: Vec3Tuple = {
    x: state.x,
    y: state.y + CAMERA_PIVOT_HEIGHT,
    z: state.z,
  };

  const horizDist = distance * Math.cos(state.camPitch);
  const vertOffset = distance * Math.sin(state.camPitch);

  const desired: Vec3Tuple = {
    x: pivot.x + horizDist * Math.sin(state.camYaw),
    y: pivot.y + vertOffset,
    z: pivot.z + horizDist * Math.cos(state.camYaw),
  };

  const cameraPos = resolveCameraOcclusion(pivot, desired, colliders, bounds);
  return { pivot, cameraPos };
}
