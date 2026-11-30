// ==============================================================================
// THE REALM — Reusable World Engine 3D Primitives
// Shared lighting, atmosphere, bounds walls, architectural structures & embers.
// Uses memoized materials to keep draw overhead and shader compilation low.
// ==============================================================================

'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ArenaBlockSpec, ArenaBounds } from '@/lib/explore/arenaLayout';
import type { WorldAtmosphereConfig, WorldInteractable } from '@/lib/explore/worldTypes';
import type { PerformanceTier } from '@/types/store';

interface EmberSeed {
  x: number;
  y: number;
  z: number;
  speed: number;
  phase: number;
  scale: number;
}

export function InstancedEmbers({
  count,
  spread = 48,
  color = '#ff7a1a',
  isReducedMotion,
}: {
  count: number;
  spread?: number;
  color?: string;
  isReducedMotion: boolean;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const seeds = useMemo<EmberSeed[]>(() => {
    const arr: EmberSeed[] = [];
    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);

      arr.push({
        x: (r1 - 0.5) * spread,
        y: 0.4 + r2 * 9.0,
        z: (r3 - 0.5) * spread,
        speed: 0.22 + (i % 5) * 0.08,
        phase: r1 * Math.PI * 2,
        scale: 0.024 + (i % 3) * 0.012,
      });
    }
    return arr;
  }, [count, spread]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = isReducedMotion ? 0 : state.clock.elapsedTime;

    for (let i = 0; i < seeds.length; i++) {
      const seed = seeds[i];
      const yOffset = ((seed.y + t * seed.speed) % 9.5) + 0.3;
      const driftX = Math.sin(t * 0.55 + seed.phase) * 0.25;
      const driftZ = Math.cos(t * 0.48 + seed.phase) * 0.25;

      dummy.position.set(seed.x + driftX, yOffset, seed.z + driftZ);
      dummy.scale.setScalar(seed.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  if (count <= 0) return null;

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} frustumCulled={false}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color={color} transparent opacity={0.62} />
    </instancedMesh>
  );
}

export function WorldAtmosphereAndLighting({
  atmosphere,
  tier,
}: {
  atmosphere: WorldAtmosphereConfig;
  tier: PerformanceTier;
}) {
  const enableShadows = tier === 'tier-2' || tier === 'tier-3';

  return (
    <>
      <color attach="background" args={[atmosphere.backgroundColor]} />
      <fogExp2 attach="fog" args={[atmosphere.fogColor, atmosphere.fogDensity]} />

      <hemisphereLight
        args={[atmosphere.hemisphereSky, atmosphere.hemisphereGround, atmosphere.hemisphereIntensity]}
      />
      <ambientLight intensity={0.28} color="#475569" />

      <directionalLight
        position={[18, 28, 20]}
        intensity={atmosphere.keyLightIntensity}
        color={atmosphere.keyLightColor}
        castShadow={enableShadows}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={85}
        shadow-camera-left={-32}
        shadow-camera-right={32}
        shadow-camera-top={32}
        shadow-camera-bottom={-32}
        shadow-bias={-0.0005}
      />

      {/* Cool NW rim directional light keeps shadowed obsidian silhouettes distinct */}
      <directionalLight position={[-18, 12, -20]} intensity={0.75} color="#94a3b8" />
    </>
  );
}

export function WorldFloorAndBounds({
  bounds,
  tier,
  gridPrimary = '#2d303f',
  gridSecondary = '#181a24',
  wallAccentColor = '#d97706',
}: {
  bounds: ArenaBounds;
  tier: PerformanceTier;
  gridPrimary?: string;
  gridSecondary?: string;
  wallAccentColor?: string;
}) {
  const enableShadows = tier === 'tier-2' || tier === 'tier-3';
  const width = bounds.maxX - bounds.minX;
  const depth = bounds.maxZ - bounds.minZ;
  const centerX = (bounds.minX + bounds.maxX) / 2;
  const centerZ = (bounds.minZ + bounds.maxZ) / 2;
  const maxDim = Math.max(width, depth);
  const wallThickness = 1.1;
  const wallHeight = 3.8;

  const wallMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#15161f',
        roughness: 0.68,
        metalness: 0.28,
      }),
    []
  );

  return (
    <group name="WorldFloorAndBounds">
      {/* Ground Surface */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[centerX, 0, centerZ]}
        receiveShadow={enableShadows}
      >
        <planeGeometry args={[width + 6, depth + 6]} />
        <meshStandardMaterial color="#0e0f15" roughness={0.85} metalness={0.18} />
      </mesh>

      {/* Architectural Grid */}
      <gridHelper
        args={[maxDim, Math.round(maxDim / 2), gridPrimary, gridSecondary]}
        position={[centerX, 0.012, centerZ]}
      />

      {/* Perimeter Retaining Walls */}
      <mesh
        position={[centerX, wallHeight / 2, bounds.minZ - wallThickness / 2]}
        material={wallMat}
        receiveShadow={enableShadows}
      >
        <boxGeometry args={[width + 3, wallHeight, wallThickness]} />
      </mesh>
      <mesh
        position={[centerX, wallHeight / 2, bounds.maxZ + wallThickness / 2]}
        material={wallMat}
        receiveShadow={enableShadows}
      >
        <boxGeometry args={[width + 3, wallHeight, wallThickness]} />
      </mesh>
      <mesh
        position={[bounds.minX - wallThickness / 2, wallHeight / 2, centerZ]}
        material={wallMat}
        receiveShadow={enableShadows}
      >
        <boxGeometry args={[wallThickness, wallHeight, depth + 3]} />
      </mesh>
      <mesh
        position={[bounds.maxX + wallThickness / 2, wallHeight / 2, centerZ]}
        material={wallMat}
        receiveShadow={enableShadows}
      >
        <boxGeometry args={[wallThickness, wallHeight, depth + 3]} />
      </mesh>

      {/* Restrained Perimeter Horizon Seam Strips */}
      <mesh position={[centerX, 0.16, bounds.minZ + 0.02]}>
        <boxGeometry args={[width, 0.045, 0.04]} />
        <meshBasicMaterial color={wallAccentColor} transparent opacity={0.35} />
      </mesh>
      <mesh position={[centerX, 0.16, bounds.maxZ - 0.02]}>
        <boxGeometry args={[width, 0.045, 0.04]} />
        <meshBasicMaterial color={wallAccentColor} transparent opacity={0.35} />
      </mesh>
      <mesh position={[bounds.minX + 0.02, 0.16, centerZ]}>
        <boxGeometry args={[0.04, 0.045, depth]} />
        <meshBasicMaterial color={wallAccentColor} transparent opacity={0.3} />
      </mesh>
      <mesh position={[bounds.maxX - 0.02, 0.16, centerZ]}>
        <boxGeometry args={[0.04, 0.045, depth]} />
        <meshBasicMaterial color={wallAccentColor} transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

export function ArchitecturalStructures({
  structures,
  tier,
  accentColor = '#ff5c00',
}: {
  structures: ArenaBlockSpec[];
  tier: PerformanceTier;
  accentColor?: string;
}) {
  const enableShadows = tier === 'tier-2' || tier === 'tier-3';

  const materials = useMemo(
    () => ({
      landmark: new THREE.MeshStandardMaterial({ color: '#242634', roughness: 0.48, metalness: 0.34 }),
      pillar: new THREE.MeshStandardMaterial({ color: '#1f212d', roughness: 0.5, metalness: 0.3 }),
      wall: new THREE.MeshStandardMaterial({ color: '#191b25', roughness: 0.64, metalness: 0.28 }),
      trim: new THREE.MeshStandardMaterial({
        color: '#f59e0b',
        emissive: accentColor,
        emissiveIntensity: 0.85,
        roughness: 0.3,
      }),
    }),
    [accentColor]
  );

  return (
    <group name="ArchitecturalStructures">
      {structures.map((block) => (
        <group key={block.id} position={[block.x, block.y, block.z]}>
          <mesh
            position={[0, block.height / 2, 0]}
            castShadow={enableShadows}
            receiveShadow={enableShadows}
            material={
              block.kind === 'landmark'
                ? materials.landmark
                : block.kind === 'pillar'
                ? materials.pillar
                : materials.wall
            }
          >
            <boxGeometry args={[block.width, block.height, block.depth]} />
          </mesh>

          {block.amberAccent && (
            <mesh position={[0, Math.min(block.height - 0.18, 0.88), 0]} material={materials.trim}>
              <boxGeometry args={[block.width + 0.03, 0.045, block.depth + 0.03]} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

/**
 * Interactive architectural Waystone pedestal demonstrating non-portal interactions.
 */
export function WaystoneTerminalNode({
  interactable,
  isActiveProximity,
  isReducedMotion,
  accentColor = '#f59e0b',
}: {
  interactable: WorldInteractable;
  isActiveProximity: boolean;
  isReducedMotion: boolean;
  accentColor?: string;
}) {
  const crystalRef = useRef<THREE.Mesh>(null);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    if (crystalRef.current && !isReducedMotion) {
      crystalRef.current.rotation.y += dt * (isActiveProximity ? 1.8 : 0.7);
      crystalRef.current.position.y = 1.65 + Math.sin(state.clock.elapsedTime * 2.2) * 0.07;
    }
  });

  return (
    <group position={[interactable.x, interactable.y, interactable.z]} name={`Waystone-${interactable.id}`}>
      {/* Base Plinth */}
      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.78, 1.1, 0.78]} />
        <meshStandardMaterial color="#1f212c" roughness={0.45} metalness={0.38} />
      </mesh>
      <mesh position={[0, 1.11, 0]}>
        <boxGeometry args={[0.62, 0.04, 0.62]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={isActiveProximity ? 2.2 : 1.0}
        />
      </mesh>
      {/* Floating Beacon Relic */}
      <mesh ref={crystalRef} position={[0, 1.65, 0]}>
        <octahedronGeometry args={[0.24, 0]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={isActiveProximity ? 2.5 : 1.4}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}
