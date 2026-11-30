// ==============================================================================
// THE REALM — Interactive Architecture Layer Viewer
// Architectural Brutalism × Live Engineering Workbench
// Client component allowing deep-dive inspection into system architectural layers.
// ==============================================================================

'use client';

import React, { useState } from 'react';
import type { ProjectArchitectureLayer } from '@/types/content';
import { ArchitecturalPlate, VerificationBadge } from '@/components/primitives/BasaltPrimitives';

interface InteractiveLayerViewerProps {
  layers: readonly ProjectArchitectureLayer[];
}

export function InteractiveLayerViewer({ layers }: InteractiveLayerViewerProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!layers || layers.length === 0) return null;

  const current = layers[activeIdx] || layers[0];

  return (
    <ArchitecturalPlate elevated className="p-5 sm:p-6 border border-[#242936] flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-[#242936] pb-3">
        <span className="font-mono text-xs uppercase tracking-wider text-[#EFE9E0] font-bold">
          Interactive Architecture Layers
        </span>
        <span className="font-mono text-[10px] text-[#60A5FA] uppercase">
          Layer Inspector
        </span>
      </div>

      {/* Layer Select Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {layers.map((layer, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`p-3 rounded-[2px] border text-left transition-all min-h-[44px] flex flex-col justify-center ${
                isSelected
                  ? 'bg-[#101218] border-[#FF5C00] text-[#FF5C00] font-bold shadow-[0_0_8px_rgba(255,92,0,0.15)]'
                  : 'bg-[#101218]/60 border-[#242936] text-[#9BA1AE] hover:text-[#EFE9E0] hover:border-[#9BA1AE]'
              }`}
            >
              <span className="font-mono text-[9px] uppercase tracking-wider opacity-75">
                Tier 0{idx + 1}
              </span>
              <span className="font-mono text-xs truncate">{layer.layerName}</span>
            </button>
          );
        })}
      </div>

      {/* Active Layer Details */}
      <div className="p-4 rounded-[2px] bg-[#101218] border border-[#242936] flex flex-col gap-3 font-mono text-xs mt-1">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#242936]/60 pb-2">
          <div className="font-bold text-sm text-[#EFE9E0]">
            {current.layerName}
          </div>
          <VerificationBadge status={current.verificationStatus} />
        </div>

        <div className="text-xs text-[#EFE9E0]">
          <span className="text-[#9BA1AE]">Core Stack:</span>{' '}
          <strong className="text-[#E5A93C]">{current.technology}</strong>
        </div>

        <p className="text-xs text-[#9BA1AE] leading-relaxed">
          {current.summary}
        </p>
      </div>
    </ArchitecturalPlate>
  );
}
