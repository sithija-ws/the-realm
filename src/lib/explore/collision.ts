// ==============================================================================
// THE REALM — Lightweight Kinematic Collision & Camera Occlusion Solver
// Pure deterministic math with zero heavyweight physics engine overhead.
// ==============================================================================

import type { ArenaBounds, ColliderBox } from './arenaLayout';

export interface CollisionResolution {
  x: number;
  z: number;
  collided: boolean;
  hitBounds: boolean;
}

export interface Vec3Tuple {
  x: number;
  y: number;
  z: number;
}

/**
 * Resolves Circle-vs-AABB collisions in the XZ ground plane and clamps
 * strictly within playable world boundaries.
 *
 * Uses closest-point separation across 2 solver passes so diagonal movement
 * slides smoothly along walls and corners without jitter or snagging.
 */
export function resolveCharacterCollision(
  inputX: number,
  inputZ: number,
  radius: number,
  colliders: ColliderBox[],
  bounds: ArenaBounds
): CollisionResolution {
  let x = inputX;
  let z = inputZ;
  let collided = false;
  let hitBounds = false;

  // Two passes stabilize corner contacts between adjacent boxes
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < colliders.length; i++) {
      const box = colliders[i];

      // Closest point on AABB to circle center in XZ
      const closestX = Math.max(box.minX, Math.min(x, box.maxX));
      const closestZ = Math.max(box.minZ, Math.min(z, box.maxZ));

      const dx = x - closestX;
      const dz = z - closestZ;
      const distSq = dx * dx + dz * dz;

      if (distSq < radius * radius) {
        collided = true;

        if (distSq > 1e-8) {
          const dist = Math.sqrt(distSq);
          const overlap = radius - dist;
          x += (dx / dist) * overlap;
          z += (dz / dist) * overlap;
        } else {
          // Center is strictly inside AABB: push out via nearest edge
          const penLeft = Math.abs(x - box.minX);
          const penRight = Math.abs(box.maxX - x);
          const penTop = Math.abs(z - box.minZ);
          const penBottom = Math.abs(box.maxZ - z);
          const minPen = Math.min(penLeft, penRight, penTop, penBottom);

          if (minPen === penLeft) x = box.minX - radius;
          else if (minPen === penRight) x = box.maxX + radius;
          else if (minPen === penTop) z = box.minZ - radius;
          else z = box.maxZ + radius;
        }
      }
    }

    // Clamp inside outer playable perimeter walls
    const minValidX = bounds.minX + radius;
    const maxValidX = bounds.maxX - radius;
    const minValidZ = bounds.minZ + radius;
    const maxValidZ = bounds.maxZ - radius;

    if (x < minValidX) {
      x = minValidX;
      hitBounds = true;
    } else if (x > maxValidX) {
      x = maxValidX;
      hitBounds = true;
    }

    if (z < minValidZ) {
      z = minValidZ;
      hitBounds = true;
    } else if (z > maxValidZ) {
      z = maxValidZ;
      hitBounds = true;
    }
  }

  return { x, z, collided, hitBounds };
}

/**
 * Slab method ray-vs-AABB intersection returning normalized hit fraction t in [0, 1],
 * or null if the segment does not intersect the box.
 */
export function intersectSegmentAABB(
  origin: Vec3Tuple,
  target: Vec3Tuple,
  box: ColliderBox
): number | null {
  const dirX = target.x - origin.x;
  const dirY = target.y - origin.y;
  const dirZ = target.z - origin.z;

  let tMin = 0;
  let tMax = 1;

  // X slab
  if (Math.abs(dirX) < 1e-8) {
    if (origin.x < box.minX || origin.x > box.maxX) return null;
  } else {
    const invD = 1 / dirX;
    let t1 = (box.minX - origin.x) * invD;
    let t2 = (box.maxX - origin.x) * invD;
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
    }
    tMin = Math.max(tMin, t1);
    tMax = Math.min(tMax, t2);
    if (tMin > tMax) return null;
  }

  // Y slab
  if (Math.abs(dirY) < 1e-8) {
    if (origin.y < box.minY || origin.y > box.maxY) return null;
  } else {
    const invD = 1 / dirY;
    let t1 = (box.minY - origin.y) * invD;
    let t2 = (box.maxY - origin.y) * invD;
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
    }
    tMin = Math.max(tMin, t1);
    tMax = Math.min(tMax, t2);
    if (tMin > tMax) return null;
  }

  // Z slab
  if (Math.abs(dirZ) < 1e-8) {
    if (origin.z < box.minZ || origin.z > box.maxZ) return null;
  } else {
    const invD = 1 / dirZ;
    let t1 = (box.minZ - origin.z) * invD;
    let t2 = (box.maxZ - origin.z) * invD;
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
    }
    tMin = Math.max(tMin, t1);
    tMax = Math.min(tMax, t2);
    if (tMin > tMax) return null;
  }

  return tMin;
}

/**
 * Resolves camera spring-arm occlusion against obstacles, ground plane, and perimeter walls.
 * Returns the nearest unobstructed camera position with a wall clearance buffer.
 */
export function resolveCameraOcclusion(
  pivot: Vec3Tuple,
  desired: Vec3Tuple,
  colliders: ColliderBox[],
  bounds: ArenaBounds,
  wallMargin = 0.35,
  minDistance = 1.35
): Vec3Tuple {
  const dx = desired.x - pivot.x;
  const dy = desired.y - pivot.y;
  const dz = desired.z - pivot.z;
  const totalDist = Math.sqrt(dx * dx + dy * dy + dz * dz);

  if (totalDist < 1e-5) {
    return desired;
  }

  let closestT = 1.0;

  // 1. Check all solid architectural AABBs
  for (let i = 0; i < colliders.length; i++) {
    const t = intersectSegmentAABB(pivot, desired, colliders[i]);
    if (t !== null && t < closestT) {
      closestT = t;
    }
  }

  // 2. Check outer perimeter boundary planes so camera never leaves the courtyard
  if (desired.x < bounds.minX + wallMargin && dx < -1e-6) {
    const t = (bounds.minX + wallMargin - pivot.x) / dx;
    if (t >= 0 && t < closestT) closestT = t;
  } else if (desired.x > bounds.maxX - wallMargin && dx > 1e-6) {
    const t = (bounds.maxX - wallMargin - pivot.x) / dx;
    if (t >= 0 && t < closestT) closestT = t;
  }

  if (desired.z < bounds.minZ + wallMargin && dz < -1e-6) {
    const t = (bounds.minZ + wallMargin - pivot.z) / dz;
    if (t >= 0 && t < closestT) closestT = t;
  } else if (desired.z > bounds.maxZ - wallMargin && dz > 1e-6) {
    const t = (bounds.maxZ - wallMargin - pivot.z) / dz;
    if (t >= 0 && t < closestT) closestT = t;
  }

  // Pull back slightly by wallMargin along the ray if hit.
  // Allow tighter compression (down to 0.25m) against hard perimeter walls so the
  // camera never punches outside the playable arena even when the player's back touches a wall.
  let resolvedDist = totalDist;
  if (closestT < 1.0) {
    const rawDist = closestT * totalDist - wallMargin;
    resolvedDist = Math.max(Math.min(minDistance, closestT * totalDist * 0.85), rawDist, 0.2);
  }

  const ratio = resolvedDist / totalDist;
  const outX = Math.min(bounds.maxX - 0.05, Math.max(bounds.minX + 0.05, pivot.x + dx * ratio));
  const outY = Math.max(0.45, pivot.y + dy * ratio); // Never clip below floor y=0
  const outZ = Math.min(bounds.maxZ - 0.05, Math.max(bounds.minZ + 0.05, pivot.z + dz * ratio));

  return { x: outX, y: outY, z: outZ };
}

/**
 * Wraps an angle in radians to [-PI, PI].
 */
export function normalizeAngle(angle: number): number {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

/**
 * Smooth shortest-path angular interpolation toward target angle (radians).
 */
export function dampAngle(current: number, target: number, lambda: number, dt: number): number {
  const diff = normalizeAngle(target - current);
  const factor = 1 - Math.exp(-lambda * dt);
  return normalizeAngle(current + diff * factor);
}
