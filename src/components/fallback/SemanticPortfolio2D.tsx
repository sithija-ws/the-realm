// ==============================================================================
// THE REALM — Semantic 2D Experience (Complete Structural Portfolio)
// ==============================================================================

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePortfolioStore } from '@/stores/portfolioStore';
import { useDeviceTier } from '@/hooks/useDeviceTier';
import type { 
  ProfileData, 
  SkillItem, 
  ProjectCaseStudy, 
  TimelineEntry, 
  ArchitectureDecisionRecord, 
  SiteConfiguration 
} from '@/types/content';
import type { ChapterId } from '@/types/store';

interface SemanticPortfolioProps {
  profile: ProfileData;
  skills: SkillItem[];
  projects: ProjectCaseStudy[];
  timeline: TimelineEntry[];
  adrs: ArchitectureDecisionRecord[];
  siteConfig: SiteConfiguration;
}

export function SemanticPortfolio2D({
  profile,
  skills,
  projects,
  timeline,
  adrs,
  siteConfig,
}: SemanticPortfolioProps) {
  const [selectedSkillCategory, setSelectedSkillCategory] = useState<string>('all');
  const [expandedProject, setExpandedProject] = useState<string | null>(projects[0]?.id || null);
  const [copyStatus, setCopyStatus] = useState<string | null>(null);

  const setActiveChapter = usePortfolioStore((s) => s.setActiveChapter);
  const { profile: deviceProfile, setModePreference } = useDeviceTier();

  // ScrollSpy using IntersectionObserver to update activeChapter in HUD
  useEffect(() => {
    const chapterIds: ChapterId[] = [
      'entrance',
      'origin',
      'knowledge',
      'projects',
      'chamber',
      'timeline',
      'portal',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id as ChapterId);
          }
        });
      },
      {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0,
      }
    );

    chapterIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [setActiveChapter]);

  // Handle email copy
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contactEmail);
      setCopyStatus('Copied to clipboard!');
      setTimeout(() => setCopyStatus(null), 2500);
    } catch {
      setCopyStatus('Email: ' + profile.contactEmail);
    }
  };

  const filteredSkills =
    selectedSkillCategory === 'all'
      ? skills
      : skills.filter((s) => s.category === selectedSkillCategory);

  return (
    <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 py-20 flex flex-col gap-32">
      {/* Chapter 0: Diagnostic Telemetry Banner (#boot) */}
      <section
        id="boot"
        aria-label="System Diagnostic Telemetry"
        className="p-4 sm:p-5 rounded-lg border border-[#26262e] bg-[#111116]/80 text-xs font-mono flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-[#f4ede4] font-bold">SYSTEM BOOT TELEMETRY</span>
            <span className="text-[10px] text-[#6b7280]">(Adaptive Visual Heuristic)</span>
          </div>
          <p className="text-[#9ca3af]">
            Tier: <span className="text-[#ff5c00] font-semibold">{deviceProfile.tier.toUpperCase()}</span> | Mode:{' '}
            <span className="text-[#f59e0b] font-semibold">{deviceProfile.effectiveMode.toUpperCase()}</span> | WebGL2:{' '}
            <span className={deviceProfile.isWebGL2 ? 'text-emerald-400' : 'text-rose-400'}>
              {deviceProfile.isWebGL2 ? 'Available' : 'Unavailable'}
            </span>{' '}
            | Reduced Motion:{' '}
            <span className={deviceProfile.isReducedMotion ? 'text-purple-400' : 'text-[#9ca3af]'}>
              {deviceProfile.isReducedMotion ? 'Active' : 'Inactive'}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          {deviceProfile.effectiveMode === '3d' ? (
            <button
              type="button"
              onClick={() => setModePreference('2d')}
              className="px-3 py-1.5 rounded border border-[#26262e] bg-[#070709] text-[#f4ede4] hover:border-[#ff5c00] hover:text-[#ff5c00] transition-colors"
            >
              Switch to 2D Mode (Zero GPU)
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setModePreference('3d')}
              className="px-3 py-1.5 rounded border border-[#26262e] bg-[#070709] text-[#f4ede4] hover:border-[#ff5c00] hover:text-[#ff5c00] transition-colors"
            >
              Enable 3D Spatial Track
            </button>
          )}
        </div>
      </section>

      {/* Chapter 1: The Entrance (#entrance) */}
      <section
        id="entrance"
        aria-labelledby="entrance-heading"
        className="flex flex-col gap-8 pt-8 sm:pt-16"
      >
        <div className="flex flex-col gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-[#ff5c00]">
            Chapter 01 // The Entrance
          </span>
          <h1
            id="entrance-heading"
            className="font-display text-4xl sm:text-6xl md:text-7xl font-bold leading-tight text-[#f4ede4] tracking-tight max-w-4xl"
          >
            {siteConfig.heroTitle}
          </h1>
          <p className="font-mono text-sm sm:text-base text-[#f59e0b] font-medium tracking-wide">
            {profile.title}
          </p>
        </div>

        <p className="text-lg sm:text-xl text-[#9ca3af] max-w-3xl leading-relaxed">
          {profile.headline}
        </p>

        <blockquote className="border-l-2 border-[#ff5c00] pl-4 italic text-[#f4ede4] font-mono text-sm sm:text-base max-w-2xl bg-[#111116]/30 py-2">
          &ldquo;{profile.engineeringPhilosophy}&rdquo;
        </blockquote>

        <div className="flex flex-wrap items-center gap-4 pt-4 font-mono text-xs">
          <a
            href="#projects"
            className="px-5 py-2.5 rounded bg-[#ff5c00] text-white font-medium hover:bg-[#e05200] transition-colors shadow-[0_0_12px_rgba(255,92,0,0.25)]"
          >
            Explore Projects ({projects.length}) ↓
          </a>
          <a
            href="#knowledge"
            className="px-5 py-2.5 rounded border border-[#26262e] bg-[#111116] text-[#f4ede4] hover:border-[#ff5c00] transition-colors"
          >
            Competency Matrix ↓
          </a>
          <Link
            href="/resume"
            className="px-5 py-2.5 rounded border border-[#26262e] bg-[#111116] text-[#f59e0b] hover:border-[#f59e0b] transition-colors"
          >
            Printable Resume (CV) →
          </Link>
        </div>
      </section>

      {/* Chapter 2: The Origin (#origin) */}
      <section
        id="origin"
        aria-labelledby="origin-heading"
        className="flex flex-col gap-8 scroll-mt-24 border-t border-[#26262e]/60 pt-16"
      >
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-[#ff5c00]">
            Chapter 02 // The Origin
          </span>
          <h2
            id="origin-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#f4ede4]"
          >
            Foundations & Systems Mindset
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed">
          <div className="p-6 rounded-lg border border-[#26262e] bg-[#111116] flex flex-col gap-4">
            <h3 className="font-display text-lg font-bold text-[#f4ede4]">
              Academic Background & Specialization
            </h3>
            <p className="text-[#9ca3af]">
              Currently pursuing a <strong>{profile.education.degree}</strong> with specialization in{' '}
              <strong className="text-[#f59e0b]">{profile.education.specialization}</strong> at{' '}
              {profile.education.institution}.
            </p>
            <p className="text-[#9ca3af]">
              Grounded in rigorous core fundamentals: discrete mathematics, memory architecture,
              database management internals, operating system primitives, and algorithm design.
            </p>
          </div>

          <div className="p-6 rounded-lg border border-[#26262e] bg-[#111116] flex flex-col gap-4">
            <h3 className="font-display text-lg font-bold text-[#f4ede4]">
              Engineering Mindset & Craftsmanship
            </h3>
            <p className="text-[#9ca3af]">
              Software engineering is not about accumulating framework buzzwords; it is about mechanical sympathy
              for the computer, designing systems that fail gracefully, and making deliberate trade-offs under constraints.
            </p>
            <p className="text-[#9ca3af]">
              Committed to defensive programming, strict typing, observable architecture, automated test suites,
              and honest documentation.
            </p>
          </div>
        </div>
      </section>

      {/* Chapter 3: The Knowledge Realm (#knowledge) */}
      <section
        id="knowledge"
        aria-labelledby="knowledge-heading"
        className="flex flex-col gap-8 scroll-mt-24 border-t border-[#26262e]/60 pt-16"
      >
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-[#ff5c00]">
            Chapter 03 // The Knowledge Realm
          </span>
          <h2
            id="knowledge-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#f4ede4]"
          >
            Technical Competency Matrix
          </h2>
          <p className="text-sm text-[#9ca3af] max-w-2xl">
            Governed by the <strong>Three-Tier Honesty Protocol</strong>. No vanity percentages or arbitrary full-stack radar charts.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          {[
            { id: 'all', label: 'All Sanctuaries' },
            { id: 'languages', label: 'Runtime & Languages' },
            { id: 'foundations', label: 'CS Foundations' },
            { id: 'systems', label: 'Systems & Architecture' },
            { id: 'ai', label: 'Intelligent Systems & AI' },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedSkillCategory(cat.id)}
              className={`px-3 py-1.5 rounded transition-colors ${
                selectedSkillCategory === cat.id
                  ? 'bg-[#ff5c00] text-white font-bold'
                  : 'bg-[#111116] text-[#9ca3af] border border-[#26262e] hover:text-[#f4ede4]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkills.map((skill) => (
            <article
              key={skill.id}
              className="p-5 rounded-lg border border-[#26262e] bg-[#111116] flex flex-col justify-between gap-4 hover:border-[#3f3f4e] transition-colors"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-semibold text-base text-[#f4ede4]">
                    {skill.name}
                  </h3>
                  <span
                    className={`font-mono text-[10px] uppercase px-2 py-0.5 rounded border font-semibold ${
                      skill.level === 'applied'
                        ? 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10'
                        : skill.level === 'foundational'
                        ? 'border-sky-500/40 text-sky-400 bg-sky-500/10'
                        : 'border-purple-500/40 text-purple-400 bg-purple-500/10'
                    }`}
                  >
                    {skill.level}
                  </span>
                </div>
                <p className="text-xs text-[#9ca3af] leading-relaxed">{skill.description}</p>
              </div>

              <div className="pt-2 border-t border-[#26262e]/50 flex items-center justify-between text-[11px] font-mono text-[#6b7280]">
                <span>
                  {skill.level === 'applied'
                    ? 'Applied in Software'
                    : skill.level === 'foundational'
                    ? 'Academic Coursework'
                    : 'Active Exploration'}
                </span>
                {skill.associatedProjectSlugs && skill.associatedProjectSlugs.length > 0 && (
                  <span className="text-[#f59e0b]">Implemented in Project</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Chapter 4: The Worlds Built (#projects) */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="flex flex-col gap-8 scroll-mt-24 border-t border-[#26262e]/60 pt-16"
      >
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-[#ff5c00]">
            Chapter 04 // The Worlds Built
          </span>
          <h2
            id="projects-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#f4ede4]"
          >
            Forensic Project Case Studies
          </h2>
          <p className="text-sm text-[#9ca3af] max-w-2xl">
            Detailed engineering breakdowns documenting real problems, system topologies, challenges, defensive security practices, and measured results.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {projects.map((project) => {
            const isExpanded = expandedProject === project.id;
            return (
              <article
                key={project.id}
                className="rounded-xl border border-[#26262e] bg-[#111116] overflow-hidden transition-all"
              >
                {/* Project Header Card */}
                <div className="p-6 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#f59e0b] uppercase tracking-wide">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-emerald-400">
                      ● Status: {project.publicationStatus}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#f4ede4]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover:text-[#ff5c00] transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="text-sm text-[#9ca3af] leading-relaxed max-w-4xl">
                    {project.summary}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech.name}
                        className="font-mono text-[11px] px-2.5 py-1 rounded bg-[#070709] border border-[#26262e] text-[#9ca3af]"
                      >
                        {tech.name}
                      </span>
                    ))}
                  </div>

                  {/* Actions & Expansion Toggle */}
                  <div className="pt-4 border-t border-[#26262e]/60 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
                    <button
                      type="button"
                      onClick={() => setExpandedProject(isExpanded ? null : project.id)}
                      className="text-[#ff5c00] hover:underline flex items-center gap-1 font-semibold"
                      aria-expanded={isExpanded}
                    >
                      {isExpanded ? 'Collapse Forensic Specs ▲' : 'View Full Forensic Specs ▼'}
                    </button>

                    <div className="flex items-center gap-4">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="text-[#f4ede4] hover:text-[#ff5c00] transition-colors"
                      >
                        Dedicated Detail Page →
                      </Link>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#9ca3af] hover:text-white transition-colors"
                        >
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Expanded Forensic Specifications Drawer */}
                {isExpanded && (
                  <div className="p-6 bg-[#0c0c10] border-t border-[#26262e] flex flex-col gap-8 text-xs leading-relaxed animate-in fade-in duration-200">
                    {/* 1. Problem & Objectives */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <span className="font-mono uppercase text-[#ff5c00] font-bold">Problem Statement</span>
                        <p className="text-[#9ca3af]">{project.problemStatement}</p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <span className="font-mono uppercase text-[#f59e0b] font-bold">Objectives</span>
                        <p className="text-[#9ca3af]">{project.objectives}</p>
                      </div>
                    </div>

                    {/* 2. Architecture & Challenges */}
                    <div className="flex flex-col gap-4">
                      <span className="font-mono uppercase text-[#f4ede4] font-bold">
                        Architecture & Technical Challenges
                      </span>
                      <p className="text-[#9ca3af]">{project.architectureSummary}</p>
                      <div className="flex flex-col gap-3">
                        {project.challenges.map((c, i) => (
                          <div key={i} className="p-3 rounded border border-[#26262e] bg-[#111116] flex flex-col gap-1">
                            <span className="text-[#f4ede4] font-semibold">{c.challenge}</span>
                            <span className="text-[#9ca3af]">Solution: {c.solution}</span>
                            <span className="text-[#f59e0b] font-mono">Impact: {c.technicalImpact}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 3. Security & Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#26262e]/50">
                      <div className="flex flex-col gap-2">
                        <span className="font-mono uppercase text-emerald-400 font-bold">Defensive Security</span>
                        <ul className="list-disc pl-4 text-[#9ca3af] space-y-1">
                          {project.securityPractices.map((sec, i) => (
                            <li key={i}>{sec}</li>
                          ))}
                        </ul>
                      </div>

                      {project.performanceMetrics && (
                        <div className="flex flex-col gap-2">
                          <span className="font-mono uppercase text-sky-400 font-bold">Measured Performance</span>
                          <div className="grid grid-cols-2 gap-2">
                            {project.performanceMetrics.map((m, i) => (
                              <div key={i} className="p-2 rounded bg-[#111116] border border-[#26262e]">
                                <div className="text-[10px] text-[#6b7280]">{m.metric}</div>
                                <div className="font-mono font-bold text-[#f4ede4]">{m.value}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Chapter 5: The Engineering Chamber (#chamber) */}
      <section
        id="chamber"
        aria-labelledby="chamber-heading"
        className="flex flex-col gap-8 scroll-mt-24 border-t border-[#26262e]/60 pt-16"
      >
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-[#ff5c00]">
            Chapter 05 // The Engineering Chamber
          </span>
          <h2
            id="chamber-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#f4ede4]"
          >
            Architecture Decision Records (ADRs)
          </h2>
          <p className="text-sm text-[#9ca3af] max-w-2xl">
            Real architectural decisions, contextual constraints, rejected alternatives, and measured consequences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {adrs.map((adr) => (
            <article
              key={adr.id}
              className="p-6 rounded-lg border border-[#26262e] bg-[#111116] flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#9ca3af]">{adr.slug}</span>
                  <span className="text-emerald-400 font-bold uppercase">{adr.status}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#f4ede4]">
                  {adr.title}
                </h3>
                <p className="text-xs text-[#9ca3af] leading-relaxed">
                  <strong>Decision:</strong> {adr.decision}
                </p>
              </div>

              <div className="pt-4 border-t border-[#26262e]/50 flex flex-col gap-2 text-xs">
                <span className="font-mono text-[#f59e0b] font-semibold">Positive Consequences:</span>
                <ul className="list-disc pl-4 text-[#9ca3af] space-y-1">
                  {adr.consequences.positive.map((pos, i) => (
                    <li key={i}>{pos}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Chapter 6: The Expedition Log (#timeline) */}
      <section
        id="timeline"
        aria-labelledby="timeline-heading"
        className="flex flex-col gap-8 scroll-mt-24 border-t border-[#26262e]/60 pt-16"
      >
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-[#ff5c00]">
            Chapter 06 // The Expedition Log
          </span>
          <h2
            id="timeline-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#f4ede4]"
          >
            Chronological Journey
          </h2>
          <p className="text-sm text-[#9ca3af] max-w-2xl">
            Academic milestones, technical breakthroughs, and critical engineering hurdles overcome.
          </p>
        </div>

        <div className="flex flex-col border-l-2 border-[#26262e] ml-2 sm:ml-4 pl-6 sm:pl-8 gap-8">
          {timeline.map((entry) => (
            <div key={entry.id} className="relative flex flex-col gap-2">
              <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#ff5c00] bg-[#070709]" />
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="text-[#ff5c00] font-bold">{entry.dateDisplay}</span>
                <span className="text-[#6b7280]">[{entry.category.toUpperCase()}]</span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#f4ede4]">
                {entry.title}
              </h3>
              <p className="text-sm text-[#9ca3af] leading-relaxed max-w-3xl">
                {entry.description}
              </p>
              <p className="text-xs font-mono text-[#f59e0b]">
                <strong>Takeaway:</strong> {entry.takeaway}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Chapter 7: The Final Portal (#portal) */}
      <footer
        id="portal"
        aria-labelledby="portal-heading"
        className="flex flex-col gap-8 scroll-mt-24 border-t border-[#26262e]/60 pt-16 pb-12"
      >
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-[#ff5c00]">
            Chapter 07 // The Final Portal
          </span>
          <h2
            id="portal-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#f4ede4]"
          >
            Transmission & Collaboration
          </h2>
          <p className="text-sm text-[#9ca3af] max-w-2xl">
            Direct communication channels for engineering opportunities, system discussions, or collaborative ventures.
          </p>
        </div>

        <div className="p-8 rounded-xl border border-[#26262e] bg-[#111116] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs text-[#9ca3af]">Direct Contact Gateway</span>
            <span className="font-display text-xl sm:text-2xl font-bold text-[#f4ede4]">
              {profile.contactEmail}
            </span>
            {copyStatus && (
              <span className="font-mono text-xs text-emerald-400 font-semibold animate-in fade-in">
                {copyStatus}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-4 py-2 rounded bg-[#ff5c00] text-white font-medium hover:bg-[#e05200] transition-colors"
            >
              Copy Email Address
            </button>
            <a
              href={`mailto:${profile.contactEmail}`}
              className="px-4 py-2 rounded border border-[#26262e] bg-[#070709] text-[#f4ede4] hover:border-[#ff5c00] transition-colors"
            >
              Open Mail Client ↗
            </a>
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded border border-[#26262e] bg-[#070709] text-[#f4ede4] hover:border-[#ff5c00] transition-colors"
              >
                GitHub Profile ↗
              </a>
            )}
            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded border border-[#26262e] bg-[#070709] text-[#f4ede4] hover:border-[#ff5c00] transition-colors"
              >
                LinkedIn ↗
              </a>
            )}
          </div>
        </div>

        {/* Parting Ethos & Copyright */}
        <div className="pt-8 border-t border-[#26262e]/40 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#6b7280]">
          <div>
            <span>THE REALM // Systems Engineering Portfolio</span>
          </div>
          <div>
            <span>Built with Next.js 15, Strict TypeScript & Resilient Fallbacks</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
