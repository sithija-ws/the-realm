// ==============================================================================
// THE SIGNAL — Page 07: Dedicated Contact Actions View
// Direct communication channels: Email, WhatsApp, 1-Click Clipboard Copies, Intent Mailtos.
// STRICTLY ZERO fake forms or synthetic submissions.
// ==============================================================================

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { ProfileData } from '@/types/content';
import { ArchitecturalPlate } from '@/components/primitives/BasaltPrimitives';

interface ContactActionsViewProps {
  profile: ProfileData;
}

export function ContactActionsView({ profile }: ContactActionsViewProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const email = profile.contactEmail || 'sithija.ws@gmail.com';
  const phone = profile.whatsappNumber || '0787494303';
  const whatsappUrl = profile.whatsappUrl || 'https://wa.me/94787494303';

  const copyToClipboard = async (text: string, type: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'email') {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2500);
      } else {
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 2500);
      }
    } catch {
      // Fallback
    }
  };

  const intentMailtos = [
    {
      label: 'Internship / Junior Role Inquiry',
      subject: `Software Engineering Opportunity // ${profile.fullName}`,
      description: 'Discuss internship, graduate, or junior software engineering opportunities in Sri Lanka or remote.',
    },
    {
      label: 'Software Project Collaboration',
      subject: `Software Project Collaboration // ${profile.fullName}`,
      description: 'Propose joint software engineering builds, system architecture designs, or academic open-source projects.',
    },
    {
      label: 'Technical Systems Inquiry',
      subject: `Technical Systems Inquiry // ${profile.fullName}`,
      description: 'Ask questions regarding any of the 6 primary software projects, tech stacks, or documented ADRs.',
    },
  ];

  return (
    <div className="flex flex-col gap-10">
      {/* 2-Column Direct Channel Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Email Direct Channel */}
        <ArchitecturalPlate
          elevated
          className="p-6 sm:p-7 flex flex-col justify-between gap-6 border border-[#242936] border-t-2 border-t-[#FF5C00]"
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-[#242936] pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#FF5C00] font-bold">
                Direct Email
              </span>
              <span className="font-mono text-[10px] text-[#34D399] uppercase">
                ● Monitored Daily
              </span>
            </div>

            <div className="font-mono text-lg sm:text-xl font-bold text-[#EFE9E0] break-all">
              {email}
            </div>

            <p className="text-xs text-[#9BA1AE] leading-relaxed">
              Preferred contact method for professional inquiries, recruitment discussions, and detailed engineering reviews.
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <a
              href={`mailto:${email}`}
              className="flex-1 py-2.5 px-4 rounded-[2px] bg-[#FF5C00] text-[#08090C] font-mono text-xs font-bold uppercase tracking-wider text-center hover:bg-[#ff7526] transition-colors min-h-[44px] flex items-center justify-center"
            >
              Compose Email ↗
            </a>

            <button
              type="button"
              onClick={() => copyToClipboard(email, 'email')}
              className={`py-2.5 px-4 rounded-[2px] border font-mono text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px] flex items-center justify-center ${
                copiedEmail
                  ? 'bg-[#34D399]/20 border-[#34D399] text-[#34D399]'
                  : 'bg-[#101218] border-[#242936] text-[#EFE9E0] hover:border-[#FF5C00] hover:text-[#FF5C00]'
              }`}
              aria-label="Copy email address to clipboard"
            >
              {copiedEmail ? 'Copied ✓' : 'Copy'}
            </button>
          </div>
        </ArchitecturalPlate>

        {/* WhatsApp Direct Channel */}
        <ArchitecturalPlate
          elevated
          className="p-6 sm:p-7 flex flex-col justify-between gap-6 border border-[#242936] border-t-2 border-t-[#34D399]"
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-[#242936] pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#34D399] font-bold">
                WhatsApp Direct
              </span>
              <span className="font-mono text-[10px] text-[#34D399] uppercase">
                ● Quick Messaging
              </span>
            </div>

            <div className="font-mono text-lg sm:text-xl font-bold text-[#EFE9E0]">
              {phone} <span className="text-xs text-[#9BA1AE] font-normal">(+94 78 749 4303)</span>
            </div>

            <p className="text-xs text-[#9BA1AE] leading-relaxed">
              Available for rapid communication, scheduling interview calls, or urgent project coordination.
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 px-4 rounded-[2px] bg-[#34D399] text-[#08090C] font-mono text-xs font-bold uppercase tracking-wider text-center hover:bg-[#46e0a7] transition-colors min-h-[44px] flex items-center justify-center"
            >
              Open WhatsApp ↗
            </a>

            <button
              type="button"
              onClick={() => copyToClipboard(phone, 'phone')}
              className={`py-2.5 px-4 rounded-[2px] border font-mono text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px] flex items-center justify-center ${
                copiedPhone
                  ? 'bg-[#34D399]/20 border-[#34D399] text-[#34D399]'
                  : 'bg-[#101218] border-[#242936] text-[#EFE9E0] hover:border-[#34D399] hover:text-[#34D399]'
              }`}
              aria-label="Copy phone number to clipboard"
            >
              {copiedPhone ? 'Copied ✓' : 'Copy'}
            </button>
          </div>
        </ArchitecturalPlate>
      </div>

      {/* Pre-Configured Intent Inquiries */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2 border-b border-[#242936] pb-2 font-mono text-xs uppercase text-[#9BA1AE] font-bold tracking-wider">
          <span>●</span>
          <span>Pre-Configured Intent Actions (Zero Fake Forms)</span>
        </div>

        <div className="flex flex-col gap-3">
          {intentMailtos.map((intent) => {
            const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(intent.subject)}`;
            return (
              <a
                key={intent.label}
                href={mailtoUrl}
                className="p-5 rounded-[2px] bg-[#101218] border border-[#242936] hover:border-[#FF5C00] hover:bg-[#161A22] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 group min-h-[44px]"
              >
                <div>
                  <h4 className="font-mono text-sm font-bold text-[#EFE9E0] group-hover:text-[#FF5C00] transition-colors">
                    {intent.label}
                  </h4>
                  <p className="text-xs text-[#9BA1AE] mt-1">{intent.description}</p>
                </div>
                <span className="font-mono text-xs text-[#FF5C00] self-end sm:self-center shrink-0">
                  Launch Mailer →
                </span>
              </a>
            );
          })}
        </div>
      </div>

      {/* Cross-Link Cards: Resume & 3D Realm */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#242936]">
        {/* Printable Resume */}
        <ArchitecturalPlate elevated className="p-6 border border-[#242936] flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[10px] uppercase text-[#E5A93C] font-bold">
              ATS-Optimized Documentation
            </span>
            <h4 className="font-display text-lg font-bold text-[#EFE9E0]">
              Printable Curriculum Vitae
            </h4>
            <p className="text-xs text-[#9BA1AE] leading-relaxed">
              Standardized single-page engineering resume formatted for recruiters, institutional reviewers, and automated ATS parsing.
            </p>
          </div>

          <Link
            href="/resume"
            className="w-full py-2.5 rounded-[2px] border border-[#E5A93C]/40 bg-[#101218] text-[#E5A93C] hover:border-[#E5A93C] hover:bg-[#E5A93C]/10 font-mono text-xs font-bold uppercase text-center transition-colors min-h-[44px] flex items-center justify-center gap-1.5"
          >
            <span>View & Print Resume</span>
            <span>↗</span>
          </Link>
        </ArchitecturalPlate>

        {/* 3D Realm Entry */}
        <ArchitecturalPlate elevated className="p-6 border border-[#242936] border-t-2 border-t-[#FF5C00] flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[10px] uppercase text-[#FF5C00] font-bold">
              Spatial Exploration
            </span>
            <h4 className="font-display text-lg font-bold text-[#EFE9E0]">
              THE REALM // 3D Experience
            </h4>
            <p className="text-xs text-[#9BA1AE] leading-relaxed">
              Explore this portfolio as a playable third-person architectural world built with React Three Fiber, WebGL2, and collision physics.
            </p>
          </div>

          <Link
            href="/explore"
            prefetch={false}
            className="w-full py-2.5 rounded-[2px] bg-[#FF5C00] text-[#08090C] hover:bg-[#ff7526] font-mono text-xs font-bold uppercase text-center transition-colors min-h-[44px] flex items-center justify-center gap-1.5 shadow-[0_0_16px_rgba(255,92,0,0.25)]"
          >
            <span>Enter 3D Realm</span>
            <span>→</span>
          </Link>
        </ArchitecturalPlate>
      </div>
    </div>
  );
}
