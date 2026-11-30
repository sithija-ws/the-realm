// ==============================================================================
// THE SIGNAL — Page 01: Overview Landing Page (Human & Recruiter-Focused)
// Clean, organized, smart editorial engineering portfolio.
// ==============================================================================

'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { ProfileData, ProjectCaseStudy } from '@/types/content';
import { SectionShell, ArchitecturalPlate } from '@/components/primitives/BasaltPrimitives';

interface SignalOverviewPageProps {
  profile: ProfileData;
  projects: ProjectCaseStudy[];
}

export function SignalOverviewPage({ profile, projects }: SignalOverviewPageProps) {
  // Select 3 flagship projects showcasing full-stack web, mobile app, and desktop systems
  const preferredSlugs = [
    'edvora-learning-platform',
    'ecodrop',
    'unicolourlight-bookshop-pos',
  ];
  const selectedProjects = preferredSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter(Boolean) as ProjectCaseStudy[];

  // Fallback to top projects if preferred slugs not fully matched
  const displayProjects = selectedProjects.length === 3 ? selectedProjects : projects.slice(0, 3);

  return (
    <div className="w-full flex flex-col bg-[#08090C] text-[#EFE9E0] selection:bg-[#FF5C00]/30 selection:text-[#EFE9E0] pb-24 sm:pb-32">
      {/* ------------------------------------------------------------------------- */}
      {/* SECTION 1: HERO & AUTHENTIC PORTRAIT                                      */}
      {/* ------------------------------------------------------------------------- */}
      <SectionShell id="identity" ariaLabelledBy="overview-heading" className="pt-8 sm:pt-14 pb-12 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column (7 cols): Introduction, Point-Wise Focus & Actions */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Availability Pip */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-[2px] border border-[#242936] bg-[#101218] w-fit">
              <span className="w-2 h-2 rounded-full bg-[#34D399] shadow-[0_0_8px_#34D399] animate-pulse" />
              <span className="font-mono text-xs text-[#9BA1AE]">
                Available for Software Engineering Roles & Internships
              </span>
            </div>

            {/* Name & Academic Discipline */}
            <div className="flex flex-col gap-2">
              <h1
                id="overview-heading"
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#EFE9E0] leading-[1.08]"
              >
                {profile.fullName}
              </h1>
              <p className="font-mono text-sm sm:text-base text-[#FF5C00] font-medium">
                Software Systems Undergraduate{' '}
                <span className="text-[#9BA1AE] font-normal">• University of Kelaniya, Faculty of Computing & Technology</span>
              </p>
            </div>

            {/* Natural Introduction Lead */}
            <p className="text-base sm:text-lg text-[#EFE9E0] leading-relaxed max-w-[62ch]">
              Software systems undergraduate at the University of Kelaniya with a focus on building dependable, end-to-end applications across web, mobile, and desktop environments.
            </p>

            {/* Point-Wise Core Focus Areas Grid */}
            <div className="flex flex-col gap-2.5 pt-1">
              <div className="flex items-center justify-between text-xs font-mono text-[#9BA1AE] uppercase tracking-wider pb-1 border-b border-[#242936]">
                <span>Primary Technical Focus Areas</span>
                <span className="text-[#FF5C00]">04 Core Disciplines</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {/* Point 1: Full-Stack Development */}
                <div className="p-3.5 rounded-[2px] bg-[#101218] border border-[#242936] hover:border-[#FF5C00]/50 transition-colors flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase font-bold text-[#FF5C00] tracking-wider">
                      01 // Web Systems
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5C00]" />
                  </div>
                  <h3 className="font-display text-sm font-bold text-[#EFE9E0]">
                    Full-Stack Development
                  </h3>
                  <p className="text-xs text-[#9BA1AE] leading-relaxed">
                    End-to-end web applications with Next.js, React, and TypeScript, backed by robust server-side APIs and component state architecture.
                  </p>
                </div>

                {/* Point 2: Mobile App Development */}
                <div className="p-3.5 rounded-[2px] bg-[#101218] border border-[#242936] hover:border-[#60A5FA]/50 transition-colors flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase font-bold text-[#60A5FA] tracking-wider">
                      02 // Mobile Systems
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA]" />
                  </div>
                  <h3 className="font-display text-sm font-bold text-[#EFE9E0]">
                    Mobile App Development
                  </h3>
                  <p className="text-xs text-[#9BA1AE] leading-relaxed">
                    Cross-platform mobile applications with React Native, incorporating responsive user interfaces, device capabilities, and remote synchronization.
                  </p>
                </div>

                {/* Point 3: Relational Databases */}
                <div className="p-3.5 rounded-[2px] bg-[#101218] border border-[#242936] hover:border-[#E5A93C]/50 transition-colors flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase font-bold text-[#E5A93C] tracking-wider">
                      03 // Data Architecture
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5A93C]" />
                  </div>
                  <h3 className="font-display text-sm font-bold text-[#EFE9E0]">
                    Relational Databases
                  </h3>
                  <p className="text-xs text-[#9BA1AE] leading-relaxed">
                    Structured schema design, relational normalization, ACID compliance, and Row Level Security across PostgreSQL, SQLite, and MySQL.
                  </p>
                </div>

                {/* Point 4: Clean Architecture */}
                <div className="p-3.5 rounded-[2px] bg-[#101218] border border-[#242936] hover:border-[#34D399]/50 transition-colors flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase font-bold text-[#34D399] tracking-wider">
                      04 // Engineering Rigor
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                  </div>
                  <h3 className="font-display text-sm font-bold text-[#EFE9E0]">
                    Clean Architecture
                  </h3>
                  <p className="text-xs text-[#9BA1AE] leading-relaxed">
                    Layered separation of concerns, defensive runtime validations, modular code boundaries, and documented architectural decision records (ADRs).
                  </p>
                </div>
              </div>
            </div>

            {/* Mindset: Under The Hood */}
            <div className="p-3.5 rounded-[2px] bg-[#101218]/80 border-l-2 border-[#FF5C00] border-r border-y border-[#242936] flex flex-col gap-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#FF5C00] font-semibold">
                Engineering Mindset
              </span>
              <p className="text-xs sm:text-sm text-[#9BA1AE] leading-relaxed">
                I enjoy understanding how systems operate under the hood—from database indexing and memory boundaries to network constraints—and turning those computing fundamentals into practical, reliable software.
              </p>
            </div>

            {/* Personal Engineering Philosophy Callout */}
            <blockquote className="text-xs sm:text-sm text-[#9BA1AE] leading-relaxed max-w-[62ch] border-l border-[#242936] pl-3 py-1 italic">
              &ldquo;{profile.engineeringPhilosophy}&rdquo;
            </blockquote>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/projects"
                className="px-5 py-2.5 rounded-[2px] bg-[#FF5C00] text-[#08090C] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#ff7526] transition-colors shadow-[0_0_14px_rgba(255,92,0,0.22)] min-h-[44px] flex items-center justify-center"
              >
                View Projects (6) →
              </Link>

              <Link
                href="/resume"
                className="px-4 py-2.5 rounded-[2px] border border-[#E5A93C]/50 bg-[#101218] text-[#E5A93C] font-mono text-xs font-semibold uppercase tracking-wider hover:border-[#E5A93C] hover:bg-[#E5A93C]/10 transition-colors min-h-[44px] flex items-center justify-center"
              >
                Curriculum Vitae ↗
              </Link>

              <Link
                href="/contact"
                className="px-4 py-2.5 rounded-[2px] border border-[#242936] bg-[#101218] text-[#34D399] font-mono text-xs font-semibold uppercase tracking-wider hover:border-[#34D399] hover:bg-[#161A22] transition-colors min-h-[44px] flex items-center justify-center"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          {/* Right Column (5 cols): Authentic Portrait & Profile Summary Framing */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="p-3 sm:p-4 rounded-[2px] bg-[#101218] border border-[#242936] shadow-xl">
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

                {/* Clean Bottom Caption */}
                <div className="absolute bottom-2 left-2 right-2 px-3 py-1.5 rounded-[2px] bg-[#08090C]/90 backdrop-blur-md border border-[#242936] flex items-center justify-between font-mono text-[11px]">
                  <span className="text-[#EFE9E0] font-semibold">{profile.fullName}</span>
                  <span className="text-[#9BA1AE] text-[10px]">UoK FCT</span>
                </div>
              </div>

              {/* Clean Metric Strip Across Core Domains */}
              <div className="grid grid-cols-4 gap-1.5 font-mono text-center mt-3 pt-3 border-t border-[#242936]">
                <div className="p-2 rounded-[2px] bg-[#161A22] border border-[#242936]">
                  <div className="text-base sm:text-lg font-bold text-[#EFE9E0]">6</div>
                  <div className="text-[9px] text-[#9BA1AE] uppercase tracking-wider">Projects</div>
                </div>
                <div className="p-2 rounded-[2px] bg-[#161A22] border border-[#242936]">
                  <div className="text-base sm:text-lg font-bold text-[#FF5C00]">4</div>
                  <div className="text-[9px] text-[#9BA1AE] uppercase tracking-wider">Web</div>
                </div>
                <div className="p-2 rounded-[2px] bg-[#161A22] border border-[#242936]">
                  <div className="text-base sm:text-lg font-bold text-[#60A5FA]">1</div>
                  <div className="text-[9px] text-[#9BA1AE] uppercase tracking-wider">Mobile</div>
                </div>
                <div className="p-2 rounded-[2px] bg-[#161A22] border border-[#242936]">
                  <div className="text-base sm:text-lg font-bold text-[#E5A93C]">1</div>
                  <div className="text-[9px] text-[#9BA1AE] uppercase tracking-wider">Desktop</div>
                </div>
              </div>

              {/* Academic Affiliation Card */}
              <div className="mt-2.5 p-2.5 rounded-[2px] bg-[#08090C] border border-[#242936] font-mono text-xs flex flex-col gap-1">
                <div className="flex items-center justify-between text-[10px] text-[#9BA1AE]">
                  <span>DEGREE CANDIDACY</span>
                  <span className="text-[#34D399]">2022 — Present</span>
                </div>
                <div className="text-[11px] text-[#EFE9E0] font-semibold">
                  {profile.education.degree}
                </div>
                <div className="text-[10px] text-[#9BA1AE]">
                  {profile.education.institution}
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* ------------------------------------------------------------------------- */}
      {/* SECTION 2: FEATURED SOFTWARE PROJECTS PREVIEW (Web, Mobile & Desktop)     */}
      {/* ------------------------------------------------------------------------- */}
      <SectionShell id="selected-projects" ariaLabelledBy="selected-heading" className="py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#242936] pb-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5C00]" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#FF5C00] font-bold">
                Applied Systems
              </span>
            </div>
            <h2
              id="selected-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#EFE9E0]"
            >
              Featured Software Projects
            </h2>
            <p className="font-mono text-xs sm:text-sm text-[#9BA1AE] mt-1 max-w-[65ch]">
              Practical software systems demonstrating full-stack web platforms, mobile application development, and offline-first desktop systems.
            </p>
          </div>

          <Link
            href="/projects"
            className="font-mono text-xs text-[#FF5C00] hover:underline flex items-center gap-1.5 shrink-0 min-h-[36px]"
          >
            <span>All 6 Projects →</span>
          </Link>
        </div>

        {/* 3-Column Responsive Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayProjects.map((project) => (
            <ArchitecturalPlate
              key={project.id}
              elevated
              className="p-6 flex flex-col justify-between gap-5 border border-[#242936] hover:border-[#3f4556] transition-colors"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#FF5C00] font-bold">
                    {project.category}
                  </span>
                  <span className="font-mono text-[10px] text-[#9BA1AE] uppercase">
                    {project.classification}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-[#EFE9E0] tracking-tight hover:text-[#FF5C00] transition-colors">
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>
                  {project.tagline && (
                    <p className="font-mono text-xs text-[#9BA1AE] mt-1">{project.tagline}</p>
                  )}
                </div>

                <p className="text-xs text-[#9BA1AE] leading-relaxed line-clamp-3">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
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

              <div className="pt-3 border-t border-[#242936] flex items-center justify-between">
                <Link
                  href={`/projects/${project.slug}`}
                  className="font-mono text-xs text-[#FF5C00] hover:underline flex items-center gap-1.5 min-h-[36px]"
                >
                  <span>Read Case Study</span>
                  <span>→</span>
                </Link>
                <span className="font-mono text-[10px] text-[#9BA1AE]">
                  Architecture ↗
                </span>
              </div>
            </ArchitecturalPlate>
          ))}
        </div>
      </SectionShell>

      {/* ------------------------------------------------------------------------- */}
      {/* SECTION 3: CORE TECHNICAL FOCUS (ENTRY TO /engineering)                   */}
      {/* ------------------------------------------------------------------------- */}
      <SectionShell id="technical-direction" ariaLabelledBy="direction-heading" className="py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5A93C]" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#E5A93C] font-bold">
                Engineering Foundations
              </span>
            </div>
            <h2
              id="direction-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#EFE9E0]"
            >
              Core Technical Focus
            </h2>
            <p className="text-sm text-[#9BA1AE] leading-relaxed">
              I concentrate on structured full-stack engineering, mobile application development, relational database design, and disciplined system architecture. Rather than chasing fleeting trends, I prioritize computing fundamentals, clean boundaries, and reliable data flow.
            </p>
            <div className="pt-2">
              <Link
                href="/engineering"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-[2px] bg-[#101218] border border-[#FF5C00]/50 hover:border-[#FF5C00] text-[#FF5C00] font-mono text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px]"
              >
                <span>Capabilities & ADRs</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ArchitecturalPlate elevated className="p-5 border border-[#242936] flex flex-col gap-2 hover:border-[#3f4556] transition-colors">
              <span className="font-mono text-[10px] uppercase text-[#FF5C00] font-bold">
                Databases & Persistence
              </span>
              <h4 className="font-display text-base font-bold text-[#EFE9E0]">
                PostgreSQL, SQLite & Supabase
              </h4>
              <p className="text-xs text-[#9BA1AE] leading-relaxed">
                Relational schema design, normalization, ACID guarantees, and Row Level Security policies tested in applications.
              </p>
            </ArchitecturalPlate>

            <ArchitecturalPlate elevated className="p-5 border border-[#242936] flex flex-col gap-2 hover:border-[#3f4556] transition-colors">
              <span className="font-mono text-[10px] uppercase text-[#E5A93C] font-bold">
                Application Engineering
              </span>
              <h4 className="font-display text-base font-bold text-[#EFE9E0]">
                Next.js, React Native & Java
              </h4>
              <p className="text-xs text-[#9BA1AE] leading-relaxed">
                Full-stack web applications, cross-platform mobile apps, and offline-first desktop point-of-sale software.
              </p>
            </ArchitecturalPlate>

            <ArchitecturalPlate elevated className="p-5 border border-[#242936] flex flex-col gap-2 hover:border-[#3f4556] transition-colors">
              <span className="font-mono text-[10px] uppercase text-[#60A5FA] font-bold">
                Computer Science Theory
              </span>
              <h4 className="font-display text-base font-bold text-[#EFE9E0]">
                DSA, Operating Systems & Networks
              </h4>
              <p className="text-xs text-[#9BA1AE] leading-relaxed">
                Rigorous computing foundations from the University of Kelaniya curriculum translating theory into maintainable software.
              </p>
            </ArchitecturalPlate>

            <ArchitecturalPlate elevated className="p-5 border border-[#242936] flex flex-col gap-2 hover:border-[#3f4556] transition-colors">
              <span className="font-mono text-[10px] uppercase text-[#34D399] font-bold">
                Architecture Decisions
              </span>
              <h4 className="font-display text-base font-bold text-[#EFE9E0]">
                Documented ADRs & Trade-Offs
              </h4>
              <p className="text-xs text-[#9BA1AE] leading-relaxed">
                Explicit architectural records evaluating why decisions were made, their benefits, and the trade-offs incurred.
              </p>
            </ArchitecturalPlate>
          </div>
        </div>
      </SectionShell>

      {/* ------------------------------------------------------------------------- */}
      {/* SECTION 4: LEARNING JOURNEY HIGHLIGHT (ENTRY TO /journey)                 */}
      {/* ------------------------------------------------------------------------- */}
      <SectionShell id="journey-preview" ariaLabelledBy="journey-preview-heading" className="py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#242936] pb-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#34D399] font-bold">
                Progression
              </span>
            </div>
            <h2
              id="journey-preview-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#EFE9E0]"
            >
              How I Got Here
            </h2>
            <p className="font-mono text-xs sm:text-sm text-[#9BA1AE] mt-1 max-w-[65ch]">
              From discovering programming in Grade 9 to university software systems studies and building real applications.
            </p>
          </div>

          <Link
            href="/journey"
            className="font-mono text-xs text-[#FF5C00] hover:underline flex items-center gap-1.5 shrink-0 min-h-[36px]"
          >
            <span>Read Journey →</span>
          </Link>
        </div>

        <ArchitecturalPlate elevated className="p-6 border border-[#242936]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
            <div className="flex flex-col gap-2 border-b md:border-b-0 md:border-r border-[#242936] pb-4 md:pb-0 md:pr-4">
              <span className="text-[#FF5C00] font-bold">2018 // Grade 9</span>
              <h4 className="text-sm font-bold text-[#EFE9E0]">The First Spark</h4>
              <p className="text-xs text-[#9BA1AE] leading-relaxed">
                Began coding in school, learning control flow and discovering the satisfaction of making logic work.
              </p>
            </div>

            <div className="flex flex-col gap-2 border-b md:border-b-0 md:border-r border-[#242936] pb-4 md:pb-0 md:pr-4">
              <span className="text-[#E5A93C] font-bold">2022 — Present</span>
              <h4 className="text-sm font-bold text-[#EFE9E0]">University of Kelaniya</h4>
              <p className="text-xs text-[#9BA1AE] leading-relaxed">
                Pursuing a BICT (Hons) in Software Systems, studying algorithms, databases, operating systems, and architecture.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[#34D399] font-bold">Present & Future</span>
              <h4 className="text-sm font-bold text-[#EFE9E0]">Building Software</h4>
              <p className="text-xs text-[#9BA1AE] leading-relaxed">
                Designing practical full-stack, mobile, and desktop software, with a focus on system reliability and maintainable architecture.
              </p>
            </div>
          </div>
        </ArchitecturalPlate>
      </SectionShell>

      {/* ------------------------------------------------------------------------- */}
      {/* SECTION 5: CONTACT & 3D REALM INVITATION                                  */}
      {/* ------------------------------------------------------------------------- */}
      <SectionShell id="contact-preview" ariaLabelledBy="contact-preview-heading" className="pt-12 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Shortcut */}
          <div className="lg:col-span-7">
            <ArchitecturalPlate elevated className="p-6 border border-[#242936] flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-[#242936] pb-3">
                <h3 id="contact-preview-heading" className="font-display text-xl font-bold text-[#EFE9E0]">
                  Get in Touch
                </h3>
                <span className="font-mono text-xs text-[#34D399]">Direct Channels</span>
              </div>

              <p className="text-xs text-[#9BA1AE] leading-relaxed">
                I am actively seeking software engineering internship and junior role opportunities. Feel free to reach out directly.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-[2px] bg-[#101218] border border-[#242936] font-mono text-xs">
                <div>
                  <span className="text-[#9BA1AE] text-[10px] block">Email:</span>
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
                  <span>Dedicated Contact Page</span>
                  <span>→</span>
                </Link>
                <Link href="/resume" className="text-[#E5A93C] hover:underline min-h-[36px] flex items-center">
                  View Resume ↗
                </Link>
              </div>
            </ArchitecturalPlate>
          </div>

          {/* Right: THE REALM 3D Invitation */}
          <div className="lg:col-span-5">
            <ArchitecturalPlate elevated className="p-6 border border-[#242936] flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-[#242936] pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[#FF5C00] font-bold">
                  THE REALM // 3D Exploration
                </span>
                <span className="font-mono text-[10px] text-[#9BA1AE]">
                  Optional Experience
                </span>
              </div>

              <p className="text-xs text-[#9BA1AE] leading-relaxed">
                Prefer an interactive spatial experience? THE REALM lets you explore this portfolio as a playable third-person architectural world built with React Three Fiber and WebGL2.
              </p>

              <Link
                href="/explore"
                prefetch={false}
                className="w-full py-2.5 rounded-[2px] bg-[#101218] border border-[#FF5C00]/40 text-[#FF5C00] hover:bg-[#FF5C00]/10 hover:border-[#FF5C00] font-mono text-xs font-bold uppercase tracking-wider text-center transition-colors min-h-[44px] flex items-center justify-center gap-2"
              >
                <span>Launch 3D Exploration</span>
                <span>→</span>
              </Link>
            </ArchitecturalPlate>
          </div>
        </div>
      </SectionShell>
    </div>
  );
}
