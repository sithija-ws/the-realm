// ==============================================================================
// THE REALM — Chapter 1: The Gate Scene (Primary 3D Experience)
// Architectural landscape, central brutalist monolith, amber portal illumination,
// tier-budgeted ember particles, and smooth camera choreography.
// ==============================================================================

'use client';

import React from 'react';
import { usePortfolioStore } from '@/stores/portfolioStore';
import { ArchitecturalLandscape } from './ArchitecturalLandscape';
import { GateMonolith } from './GateMonolith';
import { GateParticles } from './GateParticles';
import { GateCameraRig } from './GateCameraRig';

interface GateSceneProps {
  showLandscape?: boolean;
  showMonolith?: boolean;
  showParticles?: boolean;
}

export function GateScene({
  showLandscape = true,
  showMonolith = true,
  showParticles = true,
}: GateSceneProps) {
  const performanceTier = usePortfolioStore((s) => s.performanceTier);

  return (
    <>
      {/* 1. Atmospheric Obsidian Void Fog */}
      <fog attach="fog" args={['#070709', 3, 26]} />

      {/* 2. Architectural Lighting Rig */}
      {/* A. Base Ambient Light */}
      <ambientLight color="#070709" intensity={0.85} />

      {/* B. Primary Forge Amber Key Light */}
      <directionalLight
        color="#ff5c00"
        intensity={2.2}
        position={[4, 6, 4]}
        castShadow={performanceTier === 'tier-3'}
        shadow-mapSize={[1024, 1024]}
      />

      {/* C. Blueprint Blue Low-Angle Fill Light */}
      <directionalLight
        color="#38bdf8"
        intensity={0.4}
        position={[-4, -2, -3]}
      />

      {/* D. Solar Gold Subtle Rim Light (Tiers 2 & 3 only) */}
      {performanceTier !== 'tier-1' && (
        <pointLight
          color="#f59e0b"
          intensity={0.7}
          position={[0, 5, -5]}
        />
      )}

      {/* 3. Architectural Landscape Foundations & Distant Monoliths */}
      {showLandscape && <ArchitecturalLandscape />}

      {/* 4. Centerpiece Brutalist Monolith & Glowing Amber Portal */}
      {showMonolith && <GateMonolith />}

      {/* 5. Tier-Budgeted Atmospheric Ember Particles */}
      {showParticles && <GateParticles />}

      {/* 6. Chapter 1 Camera Rig (Smooth Scroll-Driven Choreography) */}
      <GateCameraRig />
    </>
  );
}
