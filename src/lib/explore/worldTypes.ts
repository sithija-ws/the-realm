// ==============================================================================
// THE REALM — World Engine Domain Types
// Reusable contracts for multi-environment exploration, portals & interactions.
// ==============================================================================

import type { ArenaBlockSpec, ArenaBounds, ColliderBox } from './arenaLayout';

export type WorldId = 'gate-courtyard' | 'sanctum-antechamber';

export interface SpawnPoint {
  id: string;
  x: number;
  y: number;
  z: number;
  /** Facing angle in radians (0 faces -Z) */
  yaw: number;
}

export type InteractableKind = 'portal' | 'discovery' | 'terminal' | 'landmark';

export interface PortalConfig {
  id: string;
  label: string;
  subtitle?: string;
  x: number;
  y: number;
  z: number;
  rotationY: number;
  interactionRadius: number;
  targetWorldId: WorldId;
  targetSpawnId: string;
  accentColor?: string;
  isEnabled?: boolean;
}

export interface WorldInteractable {
  id: string;
  kind: InteractableKind;
  title: string;
  actionLabel: string;
  x: number;
  y: number;
  z: number;
  rotationY?: number;
  radius: number;
  priority?: number;
  portalConfig?: PortalConfig;
  discoveryId?: string;
  inspectionNote?: string;
}

export interface WorldAtmosphereConfig {
  backgroundColor: string;
  fogColor: string;
  fogDensity: number;
  hemisphereSky: string;
  hemisphereGround: string;
  hemisphereIntensity: number;
  keyLightColor: string;
  keyLightIntensity: number;
  accentLightColor: string;
  emberCountByTier: {
    'tier-1': number;
    'tier-2': number;
    'tier-3': number;
  };
}

export interface WorldDefinition {
  id: WorldId;
  name: string;
  sectorCode: string;
  subtitle: string;
  bounds: ArenaBounds;
  defaultSpawnId: string;
  spawns: Record<string, SpawnPoint>;
  structures: ArenaBlockSpec[];
  colliders: ColliderBox[];
  portals: PortalConfig[];
  interactables: WorldInteractable[];
  atmosphere: WorldAtmosphereConfig;
}
