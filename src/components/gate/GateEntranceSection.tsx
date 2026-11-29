// ==============================================================================
// THE REALM — Chapter 1: The Gate Entrance Section (Semantic DOM Layer)
// Verified academic and software engineering identity reveal, brutalist typography,
// and high-contrast accessible navigation.
// ==============================================================================

'use client';

import React from 'react';
import Link from 'next/link';
import type { ProfileData, SiteConfiguration } from '@/types/content';

interface GateEntranceSectionProps {
  profile: ProfileData;
  siteConfig: SiteConfiguration;
  projectsCount: number;
}

export function GateEntranceSection({
  profile,
  siteConfig,
  projectsCount,
}: GateEntranceSectionProps) {
  return (
    <section
      id="entrance"
      aria-labelledby="entrance-heading"
      className="relative min-h-[82vh] sm:min-h-[88vh] flex flex-col justify-center gap-8 py-8 sm:py-16"
    >
      {/* 1. Sector Telemetry Eyebrow */}
      <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-widest uppercase">
        <span className="flex items-center gap-2 text-[#ff5c00] font-semibold">
          <span className="w-2 h-2 rounded-full bg-[#ff5c00] animate-pulse" />
          Chapter 01 // The Gate
        </span>
        <span className="text-[#3f3f46]">|</span>
        <span className="text-[#a1a1aa]">Sector: The Realm</span>
        <span className="text-[#3f3f46]">|</span>
        <span className="text-emerald-400 font-mono text-[11px]">System: Online</span>
      </div>

      {/* 2. Hero Monumental Headline */}
      <div className="flex flex-col gap-3 max-w-4xl">
        <h1
          id="entrance-heading"
          className="font-display text-4xl sm:text-6xl md:text-7xl font-bold leading-tight text-[#f4ede4] tracking-tight"
        >
          {siteConfig.heroTitle}
        </h1>
        <p className="font-mono text-base sm:text-lg text-[#f59e0b] font-medium tracking-wide">
          {profile.title}
        </p>
      </div>

      {/* 3. Verified Academic & Engineering Identity Panel */}
      <div
        aria-label="Academic and Engineering Credentials"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-lg border border-[#26262e] bg-[#111116]/85 backdrop-blur-sm"
      >
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#ff5c00]">
            Discipline
          </span>
          <span className="font-medium text-sm text-[#f4ede4]">
            Software Systems
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#ff5c00]">
            Institution
          </span>
          <span className="font-medium text-sm text-[#f4ede4]">
            {profile.education.institution}
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#ff5c00]">
            Degree & Faculty
          </span>
          <span className="font-medium text-sm text-[#f4ede4]">
            {profile.education.degree}
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#ff5c00]">
            Specialization
          </span>
          <span className="font-medium text-sm text-[#f4ede4]">
            {profile.education.specialization}
          </span>
        </div>
      </div>

      {/* 4. Headline Statement & Engineering Philosophy */}
      <div className="flex flex-col gap-5 max-w-3xl">
        <p className="text-base sm:text-lg text-[#d4d4d8] leading-relaxed">
          {profile.headline}
        </p>

        <blockquote className="border-l-2 border-[#ff5c00] pl-4 italic text-[#f4ede4] font-mono text-sm sm:text-base bg-[#111116]/40 py-2.5 rounded-r">
          &ldquo;{profile.engineeringPhilosophy}&rdquo;
        </blockquote>
      </div>

      {/* 5. Navigation & Invitation Call-to-Action */}
      <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
        <a
          href="#projects"
          className="px-5 py-2.5 rounded bg-[#ff5c00] text-white font-medium hover:bg-[#e05200] transition-colors shadow-[0_0_12px_rgba(255,92,0,0.3)] focus:outline-none focus:ring-2 focus:ring-[#ff5c00] focus:ring-offset-2 focus:ring-offset-[#070709]"
        >
          Step Through The Gate (Projects: {projectsCount}) ↓
        </a>
        <a
          href="#chamber"
          className="px-5 py-2.5 rounded border border-[#26262e] bg-[#111116] text-[#f4ede4] hover:border-[#ff5c00] transition-colors focus:outline-none focus:ring-2 focus:ring-[#ff5c00]"
        >
          System Architecture (ADRs) ↓
        </a>
        <Link
          href="/resume"
          className="px-5 py-2.5 rounded border border-[#26262e] bg-[#111116] text-[#f59e0b] hover:border-[#f59e0b] transition-colors focus:outline-none focus:ring-2 focus:ring-[#f59e0b]"
        >
          Printable Resume (CV) →
        </Link>
      </div>

      {/* 6. Subtle Scroll Invitation Indicator */}
      <div
        aria-hidden="true"
        className="flex items-center gap-3 pt-6 text-[#71717a] font-mono text-xs"
      >
        <span className="inline-block w-8 h-[1px] bg-[#ff5c00]/60" />
        <span className="tracking-widest uppercase text-[10px]">
          Scroll to Advance Through Chapter 01
        </span>
        <span className="text-[#ff5c00]">↓</span>
      </div>
    </section>
  );
}
