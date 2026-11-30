// ==============================================================================
// THE SIGNAL — Page 02: Dedicated Project Directory Component (Elite Workbench)
// Filterable by classification & technology, clean cards, honest evidence indicators.
// ==============================================================================

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { ProjectCaseStudy } from '@/types/content';
import { ArchitecturalPlate, VerificationBadge } from '@/components/primitives/BasaltPrimitives';

interface ProjectDirectoryViewProps {
  projects: readonly ProjectCaseStudy[];
}

type ClassificationFilter = 'all' | 'flagship' | 'focused-build';

export function ProjectDirectoryView({ projects }: ProjectDirectoryViewProps) {
  const [filter, setFilter] = useState<ClassificationFilter>('all');
  const [techFilter, setTechFilter] = useState<string>('all');

  // Exclude architecture study from standard software build count
  const primaryBuilds = projects.filter((p) => p.classification !== 'architecture-study');
  const architectureStudy = projects.find((p) => p.classification === 'architecture-study');

  // Extract unique technologies from primary builds
  const allTechs = Array.from(
    new Set(
      primaryBuilds.flatMap((p) => p.techStack.map((t) => t.name))
    )
  ).sort();

  const filteredProjects = primaryBuilds.filter((p) => {
    const matchesClassification = filter === 'all' || p.classification === filter;
    const matchesTech =
      techFilter === 'all' ||
      p.techStack.some((t) => t.name.toLowerCase() === techFilter.toLowerCase());
    return matchesClassification && matchesTech;
  });

  return (
    <div className="flex flex-col gap-8">
      {/* Filter Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-[2px] bg-[#101218] border border-[#242936]">
        {/* Classification Tabs */}
        <div className="flex items-center gap-1.5 font-mono text-xs flex-wrap">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-[2px] transition-colors min-h-[36px] ${
              filter === 'all'
                ? 'bg-[#161A22] text-[#EFE9E0] border border-[#FF5C00]/40 font-semibold'
                : 'text-[#9BA1AE] hover:text-[#EFE9E0]'
            }`}
          >
            All Software ({primaryBuilds.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('flagship')}
            className={`px-3 py-1.5 rounded-[2px] transition-colors min-h-[36px] ${
              filter === 'flagship'
                ? 'bg-[#161A22] text-[#FF5C00] border border-[#FF5C00]/50 font-semibold'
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
                ? 'bg-[#161A22] text-[#E5A93C] border border-[#E5A93C]/50 font-semibold'
                : 'text-[#9BA1AE] hover:text-[#EFE9E0]'
            }`}
          >
            Focused Builds (2)
          </button>
        </div>

        {/* Technology Filter Dropdown */}
        <div className="flex items-center gap-2 font-mono text-xs">
          <label htmlFor="tech-filter" className="text-[#9BA1AE] whitespace-nowrap">
            Filter Stack:
          </label>
          <select
            id="tech-filter"
            value={techFilter}
            onChange={(e) => setTechFilter(e.target.value)}
            className="px-2.5 py-1.5 rounded-[2px] bg-[#161A22] border border-[#242936] text-[#EFE9E0] outline-none focus:border-[#FF5C00] min-h-[36px] cursor-pointer"
          >
            <option value="all">All Stacks ({allTechs.length})</option>
            {allTechs.map((tech) => (
              <option key={tech} value={tech}>
                {tech}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {filteredProjects.map((project, idx) => {
          const isFlagship = project.classification === 'flagship';
          return (
            <ArchitecturalPlate
              key={project.id}
              elevated
              className={`p-6 sm:p-7 flex flex-col justify-between gap-6 border border-[#242936] hover:border-[#3f4556] transition-all duration-200 ${
                isFlagship ? 'border-t-2 border-t-[#FF5C00]' : 'border-t-2 border-t-[#E5A93C]'
              }`}
            >
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#FF5C00]">
                      0{idx + 1}.
                    </span>
                    <span
                      className={`font-mono text-[10px] px-2 py-0.5 rounded-[2px] border uppercase font-bold ${
                        isFlagship
                          ? 'border-[#FF5C00]/30 text-[#FF5C00] bg-[#FF5C00]/10'
                          : 'border-[#E5A93C]/30 text-[#E5A93C] bg-[#E5A93C]/10'
                      }`}
                    >
                      {project.classification}
                    </span>
                  </div>

                  <VerificationBadge
                    status={project.verificationState || 'awaiting-owner-evidence'}
                  />
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[#EFE9E0] tracking-tight hover:text-[#FF5C00] transition-colors">
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>
                  {project.tagline && (
                    <p className="font-mono text-xs text-[#9BA1AE] mt-1 leading-snug">{project.tagline}</p>
                  )}
                </div>

                <p className="text-xs text-[#9BA1AE] leading-relaxed line-clamp-3">
                  {project.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#242936] flex flex-col gap-3.5">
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
                    className="font-mono text-xs text-[#FF5C00] hover:underline flex items-center gap-1.5 min-h-[36px]"
                  >
                    <span>Inspect Forensic Case Study</span>
                    <span>→</span>
                  </Link>
                  <span className="font-mono text-[10px] text-[#9BA1AE] uppercase">
                    {project.category}
                  </span>
                </div>
              </div>
            </ArchitecturalPlate>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <div className="p-8 text-center rounded-[2px] bg-[#101218] border border-[#242936] font-mono text-sm text-[#9BA1AE]">
          No projects match the selected filters.
        </div>
      )}

      {/* Dedicated Architecture Study Notice (The Realm) */}
      {architectureStudy && (
        <div className="mt-8 p-6 rounded-[2px] border border-[#242936] bg-[#101218] flex flex-col md:flex-row md:items-center justify-between gap-6 border-l-4 border-l-[#60A5FA]">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <div className="flex items-center gap-2 font-mono text-xs flex-wrap">
              <span className="px-2 py-0.5 rounded-[2px] border border-[#60A5FA]/40 bg-[#60A5FA]/10 text-[#60A5FA] uppercase font-bold">
                Architecture Study
              </span>
              <span className="text-[#9BA1AE] text-[11px]">
                (Dedicated WebGL Prototype // Not counted as primary software build)
              </span>
            </div>
            <h4 className="font-display text-xl font-bold text-[#EFE9E0]">
              {architectureStudy.title}
            </h4>
            <p className="text-xs text-[#9BA1AE] leading-relaxed">
              {architectureStudy.summary}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 flex-wrap">
            <Link
              href={`/projects/${architectureStudy.slug}`}
              className="font-mono text-xs px-4 py-2 rounded-[2px] border border-[#242936] bg-[#161A22] text-[#EFE9E0] hover:border-[#60A5FA] transition-colors min-h-[40px] flex items-center"
            >
              Examine Study ↗
            </Link>
            <Link
              href="/explore"
              prefetch={false}
              className="font-mono text-xs px-4 py-2 rounded-[2px] bg-[#FF5C00] text-[#08090C] hover:bg-[#ff7526] font-bold transition-colors min-h-[40px] flex items-center"
            >
              Launch 3D Realm →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
