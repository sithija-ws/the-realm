// ==============================================================================
// THE REALM — Reusable 3D Physical Portal Gate Architecture
// Brutalist obsidian gateway framing a restrained Forge Amber/Gold event horizon.
// ==============================================================================

'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { PortalConfig } from '@/lib/explore/worldTypes';
import type { PerformanceTier } from '@/types/store';

interface PortalStructureProps {
  config: PortalConfig;
  isActiveProximity: boolean;
  isTransitioning: boolean;
  tier: PerformanceTier;
  isReducedMotion: boolean;
}

export function PortalStructure({
  config,
  isActiveProximity,
  isTransitioning,
  tier,
  isReducedMotion,
}: PortalStructureProps) {
  const ringOuterRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const horizonMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const thresholdMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const accent = config.accentColor || '#ff5c00';
  const enablePointLight = tier !== 'tier-1';
  const castShadow = tier !== 'tier-1';

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);

    if (!isReducedMotion) {
      const speedMult = isTransitioning ? 4.0 : isActiveProximity ? 1.85 : 0.75;
      if (ringOuterRef.current) {
        ringOuterRef.current.rotation.z += dt * 0.45 * speedMult;
      }
      if (ringInnerRef.current) {
        ringInnerRef.current.rotation.z -= dt * 0.65 * speedMult;
      }
    }

    // Proximity & activation visual feedback
    const pulse = isReducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 3.2) * 0.06;
    const targetOpacity = isTransitioning ? 0.68 : isActiveProximity ? 0.34 + pulse : 0.16;

    if (horizonMatRef.current) {
      horizonMatRef.current.opacity = THREE.MathUtils.damp(
        horizonMatRef.current.opacity,
        targetOpacity,
        10,
        dt
      );
    }

    if (thresholdMatRef.current) {
      const targetEmissive = isTransitioning ? 3.2 : isActiveProximity ? 2.4 : 1.05;
      thresholdMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        thresholdMatRef.current.emissiveIntensity,
        targetEmissive,
        10,
        dt
      );
    }
  });

  return (
    <group
      name={`Portal-${config.id}`}
      position={[config.x, config.y, config.z]}
      rotation={[0, config.rotationY, 0]}
    >
      {/* Stepped Obsidian Threshold Base */}
      <mesh position={[0, 0.07, 0]} receiveShadow={castShadow}>
        <boxGeometry args={[4.4, 0.14, 2.2]} />
        <meshStandardMaterial color="#191b24" roughness={0.62} metalness={0.32} />
      </mesh>

      {/* Recessed Glowing Threshold Line */}
      <mesh position={[0, 0.145, 0.72]}>
        <boxGeometry args={[3.4, 0.02, 0.09]} />
        <meshStandardMaterial
          ref={thresholdMatRef}
          color={accent}
          emissive={accent}
          emissiveIntensity={1.05}
          roughness={0.2}
        />
      </mesh>

      {/* Left Obsidian Portal Jamb */}
      <mesh position={[-1.65, 2.35, 0]} castShadow={castShadow} receiveShadow={castShadow}>
        <boxGeometry args={[0.72, 4.7, 1.05]} />
        <meshStandardMaterial color="#1d1f2a" roughness={0.48} metalness={0.36} />
      </mesh>

      {/* Right Obsidian Portal Jamb */}
      <mesh position={[1.65, 2.35, 0]} castShadow={castShadow} receiveShadow={castShadow}>
        <boxGeometry args={[0.72, 4.7, 1.05]} />
        <meshStandardMaterial color="#1d1f2a" roughness={0.48} metalness={0.36} />
      </mesh>

      {/* Upper Monumental Lintel */}
      <mesh position={[0, 4.82, 0]} castShadow={castShadow} receiveShadow={castShadow}>
        <boxGeometry args={[4.45, 0.65, 1.25]} />
        <meshStandardMaterial color="#232533" roughness={0.44} metalness={0.4} />
      </mesh>

      {/* Inner Jamb Trim Conduits */}
      <mesh position={[-1.27, 2.35, 0]}>
        <boxGeometry args={[0.04, 4.1, 0.16]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={isActiveProximity ? 2.2 : 1.4}
        />
      </mesh>
      <mesh position={[1.27, 2.35, 0]}>
        <boxGeometry args={[0.04, 4.1, 0.16]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={isActiveProximity ? 2.2 : 1.4}
        />
      </mesh>

      {/* Translucent Portal Event Horizon Membrane */}
      <mesh position={[0, 2.38, 0]}>
        <planeGeometry args={[2.5, 4.28]} />
        <meshBasicMaterial
          ref={horizonMatRef}
          color={accent}
          transparent
          opacity={0.16}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Concentric Rotating Conduit Rings */}
      <group position={[0, 2.42, 0]}>
        <mesh ref={ringOuterRef}>
          <torusGeometry args={[1.02, 0.032, 8, 36]} />
          <meshStandardMaterial
            color={accent}
            emissive={accent}
            emissiveIntensity={isActiveProximity ? 2.2 : 1.35}
            roughness={0.25}
          />
        </mesh>
        <mesh ref={ringInnerRef}>
          <torusGeometry args={[0.68, 0.022, 8, 28]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={isActiveProximity ? 1.8 : 1.0}
            roughness={0.25}
          />
        </mesh>
      </group>

      {/* Local Portal Illumination */}
      {enablePointLight && (
        <pointLight
          position={[0, 2.4, 0.9]}
          color={accent}
          intensity={isActiveProximity ? 14 : 8}
          distance={12}
          decay={1.8}
        />
      )}
    </group>
  );
}
