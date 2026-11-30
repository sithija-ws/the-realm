// ==============================================================================
// THE REALM — Phase 2 Test Arena Architectural Layout & Colliders
// Shared geometry definitions consumed by both 3D meshes and the collision solver.
// ==============================================================================

export interface ArenaBounds {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface ArenaBlockSpec {
  id: string;
  kind: 'landmark' | 'pillar' | 'wall' | 'monolith';
  x: number;
  y: number;
  z: number;
  width: number;
  height: number;
  depth: number;
  amberAccent?: boolean;
}

export interface ColliderBox {
  id: string;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
}

export const ARENA_SIZE = 44; // 44m x 44m enclosed obsidian courtyard

export const ARENA_BOUNDS: ArenaBounds = {
  minX: -21.5,
  maxX: 21.5,
  minZ: -21.5,
  maxZ: 21.5,
};

export const PLAYER_RADIUS = 0.42;

export const PLAYER_SPAWN = {
  x: 0,
  y: 0,
  z: 12,
  yaw: 0, // Facing -Z (toward the Forge Obelisk)
};

/**
 * Architectural structures inside the playable courtyard.
 * Every structure here renders in 3D AND generates an exact solid AABB collider.
 */
export const ARENA_STRUCTURES: ArenaBlockSpec[] = [
  // Central Landmark Base Plinth
  {
    id: 'landmark-plinth',
    kind: 'landmark',
    x: 0,
    y: 0,
    z: -4,
    width: 4.8,
    height: 1.2,
    depth: 4.8,
    amberAccent: true,
  },

  // Central Colonnade Pillars (Left & Right Rows)
  { id: 'pillar-w1', kind: 'pillar', x: -5.5, y: 0, z: 6, width: 1.15, height: 6.4, depth: 1.15, amberAccent: true },
  { id: 'pillar-e1', kind: 'pillar', x: 5.5, y: 0, z: 6, width: 1.15, height: 6.4, depth: 1.15, amberAccent: true },
  { id: 'pillar-w2', kind: 'pillar', x: -5.5, y: 0, z: 0, width: 1.15, height: 6.4, depth: 1.15 },
  { id: 'pillar-e2', kind: 'pillar', x: 5.5, y: 0, z: 0, width: 1.15, height: 6.4, depth: 1.15 },
  { id: 'pillar-w3', kind: 'pillar', x: -5.5, y: 0, z: -6, width: 1.15, height: 6.4, depth: 1.15, amberAccent: true },
  { id: 'pillar-e3', kind: 'pillar', x: 5.5, y: 0, z: -6, width: 1.15, height: 6.4, depth: 1.15, amberAccent: true },

  // West Wing Architectural Partitions (Tests wall-sliding and camera occlusion)
  { id: 'wall-west-corridor', kind: 'wall', x: -12, y: 0, z: 2, width: 1.1, height: 4.2, depth: 8.5, amberAccent: true },
  { id: 'wall-west-baffle', kind: 'wall', x: -15, y: 0, z: -8, width: 7.0, height: 3.6, depth: 1.1 },
  { id: 'monolith-west-south', kind: 'monolith', x: -16, y: 0, z: 11, width: 2.8, height: 2.6, depth: 2.8 },

  // East Wing Architectural Partitions
  { id: 'wall-east-corridor', kind: 'wall', x: 12, y: 0, z: 2, width: 1.1, height: 4.2, depth: 8.5, amberAccent: true },
  { id: 'wall-east-baffle', kind: 'wall', x: 15, y: 0, z: -8, width: 7.0, height: 3.6, depth: 1.1 },
  { id: 'monolith-east-south', kind: 'monolith', x: 16, y: 0, z: 11, width: 2.8, height: 2.6, depth: 2.8 },

  // North Sanctuary Backdrop Monolith Wall (navigable passage behind it)
  { id: 'wall-north-sanctuary', kind: 'wall', x: 0, y: 0, z: -15.5, width: 13.5, height: 7.2, depth: 1.4, amberAccent: true },

  // South Threshold Buttresses
  { id: 'pillar-south-west', kind: 'pillar', x: -4.5, y: 0, z: 16.5, width: 1.4, height: 4.8, depth: 1.4 },
  { id: 'pillar-south-east', kind: 'pillar', x: 4.5, y: 0, z: 16.5, width: 1.4, height: 4.8, depth: 1.4 },
];

/**
 * Converts architectural block definitions into exact AABB collider boxes.
 */
export function buildArenaColliders(structures: ArenaBlockSpec[] = ARENA_STRUCTURES): ColliderBox[] {
  return structures.map((s) => ({
    id: s.id,
    minX: s.x - s.width / 2,
    maxX: s.x + s.width / 2,
    minY: s.y,
    maxY: s.y + s.height,
    minZ: s.z - s.depth / 2,
    maxZ: s.z + s.depth / 2,
  }));
}

export const ARENA_COLLIDERS: ColliderBox[] = buildArenaColliders(ARENA_STRUCTURES);
