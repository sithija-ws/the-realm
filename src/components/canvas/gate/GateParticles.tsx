// ==============================================================================
// THE REALM — Chapter 1: The Gate Particles
// Ambient amber ember particles emanating from the Gate portal opening.
// Strictly respects hardware tier budgets and reduced-motion constraints.
// ==============================================================================

'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/stores/portfolioStore';
import { scheduleAmbientFrame } from '@/lib/canvas/animationScheduler';

export function GateParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const performanceTier = usePortfolioStore((s) => s.performanceTier);
  const isReducedMotion = usePortfolioStore((s) => s.isReducedMotion);

  // 1. Strict tier-based particle budgeting
  const count = useMemo(() => {
    switch (performanceTier) {
      case 'tier-3':
        return 350;
      case 'tier-2':
        return 150;
      case 'tier-1':
        return 40;
      case 'tier-0':
      default:
        return 0;
    }
  }, [performanceTier]);

  // 2. Procedural particle coordinate buffers
  const [positions, velocities] = useMemo(() => {
    if (count === 0) return [new Float32Array(0), new Float32Array(0)];

    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Focused cluster around the Gate portal opening
      pos[i3] = (Math.random() - 0.5) * 3.2; // X: portal width spread
      pos[i3 + 1] = -3.8 + Math.random() * 5.0; // Y: rising upward
      pos[i3 + 2] = 0.2 + Math.random() * 3.5; // Z: drifting toward the viewer

      // Upward drift with subtle horizontal dispersion
      vel[i3] = (Math.random() - 0.5) * 0.08;
      vel[i3 + 1] = 0.12 + Math.random() * 0.22;
      vel[i3 + 2] = 0.04 + Math.random() * 0.14;
    }

    return [pos, vel];
  }, [count]);

  // 3. Gentle upward drift animation loop
  useFrame((state, delta) => {
    if (count === 0 || !pointsRef.current) return;

    // Reduced motion leaves particles static at seeded positions without scheduling frames
    if (isReducedMotion) return;

    // Hidden tab suspends particle position calculations entirely
    if (typeof document !== 'undefined' && document.hidden) return;

    const geo = pointsRef.current.geometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute | undefined;
    if (!posAttr) return;

    const array = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      array[i3] += velocities[i3] * delta;
      array[i3 + 1] += velocities[i3 + 1] * delta;
      array[i3 + 2] += velocities[i3 + 2] * delta;

      // Wrap particles once they drift above the monolith portal bounds
      if (array[i3 + 1] > 3.0 || array[i3 + 2] > 7.0) {
        array[i3] = (Math.random() - 0.5) * 2.8;
        array[i3 + 1] = -3.8;
        array[i3 + 2] = 0.2 + Math.random() * 1.5;
      }
    }

    posAttr.needsUpdate = true;

    // Request subsequent frame under demand rendering
    scheduleAmbientFrame(state.invalidate, {
      isReducedMotion,
      hasActiveAnimations: count > 0,
    });
  });

  if (count === 0) return null;

  return (
    <points ref={pointsRef} name="GateParticles">
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={performanceTier === 'tier-1' ? 0.04 : 0.032}
        color="#ff5c00"
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
