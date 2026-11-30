// ==============================================================================
// THE REALM — Environmental 3D Discovery Artifacts
// Reusable, distinct architectural relics (stele, plinth, prism, beacon, crest)
// synchronized with the Discovery Content System and proximity interaction state.
// ==============================================================================

'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getDiscoveryById } from '@/lib/explore/discoverySystem';
import type { WorldInteractable } from '@/lib/explore/worldTypes';
import type { DiscoveryArtifactStyle } from '@/types/discovery';
import type { PerformanceTier } from '@/types/store';

interface DiscoveryArtifactProps {
  id: string;
  x: number;
  y: number;
  z: number;
  rotationY?: number;
  style: DiscoveryArtifactStyle;
  accentColor?: string;
  isActiveProximity: boolean;
  isVisited?: boolean;
  tier: PerformanceTier;
  isReducedMotion: boolean;
}

export function DiscoveryArtifact({
  id,
  x,
  y,
  z,
  rotationY = 0,
  style,
  accentColor = '#ff5c00',
  isActiveProximity,
  isVisited = false,
  tier,
  isReducedMotion,
}: DiscoveryArtifactProps) {
  const floatRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const emissiveMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const castShadow = tier !== 'tier-1';
  const enableBeaconLight = tier !== 'tier-1' && isActiveProximity;

  const sharedMats = useMemo(
    () => ({
      obsidianDark: new THREE.MeshStandardMaterial({
        color: '#1b1d28',
        roughness: 0.52,
        metalness: 0.32,
      }),
      obsidianTrim: new THREE.MeshStandardMaterial({
        color: '#282b3a',
        roughness: 0.42,
        metalness: 0.4,
      }),
    }),
    []
  );

  const baseY = style === 'architectural-plinth' ? 1.48 : style === 'suspended-prism' ? 1.55 : 1.75;

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);

    if (!isReducedMotion) {
      const rotSpeed = isActiveProximity ? 1.6 : 0.55;
      if (floatRef.current) {
        floatRef.current.rotation.y += dt * rotSpeed;
        floatRef.current.position.y =
          baseY + Math.sin(state.clock.elapsedTime * 2.1 + x) * 0.06;
      }
      if (ringRef.current) {
        ringRef.current.rotation.z -= dt * rotSpeed * 0.8;
      }
    }

    if (emissiveMatRef.current) {
      const targetIntensity = isActiveProximity ? 2.5 : isVisited ? 0.95 : 1.45;
      emissiveMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        emissiveMatRef.current.emissiveIntensity,
        targetIntensity,
        10,
        dt
      );
    }
  });

  const emissiveMatProps = {
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 1.45,
    roughness: 0.2,
    metalness: 0.3,
  };

  return (
    <group
      name={`Artifact-${id}`}
      position={[x, y, z]}
      rotation={[0, rotationY, 0]}
    >
      {/* Subtle Grounded Contact Ring Indicator */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <ringGeometry args={[0.85, 0.92, 32]} />
        <meshBasicMaterial
          color={accentColor}
          transparent
          opacity={isActiveProximity ? 0.65 : isVisited ? 0.16 : 0.28}
        />
      </mesh>

      {style === 'monolith-stele' && (
        <group>
          {/* Stepped Base */}
          <mesh position={[0, 0.12, 0]} material={sharedMats.obsidianTrim} receiveShadow={castShadow}>
            <boxGeometry args={[1.15, 0.24, 1.15]} />
          </mesh>
          {/* Inscribed Standing Monolith Slab */}
          <mesh
            position={[0, 1.25, 0]}
            castShadow={castShadow}
            receiveShadow={castShadow}
            material={sharedMats.obsidianDark}
          >
            <boxGeometry args={[0.72, 2.15, 0.36]} />
          </mesh>
          {/* Central Conduit Seam */}
          <mesh position={[0, 1.25, 0.19]}>
            <boxGeometry args={[0.045, 1.75, 0.02]} />
            <meshStandardMaterial ref={emissiveMatRef} {...emissiveMatProps} />
          </mesh>
          {/* Hovering Capstone Orbit Ring */}
          <mesh ref={ringRef} position={[0, 2.55, 0]} rotation={[Math.PI / 2.4, 0, 0]}>
            <torusGeometry args={[0.36, 0.025, 8, 28]} />
            <meshStandardMaterial {...emissiveMatProps} />
          </mesh>
        </group>
      )}

      {style === 'architectural-plinth' && (
        <group>
          {/* Solid Pedestal */}
          <mesh
            position={[0, 0.48, 0]}
            castShadow={castShadow}
            receiveShadow={castShadow}
            material={sharedMats.obsidianDark}
          >
            <boxGeometry args={[0.92, 0.96, 0.92]} />
          </mesh>
          {/* Angled Engraved Lectern Slate */}
          <mesh
            position={[0, 1.02, 0]}
            rotation={[0.32, 0, 0]}
            castShadow={castShadow}
            material={sharedMats.obsidianTrim}
          >
            <boxGeometry args={[0.82, 0.1, 0.72]} />
          </mesh>
          {/* Fine Accent Trim Bar */}
          <mesh position={[0, 1.09, 0.04]} rotation={[0.32, 0, 0]}>
            <boxGeometry args={[0.64, 0.025, 0.05]} />
            <meshStandardMaterial ref={emissiveMatRef} {...emissiveMatProps} />
          </mesh>
          {/* Anchored Memory Crystal */}
          <mesh ref={floatRef} position={[0, baseY, 0]}>
            <octahedronGeometry args={[0.18, 0]} />
            <meshStandardMaterial {...emissiveMatProps} />
          </mesh>
        </group>
      )}

      {style === 'suspended-prism' && (
        <group>
          {/* Low Foundation Base */}
          <mesh position={[0, 0.18, 0]} material={sharedMats.obsidianDark} receiveShadow={castShadow}>
            <boxGeometry args={[1.0, 0.36, 1.0]} />
          </mesh>
          {/* Framing Side Brackets */}
          <mesh position={[-0.42, 1.15, 0]} castShadow={castShadow} material={sharedMats.obsidianTrim}>
            <boxGeometry args={[0.1, 1.75, 0.18]} />
          </mesh>
          <mesh position={[0.42, 1.15, 0]} castShadow={castShadow} material={sharedMats.obsidianTrim}>
            <boxGeometry args={[0.1, 1.75, 0.18]} />
          </mesh>
          {/* Suspended Elongated Prism */}
          <mesh ref={floatRef} position={[0, baseY, 0]} scale={[0.85, 1.45, 0.85]}>
            <octahedronGeometry args={[0.24, 0]} />
            <meshStandardMaterial ref={emissiveMatRef} {...emissiveMatProps} />
          </mesh>
          {/* Thin Outer Ring */}
          <mesh ref={ringRef} position={[0, baseY, 0]}>
            <torusGeometry args={[0.46, 0.02, 8, 32]} />
            <meshStandardMaterial {...emissiveMatProps} />
          </mesh>
        </group>
      )}

      {style === 'conduit-beacon' && (
        <group>
          {/* Lower Segmented Shaft */}
          <mesh
            position={[0, 0.55, 0]}
            castShadow={castShadow}
            receiveShadow={castShadow}
            material={sharedMats.obsidianDark}
          >
            <boxGeometry args={[0.68, 1.1, 0.68]} />
          </mesh>
          {/* Glowing Conduit Gap */}
          <mesh position={[0, 1.24, 0]}>
            <cylinderGeometry args={[0.18, 0.18, 0.28, 16]} />
            <meshStandardMaterial ref={emissiveMatRef} {...emissiveMatProps} />
          </mesh>
          {/* Upper Floating Monolith Cap */}
          <mesh ref={floatRef} position={[0, baseY, 0]} castShadow={castShadow} material={sharedMats.obsidianTrim}>
            <boxGeometry args={[0.52, 0.62, 0.52]} />
          </mesh>
          <mesh ref={ringRef} position={[0, 1.24, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.52, 0.025, 8, 32]} />
            <meshStandardMaterial {...emissiveMatProps} />
          </mesh>
        </group>
      )}

      {style === 'horizon-crest' && (
        <group>
          {/* Stepped Altar Base */}
          <mesh position={[0, 0.2, 0]} material={sharedMats.obsidianDark} receiveShadow={castShadow}>
            <boxGeometry args={[1.3, 0.4, 1.1]} />
          </mesh>
          {/* Cantilevered Twin Prongs */}
          <mesh
            position={[-0.44, 1.28, 0]}
            rotation={[0, 0, -0.1]}
            castShadow={castShadow}
            material={sharedMats.obsidianTrim}
          >
            <boxGeometry args={[0.2, 1.95, 0.34]} />
          </mesh>
          <mesh
            position={[0.44, 1.28, 0]}
            rotation={[0, 0, 0.1]}
            castShadow={castShadow}
            material={sharedMats.obsidianTrim}
          >
            <boxGeometry args={[0.2, 1.95, 0.34]} />
          </mesh>
          {/* Hovering Horizon Core */}
          <mesh ref={floatRef} position={[0, baseY, 0]}>
            <octahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial ref={emissiveMatRef} {...emissiveMatProps} />
          </mesh>
        </group>
      )}

      {/* Proximity-Only Subtle Illumination Point Light */}
      {enableBeaconLight && (
        <pointLight position={[0, 2.0, 0.4]} color={accentColor} intensity={8} distance={7} decay={2} />
      )}
    </group>
  );
}

/**
 * Renders all discovery artifacts defined in a world's interactables list.
 */
export function WorldDiscoveryArtifacts({
  interactables,
  activeInteractableId,
  visitedDiscoveryIds,
  tier,
  isReducedMotion,
}: {
  interactables: WorldInteractable[];
  activeInteractableId: string | null;
  visitedDiscoveryIds: ReadonlySet<string>;
  tier: PerformanceTier;
  isReducedMotion: boolean;
}) {
  return (
    <group name="WorldDiscoveryArtifacts">
      {interactables
        .filter((item) => item.kind === 'discovery')
        .map((item) => {
          const entry = getDiscoveryById(item.discoveryId);
          return (
            <DiscoveryArtifact
              key={item.id}
              id={item.id}
              x={item.x}
              y={item.y}
              z={item.z}
              rotationY={item.rotationY}
              style={entry?.artifactStyle ?? 'monolith-stele'}
              accentColor={entry?.accentColor ?? '#f59e0b'}
              isActiveProximity={activeInteractableId === item.id}
              isVisited={Boolean(entry && visitedDiscoveryIds.has(entry.id))}
              tier={tier}
              isReducedMotion={isReducedMotion}
            />
          );
        })}
    </group>
  );
}
