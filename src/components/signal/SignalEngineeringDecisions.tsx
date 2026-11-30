// ==============================================================================
// THE SIGNAL — Zone G: Architecture Decision Records (ADRs)
// Transparent engineering decisions: Project-Grounded vs Learning Explorations.
// Architectural Brutalism × Live Engineering Workbench
// ==============================================================================

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { ArchitectureDecisionRecord, DecisionGroundingType } from '@/types/content';
import { SectionShell, ArchitecturalPlate } from '@/components/primitives/BasaltPrimitives';

interface SignalEngineeringDecisionsProps {
  adrs: readonly ArchitectureDecisionRecord[];
}

export function SignalEngineeringDecisions({ adrs }: SignalEngineeringDecisionsProps) {
  const [filter, setFilter] = useState<'all' | DecisionGroundingType>('all');
  const [expandedId, setExpandedId] = useState<string | null>(adrs[0]?.id || null);

  const filteredADRs = adrs.filter((adr) => {
    if (filter === 'all') return true;
    return adr.decisionType === filter;
  });

  return (
    <SectionShell id="decisions" ariaLabelledBy="decisions-heading" className="py-12 sm:py-16">
      <div className="w-full flex items-center justify-between gap-4 border-b border-[#242936] pb-3 mb-8">
        <span className="font-mono text-xs uppercase tracking-wider text-[#9BA1AE]">
          Architecture Decisions
        </span>
        <span className="font-mono text-xs text-[#9BA1AE] hidden sm:inline">
          Trade-Offs & Technical Rationale
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <h2
            id="decisions-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#EFE9E0]"
          >
            Engineering Decision Records (ADRs)
          </h2>
          <p className="font-mono text-sm text-[#9BA1AE] max-w-[70ch] leading-relaxed mt-1">
            Explicit documentation of architectural trade-offs, defensive choices, and systems rationale. Every record is distinguished as either implemented in a project or evaluated as an academic learning study.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-[2px] bg-[#101218] border border-[#242936] w-fit font-mono text-xs">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-[2px] transition-colors min-h-[36px] ${
              filter === 'all'
                ? 'bg-[#161A22] text-[#EFE9E0] border border-[#242936] font-semibold'
                : 'text-[#9BA1AE] hover:text-[#EFE9E0]'
            }`}
          >
            All ADRs ({adrs.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('project-grounded')}
            className={`px-3 py-1.5 rounded-[2px] transition-colors min-h-[36px] ${
              filter === 'project-grounded'
                ? 'bg-[#161A22] text-[#FF5C00] border border-[#FF5C00]/40 font-semibold'
                : 'text-[#9BA1AE] hover:text-[#EFE9E0]'
            }`}
          >
            Project-Grounded (3)
          </button>
          <button
            type="button"
            onClick={() => setFilter('learning-exploration')}
            className={`px-3 py-1.5 rounded-[2px] transition-colors min-h-[36px] ${
              filter === 'learning-exploration'
                ? 'bg-[#161A22] text-[#60A5FA] border border-[#60A5FA]/40 font-semibold'
                : 'text-[#9BA1AE] hover:text-[#EFE9E0]'
            }`}
          >
            Learning Study (1)
          </button>
        </div>
      </div>

      {/* ADR Accordion / Card List */}
      <div className="flex flex-col gap-5">
        {filteredADRs.map((adr) => {
          const isExpanded = expandedId === adr.id;
          const isProjectGrounded = adr.decisionType === 'project-grounded';

          return (
            <ArchitecturalPlate
              key={adr.id}
              elevated
              className={`border transition-all ${
                isExpanded ? 'border-[#FF5C00]/50' : 'border-[#242936]'
              }`}
            >
              {/* Collapsed / Toggle Header */}
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? null : adr.id)}
                className="w-full p-5 sm:p-6 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 min-h-[56px]"
                aria-expanded={isExpanded}
              >
                <div className="flex items-center gap-3 flex-wrap">
                  <span
                    className={`font-mono text-xs px-2 py-0.5 rounded-[2px] border font-bold uppercase ${
                      isProjectGrounded
                        ? 'border-[#FF5C00]/40 text-[#FF5C00] bg-[#FF5C00]/10'
                        : 'border-[#60A5FA]/40 text-[#60A5FA] bg-[#60A5FA]/10'
                    }`}
                  >
                    {isProjectGrounded ? 'Project Grounded' : 'Learning Exploration'}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#EFE9E0]">
                    {adr.title}
                  </h3>
                </div>

                <div className="flex items-center gap-3 font-mono text-xs text-[#9BA1AE]">
                  <span>Status: {adr.status.toUpperCase()}</span>
                  <span className="text-lg font-bold text-[#FF5C00]">
                    {isExpanded ? '−' : '+'}
                  </span>
                </div>
              </button>

              {/* Expanded Detail Panel */}
              {isExpanded && (
                <div className="p-5 sm:p-6 pt-0 border-t border-[#242936] flex flex-col gap-6 text-sm animate-in fade-in duration-150">
                  {/* Context & Decision */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
                    <div className="p-4 rounded-[2px] bg-[#101218] border border-[#242936] flex flex-col gap-1.5">
                      <span className="font-mono text-xs uppercase text-[#E5A93C] font-bold">
                        Context & Drivers
                      </span>
                      <p className="text-[#9BA1AE] leading-relaxed text-xs sm:text-sm">
                        {adr.context}
                      </p>
                    </div>

                    <div className="p-4 rounded-[2px] bg-[#101218] border border-[#242936] flex flex-col gap-1.5">
                      <span className="font-mono text-xs uppercase text-[#FF5C00] font-bold">
                        Architectural Decision
                      </span>
                      <p className="text-[#EFE9E0] leading-relaxed text-xs sm:text-sm font-medium">
                        {adr.decision}
                      </p>
                    </div>
                  </div>

                  {/* Trade-Off Analysis (Consequences) */}
                  <div className="p-4 rounded-[2px] bg-[#101218] border border-[#242936] flex flex-col gap-3">
                    <span className="font-mono text-xs uppercase text-[#EFE9E0] font-bold">
                      Evaluated Trade-Offs & Consequences
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                      <div>
                        <span className="text-[#34D399] font-bold block mb-1">
                          (+) Positive Impacts:
                        </span>
                        <ul className="list-disc pl-4 space-y-1 text-[#9BA1AE]">
                          {adr.consequences.positive.map((pos, i) => (
                            <li key={i}>{pos}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <span className="text-[#E5A93C] font-bold block mb-1">
                          (−) Incurred Costs / Constraints:
                        </span>
                        <ul className="list-disc pl-4 space-y-1 text-[#9BA1AE]">
                          {adr.consequences.negative.map((neg, i) => (
                            <li key={i}>{neg}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Verification Evidence */}
                  {adr.testingEvidence && adr.testingEvidence.length > 0 && (
                    <div className="flex flex-col gap-1.5 text-xs font-mono">
                      <span className="text-[#9BA1AE] uppercase tracking-wider text-[11px]">
                        Verification Evidence:
                      </span>
                      <div className="p-3 rounded-[2px] bg-[#101218] border border-[#242936] text-[#EFE9E0]">
                        {adr.testingEvidence[0]}
                      </div>
                    </div>
                  )}

                  {/* Grounded Projects Link */}
                  {adr.groundedProjectSlugs && adr.groundedProjectSlugs.length > 0 && (
                    <div className="flex items-center gap-2 pt-2 border-t border-[#242936] text-xs font-mono">
                      <span className="text-[#9BA1AE]">Applied in:</span>
                      {adr.groundedProjectSlugs.map((slug) => (
                        <Link
                          key={slug}
                          href={`/projects/${slug}`}
                          className="text-[#FF5C00] hover:underline"
                        >
                          {slug} ↗
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </ArchitecturalPlate>
          );
        })}
      </div>
    </SectionShell>
  );
}
