// ==============================================================================
// THE REALM — Environment 01: The Gate Courtyard (Expanded)
// Brutalist obsidian threshold world with colonnade galleries, Forge Obelisk,
// interactive Waystone, and the Portal into The Obsidian Sanctum.
// ==============================================================================

'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { WorldDefinition } from '@/lib/explore/worldTypes';
import type { PerformanceTier } from '@/types/store';
import {
  ArchitecturalStructures,
  InstancedEmbers,
  WorldAtmosphereAndLighting,
  WorldFloorAndBounds,
} from '../world/SharedWorldPrimitives';
import { WorldDiscoveryArtifacts } from '../world/DiscoveryArtifact';
import { PortalStructure } from '../world/PortalStructure';

export interface EnvironmentSceneProps {
  world: WorldDefinition;
  tier: PerformanceTier;
  isReducedMotion: boolean;
  activeInteractableId: string | null;
  visitedDiscoveryIds: ReadonlySet<string>;
  isTransitioning: boolean;
}

function ForgeObeliskLandmark({ isReducedMotion }: { isReducedMotion: boolean }) {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, rawDelta) => {
    if (isReducedMotion) return;
    const dt = Math.min(rawDelta, 0.05);
    if (outerRingRef.current) {
      outerRingRef.current.rotation.y += dt * 0.45;
      outerRingRef.current.rotation.x += dt * 0.16;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.65;
    }
  });

  return (
    <group position={[0, 1.25, -2]} name="CentralForgeObelisk">
      {/* Split Obsidian Monolith Blades */}
      <mesh position={[-1.35, 3.6, 0]} rotation={[0, 0, -0.05]} castShadow receiveShadow>
        <boxGeometry args={[0.94, 7.2, 1.6]} />
        <meshStandardMaterial color="#1f212c" roughness={0.48} metalness={0.34} />
      </mesh>
      <mesh position={[1.35, 3.6, 0]} rotation={[0, 0, 0.05]} castShadow receiveShadow>
        <boxGeometry args={[0.94, 7.2, 1.6]} />
        <meshStandardMaterial color="#1f212c" roughness={0.48} metalness={0.34} />
      </mesh>

      {/* Inner Forge Amber Conduit Veins */}
      <mesh position={[-0.86, 3.5, 0]} rotation={[0, 0, -0.05]}>
        <boxGeometry args={[0.045, 5.8, 0.14]} />
        <meshStandardMaterial
          color="#ff5c00"
          emissive="#ff5c00"
          emissiveIntensity={1.85}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0.86, 3.5, 0]} rotation={[0, 0, 0.05]}>
        <boxGeometry args={[0.045, 5.8, 0.14]} />
        <meshStandardMaterial
          color="#ff5c00"
          emissive="#ff5c00"
          emissiveIntensity={1.85}
          roughness={0.2}
        />
      </mesh>

      {/* Upper Lintel Beam */}
      <mesh position={[0, 7.15, 0]} castShadow>
        <boxGeometry args={[3.9, 0.68, 1.8]} />
        <meshStandardMaterial color="#252734" roughness={0.42} metalness={0.38} />
      </mesh>

      {/* Suspended Forge Core */}
      <group position={[0, 3.6, 0]}>
        <mesh ref={outerRingRef}>
          <torusGeometry args={[0.96, 0.05, 8, 32]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#ff5c00"
            emissiveIntensity={1.45}
            roughness={0.25}
            metalness={0.5}
          />
        </mesh>
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.4, 0]} />
          <meshStandardMaterial
            color="#ff5c00"
            emissive="#ff5c00"
            emissiveIntensity={2.3}
            roughness={0.15}
            metalness={0.35}
          />
        </mesh>
      </group>
    </group>
  );
}

export function GateCourtyardEnvironment({
  world,
  tier,
  isReducedMotion,
  activeInteractableId,
  visitedDiscoveryIds,
  isTransitioning,
}: EnvironmentSceneProps) {
  const emberCount = world.atmosphere.emberCountByTier[tier === 'tier-0' ? 'tier-1' : tier];

  return (
    <group name="World-GateCourtyard">
      <WorldAtmosphereAndLighting atmosphere={world.atmosphere} tier={tier} />

      {/* Courtyard Forge Amber Accent Lights */}
      <pointLight
        position={[0, 5.2, -2]}
        color="#ff5c00"
        intensity={tier === 'tier-1' ? 20 : 28}
        distance={26}
        decay={1.6}
      />
      <pointLight position={[0, 2.8, 17]} color="#f59e0b" intensity={8} distance={16} decay={1.8} />

      <WorldFloorAndBounds bounds={world.bounds} tier={tier} />

      {/* Central Causeway Sightline Strips (South Arrival -> Obelisk -> Portal Terrace) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-2.6, 0.015, 10.5]}>
        <planeGeometry args={[0.075, 22]} />
        <meshBasicMaterial color="#ff5c00" transparent opacity={0.42} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[2.6, 0.015, 10.5]}>
        <planeGeometry args={[0.075, 22]} />
        <meshBasicMaterial color="#ff5c00" transparent opacity={0.42} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-2.6, 0.015, -11.2]}>
        <planeGeometry args={[0.075, 13.5]} />
        <meshBasicMaterial color="#ff5c00" transparent opacity={0.42} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[2.6, 0.015, -11.2]}>
        <planeGeometry args={[0.075, 13.5]} />
        <meshBasicMaterial color="#ff5c00" transparent opacity={0.42} />
      </mesh>

      <ArchitecturalStructures structures={world.structures} tier={tier} accentColor="#ff5c00" />
      <ForgeObeliskLandmark isReducedMotion={isReducedMotion} />

      <WorldDiscoveryArtifacts
        interactables={world.interactables}
        activeInteractableId={activeInteractableId}
        visitedDiscoveryIds={visitedDiscoveryIds}
        tier={tier}
        isReducedMotion={isReducedMotion}
      />

      {world.portals.map((portal) => (
        <PortalStructure
          key={portal.id}
          config={portal}
          isActiveProximity={activeInteractableId === portal.id}
          isTransitioning={isTransitioning}
          tier={tier}
          isReducedMotion={isReducedMotion}
        />
      ))}

      <InstancedEmbers
        count={emberCount}
        spread={50}
        color="#ff7a1a"
        isReducedMotion={isReducedMotion}
      />
    </group>
  );
}

export default GateCourtyardEnvironment;
