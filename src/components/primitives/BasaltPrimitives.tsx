// ==============================================================================
// THE REALM — Basalt Workbench Foundational Architectural Primitives
// Reusable editorial layout primitives with WCAG 2.2 AA contrast & 0 kB 3D deps.
// Prepared in Phase R1 for THE SIGNAL & drawer surfaces without rebuilding R2 UI.
// ==============================================================================

import React from 'react';
import type { VerificationState } from '@/types/content';

interface SectionShellProps {
  id?: string;
  ariaLabelledBy?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Editorial container enforcing Basalt Workbench rhythm and responsive gutters.
 */
export function SectionShell({
  id,
  ariaLabelledBy,
  children,
  className = '',
}: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`w-full max-w-[76rem] mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20 ${className}`}
    >
      {children}
    </section>
  );
}

interface StructuralRuleProps {
  indexLabel?: string;
  metaLabel?: string;
  className?: string;
}

/**
 * Hairline 1px architectural divider with optional technical index annotation.
 */
export function StructuralRule({
  indexLabel,
  metaLabel,
  className = '',
}: StructuralRuleProps) {
  return (
    <div className={`w-full flex items-center gap-3 ${className}`} role="separator">
      {indexLabel && (
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9BA1AE] shrink-0">
          {indexLabel}
        </span>
      )}
      <div className="flex-1 h-px bg-[#242936]" />
      {metaLabel && (
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#9BA1AE] shrink-0">
          {metaLabel}
        </span>
      )}
    </div>
  );
}

interface ArchitecturalPlateProps {
  children: React.ReactNode;
  elevated?: boolean;
  accentTop?: boolean;
  className?: string;
}

/**
 * Sharp 2px-radius Basalt surface container replacing soft glassmorphic bubbles.
 */
export function ArchitecturalPlate({
  children,
  elevated = false,
  accentTop = false,
  className = '',
}: ArchitecturalPlateProps) {
  return (
    <div
      className={`rounded-[2px] border border-[#242936] ${
        elevated ? 'bg-[#161A22]' : 'bg-[#101218]'
      } ${accentTop ? 'border-t-2 border-t-[#FF5C00]' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

interface VerificationBadgeProps {
  status: VerificationState | 'conceptual-schematic';
  label?: string;
}

/**
 * Transparent evidence indicator distinguishing verified code from conceptual schematics
 * or details awaiting owner-supplied screenshots/links.
 */
export function VerificationBadge({ status, label }: VerificationBadgeProps) {
  const config =
    status === 'verified'
      ? {
          colorClass: 'text-[#34D399] border-[#34D399]/35 bg-[#34D399]/10',
          defaultLabel: 'Verified Implementation',
        }
      : status === 'conceptual-schematic'
      ? {
          colorClass: 'text-[#60A5FA] border-[#60A5FA]/35 bg-[#60A5FA]/10',
          defaultLabel: 'Conceptual System Illustration',
        }
      : status === 'partial-awaiting-evidence'
      ? {
          colorClass: 'text-[#E5A93C] border-[#E5A93C]/35 bg-[#E5A93C]/10',
          defaultLabel: 'Stack Verified // Evidence Pending',
        }
      : {
          colorClass: 'text-[#9BA1AE] border-[#242936] bg-[#161A22]',
          defaultLabel: 'Awaiting Owner Evidence',
        };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] border font-mono text-[10px] uppercase tracking-wider font-medium ${config.colorClass}`}
    >
      {label ?? config.defaultLabel}
    </span>
  );
}
