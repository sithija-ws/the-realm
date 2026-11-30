// ==============================================================================
// THE SIGNAL — Zone E: Engineering Capability Matrix
// Three-Tier Honesty Protocol: Applied Projects | Academic Foundations | Active Horizons
// Architectural Brutalism × Live Engineering Workbench
// ==============================================================================

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { SkillItem } from '@/types/content';
import { SectionShell, ArchitecturalPlate } from '@/components/primitives/BasaltPrimitives';

interface SignalCapabilityMatrixProps {
  skills: readonly SkillItem[];
}

export function SignalCapabilityMatrix({ skills }: SignalCapabilityMatrixProps) {
  const [selectedSkillSlug, setSelectedSkillSlug] = useState<string | null>(null);

  const appliedSkills = skills.filter((s) => s.level === 'applied');
  const foundationalSkills = skills.filter((s) => s.level === 'foundational');
  const exploringSkills = skills.filter((s) => s.level === 'exploring');

  const selectedSkill = skills.find((s) => s.slug === selectedSkillSlug);

  return (
    <SectionShell id="capabilities" ariaLabelledBy="capabilities-heading" className="py-12 sm:py-16">
      <div className="w-full flex items-center justify-between gap-4 border-b border-[#242936] pb-3 mb-8">
        <span className="font-mono text-xs uppercase tracking-wider text-[#9BA1AE]">
          Technical Capabilities
        </span>
        <span className="font-mono text-xs text-[#9BA1AE] hidden sm:inline">
          Hands-on Code & Academic Foundations
        </span>
      </div>

      <div className="flex flex-col gap-3 mb-10">
        <h2
          id="capabilities-heading"
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#EFE9E0]"
        >
          Engineering Capabilities Matrix
        </h2>
        <p className="font-mono text-sm text-[#9BA1AE] max-w-[72ch] leading-relaxed">
          A clear breakdown of technical competencies. Applied tools are backed by working code in real projects, foundational principles by undergraduate computing curricula, and active topics by ongoing exploration and learning.
        </p>
      </div>

      {/* 3-Column Architectural Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
        {/* Tier 1: Applied in Shipped Projects */}
        <ArchitecturalPlate elevated className="p-6 flex flex-col gap-5 border border-[#242936] border-t-2 border-t-[#FF5C00]">
          <div className="flex items-center justify-between border-b border-[#242936] pb-3">
            <div>
              <span className="font-mono text-[10px] text-[#FF5C00] uppercase font-semibold tracking-wider block">
                Applied in Projects
              </span>
              <h3 className="font-display text-lg font-bold text-[#EFE9E0]">
                Shipped Code
              </h3>
            </div>
            <span className="font-mono text-xs text-[#EFE9E0] font-bold px-2 py-0.5 rounded bg-[#101218] border border-[#242936]">
              {appliedSkills.length}
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {appliedSkills.map((skill) => {
              const isSelected = selectedSkillSlug === skill.slug;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedSkillSlug(isSelected ? null : skill.slug)}
                  className={`p-3 rounded-[2px] border text-left transition-all ${isSelected
                    ? 'bg-[#101218] border-[#FF5C00] shadow-[0_0_8px_rgba(255,92,0,0.15)]'
                    : 'bg-[#101218]/80 border-[#242936] hover:border-[#9BA1AE]'
                    }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs font-semibold text-[#EFE9E0]">
                    <span>{skill.name}</span>
                    <span className="text-[10px] text-[#FF5C00]">
                      {skill.associatedProjectSlugs?.length || 0} builds
                    </span>
                  </div>
                  <p className="text-[11px] text-[#9BA1AE] mt-1 line-clamp-2 leading-relaxed">
                    {skill.description}
                  </p>
                </button>
              );
            })}
          </div>
        </ArchitecturalPlate>

        {/* Tier 2: Academic Computing Foundations */}
        <ArchitecturalPlate elevated className="p-6 flex flex-col gap-5 border border-[#242936] border-t-2 border-t-[#E5A93C]">
          <div className="flex items-center justify-between border-b border-[#242936] pb-3">
            <div>
              <span className="font-mono text-[10px] text-[#E5A93C] uppercase font-semibold tracking-wider block">
                Academic Curriculum
              </span>
              <h3 className="font-display text-lg font-bold text-[#EFE9E0]">
                Computing Foundations
              </h3>
            </div>
            <span className="font-mono text-xs text-[#EFE9E0] font-bold px-2 py-0.5 rounded bg-[#101218] border border-[#242936]">
              {foundationalSkills.length}
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {foundationalSkills.map((skill) => {
              const isSelected = selectedSkillSlug === skill.slug;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedSkillSlug(isSelected ? null : skill.slug)}
                  className={`p-3 rounded-[2px] border text-left transition-all ${isSelected
                    ? 'bg-[#101218] border-[#E5A93C] shadow-[0_0_8px_rgba(229,169,60,0.15)]'
                    : 'bg-[#101218]/80 border-[#242936] hover:border-[#9BA1AE]'
                    }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs font-semibold text-[#EFE9E0]">
                    <span>{skill.name}</span>
                    <span className="text-[10px] text-[#E5A93C]">Academic</span>
                  </div>
                  <p className="text-[11px] text-[#9BA1AE] mt-1 line-clamp-2 leading-relaxed">
                    {skill.description}
                  </p>
                </button>
              );
            })}
          </div>
        </ArchitecturalPlate>

        {/* Tier 3: Active Horizons & Exploration */}
        <ArchitecturalPlate elevated className="p-6 flex flex-col gap-5 border border-[#242936] border-t-2 border-t-[#60A5FA]">
          <div className="flex items-center justify-between border-b border-[#242936] pb-3">
            <div>
              <span className="font-mono text-[10px] text-[#60A5FA] uppercase font-semibold tracking-wider block">
                Continuous Learning
              </span>
              <h3 className="font-display text-lg font-bold text-[#EFE9E0]">
                Currently Exploring
              </h3>
            </div>
            <span className="font-mono text-xs text-[#EFE9E0] font-bold px-2 py-0.5 rounded bg-[#101218] border border-[#242936]">
              {exploringSkills.length}
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {exploringSkills.map((skill) => {
              const isSelected = selectedSkillSlug === skill.slug;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedSkillSlug(isSelected ? null : skill.slug)}
                  className={`p-3 rounded-[2px] border text-left transition-all ${isSelected
                    ? 'bg-[#101218] border-[#60A5FA] shadow-[0_0_8px_rgba(96,165,250,0.15)]'
                    : 'bg-[#101218]/80 border-[#242936] hover:border-[#9BA1AE]'
                    }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs font-semibold text-[#EFE9E0]">
                    <span>{skill.name}</span>
                    <span className="text-[10px] text-[#60A5FA]">Exploring</span>
                  </div>
                  <p className="text-[11px] text-[#9BA1AE] mt-1 line-clamp-2 leading-relaxed">
                    {skill.description}
                  </p>
                </button>
              );
            })}
          </div>
        </ArchitecturalPlate>
      </div>

      {/* Selected Skill Inspector Box */}
      {selectedSkill && (
        <div className="mt-8 p-5 sm:p-6 rounded-[2px] border border-[#242936] bg-[#161A22] animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#242936] pb-3 mb-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs uppercase px-2 py-0.5 rounded-[2px] bg-[#101218] border border-[#242936] text-[#FF5C00] font-bold">
                {selectedSkill.level.toUpperCase()}
              </span>
              <h4 className="font-display text-xl font-bold text-[#EFE9E0]">
                {selectedSkill.name}
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setSelectedSkillSlug(null)}
              className="font-mono text-xs text-[#9BA1AE] hover:text-[#EFE9E0] min-h-[36px] flex items-center"
            >
              Close Inspector ✕
            </button>
          </div>

          <p className="text-sm text-[#EFE9E0] leading-relaxed mb-4">
            {selectedSkill.description}
          </p>

          {selectedSkill.associatedProjectSlugs && selectedSkill.associatedProjectSlugs.length > 0 && (
            <div className="flex flex-col gap-2 pt-3 border-t border-[#242936]">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#9BA1AE]">
                Verified Project Implementations:
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedSkill.associatedProjectSlugs.map((slug) => (
                  <Link
                    key={slug}
                    href={`/projects/${slug}`}
                    className="font-mono text-xs px-2.5 py-1 rounded-[2px] bg-[#101218] border border-[#242936] text-[#FF5C00] hover:border-[#FF5C00] transition-colors"
                  >
                    {slug} ↗
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </SectionShell>
  );
}
