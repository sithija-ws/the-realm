// ==============================================================================
// THE REALM — World Registry & Modular Environment Definitions
// Defines Gate Courtyard (expanded) and Obsidian Sanctum (destination prototype).
// ==============================================================================

import {
  buildArenaColliders,
  PLAYER_RADIUS,
  type ArenaBlockSpec,
} from './arenaLayout';
import { resolveCharacterCollision } from './collision';
import type {
  PortalConfig,
  SpawnPoint,
  WorldDefinition,
  WorldId,
  WorldInteractable,
} from './worldTypes';

function buildPortalJambBlocks(portal: PortalConfig): ArenaBlockSpec[] {
  // Orient left/right portal jamb colliders according to portal rotationY
  const cos = Math.cos(portal.rotationY);
  const sin = Math.sin(portal.rotationY);
  const offset = 1.65;

  return [
    {
      id: `${portal.id}-jamb-l`,
      kind: 'pillar',
      x: portal.x - offset * cos,
      y: portal.y,
      z: portal.z + offset * sin,
      width: 0.78,
      height: 4.8,
      depth: 1.05,
    },
    {
      id: `${portal.id}-jamb-r`,
      kind: 'pillar',
      x: portal.x + offset * cos,
      y: portal.y,
      z: portal.z - offset * sin,
      width: 0.78,
      height: 4.8,
      depth: 1.05,
    },
  ];
}

function portalToInteractable(portal: PortalConfig): WorldInteractable {
  // Position trigger slightly in front of portal threshold along local +Z
  const sin = Math.sin(portal.rotationY);
  const cos = Math.cos(portal.rotationY);
  const triggerX = portal.x + sin * 0.9;
  const triggerZ = portal.z + cos * 0.9;

  return {
    id: portal.id,
    kind: 'portal',
    title: portal.label,
    actionLabel: portal.label,
    x: triggerX,
    y: portal.y,
    z: triggerZ,
    radius: portal.interactionRadius,
    priority: 2,
    portalConfig: portal,
  };
}

// ------------------------------------------------------------------------------
// WORLD 1: Gate Courtyard (Expanded Phase 3 Entrance Environment)
// ------------------------------------------------------------------------------
const GATE_PORTALS: PortalConfig[] = [
  {
    id: 'portal-to-sanctum',
    label: 'Enter Obsidian Sanctum',
    subtitle: 'Threshold Conduit → Inner Vault',
    x: 0,
    y: 0,
    z: -19.5,
    rotationY: 0,
    interactionRadius: 3.4,
    targetWorldId: 'sanctum-antechamber',
    targetSpawnId: 'from-courtyard',
    accentColor: '#ff5c00',
    isEnabled: true,
  },
];

const GATE_STRUCTURES: ArenaBlockSpec[] = [
  // Central Forge Obelisk Plinth
  { id: 'courtyard-landmark-plinth', kind: 'landmark', x: 0, y: 0, z: -2, width: 5.0, height: 1.25, depth: 5.0, amberAccent: true },

  // Threshold Waystone Base (non-portal interactable collision)
  { id: 'waystone-threshold-base', kind: 'monolith', x: -4.4, y: 0, z: 11.5, width: 0.9, height: 1.15, depth: 0.9 },

  // Symmetrical Avenue Colonnade (8 Pillars)
  { id: 'pillar-w1', kind: 'pillar', x: -6.2, y: 0, z: 10, width: 1.25, height: 6.8, depth: 1.25, amberAccent: true },
  { id: 'pillar-e1', kind: 'pillar', x: 6.2, y: 0, z: 10, width: 1.25, height: 6.8, depth: 1.25, amberAccent: true },
  { id: 'pillar-w2', kind: 'pillar', x: -6.2, y: 0, z: 2, width: 1.25, height: 6.8, depth: 1.25 },
  { id: 'pillar-e2', kind: 'pillar', x: 6.2, y: 0, z: 2, width: 1.25, height: 6.8, depth: 1.25 },
  { id: 'pillar-w3', kind: 'pillar', x: -6.2, y: 0, z: -6, width: 1.25, height: 6.8, depth: 1.25 },
  { id: 'pillar-e3', kind: 'pillar', x: 6.2, y: 0, z: -6, width: 1.25, height: 6.8, depth: 1.25 },
  { id: 'pillar-w4', kind: 'pillar', x: -6.2, y: 0, z: -13, width: 1.25, height: 6.8, depth: 1.25, amberAccent: true },
  { id: 'pillar-e4', kind: 'pillar', x: 6.2, y: 0, z: -13, width: 1.25, height: 6.8, depth: 1.25, amberAccent: true },

  // West Wing Cloister Gallery (Distinct architectural zone with exploration corridor)
  { id: 'wall-west-gallery-inner', kind: 'wall', x: -13.5, y: 0, z: 4, width: 1.2, height: 4.6, depth: 11.5, amberAccent: true },
  { id: 'wall-west-gallery-baffle', kind: 'wall', x: -18.5, y: 0, z: -6, width: 9.0, height: 3.9, depth: 1.2 },
  { id: 'monolith-west-plinth-n', kind: 'monolith', x: -20.5, y: 0, z: -14.5, width: 3.4, height: 5.5, depth: 3.4, amberAccent: true },
  { id: 'monolith-west-plinth-s', kind: 'monolith', x: -19.5, y: 0, z: 15.5, width: 3.2, height: 3.0, depth: 3.2 },

  // East Wing Monolith Garden (Stepped spatial silhouettes)
  { id: 'wall-east-gallery-inner', kind: 'wall', x: 13.5, y: 0, z: 4, width: 1.2, height: 4.6, depth: 11.5, amberAccent: true },
  { id: 'wall-east-gallery-baffle', kind: 'wall', x: 18.5, y: 0, z: -6, width: 9.0, height: 3.9, depth: 1.2 },
  { id: 'monolith-east-plinth-n', kind: 'monolith', x: 20.5, y: 0, z: -14.5, width: 3.4, height: 5.5, depth: 3.4, amberAccent: true },
  { id: 'monolith-east-plinth-s', kind: 'monolith', x: 19.5, y: 0, z: 15.5, width: 3.2, height: 3.0, depth: 3.2 },

  // Northern Portal Terrace Flanking Buttresses (guides sightlines toward Portal)
  { id: 'wall-north-wing-w', kind: 'wall', x: -9.5, y: 0, z: -19.5, width: 8.5, height: 5.2, depth: 1.4 },
  { id: 'wall-north-wing-e', kind: 'wall', x: 9.5, y: 0, z: -19.5, width: 8.5, height: 5.2, depth: 1.4 },

  // South Arrival Threshold Buttresses
  { id: 'pillar-south-w', kind: 'pillar', x: -4.8, y: 0, z: 21.5, width: 1.6, height: 5.2, depth: 1.6, amberAccent: true },
  { id: 'pillar-south-e', kind: 'pillar', x: 4.8, y: 0, z: 21.5, width: 1.6, height: 5.2, depth: 1.6, amberAccent: true },

  // Portal Jamb Colliders
  ...GATE_PORTALS.flatMap(buildPortalJambBlocks),
];

const GATE_INTERACTABLES: WorldInteractable[] = [
  ...GATE_PORTALS.map(portalToInteractable),
  {
    id: 'waystone-threshold',
    kind: 'discovery',
    title: 'Threshold Waystone',
    actionLabel: 'Inspect Threshold Waystone',
    x: -4.4,
    y: 0,
    z: 11.5,
    radius: 2.6,
    priority: 1,
    inspectionNote:
      'Outer Gate Courtyard // Walk north past the Forge Obelisk to discover the Portal leading into the Obsidian Sanctum.',
  },
];

const GATE_COURTYARD_WORLD: WorldDefinition = {
  id: 'gate-courtyard',
  name: 'The Gate Courtyard',
  sectorCode: 'SECTOR 01 // THRESHOLD',
  subtitle: 'Brutalist Obsidian Courtyard & Forge Obelisk',
  bounds: { minX: -27.5, maxX: 27.5, minZ: -27.5, maxZ: 27.5 },
  defaultSpawnId: 'arrival-south',
  spawns: {
    'arrival-south': { id: 'arrival-south', x: 0, y: 0, z: 18.5, yaw: 0 },
    'from-sanctum': { id: 'from-sanctum', x: 0, y: 0, z: -13.0, yaw: Math.PI },
  },
  structures: GATE_STRUCTURES,
  colliders: buildArenaColliders(GATE_STRUCTURES),
  portals: GATE_PORTALS,
  interactables: GATE_INTERACTABLES,
  atmosphere: {
    backgroundColor: '#070709',
    fogColor: '#070709',
    fogDensity: 0.017,
    hemisphereSky: '#64748b',
    hemisphereGround: '#121016',
    hemisphereIntensity: 1.05,
    keyLightColor: '#e2e8f0',
    keyLightIntensity: 1.55,
    accentLightColor: '#ff5c00',
    emberCountByTier: { 'tier-1': 40, 'tier-2': 90, 'tier-3': 140 },
  },
};

// ------------------------------------------------------------------------------
// WORLD 2: Obsidian Sanctum Antechamber (Destination Prototype Realm)
// ------------------------------------------------------------------------------
const SANCTUM_PORTALS: PortalConfig[] = [
  {
    id: 'portal-return-courtyard',
    label: 'Return to Gate Courtyard',
    subtitle: 'Return Conduit → Outer Threshold',
    x: 0,
    y: 0,
    z: 13.5,
    rotationY: Math.PI, // Faces -Z into the Sanctum
    interactionRadius: 3.3,
    targetWorldId: 'gate-courtyard',
    targetSpawnId: 'from-sanctum',
    accentColor: '#ff5c00',
    isEnabled: true,
  },
];

const SANCTUM_STRUCTURES: ArenaBlockSpec[] = [
  // Central Astrolabe Plinth (Low circular-feel stepped anchor)
  { id: 'sanctum-astrolabe-plinth', kind: 'landmark', x: 0, y: 0, z: -2.0, width: 3.8, height: 1.05, depth: 3.8, amberAccent: true },

  // Four Framing Chamber Monoliths surrounding the Vault
  { id: 'sanctum-monolith-nw', kind: 'monolith', x: -7.5, y: 0, z: -7.5, width: 1.8, height: 7.4, depth: 1.8, amberAccent: true },
  { id: 'sanctum-monolith-ne', kind: 'monolith', x: 7.5, y: 0, z: -7.5, width: 1.8, height: 7.4, depth: 1.8, amberAccent: true },
  { id: 'sanctum-monolith-sw', kind: 'monolith', x: -7.5, y: 0, z: 4.5, width: 1.8, height: 6.2, depth: 1.8 },
  { id: 'sanctum-monolith-se', kind: 'monolith', x: 7.5, y: 0, z: 4.5, width: 1.8, height: 6.2, depth: 1.8 },

  // North Resonance Terminal Plinth
  { id: 'sanctum-terminal-pedestal', kind: 'monolith', x: 0, y: 0, z: -11.5, width: 1.2, height: 1.15, depth: 1.2 },

  // Wing Chamber Alcove Screens
  { id: 'sanctum-wall-w', kind: 'wall', x: -12.5, y: 0, z: -1.5, width: 1.1, height: 4.4, depth: 9.0, amberAccent: true },
  { id: 'sanctum-wall-e', kind: 'wall', x: 12.5, y: 0, z: -1.5, width: 1.1, height: 4.4, depth: 9.0, amberAccent: true },

  // Return Portal Jamb Colliders
  ...SANCTUM_PORTALS.flatMap(buildPortalJambBlocks),
];

const SANCTUM_INTERACTABLES: WorldInteractable[] = [
  ...SANCTUM_PORTALS.map(portalToInteractable),
  {
    id: 'sanctum-resonance-node',
    kind: 'terminal',
    title: 'Sanctum Resonance Terminal',
    actionLabel: 'Inspect Sanctum Telemetry',
    x: 0,
    y: 0,
    z: -11.5,
    radius: 2.8,
    priority: 1,
    inspectionNote:
      'Destination Prototype Loaded // Previous courtyard geometry unmounted cleanly. Return via the south Forge Amber Portal.',
  },
];

const SANCTUM_ANTECHAMBER_WORLD: WorldDefinition = {
  id: 'sanctum-antechamber',
  name: 'The Obsidian Sanctum',
  sectorCode: 'SECTOR 02 // INNER VAULT',
  subtitle: 'Astrolabe Chamber & Architectural Relay',
  bounds: { minX: -17.5, maxX: 17.5, minZ: -17.5, maxZ: 17.5 },
  defaultSpawnId: 'from-courtyard',
  spawns: {
    'from-courtyard': { id: 'from-courtyard', x: 0, y: 0, z: 6.2, yaw: 0 },
  },
  structures: SANCTUM_STRUCTURES,
  colliders: buildArenaColliders(SANCTUM_STRUCTURES),
  portals: SANCTUM_PORTALS,
  interactables: SANCTUM_INTERACTABLES,
  atmosphere: {
    backgroundColor: '#05070c',
    fogColor: '#05070c',
    fogDensity: 0.022,
    hemisphereSky: '#60a5fa',
    hemisphereGround: '#090d16',
    hemisphereIntensity: 1.0,
    keyLightColor: '#dbeafe',
    keyLightIntensity: 1.45,
    accentLightColor: '#38bdf8',
    emberCountByTier: { 'tier-1': 35, 'tier-2': 75, 'tier-3': 115 },
  },
};

// ------------------------------------------------------------------------------
// World Registry API
// ------------------------------------------------------------------------------
export const WORLD_REGISTRY: Record<WorldId, WorldDefinition> = {
  'gate-courtyard': GATE_COURTYARD_WORLD,
  'sanctum-antechamber': SANCTUM_ANTECHAMBER_WORLD,
};

export function getWorldDefinition(id: WorldId): WorldDefinition {
  const world = WORLD_REGISTRY[id];
  if (!world) {
    throw new Error(`Unknown world identifier: ${id}`);
  }
  return world;
}

/**
 * Resolves a spawn point in the target world and guarantees it lies outside all
 * obstacle colliders and strictly within playable world bounds.
 */
export function resolveSafeSpawn(world: WorldDefinition, spawnId?: string): SpawnPoint {
  const candidate =
    (spawnId && world.spawns[spawnId]) || world.spawns[world.defaultSpawnId];

  if (!candidate) {
    throw new Error(`No valid spawn found for world "${world.id}"`);
  }

  const resolved = resolveCharacterCollision(
    candidate.x,
    candidate.z,
    PLAYER_RADIUS,
    world.colliders,
    world.bounds
  );

  return {
    id: candidate.id,
    x: resolved.x,
    y: candidate.y,
    z: resolved.z,
    yaw: candidate.yaw,
  };
}
