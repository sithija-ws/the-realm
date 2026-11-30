// ==============================================================================
// THE SIGNAL — Zone C: Flagship Systems Case Studies
// Asymmetric editorial spreads with interactive 3-tier architecture layer toggles.
// Architectural Brutalism × Live Engineering Workbench
// ==============================================================================

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { ProjectCaseStudy, ProjectArchitectureLayer } from '@/types/content';
import { SectionShell, StructuralRule, ArchitecturalPlate, VerificationBadge } from '@/components/primitives/BasaltPrimitives';

interface SignalFlagshipCaseStudiesProps {
  flagships: readonly ProjectCaseStudy[];
}

export function SignalFlagshipCaseStudies({ flagships }: SignalFlagshipCaseStudiesProps) {
  return (
    <SectionShell id="projects" ariaLabelledBy="flagships-heading" className="py-12 sm:py-16">
      <StructuralRule
        indexLabel="FLAGSHIPS // SECTION 03"
        metaLabel="PRODUCTION & ARCHITECTURAL SYSTEMS (4)"
        className="mb-8"
      />

      <div className="flex flex-col gap-3 mb-12">
        <h2
          id="flagships-heading"
          className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#EFE9E0]"
        >
          Flagship Software Systems
        </h2>
        <p className="font-mono text-sm text-[#9BA1AE] max-w-[70ch] leading-relaxed">
          Deep-dive case studies across desktop, web, and mobile architectures. Each system is engineered for concrete operational workflows with defensive boundaries and verified data persistence.
        </p>
      </div>

      {/* Flagship Editorial Spreads */}
      <div className="flex flex-col gap-16 sm:gap-24">
        {flagships.map((project, index) => (
          <FlagshipCard key={project.id} project={project} index={index + 1} />
        ))}
      </div>
    </SectionShell>
  );
}

function FlagshipCard({
  project,
  index,
}: {
  project: ProjectCaseStudy;
  index: number;
}) {
  const layers = project.interactiveLayers || [];
  const [selectedLayerIndex, setSelectedLayerIndex] = useState(0);

  const activeLayer: ProjectArchitectureLayer | undefined =
    layers.length > 0 ? layers[selectedLayerIndex] : undefined;

  return (
    <article
      id={`project-${project.slug}`}
      className="flex flex-col gap-8 scroll-mt-24 pb-12 border-b border-[#242936] last:border-b-0"
    >
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="font-mono text-sm font-bold text-[#FF5C00]">
            0{index}.
          </span>
          <span className="font-mono text-xs uppercase tracking-wider text-[#E5A93C] px-2 py-0.5 rounded-[2px] bg-[#E5A93C]/10 border border-[#E5A93C]/30">
            {project.category}
          </span>
          <VerificationBadge status={project.verificationState || 'awaiting-owner-evidence'} />
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="font-mono text-xs text-[#9BA1AE] hover:text-[#FF5C00] transition-colors flex items-center gap-1.5"
        >
          <span>Full Forensic Case Study</span>
          <span className="text-[#FF5C00]">↗</span>
        </Link>
      </div>

      {/* Title & Tagline */}
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#EFE9E0] tracking-tight">
          <Link
            href={`/projects/${project.slug}`}
            className="hover:text-[#FF5C00] transition-colors"
          >
            {project.title}
          </Link>
        </h3>
        {project.tagline && (
          <p className="font-mono text-sm text-[#9BA1AE]">{project.tagline}</p>
        )}
      </div>

      {/* Main Grid: Left (Editorial Details & Layers) vs Right (Interactive Workbench Plate) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (7 cols): Problem Statement, Objectives & Verified Features */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Problem & Objective Box */}
          <div className="p-5 rounded-[2px] border border-[#242936] bg-[#101218] flex flex-col gap-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#FF5C00] font-bold mb-1">
                Problem Context
              </div>
              <p className="text-sm text-[#EFE9E0] leading-relaxed">
                {project.problemStatement}
              </p>
            </div>

            <div className="pt-3 border-t border-[#242936]">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#E5A93C] font-bold mb-1">
                Architecture Objectives
              </div>
              <p className="text-sm text-[#9BA1AE] leading-relaxed">
                {project.objectives}
              </p>
            </div>
          </div>

          {/* Verified Features */}
          {project.verifiedFeatures && project.verifiedFeatures.length > 0 && (
            <div className="flex flex-col gap-2.5">
              <div className="font-mono text-xs uppercase tracking-wider text-[#EFE9E0] font-bold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                <span>Verified Shipped Features</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-[#9BA1AE]">
                {project.verifiedFeatures.map((feat, i) => (
                  <li
                    key={i}
                    className="p-2.5 rounded-[2px] border border-[#242936] bg-[#101218] flex items-start gap-2"
                  >
                    <span className="text-[#34D399] font-bold">✓</span>
                    <span className="text-[#EFE9E0]">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Key Engineering Challenge & Solution */}
          {project.challenges && project.challenges.length > 0 && (
            <div className="p-4 rounded-[2px] border-l-2 border-[#E5A93C] bg-[#161A22] border-r border-y border-[#242936] flex flex-col gap-1.5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#E5A93C] font-bold">
                Critical Engineering Challenge
              </div>
              <div className="text-xs font-semibold text-[#EFE9E0]">
                {project.challenges[0].challenge}
              </div>
              <div className="text-xs text-[#9BA1AE] leading-relaxed">
                <strong>Solution:</strong> {project.challenges[0].solution}
              </div>
            </div>
          )}
        </div>

        {/* Right Column (5 cols): Interactive Architecture Layer Workbench */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <ArchitecturalPlate elevated className="p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-[#242936] pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#EFE9E0] font-bold">
                System Topology Layers
              </span>
              <span className="font-mono text-[10px] text-[#60A5FA] uppercase tracking-wider">
                Interactive Inspector
              </span>
            </div>

            {/* Layer Toggles */}
            {layers.length > 0 && (
              <div className="flex flex-col gap-2">
                <div className="text-[11px] font-mono text-[#9BA1AE] mb-1">
                  Select Architectural Tier:
                </div>
                <div className="grid grid-cols-3 gap-1.5 font-mono text-[11px]">
                  {layers.map((layer, idx) => {
                    const isSelected = idx === selectedLayerIndex;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => setSelectedLayerIndex(idx)}
                        className={`p-2 rounded-[2px] border text-left transition-colors min-h-[44px] flex flex-col justify-center ${
                          isSelected
                            ? 'bg-[#101218] border-[#FF5C00] text-[#FF5C00] font-bold shadow-[0_0_8px_rgba(255,92,0,0.15)]'
                            : 'bg-[#101218]/60 border-[#242936] text-[#9BA1AE] hover:text-[#EFE9E0] hover:border-[#9BA1AE]'
                        }`}
                      >
                        <span className="text-[9px] uppercase tracking-wider opacity-75">
                          Tier 0{idx + 1}
                        </span>
                        <span className="truncate">{layer.layerName.split(' ')[0]}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Layer Details */}
                {activeLayer && (
                  <div className="mt-3 p-3.5 rounded-[2px] bg-[#101218] border border-[#242936] flex flex-col gap-2 font-mono text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#FF5C00]">
                        {activeLayer.layerName}
                      </span>
                      <VerificationBadge status={activeLayer.verificationStatus} />
                    </div>
                    <div className="text-[#EFE9E0] font-semibold text-[11px]">
                      Stack: <span className="text-[#E5A93C]">{activeLayer.technology}</span>
                    </div>
                    <p className="text-[#9BA1AE] text-[11px] leading-relaxed pt-1 border-t border-[#242936]/60">
                      {activeLayer.summary}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Verified Tech Stack Chips */}
            <div className="pt-3 border-t border-[#242936] flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#9BA1AE]">
                Verified Implementation Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech.name}
                    className="font-mono text-[10px] px-2 py-0.5 rounded-[2px] bg-[#101218] border border-[#242936] text-[#EFE9E0]"
                    title={`${tech.role} — ${tech.justification}`}
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Evidence Status Callout */}
            <div className="p-3 rounded-[2px] bg-[#101218] border border-[#242936] flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#E5A93C]" />
                <span className="text-[#9BA1AE]">Evidence Status:</span>
              </div>
              <span className="text-[#EFE9E0]">
                {project.verificationState === 'verified'
                  ? 'Code Verified'
                  : 'Awaiting Owner Screenshots'}
              </span>
            </div>

            {/* Forensic Detail Deep-Link */}
            <Link
              href={`/projects/${project.slug}`}
              className="w-full py-2.5 rounded-[2px] bg-[#161A22] border border-[#242936] hover:border-[#FF5C00] text-[#EFE9E0] hover:text-[#FF5C00] font-mono text-xs font-bold uppercase tracking-wider text-center transition-colors min-h-[44px] flex items-center justify-center gap-2"
            >
              <span>Examine Architecture & Test Strategy</span>
              <span>→</span>
            </Link>
          </ArchitecturalPlate>
        </div>
      </div>
    </article>
  );
}
