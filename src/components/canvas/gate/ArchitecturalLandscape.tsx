// ==============================================================================
// THE REALM — Chapter 1: Architectural Landscape (Procedural 3D Environment)
// Obsidian ground plane, stepped brutalist foundation terraces, conduit lines,
// and distant architectural silhouettes establishing monumental scale.
// ==============================================================================

'use client';

import React, { useMemo } from 'react';
import * as THREE from 'three';
import { usePortfolioStore } from '@/stores/portfolioStore';

export function ArchitecturalLandscape() {
  const performanceTier = usePortfolioStore((s) => s.performanceTier);

  // 1. Reusable procedural materials
  const obsidianGroundMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#07070a',
        roughness: 0.92,
        metalness: 0.08,
      }),
    []
  );

  const obsidianSlabMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0c0c12',
        roughness: 0.85,
        metalness: 0.15,
      }),
    []
  );

  const amberConduitMaterial = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: '#ff5c00',
        transparent: true,
        opacity: 0.75,
        linewidth: 1,
      }),
    []
  );

  const distantMonolithMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#060608',
        roughness: 0.95,
        metalness: 0.05,
      }),
    []
  );

  // 2. Procedural floor approach conduit lines leading into the Gate
  const conduitLinesGeometry = useMemo(() => {
    const points: THREE.Vector3[] = [
      // Left approach guide
      new THREE.Vector3(-1.4, -4.88, 12),
      new THREE.Vector3(-1.4, -4.88, 1.5),
      new THREE.Vector3(-0.9, -4.88, 0.5),

      // Right approach guide
      new THREE.Vector3(1.4, -4.88, 12),
      new THREE.Vector3(1.4, -4.88, 1.5),
      new THREE.Vector3(0.9, -4.88, 0.5),

      // Centerline axis
      new THREE.Vector3(0, -4.88, 14),
      new THREE.Vector3(0, -4.88, 0.8),
    ];
    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);

  // 3. Foundation terrace slabs
  const terraces = useMemo(() => {
    return [
      { size: [16, 0.4, 18], pos: [0, -5.1, 4] },
      { size: [12, 0.35, 14], pos: [0, -4.75, 3] },
      { size: [8.5, 0.3, 10], pos: [0, -4.45, 2] },
    ];
  }, []);

  // 4. Distant framing architectural monolith silhouettes (scaled down for Tier 1)
  const distantMonoliths = useMemo(() => {
    if (performanceTier === 'tier-1') {
      // Streamlined composition for low-end mobile devices
      return [
        { size: [3.5, 22, 3.5], pos: [-12, 3, -10] },
        { size: [3.5, 22, 3.5], pos: [12, 3, -10] },
      ];
    }
    return [
      { size: [4, 24, 4], pos: [-14, 4, -12] },
      { size: [3, 18, 3], pos: [-8, 2, -16] },
      { size: [4, 24, 4], pos: [14, 4, -12] },
      { size: [3, 18, 3], pos: [8, 2, -16] },
    ];
  }, [performanceTier]);

  return (
    <group name="ArchitecturalLandscape">
      {/* A. Expansive Obsidian Ground Plane */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -5.3, 0]}
        material={obsidianGroundMaterial}
      >
        <planeGeometry args={[70, 70]} />
      </mesh>

      {/* B. Stepped Monumental Foundation Terraces */}
      {terraces.map((t, idx) => (
        <mesh
          key={`terrace-${idx}`}
          position={t.pos as [number, number, number]}
          material={obsidianSlabMaterial}
        >
          <boxGeometry args={t.size as [number, number, number]} />
        </mesh>
      ))}

      {/* C. Approach Conduit Lines on Ground Floor */}
      <lineSegments geometry={conduitLinesGeometry} material={amberConduitMaterial} />

      {/* D. Distant Architectural Silhouettes */}
      {distantMonoliths.map((m, idx) => (
        <mesh
          key={`distant-monolith-${idx}`}
          position={m.pos as [number, number, number]}
          material={distantMonolithMaterial}
        >
          <boxGeometry args={m.size as [number, number, number]} />
        </mesh>
      ))}
    </group>
  );
}
