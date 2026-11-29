// ==============================================================================
// THE REALM — Reusable Scene Shell
// Foundational lighting, camera framing, and atmospheric scene components.
// ==============================================================================

'use client';

import React, { type ReactNode } from 'react';
import { MonolithSilhouette } from './MonolithSilhouette';
import { AtmosphericParticles } from './AtmosphericParticles';

interface SceneShellProps {
  children?: ReactNode;
  showMonolith?: boolean;
  showParticles?: boolean;
}

export function SceneShell({
  children,
  showMonolith = true,
  showParticles = true,
}: SceneShellProps) {
  return (
    <>
      {/* 1. Ambient Lighting (Obsidian Void Base) */}
      <ambientLight color="#070709" intensity={0.9} />

      {/* 2. Primary Forge Amber Directional Key Light */}
      <directionalLight
        color="#ff5c00"
        intensity={1.8}
        position={[3.5, 4.5, 3]}
      />

      {/* 3. Blueprint Blue Low-Angle Fill Light */}
      <directionalLight
        color="#38bdf8"
        intensity={0.35}
        position={[-3.5, -2, -2]}
      />

      {/* 4. Solar Gold Rim Light */}
      <pointLight
        color="#f59e0b"
        intensity={0.6}
        position={[0, 2.5, -2]}
      />

      {/* 5. Centerpiece Monolith Silhouette */}
      {showMonolith && <MonolithSilhouette />}

      {/* 6. Atmospheric Ember Particles */}
      {showParticles && <AtmosphericParticles />}

      {/* 7. Future Chapter Scene Injections */}
      {children}
    </>
  );
}
