// ==============================================================================
// THE SIGNAL — Zone F: Authentic Engineering Progression Journey
// Chronological trajectory: Grade 9 → Python → Multi-Language → UoK FCT → Shipped Builds → Next Horizon
// Architectural Brutalism × Live Engineering Workbench
// ==============================================================================

'use client';

import React from 'react';
import type { TimelineEntry } from '@/types/content';
import { SectionShell, ArchitecturalPlate } from '@/components/primitives/BasaltPrimitives';

interface SignalEngineeringJourneyProps {
  timeline: readonly TimelineEntry[];
}

export function SignalEngineeringJourney({ timeline }: SignalEngineeringJourneyProps) {
  const sortedTimeline = [...timeline].sort((a, b) => (a.stageOrder || 0) - (b.stageOrder || 0));

  return (
    <SectionShell id="journey" ariaLabelledBy="journey-heading" className="py-12 sm:py-16">
      <div className="w-full flex items-center justify-between gap-4 border-b border-[#242936] pb-3 mb-8">
        <span className="font-mono text-xs uppercase tracking-wider text-[#9BA1AE]">
          Progression Milestones
        </span>
        <span className="font-mono text-xs text-[#9BA1AE] hidden sm:inline">
          Continuous Development
        </span>
      </div>

      <div className="flex flex-col gap-3 mb-12">
        <h2
          id="journey-heading"
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#EFE9E0]"
        >
          Engineering Journey & Trajectory
        </h2>
        <p className="font-mono text-sm text-[#9BA1AE] max-w-[70ch] leading-relaxed">
          An authentic chronology of how early curiosity in algorithmic logic matured into rigorous undergraduate Software Systems studies and full-stack system implementations.
        </p>
      </div>

      {/* Progression Spine Rail */}
      <div className="relative pl-6 sm:pl-10 border-l-2 border-[#242936] flex flex-col gap-10 sm:gap-14 ml-2 sm:ml-4">
        {sortedTimeline.map((stage, idx) => (
          <div key={stage.id} className="relative group">
            {/* Spine Node Pip */}
            <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#101218] border-2 border-[#FF5C00] shadow-[0_0_8px_rgba(255,92,0,0.3)] group-hover:bg-[#FF5C00] transition-colors" />

            {/* Stage Plate */}
            <ArchitecturalPlate
              elevated
              className="p-5 sm:p-7 flex flex-col gap-4 border border-[#242936]"
            >
              {/* Top Meta Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#242936] pb-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-[#FF5C00]">
                    Milestone {stage.stageOrder || idx + 1}
                  </span>
                  <span className="font-mono text-xs text-[#E5A93C] uppercase px-2 py-0.5 rounded-[2px] bg-[#E5A93C]/10 border border-[#E5A93C]/30">
                    {stage.dateDisplay}
                  </span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#9BA1AE] capitalize">
                  {stage.category}
                </span>
              </div>

              {/* Title & Description */}
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#EFE9E0]">
                  {stage.title}
                </h3>
                <p className="text-sm text-[#9BA1AE] leading-relaxed">
                  {stage.description}
                </p>
              </div>

              {/* Engineering Takeaway */}
              {stage.takeaway && (
                <div className="p-3.5 rounded-[2px] bg-[#101218] border-l-2 border-[#34D399] border-y border-r border-[#242936] text-xs font-mono">
                  <span className="text-[#34D399] font-bold block mb-1">
                    Key Learning:
                  </span>
                  <p className="text-[#EFE9E0] italic leading-relaxed">
                    &ldquo;{stage.takeaway}&rdquo;
                  </p>
                </div>
              )}

              {/* Technologies Introduced & Associated Projects */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#242936] font-mono text-xs">
                {stage.technologiesIntroduced && stage.technologiesIntroduced.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] text-[#9BA1AE] mr-1">Focus:</span>
                    {stage.technologiesIntroduced.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] px-2 py-0.5 rounded-[2px] bg-[#101218] border border-[#242936] text-[#EFE9E0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {stage.associatedProjectSlugs && stage.associatedProjectSlugs.length > 0 && (
                  <div className="flex items-center gap-2 text-[11px] text-[#FF5C00]">
                    <span>Related Projects:</span>
                    <span className="text-[#EFE9E0] font-bold">
                      {stage.associatedProjectSlugs.length}
                    </span>
                  </div>
                )}
              </div>
            </ArchitecturalPlate>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
