// ==============================================================================
// THE SIGNAL — Zone H: Engineering Coordinates & Direct Communication
// Zero fake forms, 1-click clipboard copy, verified intent mailto pills, ATS CV link.
// Architectural Brutalism × Live Engineering Workbench
// ==============================================================================

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { ProfileData } from '@/types/content';
import { SectionShell, StructuralRule, ArchitecturalPlate } from '@/components/primitives/BasaltPrimitives';

interface SignalContactSectionProps {
  profile: ProfileData;
}

export function SignalContactSection({ profile }: SignalContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const email = profile.contactEmail || 'inquiries.softwaresystems@gmail.com';

  const copyEmailToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
      setCopied(false);
    }
  };

  const intentMailtos = [
    {
      label: 'Internship / Junior Role',
      subject: 'Software Engineering Opportunity // The Signal',
      description: 'Discuss internship, graduate, or junior software engineering opportunities.',
    },
    {
      label: 'Software Collaboration',
      subject: 'Software Project Collaboration // The Signal',
      description: 'Propose joint technical projects, system design, or engineering work.',
    },
    {
      label: 'Technical Inquiry',
      subject: 'Technical Systems Inquiry // The Signal',
      description: 'Ask questions regarding project architectures, codebases, or ADRs.',
    },
  ];

  return (
    <SectionShell id="contact" ariaLabelledBy="contact-heading" className="pt-12 sm:pt-16 pb-20 sm:pb-28">
      <StructuralRule
        indexLabel="COORDINATES // DISPATCH 08"
        metaLabel="DIRECT COMMUNICATION PROTOCOL (ZERO FAKE FORMS)"
        className="mb-8"
      />

      <div className="flex flex-col gap-3 mb-12">
        <h2
          id="contact-heading"
          className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#EFE9E0]"
        >
          Engineering Coordinates
        </h2>
        <p className="font-mono text-sm text-[#9BA1AE] max-w-[70ch] leading-relaxed">
          Direct communication channels. No fake input forms or synthetic mailboxes. Reach out directly via verified email coordinates or explore the 3D world engine.
        </p>
      </div>

      {/* Main Grid: Left (Email, Copy, Intent Pills) vs Right (Resume & 3D Realm Entry) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (7 cols): Verified Coordinates & Intent Action Pills */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Email Address & 1-Click Copy Box */}
          <ArchitecturalPlate elevated className="p-6 flex flex-col gap-4 border border-[#242936]">
            <div className="flex items-center justify-between border-b border-[#242936] pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#9BA1AE]">
                Primary Inbox
              </span>
              <span className="font-mono text-[10px] text-[#34D399] uppercase tracking-wider">
                ● Active Monitoring
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="font-mono text-base sm:text-lg font-bold text-[#EFE9E0] break-all">
                {email}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={copyEmailToClipboard}
                  className={`px-3.5 py-2 rounded-[2px] border font-mono text-xs font-semibold uppercase tracking-wider transition-all min-h-[44px] flex items-center justify-center ${
                    copied
                      ? 'bg-[#34D399]/20 border-[#34D399] text-[#34D399]'
                      : 'bg-[#101218] border-[#242936] text-[#EFE9E0] hover:border-[#FF5C00] hover:text-[#FF5C00]'
                  }`}
                  aria-label="Copy email address to clipboard"
                >
                  {copied ? 'Copied ✓' : 'Copy Email'}
                </button>

                <a
                  href={`mailto:${email}`}
                  className="px-3.5 py-2 rounded-[2px] bg-[#FF5C00] text-[#08090C] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#ff7526] transition-colors min-h-[44px] flex items-center justify-center"
                >
                  Compose ↗
                </a>
              </div>
            </div>
          </ArchitecturalPlate>

          {/* Intent Mailto Action Pills */}
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#9BA1AE]">
              Dispatch by Intent (Pre-Configured Inquiries):
            </span>

            <div className="flex flex-col gap-2.5">
              {intentMailtos.map((intent) => {
                const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(intent.subject)}`;
                return (
                  <a
                    key={intent.label}
                    href={mailtoUrl}
                    className="p-4 rounded-[2px] bg-[#101218] border border-[#242936] hover:border-[#FF5C00] hover:bg-[#161A22] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 group min-h-[44px]"
                  >
                    <div>
                      <div className="font-mono text-xs font-bold text-[#EFE9E0] group-hover:text-[#FF5C00] transition-colors">
                        {intent.label}
                      </div>
                      <div className="text-[11px] text-[#9BA1AE] mt-0.5">
                        {intent.description}
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#FF5C00] self-end sm:self-center">
                      Launch Mailer →
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Printable Resume & 3D Realm Entry Card */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Printable ATS Resume Plate */}
          <ArchitecturalPlate elevated className="p-6 flex flex-col gap-4 border border-[#242936] border-t-2 border-t-[#E5A93C]">
            <div className="flex items-center justify-between border-b border-[#242936] pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#E5A93C] font-bold">
                Curriculum Vitae
              </span>
              <span className="font-mono text-[10px] text-[#9BA1AE] uppercase">
                ATS Optimized
              </span>
            </div>

            <p className="text-xs text-[#9BA1AE] leading-relaxed">
              Standardized single-page printable engineering resume formatted for ATS crawlers, technical hiring managers, and institutional reviewers.
            </p>

            <Link
              href="/resume"
              className="w-full py-2.5 rounded-[2px] bg-[#101218] border border-[#E5A93C]/50 hover:border-[#E5A93C] hover:bg-[#E5A93C]/10 text-[#E5A93C] font-mono text-xs font-bold uppercase tracking-wider text-center transition-colors min-h-[44px] flex items-center justify-center gap-2"
            >
              <span>View Printable ATS Resume</span>
              <span>↗</span>
            </Link>
          </ArchitecturalPlate>

          {/* Launch THE REALM (3D Exploration Mode) */}
          <ArchitecturalPlate elevated className="p-6 flex flex-col gap-4 border border-[#242936] border-t-2 border-t-[#FF5C00]">
            <div className="flex items-center justify-between border-b border-[#242936] pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#FF5C00] font-bold">
                THE REALM // 3D Exploration Mode
              </span>
              <span className="font-mono text-[10px] text-[#FF5C00] uppercase animate-pulse">
                Interactive Engine
              </span>
            </div>

            <p className="text-xs text-[#9BA1AE] leading-relaxed">
              Explore this portfolio as a playable, third-person architectural world. Built with Three.js, React Three Fiber, physics collision detection, and procedural audio.
            </p>

            <Link
              href="/explore"
              prefetch={false}
              className="w-full py-2.5 rounded-[2px] bg-[#FF5C00] text-[#08090C] hover:bg-[#ff7526] font-mono text-xs font-bold uppercase tracking-wider text-center transition-colors min-h-[44px] flex items-center justify-center gap-2 shadow-[0_0_16px_rgba(255,92,0,0.25)]"
            >
              <span>Launch 3D Exploration Engine</span>
              <span>→</span>
            </Link>
          </ArchitecturalPlate>
        </div>
      </div>

      {/* Bottom Editorial Footer Notice */}
      <div className="mt-16 pt-8 border-t border-[#242936] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#9BA1AE]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#34D399]" />
          <span>THE SIGNAL // Architectural Brutalism × Live Engineering Workbench</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="#identity" className="hover:text-[#EFE9E0] transition-colors">
            ↑ Top of Dossier
          </a>
          <span>{'//'}</span>
          <span>University of Kelaniya (BICT Hons)</span>
        </div>
      </div>
    </SectionShell>
  );
}
