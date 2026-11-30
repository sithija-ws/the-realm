// ==============================================================================
// THE SIGNAL — Page 01: Overview Landing Page (Elite Editorial Experience)
// Architectural Brutalism × Live Engineering Workbench
// Features: Actual portrait, authentic credentials, selected project previews,
// technical direction preview, trajectory highlights, contact shortcut & 3D Realm entry.
// ==============================================================================

'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { ProfileData, ProjectCaseStudy } from '@/types/content';
import { SectionShell, StructuralRule, ArchitecturalPlate, VerificationBadge } from '@/components/primitives/BasaltPrimitives';

interface SignalOverviewPageProps {
  profile: ProfileData;
  projects: ProjectCaseStudy[];
}

export function SignalOverviewPage({ profile, projects }: SignalOverviewPageProps) {
  // Select 2 flagship entries for the overview subset (Edvora & UnicolourLight)
  const selectedProjects = projects.filter(
    (p) => p.slug === 'edvora-learning-platform' || p.slug === 'unicolourlight-bookshop-pos'
  );

  return (
    <div className="w-full flex flex-col bg-[#08090C] text-[#EFE9E0] selection:bg-[#FF5C00]/30 selection:text-[#EFE9E0] pb-24 sm:pb-32">
      {/* ------------------------------------------------------------------------- */}
      {/* SECTION 1: EDITORIAL HERO & AUTHENTIC PORTRAIT COMPOSITION                */}
      {/* ------------------------------------------------------------------------- */}
      <SectionShell id="identity" ariaLabelledBy="overview-heading" className="pt-6 sm:pt-12 pb-12 sm:pb-20">
        <StructuralRule
          indexLabel="THE SIGNAL // DOSSIER 01"
          metaLabel="SYSTEM SPEC: SOFTWARE SYSTEMS // UOK FCT"
          className="mb-8 sm:mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column (7 cols): Identity, Recruiter Anchors & Engineering Focus */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Live Status Pip */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-[2px] border border-[#242936] bg-[#101218] w-fit">
              <span className="w-2 h-2 rounded-full bg-[#34D399] shadow-[0_0_8px_#34D399] animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#9BA1AE]">
                Available for Software Engineering Roles & Internships
              </span>
            </div>

            {/* Name & Academic Discipline */}
            <div className="flex flex-col gap-2">
              <h1
                id="overview-heading"
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#EFE9E0] leading-[1.06]"
              >
                {profile.fullName}
              </h1>
              <div className="flex items-center gap-2 font-mono text-sm sm:text-base flex-wrap">
                <span className="text-[#FF5C00] font-semibold">Software Systems Undergraduate</span>
                <span className="text-[#9BA1AE]">{'//'}</span>
                <span className="text-[#9BA1AE]">Faculty of Computing & Technology, University of Kelaniya</span>
              </div>
            </div>

            {/* Recruiter At-A-Glance Anchors (3-Cell Key Metadata Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
              <div className="p-3 rounded-[2px] bg-[#101218] border border-[#242936] flex flex-col gap-1">
                <span className="text-[10px] text-[#E5A93C] uppercase tracking-wider font-bold">Degree Program</span>
                <span className="text-[#EFE9E0] font-semibold text-[11px] leading-snug">BICT (Hons)</span>
                <span className="text-[#9BA1AE] text-[10px]">Software Systems Spec.</span>
              </div>
              <div className="p-3 rounded-[2px] bg-[#101218] border border-[#242936] flex flex-col gap-1">
                <span className="text-[10px] text-[#60A5FA] uppercase tracking-wider font-bold">Institution</span>
                <span className="text-[#EFE9E0] font-semibold text-[11px] leading-snug">Univ. of Kelaniya</span>
                <span className="text-[#9BA1AE] text-[10px]">FCT (2022 — Present)</span>
              </div>
              <div className="p-3 rounded-[2px] bg-[#101218] border border-[#242936] flex flex-col gap-1">
                <span className="text-[10px] text-[#34D399] uppercase tracking-wider font-bold">Engineering Aim</span>
                <span className="text-[#EFE9E0] font-semibold text-[11px] leading-snug">Software Engineer</span>
                <span className="text-[#9BA1AE] text-[10px]">Architecture & Systems</span>
              </div>
            </div>

            {/* Concise Bio & Engineering Direction */}
            <p className="text-base sm:text-lg text-[#9BA1AE] leading-relaxed max-w-[62ch]">
              {profile.bio}
            </p>

            {/* Personal Engineering Philosophy Callout */}
            <blockquote className="text-xs sm:text-sm text-[#9BA1AE]/90 leading-relaxed max-w-[62ch] border-l-2 border-[#FF5C00]/50 pl-4 py-1 italic bg-[#101218]/40">
              &ldquo;{profile.engineeringPhilosophy}&rdquo;
            </blockquote>

            {/* Primary Action Buttons (Strategic Color Proportions) */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/projects"
                className="px-5 py-2.5 rounded-[2px] bg-[#FF5C00] text-[#08090C] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#ff7526] transition-all shadow-[0_0_14px_rgba(255,92,0,0.22)] min-h-[44px] flex items-center justify-center"
              >
                Explore Projects (6) →
              </Link>

              <Link
                href="/engineering"
                className="px-4 py-2.5 rounded-[2px] border border-[#242936] bg-[#101218] text-[#EFE9E0] font-mono text-xs font-medium uppercase tracking-wider hover:border-[#9BA1AE] hover:bg-[#161A22] transition-colors min-h-[44px] flex items-center justify-center"
              >
                Engineering & ADRs
              </Link>

              <Link
                href="/resume"
                className="px-4 py-2.5 rounded-[2px] border border-[#E5A93C]/40 bg-[#101218] text-[#E5A93C] font-mono text-xs font-medium uppercase tracking-wider hover:border-[#E5A93C] hover:bg-[#E5A93C]/10 transition-colors min-h-[44px] flex items-center justify-center"
              >
                Recruiter CV ↗
              </Link>

              <Link
                href="/contact"
                className="px-4 py-2.5 rounded-[2px] border border-[#242936] bg-[#101218] text-[#34D399] font-mono text-xs font-medium uppercase tracking-wider hover:border-[#34D399] hover:bg-[#161A22] transition-colors min-h-[44px] flex items-center justify-center"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Right Column (5 cols): Authentic Editorial Portrait Framing */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="relative p-3 sm:p-4 rounded-[2px] bg-[#101218] border border-[#242936] shadow-xl">
              {/* Corner Crosshairs */}
              <span className="absolute top-1 left-1 font-mono text-[9px] text-[#242936] select-none">+</span>
              <span className="absolute top-1 right-1 font-mono text-[9px] text-[#242936] select-none">+</span>
              <span className="absolute bottom-1 left-1 font-mono text-[9px] text-[#242936] select-none">+</span>
              <span className="absolute bottom-1 right-1 font-mono text-[9px] text-[#242936] select-none">+</span>

              {/* Portrait Frame */}
              <div className="relative w-full aspect-[4/5] rounded-[2px] overflow-hidden border border-[#242936] bg-[#08090C]">
                <Image
                  src={profile.portraitUrl || '/images/portrait.jpg'}
                  alt="Sithija Himantha — Software Systems Undergraduate"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 400px"
                  className="object-cover object-top hover:scale-[1.015] transition-transform duration-500"
                />

                {/* Subtle Editorial Technical Overlay Label */}
                <div className="absolute bottom-2 left-2 right-2 px-2.5 py-1.5 rounded-[2px] bg-[#08090C]/85 backdrop-blur-md border border-[#242936] flex items-center justify-between font-mono text-[10px]">
                  <span className="text-[#EFE9E0] font-bold tracking-wider">SITHIJA HIMANTHA</span>
                  <span className="text-[#34D399] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                    VERIFIED PORTRAIT
                  </span>
                </div>
              </div>

              {/* Under-Portrait Metric Strip */}
              <div className="grid grid-cols-3 gap-2 font-mono text-center mt-3 pt-3 border-t border-[#242936]">
                <div className="p-2 rounded-[2px] bg-[#161A22] border border-[#242936]">
                  <div className="text-xl font-bold text-[#EFE9E0]">6</div>
                  <div className="text-[10px] text-[#9BA1AE] uppercase tracking-wider">Shipped</div>
                </div>
                <div className="p-2 rounded-[2px] bg-[#161A22] border border-[#242936]">
                  <div className="text-xl font-bold text-[#FF5C00]">4</div>
                  <div className="text-[10px] text-[#9BA1AE] uppercase tracking-wider">Flagships</div>
                </div>
                <div className="p-2 rounded-[2px] bg-[#161A22] border border-[#242936]">
                  <div className="text-xl font-bold text-[#E5A93C]">2</div>
                  <div className="text-[10px] text-[#9BA1AE] uppercase tracking-wider">Focused</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* ------------------------------------------------------------------------- */}
      {/* SECTION 2: SELECTED PROJECTS SUBSET (ENTRY POINT TO /projects)             */}
      {/* ------------------------------------------------------------------------- */}
      <SectionShell id="selected-projects" ariaLabelledBy="selected-heading" className="py-12 sm:py-16">
        <StructuralRule
          indexLabel="SELECTED WORK // PREVIEW 02"
          metaLabel="FLAGSHIP PROJECT ENTRY POINTS"
          className="mb-8"
        />

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2
              id="selected-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#EFE9E0]"
            >
              Selected Software Projects
            </h2>
            <p className="font-mono text-xs sm:text-sm text-[#9BA1AE] mt-1 max-w-[65ch]">
              Curated flagship systems demonstrating full-stack architecture, relational database integrity, and defensive engineering.
            </p>
          </div>

          <Link
            href="/projects"
            className="font-mono text-xs text-[#FF5C00] hover:underline flex items-center gap-1.5 shrink-0 min-h-[36px]"
          >
            <span>View All 6 Projects in Ledger</span>
            <span>→</span>
          </Link>
        </div>

        {/* 2-Column Selected Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {selectedProjects.map((project, idx) => (
            <ArchitecturalPlate
              key={project.id}
              elevated
              className="p-6 sm:p-7 flex flex-col justify-between gap-6 border border-[#242936] hover:border-[#3f4556] transition-colors"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="font-mono text-xs font-bold text-[#FF5C00]">
                    FLAGSHIP // 0{idx + 1}
                  </span>
                  <VerificationBadge status={project.verificationState || 'awaiting-owner-evidence'} />
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[#EFE9E0] tracking-tight hover:text-[#FF5C00] transition-colors">
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>
                  {project.tagline && (
                    <p className="font-mono text-xs text-[#9BA1AE] mt-1">{project.tagline}</p>
                  )}
                </div>

                <div className="p-4 rounded-[2px] bg-[#101218] border border-[#242936] text-xs leading-relaxed text-[#EFE9E0]">
                  {project.summary}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech.name}
                      className="font-mono text-[10px] px-2 py-0.5 rounded-[2px] bg-[#101218] border border-[#242936] text-[#EFE9E0]"
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#242936] flex items-center justify-between">
                <Link
                  href={`/projects/${project.slug}`}
                  className="font-mono text-xs text-[#FF5C00] hover:underline flex items-center gap-1.5 min-h-[36px]"
                >
                  <span>Examine Case Study</span>
                  <span>→</span>
                </Link>
                <span className="font-mono text-[10px] text-[#9BA1AE] uppercase">
                  {project.category}
                </span>
              </div>
            </ArchitecturalPlate>
          ))}
        </div>
      </SectionShell>

      {/* ------------------------------------------------------------------------- */}
      {/* SECTION 3: TECHNICAL DIRECTION PREVIEW (ENTRY POINT TO /engineering)      */}
      {/* ------------------------------------------------------------------------- */}
      <SectionShell id="technical-direction" ariaLabelledBy="direction-heading" className="py-12 sm:py-16">
        <StructuralRule
          indexLabel="ENGINEERING // PREVIEW 03"
          metaLabel="CAPABILITIES & ARCHITECTURE DECISIONS"
          className="mb-8"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2
              id="direction-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#EFE9E0]"
            >
              Technical Direction & Architecture
            </h2>
            <p className="text-sm text-[#9BA1AE] leading-relaxed">
              My engineering focus centers on structured full-stack systems, relational database modeling, and defensible architectural choices. I prioritize building reliable software over chasing superficial complexity.
            </p>
            <div className="pt-2">
              <Link
                href="/engineering"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-[2px] bg-[#101218] border border-[#FF5C00]/50 hover:border-[#FF5C00] text-[#FF5C00] font-mono text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px]"
              >
                <span>Inspect Full Capabilities & ADRs</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ArchitecturalPlate elevated className="p-5 border border-[#242936] flex flex-col gap-2 hover:border-[#3f4556] transition-colors">
              <span className="font-mono text-[10px] uppercase text-[#FF5C00] font-bold">
                Pillar 01 // Systems & Relational Data
              </span>
              <h4 className="font-display text-base font-bold text-[#EFE9E0]">
                PostgreSQL, SQLite & Supabase
              </h4>
              <p className="text-xs text-[#9BA1AE] leading-relaxed">
                Relational schema design, normalization, ACID guarantees, and Row Level Security boundaries practiced in production.
              </p>
            </ArchitecturalPlate>

            <ArchitecturalPlate elevated className="p-5 border border-[#242936] flex flex-col gap-2 hover:border-[#3f4556] transition-colors">
              <span className="font-mono text-[10px] uppercase text-[#E5A93C] font-bold">
                Pillar 02 // Full-Stack & Desktop
              </span>
              <h4 className="font-display text-base font-bold text-[#EFE9E0]">
                Next.js, React Native & Java Swing
              </h4>
              <p className="text-xs text-[#9BA1AE] leading-relaxed">
                Cross-platform systems spanning web portals, mobile workflows, and local desktop POS point-of-sale clients.
              </p>
            </ArchitecturalPlate>

            <ArchitecturalPlate elevated className="p-5 border border-[#242936] flex flex-col gap-2 hover:border-[#3f4556] transition-colors">
              <span className="font-mono text-[10px] uppercase text-[#60A5FA] font-bold">
                Pillar 03 // Academic Rigor
              </span>
              <h4 className="font-display text-base font-bold text-[#EFE9E0]">
                DBMS, OS, Networking & DSA
              </h4>
              <p className="text-xs text-[#9BA1AE] leading-relaxed">
                Foundational computing principles from University of Kelaniya curriculum translating theory into maintainable code.
              </p>
            </ArchitecturalPlate>

            <ArchitecturalPlate elevated className="p-5 border border-[#242936] flex flex-col gap-2 hover:border-[#3f4556] transition-colors">
              <span className="font-mono text-[10px] uppercase text-[#34D399] font-bold">
                Pillar 04 // Architecture Records
              </span>
              <h4 className="font-display text-base font-bold text-[#EFE9E0]">
                Documented ADRs & Trade-Offs
              </h4>
              <p className="text-xs text-[#9BA1AE] leading-relaxed">
                Explicit architectural decision records evaluating positive outcomes against incurred constraints and testing evidence.
              </p>
            </ArchitecturalPlate>
          </div>
        </div>
      </SectionShell>

      {/* ------------------------------------------------------------------------- */}
      {/* SECTION 4: JOURNEY PREVIEW (ENTRY POINT TO /journey)                      */}
      {/* ------------------------------------------------------------------------- */}
      <SectionShell id="journey-preview" ariaLabelledBy="journey-preview-heading" className="py-12 sm:py-16">
        <StructuralRule
          indexLabel="TRAJECTORY // PREVIEW 04"
          metaLabel="AUTHENTIC LEARNING PROGRESSION"
          className="mb-8"
        />

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2
              id="journey-preview-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#EFE9E0]"
            >
              Engineering Trajectory
            </h2>
            <p className="font-mono text-xs sm:text-sm text-[#9BA1AE] mt-1 max-w-[65ch]">
              From discovering programming in Grade 9 to university software engineering and shipping production builds.
            </p>
          </div>

          <Link
            href="/journey"
            className="font-mono text-xs text-[#FF5C00] hover:underline flex items-center gap-1.5 shrink-0 min-h-[36px]"
          >
            <span>Read Complete 6-Stage Journey Narrative</span>
            <span>→</span>
          </Link>
        </div>

        <ArchitecturalPlate elevated className="p-6 border border-[#242936]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
            <div className="flex flex-col gap-2 border-b md:border-b-0 md:border-r border-[#242936] pb-4 md:pb-0 md:pr-4">
              <span className="text-[#FF5C00] font-bold">STAGE 01 // Grade 9</span>
              <h4 className="text-sm font-bold text-[#EFE9E0]">Early Curiosity & Logic</h4>
              <p className="text-[11px] text-[#9BA1AE] leading-relaxed">
                Began programming in Grade 9, learning control flow and discovering how structured instructions solve real problems.
              </p>
            </div>

            <div className="flex flex-col gap-2 border-b md:border-b-0 md:border-r border-[#242936] pb-4 md:pb-0 md:pr-4">
              <span className="text-[#E5A93C] font-bold">STAGE 04 // 2022 — Present</span>
              <h4 className="text-sm font-bold text-[#EFE9E0]">University of Kelaniya</h4>
              <p className="text-[11px] text-[#9BA1AE] leading-relaxed">
                Selected for BICT (Hons) at Faculty of Computing & Technology, specializing in Software Systems and theoretical computing.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[#34D399] font-bold">STAGE 06 // Next Horizon</span>
              <h4 className="text-sm font-bold text-[#EFE9E0]">Software Systems Engineering</h4>
              <p className="text-[11px] text-[#9BA1AE] leading-relaxed">
                Continuous discipline toward becoming a resilient Software Engineer focused on maintainability and defensive system design.
              </p>
            </div>
          </div>
        </ArchitecturalPlate>
      </SectionShell>

      {/* ------------------------------------------------------------------------- */}
      {/* SECTION 5: CONTACT SHORTCUT & 3D REALM ENTRY CARD                        */}
      {/* ------------------------------------------------------------------------- */}
      <SectionShell id="contact-preview" ariaLabelledBy="contact-preview-heading" className="pt-12 sm:pt-16">
        <StructuralRule
          indexLabel="NEXT ACTIONS // ROUTING 05"
          metaLabel="COMMUNICATION & SPATIAL ENGINE"
          className="mb-8"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Shortcut */}
          <div className="lg:col-span-7">
            <ArchitecturalPlate elevated className="p-6 border border-[#242936] flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-[#242936] pb-3">
                <h3 id="contact-preview-heading" className="font-display text-xl font-bold text-[#EFE9E0]">
                  Direct Communication Coordinates
                </h3>
                <span className="font-mono text-[10px] text-[#34D399] uppercase">Active</span>
              </div>

              <p className="text-xs text-[#9BA1AE] leading-relaxed">
                Reach out for software engineering opportunities, university collaborations, or technical questions.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-[2px] bg-[#101218] border border-[#242936] font-mono text-xs">
                <div>
                  <span className="text-[#9BA1AE] text-[10px] block">Verified Email:</span>
                  <span className="text-[#EFE9E0] font-bold">{profile.contactEmail}</span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${profile.contactEmail}`}
                    className="px-3 py-1.5 rounded-[2px] bg-[#FF5C00] text-[#08090C] font-bold uppercase min-h-[36px] flex items-center hover:bg-[#ff7526] transition-colors"
                  >
                    Email Me
                  </a>
                  {profile.whatsappUrl && (
                    <a
                      href={profile.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-[2px] border border-[#34D399]/40 text-[#34D399] hover:bg-[#34D399]/10 font-bold uppercase min-h-[36px] flex items-center transition-colors"
                    >
                      WhatsApp
                    </a>
                  )}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between font-mono text-xs">
                <Link href="/contact" className="text-[#FF5C00] hover:underline flex items-center gap-1 min-h-[36px]">
                  <span>Open Dedicated Contact Page</span>
                  <span>→</span>
                </Link>
                <Link href="/resume" className="text-[#E5A93C] hover:underline min-h-[36px] flex items-center">
                  View ATS Resume ↗
                </Link>
              </div>
            </ArchitecturalPlate>
          </div>

          {/* Right: THE REALM 3D Entry Plate */}
          <div className="lg:col-span-5">
            <ArchitecturalPlate elevated className="p-6 border border-[#242936] border-t-2 border-t-[#FF5C00] flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-[#242936] pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[#FF5C00] font-bold">
                  THE REALM // 3D Exploration
                </span>
                <span className="font-mono text-[10px] text-[#FF5C00] uppercase">
                  Spatial Engine
                </span>
              </div>

              <p className="text-xs text-[#9BA1AE] leading-relaxed">
                Step through the spatial gate into a playable, third-person architectural world with physics collisions, follow camera, and procedural audio.
              </p>

              <Link
                href="/explore"
                prefetch={false}
                className="w-full py-2.5 rounded-[2px] bg-[#FF5C00] text-[#08090C] hover:bg-[#ff7526] font-mono text-xs font-bold uppercase tracking-wider text-center transition-colors min-h-[44px] flex items-center justify-center gap-2 shadow-[0_0_14px_rgba(255,92,0,0.2)]"
              >
                <span>Launch 3D Exploration Mode</span>
                <span>→</span>
              </Link>
            </ArchitecturalPlate>
          </div>
        </div>
      </SectionShell>
    </div>
  );
}
