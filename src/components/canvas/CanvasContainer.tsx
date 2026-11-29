// ==============================================================================
// THE REALM — 3D Canvas Container
// React Three Fiber wrapper with adaptive tiering, WebGL error handling & context loss.
// ==============================================================================

'use client';

import React, { useEffect, useRef, useMemo, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { usePortfolioStore } from '@/stores/portfolioStore';
import { CanvasErrorBoundary } from './CanvasErrorBoundary';
import { SceneShell } from './SceneShell';

interface CanvasContainerProps {
  children?: ReactNode;
  frameloop?: 'always' | 'demand' | 'never';
}

export function CanvasContainer({
  children,
  frameloop = 'always',
}: CanvasContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const performanceTier = usePortfolioStore((s) => s.performanceTier);
  const experienceMode = usePortfolioStore((s) => s.experienceMode);
  const setContextLost = usePortfolioStore((s) => s.setContextLost);
  const setExperienceMode = usePortfolioStore((s) => s.setExperienceMode);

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

  // Handle WebGL context loss on the canvas element
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canvasElement = container.querySelector('canvas');
    if (!canvasElement) return;

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      console.warn('[THE REALM] WebGL Context Lost! Gracefully downgrading to 2D Mode.');
      setContextLost(true);
      setExperienceMode('2d');
    };

    const handleContextRestored = () => {
      console.info('[THE REALM] WebGL Context Restored.');
      setContextLost(false);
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
          frameloop={frameloop}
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
