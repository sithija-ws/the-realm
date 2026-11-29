// ==============================================================================
// THE REALM — Monolith Silhouette Geometry
// Architectural Brutalist monolith with obsidian faces and forge-amber conduit edges.
// ==============================================================================

'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/stores/portfolioStore';
import { scheduleAmbientFrame } from '@/lib/canvas/animationScheduler';

export function MonolithSilhouette() {
  const meshRef = useRef<THREE.Group>(null);
  const isReducedMotion = usePortfolioStore((s) => s.isReducedMotion);
  const performanceTier = usePortfolioStore((s) => s.performanceTier);

  // Monolith geometry: Slender, monumental proportions (width 1.2, height 3.6, depth 0.6)
  const boxGeometry = useMemo(() => new THREE.BoxGeometry(1.2, 3.6, 0.6), []);
  const edgesGeometry = useMemo(() => new THREE.EdgesGeometry(boxGeometry), [boxGeometry]);

  // Subtle breathing rotation
  useFrame((state) => {
    if (!meshRef.current) return;

    // In reduced-motion mode, guarantee a static, canonical resting posture (0, 0, 0)
    // without requesting any further frames (0 FPS idle).
    if (isReducedMotion) {
      if (
        meshRef.current.rotation.x !== 0 ||
        meshRef.current.rotation.y !== 0 ||
        meshRef.current.position.y !== 0
      ) {
        meshRef.current.rotation.set(0, 0, 0);
        meshRef.current.position.set(0, 0, 0);
      }
      return;
    }

    // When the browser tab is hidden, suspend animation calculations entirely.
    if (typeof document !== 'undefined' && document.hidden) return;

    const t = state.clock.getElapsedTime();
    // Subtle, slow breathing yaw (2.5° max) and vertical bobbing
    meshRef.current.rotation.y = Math.sin(t * 0.4) * 0.045;
    meshRef.current.rotation.x = Math.cos(t * 0.3) * 0.02;
    meshRef.current.position.y = Math.sin(t * 0.6) * 0.05;

    // Request subsequent frame under demand rendering for continuous ambient breathing
    scheduleAmbientFrame(state.invalidate, {
      isReducedMotion,
      hasActiveAnimations: true,
    });
  });

  return (
    <group ref={meshRef} position={[0, 0, 0]}>
      {/* 1. Main Obsidian Monolith Body */}
      <mesh geometry={boxGeometry} castShadow={performanceTier === 'tier-3'}>
        <meshStandardMaterial
          color="#0c0c10"
          roughness={0.88}
          metalness={0.12}
        />
      </mesh>

      {/* 2. Forge Amber Structural Edges / Conduit Filaments */}
      <lineSegments geometry={edgesGeometry}>
        <lineBasicMaterial
          color="#ff5c00"
          transparent
          opacity={0.85}
          linewidth={1}
        />
      </lineSegments>

      {/* 3. Central Aperture / Inner Core Conduit Line */}
      <mesh position={[0, 0, 0.305]}>
        <planeGeometry args={[0.04, 2.8]} />
        <meshBasicMaterial
          color="#ff5c00"
          transparent
          opacity={0.7}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
