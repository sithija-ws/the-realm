// ==============================================================================
// THE REALM — Lazy Loaded 3D Canvas
// Asynchronously code-splits Three.js & R3F to preserve <160 kB initial JS budget.
// ==============================================================================

'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { usePortfolioStore } from '@/stores/portfolioStore';

const DynamicCanvasContainer = dynamic(
  () => import('./CanvasContainer').then((mod) => mod.CanvasContainer),
  {
    ssr: false,
    loading: () => null,
  }
);

export function LazyCanvas() {
  const experienceMode = usePortfolioStore((s) => s.experienceMode);
  const isWebGLSupported = usePortfolioStore((s) => s.isWebGLSupported);

  // If 2D mode is active or WebGL is unsupported, return null immediately
  // preventing Three.js bundle from downloading or initializing.
  if (experienceMode !== '3d' || !isWebGLSupported) {
    return null;
  }

  return <DynamicCanvasContainer />;
}
