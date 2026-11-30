// ==============================================================================
// THE REALM — Phase 2 Test Arena 3D Environment
// Brutalist Obsidian & Forge Amber architectural courtyard with central landmark.
// Mesh dimensions derive directly from ARENA_STRUCTURES for 1:1 collision parity.
// ==============================================================================

'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ARENA_SIZE, ARENA_STRUCTURES } from '@/lib/explore/arenaLayout';
import type { PerformanceTier } from '@/types/store';

interface TestArenaWorldProps {
  tier: PerformanceTier;
  isReducedMotion: boolean;
}

interface EmberSeed {
  x: number;
  y: number;
  z: number;
  speed: number;
  phase: number;
  scale: number;
}

function InstancedEmbers({
  count,
  isReducedMotion,
}: {
  count: number;
  isReducedMotion: boolean;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const seeds = useMemo<EmberSeed[]>(() => {
    const arr: EmberSeed[] = [];
    // Deterministic pseudo-random distribution for consistent SSR/client layout
    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);

      arr.push({
        x: (r1 - 0.5) * 38,
        y: 0.4 + r2 * 8.5,
        z: (r3 - 0.5) * 38,
        speed: 0.25 + (i % 5) * 0.08,
        phase: r1 * Math.PI * 2,
        scale: 0.025 + (i % 3) * 0.012,
      });
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = isReducedMotion ? 0 : state.clock.elapsedTime;

    for (let i = 0; i < seeds.length; i++) {
      const seed = seeds[i];
      const yOffset = ((seed.y + t * seed.speed) % 9.0) + 0.3;
      const driftX = Math.sin(t * 0.6 + seed.phase) * 0.25;
      const driftZ = Math.cos(t * 0.5 + seed.phase) * 0.25;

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
      <meshBasicMaterial color="#ff7a1a" transparent opacity={0.65} />
    </instancedMesh>
  );
}

function CentralForgeLandmark({ isReducedMotion }: { isReducedMotion: boolean }) {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, rawDelta) => {
    if (isReducedMotion) return;
    const dt = Math.min(rawDelta, 0.05);
    if (outerRingRef.current) {
      outerRingRef.current.rotation.y += dt * 0.45;
      outerRingRef.current.rotation.x += dt * 0.18;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.65;
    }
  });

  return (
    <group position={[0, 1.2, -4]} name="CentralForgeLandmark">
      {/* Left & Right Cantilevered Obsidian Monolith Blades */}
      <mesh position={[-1.3, 3.4, 0]} rotation={[0, 0, -0.05]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 6.8, 1.55]} />
        <meshStandardMaterial color="#1f212c" roughness={0.48} metalness={0.34} />
      </mesh>
      <mesh position={[1.3, 3.4, 0]} rotation={[0, 0, 0.05]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 6.8, 1.55]} />
        <meshStandardMaterial color="#1f212c" roughness={0.48} metalness={0.34} />
      </mesh>

      {/* Inner Forge Amber Conduit Veins */}
      <mesh position={[-0.82, 3.3, 0]} rotation={[0, 0, -0.05]}>
        <boxGeometry args={[0.045, 5.4, 0.14]} />
        <meshStandardMaterial
          color="#ff5c00"
          emissive="#ff5c00"
          emissiveIntensity={1.85}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0.82, 3.3, 0]} rotation={[0, 0, 0.05]}>
        <boxGeometry args={[0.045, 5.4, 0.14]} />
        <meshStandardMaterial
          color="#ff5c00"
          emissive="#ff5c00"
          emissiveIntensity={1.85}
          roughness={0.2}
        />
      </mesh>

      {/* Upper Arch Lintel Beam */}
      <mesh position={[0, 6.75, 0]} castShadow>
        <boxGeometry args={[3.75, 0.68, 1.75]} />
        <meshStandardMaterial color="#252734" roughness={0.42} metalness={0.38} />
      </mesh>

      {/* Suspended Forge Core Gyro & Amber Relic (Framed in Spawn Sightline) */}
      <group position={[0, 3.4, 0]}>
        <mesh ref={outerRingRef}>
          <torusGeometry args={[0.92, 0.05, 8, 32]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#ff5c00"
            emissiveIntensity={1.45}
            roughness={0.25}
            metalness={0.5}
          />
        </mesh>
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.38, 0]} />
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

export function TestArenaWorld({ tier, isReducedMotion }: TestArenaWorldProps) {
  const enableShadows = tier === 'tier-2' || tier === 'tier-3';
  const emberCount = tier === 'tier-3' ? 140 : tier === 'tier-2' ? 90 : 40;
  const halfSize = ARENA_SIZE / 2;

  return (
    <group name="ObsidianTestArena">
      {/* Background & Atmospheric Fog */}
      <color attach="background" args={['#070709']} />
      <fogExp2 attach="fog" args={['#070709', 0.019]} />

      {/* Atmospheric Lighting Rig (Chiaroscuro Key + Cool Rim + Restrained Ambient) */}
      <hemisphereLight args={['#64748b', '#121016', 1.05]} />
      <ambientLight intensity={0.28} color="#475569" />
      <directionalLight
        position={[16, 26, 18]}
        intensity={1.55}
        color="#e2e8f0"
        castShadow={enableShadows}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={70}
        shadow-camera-left={-25}
        shadow-camera-right={25}
        shadow-camera-top={25}
        shadow-camera-bottom={-25}
        shadow-bias={-0.0005}
      />
      {/* Cool Slate Rim Light from opposite NW quadrant so shadow faces keep crisp silhouettes */}
      <directionalLight position={[-16, 12, -18]} intensity={0.75} color="#94a3b8" />

      {/* Restrained Forge Amber Key Light at Central Obelisk */}
      <pointLight
        position={[0, 4.8, -4]}
        color="#ff5c00"
        intensity={tier === 'tier-1' ? 20 : 28}
        distance={26}
        decay={1.6}
      />
      <pointLight
        position={[0, 2.5, 12]}
        color="#f59e0b"
        intensity={8}
        distance={16}
        decay={1.8}
      />

      {/* Main Playable Basalt Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow={enableShadows}>
        <planeGeometry args={[ARENA_SIZE + 4, ARENA_SIZE + 4]} />
        <meshStandardMaterial color="#0e0f15" roughness={0.84} metalness={0.18} />
      </mesh>

      {/* Architectural Stone Tile Grid Lines */}
      <gridHelper args={[ARENA_SIZE, 22, '#2d303f', '#191a24']} position={[0, 0.012, 0]} />

      {/* Recessed Central Causeway Guides */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-2.35, 0.015, 5.5]}>
        <planeGeometry args={[0.07, 17.5]} />
        <meshBasicMaterial color="#ff5c00" transparent opacity={0.45} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[2.35, 0.015, 5.5]}>
        <planeGeometry args={[0.07, 17.5]} />
        <meshBasicMaterial color="#ff5c00" transparent opacity={0.45} />
      </mesh>

      {/* Outer Enclosed Perimeter Retaining Walls (North, South, West, East) */}
      <group name="PerimeterWalls">
        {/* North Wall */}
        <mesh position={[0, 1.8, -halfSize - 0.5]} receiveShadow={enableShadows}>
          <boxGeometry args={[ARENA_SIZE + 2, 3.6, 1.0]} />
          <meshStandardMaterial color="#15161f" roughness={0.68} metalness={0.28} />
        </mesh>
        {/* South Wall */}
        <mesh position={[0, 1.8, halfSize + 0.5]} receiveShadow={enableShadows}>
          <boxGeometry args={[ARENA_SIZE + 2, 3.6, 1.0]} />
          <meshStandardMaterial color="#15161f" roughness={0.68} metalness={0.28} />
        </mesh>
        {/* West Wall */}
        <mesh position={[-halfSize - 0.5, 1.8, 0]} receiveShadow={enableShadows}>
          <boxGeometry args={[1.0, 3.6, ARENA_SIZE + 2]} />
          <meshStandardMaterial color="#15161f" roughness={0.68} metalness={0.28} />
        </mesh>
        {/* East Wall */}
        <mesh position={[halfSize + 0.5, 1.8, 0]} receiveShadow={enableShadows}>
          <boxGeometry args={[1.0, 3.6, ARENA_SIZE + 2]} />
          <meshStandardMaterial color="#15161f" roughness={0.68} metalness={0.28} />
        </mesh>

        {/* Subtle Perimeter Seam Accent */}
        <mesh position={[0, 0.15, -halfSize + 0.02]}>
          <boxGeometry args={[ARENA_SIZE, 0.05, 0.04]} />
          <meshBasicMaterial color="#d97706" transparent opacity={0.35} />
        </mesh>
        <mesh position={[0, 0.15, halfSize - 0.02]}>
          <boxGeometry args={[ARENA_SIZE, 0.05, 0.04]} />
          <meshBasicMaterial color="#d97706" transparent opacity={0.35} />
        </mesh>
      </group>

      {/* Architectural Structures & Colliders (1:1 synced with ARENA_STRUCTURES) */}
      {ARENA_STRUCTURES.map((block) => (
        <group key={block.id} position={[block.x, block.y, block.z]}>
          <mesh
            position={[0, block.height / 2, 0]}
            castShadow={enableShadows}
            receiveShadow={enableShadows}
          >
            <boxGeometry args={[block.width, block.height, block.depth]} />
            <meshStandardMaterial
              color={
                block.kind === 'landmark'
                  ? '#242634'
                  : block.kind === 'pillar'
                  ? '#1f212d'
                  : '#1a1b26'
              }
              roughness={block.kind === 'pillar' ? 0.48 : 0.62}
              metalness={0.3}
            />
          </mesh>

          {/* Architectural base plinth & restrained amber hairline trim */}
          {block.amberAccent && (
            <mesh position={[0, Math.min(block.height - 0.15, 0.85), 0]}>
              <boxGeometry args={[block.width + 0.03, 0.045, block.depth + 0.03]} />
              <meshStandardMaterial
                color="#f59e0b"
                emissive="#ff5c00"
                emissiveIntensity={0.85}
                roughness={0.3}
              />
            </mesh>
          )}
        </group>
      ))}

      {/* Central Landmark Monument */}
      <CentralForgeLandmark isReducedMotion={isReducedMotion} />

      {/* Atmospheric Embers */}
      <InstancedEmbers count={emberCount} isReducedMotion={isReducedMotion} />
    </group>
  );
}
