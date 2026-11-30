// ==============================================================================
// THE REALM — Environment 02: The Obsidian Sanctum (Destination Prototype)
// Distinct inner chamber featuring Blueprint Blue & Solar Gold accents,
// tri-ring Astrolabe Relic, Resonance Terminal, and Return Portal.
// ==============================================================================

'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { EnvironmentSceneProps } from './GateCourtyardEnvironment';
import {
  ArchitecturalStructures,
  InstancedEmbers,
  WaystoneTerminalNode,
  WorldAtmosphereAndLighting,
  WorldFloorAndBounds,
} from '../world/SharedWorldPrimitives';
import { PortalStructure } from '../world/PortalStructure';

function AstrolabeVaultRelic({ isReducedMotion }: { isReducedMotion: boolean }) {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, rawDelta) => {
    if (isReducedMotion) return;
    const dt = Math.min(rawDelta, 0.05);
    if (ring1Ref.current) {
      ring1Ref.current.rotation.y += dt * 0.42;
      ring1Ref.current.rotation.x += dt * 0.14;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= dt * 0.55;
      ring2Ref.current.rotation.y += dt * 0.22;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x -= dt * 0.38;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.8;
    }
  });

  return (
    <group position={[0, 1.05, -2.0]} name="SanctumAstrolabeRelic">
      {/* Four Corner Support Pylons framing the Astrolabe */}
      {[
        [-1.4, -1.4],
        [1.4, -1.4],
        [-1.4, 1.4],
        [1.4, 1.4],
      ].map(([px, pz], idx) => (
        <mesh key={idx} position={[px, 2.3, pz]} castShadow>
          <boxGeometry args={[0.22, 4.6, 0.22]} />
          <meshStandardMaterial color="#252b3b" roughness={0.42} metalness={0.45} />
        </mesh>
      ))}

      {/* Suspended Multi-Axis Gyro Astrolabe */}
      <group position={[0, 3.1, 0]}>
        <mesh ref={ring1Ref}>
          <torusGeometry args={[1.45, 0.045, 8, 40]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={1.5}
            roughness={0.22}
          />
        </mesh>
        <mesh ref={ring2Ref}>
          <torusGeometry args={[1.08, 0.035, 8, 36]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={1.35}
            roughness={0.22}
          />
        </mesh>
        <mesh ref={ring3Ref}>
          <torusGeometry args={[0.72, 0.025, 8, 28]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={1.8}
            roughness={0.2}
          />
        </mesh>
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.35, 0]} />
          <meshStandardMaterial
            color="#e0f2fe"
            emissive="#38bdf8"
            emissiveIntensity={2.4}
            roughness={0.15}
          />
        </mesh>
      </group>
    </group>
  );
}

export function SanctumAntechamberEnvironment({
  world,
  tier,
  isReducedMotion,
  activeInteractableId,
  isTransitioning,
}: EnvironmentSceneProps) {
  const emberCount = world.atmosphere.emberCountByTier[tier === 'tier-0' ? 'tier-1' : tier];
  const terminal = world.interactables.find((i) => i.id === 'sanctum-resonance-node');

  return (
    <group name="World-SanctumAntechamber">
      <WorldAtmosphereAndLighting atmosphere={world.atmosphere} tier={tier} />

      {/* Sanctum Cool Cyan Central Key Light + Subtle Gold Rim */}
      <pointLight
        position={[0, 5.2, -2]}
        color="#38bdf8"
        intensity={tier === 'tier-1' ? 18 : 26}
        distance={24}
        decay={1.6}
      />
      <pointLight position={[0, 2.8, 9]} color="#f59e0b" intensity={7} distance={14} decay={1.8} />

      <WorldFloorAndBounds
        bounds={world.bounds}
        tier={tier}
        gridPrimary="#243247"
        gridSecondary="#111824"
        wallAccentColor="#38bdf8"
      />

      {/* Sanctum Chamber Inlaid Floor Conduits */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <ringGeometry args={[3.4, 3.52, 48]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.4} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, -2]}>
        <ringGeometry args={[6.4, 6.5, 48]} />
        <meshBasicMaterial color="#f59e0b" transparent opacity={0.28} />
      </mesh>

      <ArchitecturalStructures structures={world.structures} tier={tier} accentColor="#38bdf8" />
      <AstrolabeVaultRelic isReducedMotion={isReducedMotion} />

      {terminal && (
        <WaystoneTerminalNode
          interactable={terminal}
          isActiveProximity={activeInteractableId === terminal.id}
          isReducedMotion={isReducedMotion}
          accentColor="#38bdf8"
        />
      )}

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
        spread={32}
        color="#60a5fa"
        isReducedMotion={isReducedMotion}
      />
    </group>
  );
}

export default SanctumAntechamberEnvironment;
