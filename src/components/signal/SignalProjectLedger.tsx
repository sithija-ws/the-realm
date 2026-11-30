// ==============================================================================
// THE SIGNAL — Zone B: Engineering Project Ledger
// Filterable, high-density index across all 6 primary software systems.
// Architectural Brutalism × Live Engineering Workbench
// ==============================================================================

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { ProjectCaseStudy } from '@/types/content';
import { SectionShell, StructuralRule, ArchitecturalPlate, VerificationBadge } from '@/components/primitives/BasaltPrimitives';

interface SignalProjectLedgerProps {
  projects: readonly ProjectCaseStudy[];
}

type FilterTab = 'all' | 'flagship' | 'focused-build';

export function SignalProjectLedger({ projects }: SignalProjectLedgerProps) {
  const [filter, setFilter] = useState<FilterTab>('all');

  // Exclude architecture study from standard software ledger count, but show dedicated notice
  const softwareProjects = projects.filter((p) => p.classification !== 'architecture-study');
  const architectureStudy = projects.find((p) => p.classification === 'architecture-study');

  const filteredProjects = softwareProjects.filter((p) => {
    if (filter === 'all') return true;
    return p.classification === filter;
  });

  return (
    <SectionShell id="ledger" ariaLabelledBy="ledger-heading" className="py-12 sm:py-16">
      <StructuralRule
        indexLabel="LEDGER // INDEX 02"
        metaLabel="VERIFIED SOFTWARE BUILDS (6 PRIMARY)"
        className="mb-8"
      />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h2
            id="ledger-heading"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#EFE9E0]"
          >
            Engineering Project Ledger
          </h2>
          <p className="font-mono text-xs sm:text-sm text-[#9BA1AE] mt-1">
            Complete inventory of implemented software systems, verified architectures, and engineering artifacts.
          </p>
        </div>

        {/* Filter Tabs */}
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
            All Systems ({softwareProjects.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('flagship')}
            className={`px-3 py-1.5 rounded-[2px] transition-colors min-h-[36px] ${
              filter === 'flagship'
                ? 'bg-[#161A22] text-[#FF5C00] border border-[#FF5C00]/40 font-semibold'
                : 'text-[#9BA1AE] hover:text-[#EFE9E0]'
            }`}
          >
            Flagships (4)
          </button>
          <button
            type="button"
            onClick={() => setFilter('focused-build')}
            className={`px-3 py-1.5 rounded-[2px] transition-colors min-h-[36px] ${
              filter === 'focused-build'
                ? 'bg-[#161A22] text-[#E5A93C] border border-[#E5A93C]/40 font-semibold'
                : 'text-[#9BA1AE] hover:text-[#EFE9E0]'
            }`}
          >
            Focused Builds (2)
          </button>
        </div>
      </div>

      {/* Structured Ledger Table / Card Stack */}
      <ArchitecturalPlate className="overflow-hidden border border-[#242936]">
        {/* Desktop Header */}
        <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-3.5 bg-[#161A22] border-b border-[#242936] font-mono text-[11px] uppercase tracking-wider text-[#9BA1AE]">
          <div className="col-span-1">Ref</div>
          <div className="col-span-4">Project & Platform</div>
          <div className="col-span-4">Architecture & Core Technologies</div>
          <div className="col-span-2">Verification State</div>
          <div className="col-span-1 text-right">Inspect</div>
        </div>

        {/* Ledger Rows */}
        <div className="divide-y divide-[#242936]">
          {filteredProjects.map((project, idx) => {
            const isFlagship = project.classification === 'flagship';
            return (
              <div
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4 p-5 sm:p-6 hover:bg-[#161A22]/50 transition-colors items-center"
              >
                {/* Ref # */}
                <div className="lg:col-span-1 font-mono text-xs text-[#9BA1AE] flex items-center justify-between lg:justify-start">
                  <span className="font-bold text-[#FF5C00]">0{idx + 1}.</span>
                  <span className="lg:hidden">
                    <VerificationBadge
                      status={project.verificationState || 'awaiting-owner-evidence'}
                    />
                  </span>
                </div>

                {/* Project Title & Category */}
                <div className="lg:col-span-4 flex flex-col gap-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="font-display text-lg sm:text-xl font-bold text-[#EFE9E0] hover:text-[#FF5C00] transition-colors"
                    >
                      {project.title}
                    </Link>
                    <span
                      className={`font-mono text-[10px] px-1.5 py-0.5 rounded-[2px] border uppercase ${
                        isFlagship
                          ? 'border-[#FF5C00]/30 text-[#FF5C00] bg-[#FF5C00]/5'
                          : 'border-[#E5A93C]/30 text-[#E5A93C] bg-[#E5A93C]/5'
                      }`}
                    >
                      {project.classification}
                    </span>
                  </div>
                  <p className="text-xs text-[#9BA1AE] line-clamp-2 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                {/* Architecture Stack */}
                <div className="lg:col-span-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech.name}
                      className="font-mono text-[11px] px-2 py-0.5 rounded-[2px] bg-[#101218] border border-[#242936] text-[#EFE9E0]"
                      title={`${tech.role}: ${tech.justification}`}
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>

                {/* Verification Badge (Desktop) */}
                <div className="hidden lg:flex lg:col-span-2 items-center">
                  <VerificationBadge
                    status={project.verificationState || 'awaiting-owner-evidence'}
                  />
                </div>

                {/* Inspect Action */}
                <div className="lg:col-span-1 flex items-center justify-end pt-2 lg:pt-0">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="font-mono text-xs text-[#FF5C00] hover:text-[#ff7526] hover:underline flex items-center gap-1 min-h-[36px]"
                  >
                    Details <span>→</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </ArchitecturalPlate>

      {/* The Realm Architecture Study Callout Note */}
      {architectureStudy && (
        <div className="mt-6 p-4 rounded-[2px] border border-[#242936] bg-[#101218] flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-start sm:items-center gap-3">
            <span className="px-2 py-0.5 rounded-[2px] border border-[#60A5FA]/40 bg-[#60A5FA]/10 text-[#60A5FA] uppercase font-bold shrink-0">
              Architecture Study
            </span>
            <span className="text-[#9BA1AE]">
              <strong className="text-[#EFE9E0]">{architectureStudy.title}:</strong> Evaluates dual-track route isolation, 0 kB Three.js public bundles, and spatial UI accessibility.
            </span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href={`/projects/${architectureStudy.slug}`}
              className="text-[#EFE9E0] hover:text-[#60A5FA] underline"
            >
              Study Case Study ↗
            </Link>
            <Link
              href="/explore"
              prefetch={false}
              className="text-[#FF5C00] hover:text-[#ff7526] underline font-bold"
            >
              Launch 3D Study →
            </Link>
          </div>
        </div>
      )}
    </SectionShell>
  );
}
