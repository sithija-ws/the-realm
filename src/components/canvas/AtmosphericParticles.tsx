// ==============================================================================
// THE REALM — Atmospheric Ember Particles
// Tier-aware ambient embers with subtle drift and strict particle limits.
// ==============================================================================

'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/stores/portfolioStore';
import { scheduleAmbientFrame } from '@/lib/canvas/animationScheduler';

interface AtmosphericParticlesProps {
  particleCount?: number;
}

export function AtmosphericParticles({ particleCount }: AtmosphericParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const performanceTier = usePortfolioStore((s) => s.performanceTier);
  const isReducedMotion = usePortfolioStore((s) => s.isReducedMotion);

  // Determine particle budget based on hardware tier
  const count = useMemo(() => {
    if (particleCount !== undefined) return particleCount;
    switch (performanceTier) {
      case 'tier-3':
        return 500;
      case 'tier-2':
        return 200;
      case 'tier-1':
        return 50;
      case 'tier-0':
      default:
        return 0;
    }
  }, [performanceTier, particleCount]);

  // Generate particle coordinate buffer
  const [positions, speeds] = useMemo(() => {
    if (count === 0) return [new Float32Array(0), new Float32Array(0)];

    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Spread across visible viewing frustum
      pos[i3] = (Math.random() - 0.5) * 12;
      pos[i3 + 1] = (Math.random() - 0.5) * 10;
      pos[i3 + 2] = (Math.random() - 0.5) * 8;
      // Subtle upward drift velocity
      spd[i] = 0.05 + Math.random() * 0.12;
    }

    return [pos, spd];
  }, [count]);

  // Gentle upward animation loop
  useFrame((state, delta) => {
    // 1. If scene has 0 particles or points are unmounted, do nothing
    if (count === 0 || !pointsRef.current) return;

    // 2. Reduced motion leaves particles static at initial positions without scheduling frames
    if (isReducedMotion) return;

    // 3. Hidden tab suspends particle position calculations entirely
    if (typeof document !== 'undefined' && document.hidden) return;

    const geo = pointsRef.current.geometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute | undefined;
    if (!posAttr) return;

    const array = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const yIndex = i * 3 + 1;
      array[yIndex] += speeds[i] * delta;

      // Wrap around once particles float above the viewing bounds
      if (array[yIndex] > 5) {
        array[yIndex] = -5;
      }
    }

    posAttr.needsUpdate = true;

    // Request next frame under demand rendering for continuous particle drift
    scheduleAmbientFrame(state.invalidate, {
      isReducedMotion,
      hasActiveAnimations: count > 0,
    });
  });

  if (count === 0) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#ff5c00"
        transparent
        opacity={0.65}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
