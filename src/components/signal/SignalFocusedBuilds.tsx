// ==============================================================================
// THE SIGNAL — Zone D: Focused Software Builds
// High-craft editorial presentation for NoteVault & UOK FCT Tutoring Center.
// Architectural Brutalism × Live Engineering Workbench
// ==============================================================================

'use client';

import React from 'react';
import Link from 'next/link';
import type { ProjectCaseStudy } from '@/types/content';
import { SectionShell, StructuralRule, ArchitecturalPlate, VerificationBadge } from '@/components/primitives/BasaltPrimitives';

interface SignalFocusedBuildsProps {
  focusedBuilds: readonly ProjectCaseStudy[];
}

export function SignalFocusedBuilds({ focusedBuilds }: SignalFocusedBuildsProps) {
  return (
    <SectionShell id="focused-builds" ariaLabelledBy="focused-heading" className="py-12 sm:py-16">
      <StructuralRule
        indexLabel="FOCUSED BUILDS // SECTION 04"
        metaLabel="TARGETED WORKFLOW & UTILITY SYSTEMS (2)"
        className="mb-8"
      />

      <div className="flex flex-col gap-3 mb-10">
        <h2
          id="focused-heading"
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#EFE9E0]"
        >
          Focused Software Builds
        </h2>
        <p className="font-mono text-sm text-[#9BA1AE] max-w-[70ch] leading-relaxed">
          Targeted solutions built to solve distinct operational challenges—from localized markdown-driven knowledge storage to university peer-tutoring coordination.
        </p>
      </div>

      {/* 2-Column High-Craft Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {focusedBuilds.map((project, idx) => (
          <ArchitecturalPlate
            key={project.id}
            elevated
            className="p-6 sm:p-8 flex flex-col justify-between gap-6 border border-[#242936]"
          >
            {/* Header: Ref, Title & Category */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="font-mono text-xs font-bold text-[#E5A93C]">
                  FOCUSED BUILD // 0{idx + 1}
                </span>
                <VerificationBadge
                  status={project.verificationState || 'awaiting-owner-evidence'}
                />
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-[#EFE9E0] tracking-tight hover:text-[#FF5C00] transition-colors">
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>
                {project.tagline && (
                  <p className="font-mono text-xs text-[#9BA1AE] mt-1">
                    {project.tagline}
                  </p>
                )}
              </div>

              {/* Problem & Architecture Summary */}
              <div className="p-4 rounded-[2px] bg-[#101218] border border-[#242936] flex flex-col gap-3 text-xs">
                <div>
                  <span className="font-mono text-[10px] uppercase text-[#FF5C00] font-bold block mb-1">
                    Problem Solved
                  </span>
                  <p className="text-[#EFE9E0] leading-relaxed">
                    {project.problemStatement}
                  </p>
                </div>
                <div className="pt-2 border-t border-[#242936]/70">
                  <span className="font-mono text-[10px] uppercase text-[#E5A93C] font-bold block mb-1">
                    Architecture Strategy
                  </span>
                  <p className="text-[#9BA1AE] leading-relaxed">
                    {project.architectureSummary}
                  </p>
                </div>
              </div>

              {/* Verified Features */}
              {project.verifiedFeatures && project.verifiedFeatures.length > 0 && (
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#9BA1AE]">
                    Key Capabilities
                  </span>
                  <ul className="flex flex-col gap-1.5 text-xs font-mono text-[#EFE9E0]">
                    {project.verifiedFeatures.slice(0, 3).map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#34D399]">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Footer: Tech Chips & Case Study Link */}
            <div className="pt-4 border-t border-[#242936] flex flex-col gap-4">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech.name}
                    className="font-mono text-[10px] px-2 py-0.5 rounded-[2px] bg-[#101218] border border-[#242936] text-[#EFE9E0]"
                    title={`${tech.role}: ${tech.justification}`}
                  >
                    {tech.name}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2">
                <Link
                  href={`/projects/${project.slug}`}
                  className="font-mono text-xs text-[#E5A93C] hover:text-[#FF5C00] transition-colors flex items-center gap-1.5 min-h-[36px]"
                >
                  <span>Examine Case Study</span>
                  <span>→</span>
                </Link>
                <span className="font-mono text-[10px] text-[#9BA1AE]">
                  Status: {project.publicationStatus}
                </span>
              </div>
            </div>
          </ArchitecturalPlate>
        ))}
      </div>
    </SectionShell>
  );
}
