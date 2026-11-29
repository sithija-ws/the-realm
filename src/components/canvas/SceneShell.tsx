// ==============================================================================
// THE REALM — Reusable Scene Shell
// Foundational lighting, camera framing, and chapter-based 3D scene orchestration.
// ==============================================================================

'use client';

import React, { type ReactNode } from 'react';
import { GateScene } from './gate/GateScene';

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
  // Phase 3: Chapter 1 — The Gate provides the foundational 3D entrance environment
  return (
    <>
      <GateScene
        showMonolith={showMonolith}
        showParticles={showParticles}
      />
      {/* Extension slot for subsequent chapters */}
      {children}
    </>
  );
}
