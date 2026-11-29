// ==============================================================================
// THE REALM — 3D Canvas Container
// React Three Fiber wrapper with demand rendering, invalidation & context loss policy.
// ==============================================================================

'use client';

import React, { useEffect, useRef, useMemo, useState, type ReactNode } from 'react';
import { Canvas, invalidate } from '@react-three/fiber';
import { usePortfolioStore } from '@/stores/portfolioStore';
import { resolveEffectiveFrameloop } from '@/lib/canvas/animationScheduler';
import { CanvasErrorBoundary } from './CanvasErrorBoundary';
import { SceneShell } from './SceneShell';

/**
 * Global helper to request a demand-rendered R3F frame.
 * Can be called by scroll events, GSAP tweens, or state updates.
 */
export function requestSceneRender(): void {
  try {
    invalidate();
  } catch {
    // Canvas unmounted or not yet initialized
  }
}

interface CanvasContainerProps {
  children?: ReactNode;
  frameloop?: 'always' | 'demand' | 'never';
}

export function CanvasContainer({
  children,
  frameloop = 'demand', // Preferred default: demand rendering
}: CanvasContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeChapter = usePortfolioStore((s) => s.activeChapter);
  const performanceTier = usePortfolioStore((s) => s.performanceTier);
  const experienceMode = usePortfolioStore((s) => s.experienceMode);
  const isReducedMotion = usePortfolioStore((s) => s.isReducedMotion);
  const setContextLost = usePortfolioStore((s) => s.setContextLost);
  const setExperienceMode = usePortfolioStore((s) => s.setExperienceMode);

  const [isPageVisible, setIsPageVisible] = useState(true);

  // 1. Page Visibility: Halt rendering when tab is hidden, invalidate when returning
  useEffect(() => {
    const handleVisibilityChange = () => {
      const visible = !document.hidden;
      setIsPageVisible(visible);
      if (visible) {
        requestAnimationFrame(() => requestSceneRender());
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // 2. Scroll-driven demand rendering invalidation & progress telemetry
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          // Calculate global scroll progress [0, 1]
          const scrollY = window.scrollY;
          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
          const globalProgress = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;

          // Calculate Chapter 1 (The Gate / #entrance) local progress [0, 1]
          const entranceEl = document.getElementById('entrance');
          let entranceProgress = 0;
          if (entranceEl) {
            const rect = entranceEl.getBoundingClientRect();
            const entranceHeight = entranceEl.offsetHeight;
            const scrolledPast = -rect.top;
            entranceProgress = Math.min(
              Math.max(scrolledPast / (entranceHeight || window.innerHeight), 0),
              1
            );
          }

          usePortfolioStore.getState().setScrollProgress(globalProgress);
          usePortfolioStore.getState().setChapterProgress(entranceProgress);

          requestSceneRender();
          ticking = false;
        });
        ticking = true;
      }
    };

    // Synchronize initial scroll progress on mount
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 3. State-driven demand rendering invalidation
  useEffect(() => {
    requestSceneRender();
  }, [performanceTier, isReducedMotion, activeChapter]);

  // Compute adaptive Device Pixel Ratio based on hardware tier
  const dpr = useMemo(() => {
    switch (performanceTier) {
      case 'tier-1':
        return 1;
      case 'tier-2':
        return [1, 1.5] as [number, number];
      case 'tier-3':
      default:
        return [1, 2] as [number, number];
    }
  }, [performanceTier]);

  // Determine effective frameloop via animation scheduling policy
  const effectiveFrameloop = useMemo<'always' | 'demand' | 'never'>(() => {
    return resolveEffectiveFrameloop({
      isPageVisible,
      isReducedMotion,
      defaultFrameloop: frameloop,
    });
  }, [isPageVisible, isReducedMotion, frameloop]);

  // 4. WebGL Context Loss & Recovery Policy
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canvasElement = container.querySelector('canvas');
    if (!canvasElement) return;

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      console.warn('[THE REALM] WebGL Context Lost! Transitioning safely to 2D Mode.');
      setContextLost(true, false);
      setExperienceMode('2d');
    };

    const handleContextRestored = () => {
      console.info('[THE REALM] WebGL Context Restored by GPU. Maintaining safe 2D fallback until user initiates remount.');
      // Do not silently pretend previous Three.js handles are valid.
      // Mark context as restorable so the user can deliberately remount.
      setContextLost(true, true);
    };

    canvasElement.addEventListener('webglcontextlost', handleContextLost, false);
    canvasElement.addEventListener('webglcontextrestored', handleContextRestored, false);

    return () => {
      canvasElement.removeEventListener('webglcontextlost', handleContextLost);
      canvasElement.removeEventListener('webglcontextrestored', handleContextRestored);
    };
  }, [setContextLost, setExperienceMode]);

  // If experience mode is not 3D, unmount entirely to yield 0 GPU load
  if (experienceMode !== '3d') {
    return null;
  }

  return (
    <CanvasErrorBoundary>
      <div
        ref={containerRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#070709]"
      >
        <Canvas
          frameloop={effectiveFrameloop}
          dpr={dpr}
          camera={{ position: [0, 0, 6.5], fov: 42, near: 0.1, far: 100 }}
          gl={{
            powerPreference: 'high-performance',
            antialias: performanceTier !== 'tier-1',
            alpha: true,
            stencil: false,
            depth: true,
          }}
        >
          <SceneShell>
            {children}
          </SceneShell>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
