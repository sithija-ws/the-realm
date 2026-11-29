// ==============================================================================
// THE REALM — Chapter 1: The Gate Camera Rig
// Responsive camera choreography tied to chapter scroll progress with
// smooth interpolation, reduced-motion clamping, and zero idle overhead.
// ==============================================================================

'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/stores/portfolioStore';
import { scheduleAmbientFrame } from '@/lib/canvas/animationScheduler';

export function GateCameraRig() {
  const { camera } = useThree();
  const isReducedMotion = usePortfolioStore((s) => s.isReducedMotion);

  // Reusable vectors to avoid per-frame GC allocations
  const currentPos = useRef(new THREE.Vector3(0, 0.2, 8.8));
  const currentLookAt = useRef(new THREE.Vector3(0, 1.6, 0));
  const targetPos = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());

  useFrame((state, delta) => {
    // 1. Reduced-motion mode: enforce a static, perfectly framed architectural perspective
    if (isReducedMotion) {
      camera.position.set(0, 0.5, 7.2);
      camera.lookAt(0, 0.8, 0);
      return;
    }

    // 2. Hidden tab: suspend calculations
    if (typeof document !== 'undefined' && document.hidden) return;

    // 3. Read chapter progress directly from store (avoids React re-renders)
    const progress = usePortfolioStore.getState().chapterProgress;
    const clampedProgress = Math.min(Math.max(progress, 0), 1);

    // Initial vantage point (progress = 0): Far, low-angle looking up at the monumental monolith
    // Fully advanced vantage point (progress = 1): Gliding closer toward the glowing amber portal
    targetPos.current.set(
      0,
      THREE.MathUtils.lerp(0.2, 1.0, clampedProgress),
      THREE.MathUtils.lerp(8.8, 5.2, clampedProgress)
    );

    targetLookAt.current.set(
      0,
      THREE.MathUtils.lerp(1.6, -0.4, clampedProgress),
      0
    );

    // Smooth exponential damping factor (responsive on both high refresh and mobile displays)
    const dampFactor = Math.min(delta * 4.5, 1.0);

    const prevX = currentPos.current.x;
    const prevY = currentPos.current.y;
    const prevZ = currentPos.current.z;

    currentPos.current.lerp(targetPos.current, dampFactor);
    currentLookAt.current.lerp(targetLookAt.current, dampFactor);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentLookAt.current);

    // If camera is still moving toward target, request next frame under demand rendering
    const isMoving =
      Math.abs(currentPos.current.x - prevX) > 0.0005 ||
      Math.abs(currentPos.current.y - prevY) > 0.0005 ||
      Math.abs(currentPos.current.z - prevZ) > 0.0005;

    if (isMoving) {
      scheduleAmbientFrame(state.invalidate, {
        isReducedMotion,
        hasActiveAnimations: true,
      });
    }
  });

  return null;
}
