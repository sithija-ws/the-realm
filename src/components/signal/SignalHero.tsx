// ==============================================================================
// THE SIGNAL — Zone A: Engineering Identity & Workbench Hero
// Architectural Brutalism × Live Engineering Workbench
// Zero 3D dependencies, instant Server/Client rendering, WCAG 2.2 AA compliant.
// ==============================================================================

'use client';

import React from 'react';
import Link from 'next/link';
import type { ProfileData } from '@/types/content';
import { SectionShell, StructuralRule, ArchitecturalPlate } from '@/components/primitives/BasaltPrimitives';

interface SignalHeroProps {
  profile: ProfileData;
}

export function SignalHero({ profile }: SignalHeroProps) {
  return (
    <SectionShell id="identity" ariaLabelledBy="hero-heading" className="pt-8 sm:pt-14 pb-12 sm:pb-16">
      {/* Top Architectural System Rule */}
      <StructuralRule
        indexLabel="THE SIGNAL // DOSSIER 01"
        metaLabel="SYSTEM SPEC: SOFTWARE SYSTEMS // UOK FCT"
        className="mb-8 sm:mb-12"
      />

      {/* Asymmetric 7 / 5 Workbench Hero Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column (7 cols): Identity, Specialization & Philosophy */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Status Chip */}
          <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-[2px] border border-[#242936] bg-[#101218] w-fit">
            <span className="w-2 h-2 rounded-full bg-[#34D399] shadow-[0_0_8px_#34D399] animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#9BA1AE]">
              Available for Software Engineering Internships & Roles
            </span>
          </div>

          {/* Primary Name & Title */}
          <div className="flex flex-col gap-2">
            <h1
              id="hero-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#EFE9E0] leading-[1.08]"
            >
              {profile.fullName}
            </h1>
            <p className="font-mono text-sm sm:text-base text-[#FF5C00] font-semibold tracking-wide">
              {profile.title} <span className="text-[#9BA1AE] font-normal">{'//'} Software Systems Specialization</span>
            </p>
          </div>

          {/* Academic Credential & Institution */}
          <div className="p-4 rounded-[2px] border-l-2 border-[#FF5C00] bg-[#101218] border-r border-y border-[#242936]">
            <div className="font-mono text-xs uppercase tracking-wider text-[#E5A93C] font-semibold mb-1">
              Academic Background
            </div>
            <p className="text-sm text-[#EFE9E0] leading-relaxed">
              <strong>{profile.education.degree}</strong> ({profile.education.specialization}) at{' '}
              <span className="text-[#9BA1AE]">{profile.education.institution}</span>.
            </p>
          </div>

          {/* Engineering Philosophy Lead */}
          <p className="text-base sm:text-lg text-[#9BA1AE] leading-relaxed max-w-[62ch]">
            {profile.bio}
          </p>

          <p className="text-sm text-[#9BA1AE]/90 leading-relaxed max-w-[62ch] border-l border-[#242936] pl-4 italic">
            &ldquo;{profile.engineeringPhilosophy}&rdquo;
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="px-5 py-2.5 rounded-[2px] bg-[#FF5C00] text-[#08090C] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#ff7526] transition-colors shadow-[0_0_16px_rgba(255,92,0,0.25)] min-h-[44px] flex items-center justify-center"
            >
              Explore Flagship Systems ↓
            </a>

            <a
              href="#ledger"
              className="px-4 py-2.5 rounded-[2px] border border-[#242936] bg-[#101218] text-[#EFE9E0] font-mono text-xs font-medium uppercase tracking-wider hover:border-[#9BA1AE] hover:bg-[#161A22] transition-colors min-h-[44px] flex items-center justify-center"
            >
              Project Ledger (6)
            </a>

            <Link
              href="/resume"
              className="px-4 py-2.5 rounded-[2px] border border-[#242936] bg-[#101218] text-[#E5A93C] font-mono text-xs font-medium uppercase tracking-wider hover:border-[#E5A93C] hover:bg-[#161A22] transition-colors min-h-[44px] flex items-center justify-center"
              aria-label="View printable ATS resume"
            >
              Printable Resume ↗
            </Link>

            <Link
              href="/explore"
              prefetch={false}
              className="px-4 py-2.5 rounded-[2px] border border-[#FF5C00]/40 bg-[#101218] text-[#FF5C00] font-mono text-xs font-medium uppercase tracking-wider hover:border-[#FF5C00] hover:bg-[#FF5C00]/10 transition-colors min-h-[44px] flex items-center justify-center ml-auto lg:ml-0"
              title="Launch THE REALM (3D Exploration Mode)"
            >
              Enter 3D Realm →
            </Link>
          </div>
        </div>

        {/* Right Column (5 cols): Quick-Scan Workbench Ledger Card */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <ArchitecturalPlate elevated className="p-5 sm:p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-[#242936] pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#EFE9E0] font-bold">
                Workbench Telemetry
              </span>
              <span className="font-mono text-[10px] text-[#34D399] uppercase tracking-wider">
                ● Verified Portfolio
              </span>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 font-mono">
              <div className="p-3 rounded-[2px] bg-[#101218] border border-[#242936]">
                <div className="text-2xl font-bold text-[#EFE9E0]">6</div>
                <div className="text-[11px] text-[#9BA1AE] uppercase tracking-wider">
                  Shipped Systems
                </div>
              </div>
              <div className="p-3 rounded-[2px] bg-[#101218] border border-[#242936]">
                <div className="text-2xl font-bold text-[#FF5C00]">4</div>
                <div className="text-[11px] text-[#9BA1AE] uppercase tracking-wider">
                  Flagships
                </div>
              </div>
              <div className="p-3 rounded-[2px] bg-[#101218] border border-[#242936]">
                <div className="text-2xl font-bold text-[#E5A93C]">2</div>
                <div className="text-[11px] text-[#9BA1AE] uppercase tracking-wider">
                  Focused Builds
                </div>
              </div>
              <div className="p-3 rounded-[2px] bg-[#101218] border border-[#242936]">
                <div className="text-2xl font-bold text-[#60A5FA]">1</div>
                <div className="text-[11px] text-[#9BA1AE] uppercase tracking-wider">
                  3D Arch Study
                </div>
              </div>
            </div>

            {/* Core Architectural Pillars */}
            <div className="flex flex-col gap-2.5 pt-2 border-t border-[#242936]">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#9BA1AE]">
                Engineering Methodology
              </div>
              <div className="text-xs text-[#EFE9E0] flex flex-col gap-2 font-mono">
                <div className="flex items-start gap-2">
                  <span className="text-[#FF5C00] font-bold">01.</span>
                  <span>Defensive boundary validation & explicit schema typing.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-[#FF5C00] font-bold">02.</span>
                  <span>Zero-fabrication transparency on data & verification state.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-[#FF5C00] font-bold">03.</span>
                  <span>Strict route-level bundle isolation (0 kB 3D on public pages).</span>
                </div>
              </div>
            </div>

            {/* Navigation Jump Chips */}
            <div className="pt-3 border-t border-[#242936] flex flex-wrap gap-2 text-[11px] font-mono">
              <a href="#projects" className="text-[#9BA1AE] hover:text-[#FF5C00] transition-colors">
                #Flagships
              </a>
              <span className="text-[#242936]">/</span>
              <a href="#focused-builds" className="text-[#9BA1AE] hover:text-[#FF5C00] transition-colors">
                #Focused
              </a>
              <span className="text-[#242936]">/</span>
              <a href="#capabilities" className="text-[#9BA1AE] hover:text-[#FF5C00] transition-colors">
                #Capabilities
              </a>
              <span className="text-[#242936]">/</span>
              <a href="#journey" className="text-[#9BA1AE] hover:text-[#FF5C00] transition-colors">
                #Journey
              </a>
              <span className="text-[#242936]">/</span>
              <a href="#decisions" className="text-[#9BA1AE] hover:text-[#FF5C00] transition-colors">
                #Decisions
              </a>
            </div>
          </ArchitecturalPlate>
        </div>
      </div>
    </SectionShell>
  );
}
