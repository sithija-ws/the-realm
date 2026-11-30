// ==============================================================================
// THE SIGNAL — Master Editorial Composition (Professional Mode Redesign)
// Architectural Brutalism × Live Engineering Workbench
// Integrates Zones A through H with zero Three.js dependencies (0 kB 3D overhead).
// ==============================================================================

'use client';

import React from 'react';
import type {
  ProfileData,
  SkillItem,
  ProjectCaseStudy,
  TimelineEntry,
  ArchitectureDecisionRecord,
  SiteConfiguration,
} from '@/types/content';
import { SignalHero } from './SignalHero';
import { SignalProjectLedger } from './SignalProjectLedger';
import { SignalFlagshipCaseStudies } from './SignalFlagshipCaseStudies';
import { SignalFocusedBuilds } from './SignalFocusedBuilds';
import { SignalCapabilityMatrix } from './SignalCapabilityMatrix';
import { SignalEngineeringJourney } from './SignalEngineeringJourney';
import { SignalEngineeringDecisions } from './SignalEngineeringDecisions';
import { SignalContactSection } from './SignalContactSection';

export interface SignalPortfolioProps {
  profile: ProfileData;
  skills: SkillItem[];
  projects: ProjectCaseStudy[];
  timeline: TimelineEntry[];
  adrs: ArchitectureDecisionRecord[];
  siteConfig: SiteConfiguration;
}

export function SignalPortfolio({
  profile,
  skills,
  projects,
  timeline,
  adrs,
}: SignalPortfolioProps) {
  // Partition projects strictly by classification
  const flagships = projects.filter((p) => p.classification === 'flagship');
  const focusedBuilds = projects.filter((p) => p.classification === 'focused-build');

  return (
    <div className="w-full flex flex-col bg-[#08090C] text-[#EFE9E0] selection:bg-[#FF5C00]/30 selection:text-[#EFE9E0]">
      {/* Zone A: Engineering Identity & Workbench Hero */}
      <SignalHero profile={profile} />

      {/* Zone B: Engineering Project Ledger */}
      <SignalProjectLedger projects={projects} />

      {/* Zone C: Flagship Systems Case Studies */}
      <SignalFlagshipCaseStudies flagships={flagships} />

      {/* Zone D: Focused Software Builds */}
      <SignalFocusedBuilds focusedBuilds={focusedBuilds} />

      {/* Zone E: Engineering Capabilities Matrix */}
      <SignalCapabilityMatrix skills={skills} />

      {/* Zone F: Engineering Progression Journey */}
      <SignalEngineeringJourney timeline={timeline} />

      {/* Zone G: Architecture Decision Records (ADRs) */}
      <SignalEngineeringDecisions adrs={adrs} />

      {/* Zone H: Engineering Coordinates & Direct Communication */}
      <SignalContactSection profile={profile} />
    </div>
  );
}
