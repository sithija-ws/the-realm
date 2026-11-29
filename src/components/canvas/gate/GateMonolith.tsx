// ==============================================================================
// THE REALM — Chapter 1: The Gate Monolith & Portal
// Brutalist monumental structure, carved portal void, and warm amber inner glow.
// ==============================================================================

'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/stores/portfolioStore';
import { scheduleAmbientFrame } from '@/lib/canvas/animationScheduler';

export function GateMonolith() {
  const groupRef = useRef<THREE.Group>(null);
  const portalGlowRef = useRef<THREE.Mesh>(null);
  const isReducedMotion = usePortfolioStore((s) => s.isReducedMotion);
  const performanceTier = usePortfolioStore((s) => s.performanceTier);

  // 1. Procedural Geometries for Monumental Composition
  const mainTowerGeo = useMemo(() => new THREE.BoxGeometry(3.8, 11.0, 2.6), []);
  const leftPylonGeo = useMemo(() => new THREE.BoxGeometry(1.4, 8.5, 2.0), []);
  const rightPylonGeo = useMemo(() => new THREE.BoxGeometry(1.4, 8.5, 2.0), []);
  const portalThresholdGeo = useMemo(() => new THREE.BoxGeometry(2.0, 4.0, 2.7), []);
  const portalCoreGeo = useMemo(() => new THREE.PlaneGeometry(1.6, 3.6), []);

  // 2. Structural Edge Geometries for Forge-Amber Conduit Filaments
  const mainTowerEdges = useMemo(() => new THREE.EdgesGeometry(mainTowerGeo), [mainTowerGeo]);
  const leftPylonEdges = useMemo(() => new THREE.EdgesGeometry(leftPylonGeo), [leftPylonGeo]);
  const rightPylonEdges = useMemo(() => new THREE.EdgesGeometry(rightPylonGeo), [rightPylonGeo]);
  const portalEdges = useMemo(() => new THREE.EdgesGeometry(portalThresholdGeo), [portalThresholdGeo]);

  // 3. Brutalist Obsidian Material
  const obsidianMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0a0a0f',
        roughness: 0.88,
        metalness: 0.12,
      }),
    []
  );

  // 4. Forge Amber Conduit Wireframe Material
  const conduitMaterial = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: '#ff5c00',
        transparent: true,
        opacity: 0.85,
        linewidth: 1,
      }),
    []
  );

  // 5. Portal Core Emissive Material (Warm Forge Amber Interior)
  const portalMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ff5c00',
        emissive: '#ff4500',
        emissiveIntensity: 1.8,
        roughness: 0.3,
        metalness: 0.1,
        side: THREE.DoubleSide,
      }),
    []
  );

  // Subtle breathing rotation and portal pulse
  useFrame((state) => {
    if (!groupRef.current) return;

    // A. Reduced-motion: enforce static canonical resting pose with zero loops
    if (isReducedMotion) {
      if (
        groupRef.current.rotation.x !== 0 ||
        groupRef.current.rotation.y !== 0 ||
        groupRef.current.position.y !== 0
      ) {
        groupRef.current.rotation.set(0, 0, 0);
        groupRef.current.position.set(0, 0, 0);
      }
      return;
    }

    // B. Hidden tab: suspend calculations
    if (typeof document !== 'undefined' && document.hidden) return;

    const t = state.clock.getElapsedTime();

    // Subtle monumental breathing (slow, restrained: max 1.8° yaw)
    groupRef.current.rotation.y = Math.sin(t * 0.25) * 0.032;
    groupRef.current.rotation.x = Math.cos(t * 0.2) * 0.015;
    groupRef.current.position.y = Math.sin(t * 0.4) * 0.04;

    // Subtle portal core energy breathing
    if (portalGlowRef.current) {
      const pulse = 1.6 + Math.sin(t * 1.2) * 0.25;
      (portalGlowRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = pulse;
    }

    // Request next frame under demand rendering
    scheduleAmbientFrame(state.invalidate, {
      isReducedMotion,
      hasActiveAnimations: true,
    });
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} name="GateMonolith">
      {/* 1. Central Monumental Obsidian Tower */}
      <mesh
        geometry={mainTowerGeo}
        material={obsidianMaterial}
        position={[0, 1.2, 0]}
        castShadow={performanceTier === 'tier-3'}
      />
      <lineSegments geometry={mainTowerEdges} material={conduitMaterial} position={[0, 1.2, 0]} />

      {/* 2. Flanking Left Pylon Buttress */}
      <mesh
        geometry={leftPylonGeo}
        material={obsidianMaterial}
        position={[-2.8, -0.05, -0.3]}
        castShadow={performanceTier === 'tier-3'}
      />
      <lineSegments geometry={leftPylonEdges} material={conduitMaterial} position={[-2.8, -0.05, -0.3]} />

      {/* 3. Flanking Right Pylon Buttress */}
      <mesh
        geometry={rightPylonGeo}
        material={obsidianMaterial}
        position={[2.8, -0.05, -0.3]}
        castShadow={performanceTier === 'tier-3'}
      />
      <lineSegments geometry={rightPylonEdges} material={conduitMaterial} position={[2.8, -0.05, -0.3]} />

      {/* 4. Carved Portal Archway Opening */}
      <group position={[0, -2.3, 0]}>
        {/* Portal Portal Threshold Outline Frame */}
        <lineSegments geometry={portalEdges} material={conduitMaterial} />

        {/* Portal Core Emissive Glowing Plane */}
        <mesh
          ref={portalGlowRef}
          geometry={portalCoreGeo}
          material={portalMaterial}
          position={[0, 0, 0.05]}
        />

        {/* Warm Amber Point Light nestled in the Gate Opening (Tier 2 and Tier 3) */}
        {performanceTier !== 'tier-1' && (
          <pointLight
            color="#ff5c00"
            intensity={2.2}
            distance={8.0}
            decay={2}
            position={[0, 0, 0.4]}
          />
        )}
      </group>
    </group>
  );
}
