// ==============================================================================
// THE REALM — Persistent Navigation Heads-Up Display (HUD)
// Dual-Mode Controller, Section Anchors & WCAG 2.2 AA Accessible Navigation
// ==============================================================================

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePortfolioStore } from '@/stores/portfolioStore';
import { useDeviceTier } from '@/hooks/useDeviceTier';
import type { ChapterId, UserModePreference } from '@/types/store';

const NAV_SECTIONS: { id: ChapterId; label: string; numeral: string; hash: string }[] = [
  { id: 'entrance', label: 'Entrance', numeral: '01', hash: '/#entrance' },
  { id: 'origin', label: 'Foundations', numeral: '02', hash: '/#origin' },
  { id: 'knowledge', label: 'Skills', numeral: '03', hash: '/#knowledge' },
  { id: 'projects', label: 'Projects', numeral: '04', hash: '/#projects' },
  { id: 'chamber', label: 'Architecture', numeral: '05', hash: '/#chamber' },
  { id: 'timeline', label: 'Timeline', numeral: '06', hash: '/#timeline' },
  { id: 'portal', label: 'Contact', numeral: '07', hash: '/#portal' },
];

export function HUD() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isModeMenuOpen, setIsModeMenuOpen] = useState(false);

  const activeChapter = usePortfolioStore((s) => s.activeChapter);
  const isAudioMuted = usePortfolioStore((s) => s.isAudioMuted);
  const toggleAudio = usePortfolioStore((s) => s.toggleAudio);
  const setActiveChapter = usePortfolioStore((s) => s.setActiveChapter);
  const isContextLost = usePortfolioStore((s) => s.isContextLost);
  const isContextRestorable = usePortfolioStore((s) => s.isContextRestorable);
  const retry3DExperience = usePortfolioStore((s) => s.retry3DExperience);

  const { profile, setModePreference } = useDeviceTier();

  const handleSectionClick = (id: ChapterId) => {
    setActiveChapter(id);
    setIsMobileMenuOpen(false);
  };

  const handleModeSelect = (mode: UserModePreference) => {
    setModePreference(mode);
    setIsModeMenuOpen(false);
  };

  // Close menus on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setIsModeMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 w-full z-40 pointer-events-none transition-all duration-300"
      role="banner"
    >

      {/* Top Telemetry & Control Bar */}
      <div className="w-full bg-[#070709]/90 backdrop-blur-md border-b border-[#26262e]/70 px-4 sm:px-6 py-2.5 pointer-events-auto flex items-center justify-between gap-2">
        {/* Left: Branding & Role Identity */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <Link
            href="/#entrance"
            onClick={() => handleSectionClick('entrance')}
            className="flex items-center gap-2 group outline-none focus-visible:ring-2 focus-visible:ring-[#ff5c00] rounded px-1 min-h-[44px] whitespace-nowrap"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5c00] shadow-[0_0_8px_#ff5c00] animate-pulse shrink-0" />
            <div className="flex flex-col">
              <span className="font-display text-sm font-bold tracking-tight text-[#f4ede4] group-hover:text-[#ff5c00] transition-colors whitespace-nowrap">
                THE REALM
              </span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#9ca3af] hidden sm:inline whitespace-nowrap">
                SYS.ENG // KELANIYA
              </span>
            </div>
          </Link>

          {/* Current Active Section Readout */}
          <div className="hidden 2xl:flex items-center gap-2 pl-4 border-l border-[#26262e] font-mono text-xs whitespace-nowrap">
            <span className="text-[#9ca3af]">ACTIVE:</span>
            <span className="text-[#ff5c00] font-bold uppercase tracking-wider">
              {activeChapter.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Center: Desktop Waypoint Navigation */}
        <nav
          aria-label="Portfolio Sections"
          className="hidden lg:flex items-center gap-1 font-mono text-xs whitespace-nowrap"
        >
          {NAV_SECTIONS.map((sec) => {
            const isActive = activeChapter === sec.id;
            return (
              <a
                key={sec.id}
                href={sec.hash}
                onClick={() => handleSectionClick(sec.id)}
                className={`px-2 py-1.5 rounded transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#ff5c00] min-h-[36px] flex items-center whitespace-nowrap ${
                  isActive
                    ? 'text-[#f4ede4] bg-[#111116] border border-[#ff5c00]/40 shadow-[0_0_8px_rgba(255,92,0,0.15)] font-semibold'
                    : 'text-[#9ca3af] hover:text-[#f4ede4] hover:bg-[#111116]/60 border border-transparent'
                }`}
                aria-current={isActive ? 'location' : undefined}
              >
                <span className="text-[10px] text-[#ff5c00] mr-1">{sec.numeral}.</span>
                {sec.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Dual-Mode Switcher, Audio, Resume, Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 whitespace-nowrap">
          {/* Dual-Mode Presentation Pills */}
          <div className="hidden sm:flex items-center bg-[#111116] border border-[#26262e] rounded p-0.5 font-mono text-[11px] whitespace-nowrap">
            <span className="px-2.5 py-1 rounded bg-[#070709] border border-[#ff5c00]/40 text-[#f4ede4] font-semibold flex items-center gap-1.5 shadow-[0_0_6px_rgba(255,92,0,0.2)]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
              PORTFOLIO (2D)
            </span>
            <Link
              href="/explore"
              prefetch={false}
              className="px-2.5 py-1 rounded text-[#9ca3af] hover:text-[#ff5c00] transition-colors"
              title="Launch Explore Mode (3D World Prototype)"
            >
              EXPLORE (3D) →
            </Link>
          </div>

          {/* Mode & Tier Badge Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsModeMenuOpen(!isModeMenuOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#26262e] bg-[#111116] hover:border-[#ff5c00]/60 text-xs font-mono transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#ff5c00] min-h-[36px]"
              aria-label={`Rendering Mode: ${profile.selectedMode.toUpperCase()} (${profile.effectiveMode.toUpperCase()}), ${profile.tier.toUpperCase()}`}
              aria-expanded={isModeMenuOpen}
              aria-haspopup="true"
            >
              <span className="text-[#9ca3af] text-[10px] hidden sm:inline">MODE:</span>
              <span className="text-[#f4ede4] font-semibold uppercase text-xs">
                {profile.selectedMode === 'auto'
                  ? `AUTO (${profile.effectiveMode.toUpperCase()})`
                  : profile.selectedMode.toUpperCase()}
              </span>
              <span
                className={`text-[9px] px-1 py-0.2 rounded font-bold uppercase ${
                  profile.tier === 'tier-3'
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                    : profile.tier === 'tier-2'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : profile.tier === 'tier-1'
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                }`}
              >
                {profile.tier.replace('tier-', 'T')}
              </span>
            </button>

            {/* Mode Switcher Dropdown */}
            {isModeMenuOpen && (
              <div
                className="absolute right-0 mt-2 w-56 rounded-lg border border-[#26262e] bg-[#111116] p-2 shadow-2xl flex flex-col gap-1 text-xs font-mono z-50 pointer-events-auto"
                role="menu"
              >
                <div className="px-2 py-1 text-[10px] text-[#9ca3af] uppercase tracking-wider border-b border-[#26262e]/50 mb-1">
                  Rendering Mode & Tier
                </div>

                <button
                  type="button"
                  onClick={() => handleModeSelect('auto')}
                  className={`w-full text-left px-2 py-1.5 rounded flex items-center justify-between transition-colors min-h-[36px] ${
                    profile.selectedMode === 'auto'
                      ? 'bg-[#1c1c24] text-[#ff5c00] font-bold'
                      : 'text-[#9ca3af] hover:text-[#f4ede4] hover:bg-[#1c1c24]/50'
                  }`}
                  role="menuitem"
                >
                  <span>Auto (Adaptive)</span>
                  <span className="text-[10px] text-[#9ca3af]">{profile.tier.toUpperCase()}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleModeSelect('2d')}
                  className={`w-full text-left px-2 py-1.5 rounded flex items-center justify-between transition-colors min-h-[36px] ${
                    profile.selectedMode === '2d'
                      ? 'bg-[#1c1c24] text-[#ff5c00] font-bold'
                      : 'text-[#9ca3af] hover:text-[#f4ede4] hover:bg-[#1c1c24]/50'
                  }`}
                  role="menuitem"
                >
                  <span>Professional 2D Mode</span>
                  <span className="text-[10px] text-emerald-400">Zero GPU</span>
                </button>

                <Link
                  href="/explore"
                  prefetch={false}
                  onClick={() => {
                    handleModeSelect('3d');
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded flex items-center justify-between transition-colors min-h-[36px] ${
                    profile.selectedMode === '3d'
                      ? 'bg-[#1c1c24] text-[#ff5c00] font-bold'
                      : 'text-[#9ca3af] hover:text-[#f4ede4] hover:bg-[#1c1c24]/50'
                  }`}
                  role="menuitem"
                >
                  <span>Explore 3D Mode</span>
                  <span className="text-[10px] text-[#ff5c00]">Launch →</span>
                </Link>

                {/* Context Loss Recovery Trigger */}
                {isContextLost && isContextRestorable && (
                  <button
                    type="button"
                    onClick={() => {
                      retry3DExperience();
                      setIsModeMenuOpen(false);
                    }}
                    className="w-full text-left px-2 py-1.5 rounded bg-[#ff5c00]/15 border border-[#ff5c00]/60 text-[#ff5c00] hover:bg-[#ff5c00]/25 font-semibold flex items-center justify-between transition-colors my-1 min-h-[36px]"
                    role="menuitem"
                  >
                    <span>Restore 3D Scene</span>
                    <span className="text-xs">↺</span>
                  </button>
                )}

                <div className="mt-2 pt-2 border-t border-[#26262e]/50 px-2 text-[10px] text-[#6b7280] flex flex-col gap-1 leading-tight">
                  <div className="text-[#9ca3af]">
                    Capability: <strong className="text-[#f4ede4]">{profile.tier.toUpperCase()}</strong> | Mode:{' '}
                    <strong className="text-[#ff5c00]">{profile.effectiveMode.toUpperCase()}</strong>
                  </div>
                  <div>WebGL2: {profile.isWebGLSupported ? 'Detected' : 'None'}</div>
                </div>
              </div>
            )}
          </div>

          {/* Audio Toggle (Strict Zero-Autoplay Protocol) */}
          <button
            type="button"
            onClick={toggleAudio}
            className={`p-2 rounded border border-[#26262e] bg-[#111116] text-xs font-mono transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#ff5c00] min-w-[36px] min-h-[36px] flex items-center justify-center ${
              !isAudioMuted
                ? 'text-[#ff5c00] border-[#ff5c00]/40 shadow-[0_0_6px_rgba(255,92,0,0.2)]'
                : 'text-[#9ca3af] hover:text-[#f4ede4]'
            }`}
            aria-label={isAudioMuted ? 'Unmute Ambient Sound' : 'Mute Ambient Sound'}
            title={isAudioMuted ? 'Sound Muted (Click to Opt-In)' : 'Sound Active (Click to Mute)'}
          >
            {isAudioMuted ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
                <line x1="22" x2="16" y1="9" y2="15" />
                <line x1="16" x2="22" y1="9" y2="15" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
                <path d="M16 9a5 5 0 0 1 0 6" />
                <path d="M19.364 5.636a9 9 0 0 1 0 12.728" />
              </svg>
            )}
          </button>

          {/* Quick Resume Link */}
          <Link
            href="/resume"
            className="hidden sm:inline-flex items-center px-2.5 py-1.5 rounded border border-[#26262e] bg-[#111116] hover:border-[#f59e0b] hover:text-[#f59e0b] text-xs font-mono text-[#f4ede4] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b] min-h-[36px]"
            aria-label="View Printable ATS Resume"
          >
            CV
          </Link>

          {/* Mobile Navigation Drawer Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2.5 rounded border border-[#26262e] bg-[#111116] text-[#9ca3af] hover:text-[#f4ede4] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#ff5c00] min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Toggle Mobile Navigation Menu"
            aria-expanded={isMobileMenuOpen}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {isMobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer (WCAG 2.2 Touch Targets >= 44x44px) */}
      {isMobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation Menu"
          className="md:hidden w-full bg-[#070709]/95 backdrop-blur-xl border-b border-[#26262e] p-6 pointer-events-auto flex flex-col gap-2 font-mono text-sm shadow-2xl animate-in fade-in duration-200"
        >
          <div className="text-[10px] uppercase text-[#9ca3af] tracking-widest border-b border-[#26262e] pb-2 mb-2 flex items-center justify-between">
            <span>Portfolio Navigation</span>
            <span className="text-[#ff5c00] font-bold">2D MODE ACTIVE</span>
          </div>

          {NAV_SECTIONS.map((sec) => {
            const isActive = activeChapter === sec.id;
            return (
              <a
                key={sec.id}
                href={sec.hash}
                onClick={() => handleSectionClick(sec.id)}
                className={`py-3 px-4 rounded flex items-center justify-between transition-colors min-h-[44px] ${
                  isActive
                    ? 'text-[#f4ede4] bg-[#111116] border border-[#ff5c00]/40 font-bold'
                    : 'text-[#9ca3af] hover:text-[#f4ede4] hover:bg-[#111116]/50'
                }`}
                aria-current={isActive ? 'location' : undefined}
              >
                <span>{sec.label}</span>
                <span className="text-xs text-[#ff5c00]">{sec.numeral}</span>
              </a>
            );
          })}

          <div className="pt-4 border-t border-[#26262e] flex flex-col gap-3 font-mono text-xs">
            <Link
              href="/resume"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded bg-[#111116] border border-[#26262e] text-[#f59e0b] hover:border-[#f59e0b] flex items-center justify-between min-h-[44px]"
            >
              <span>Printable ATS Resume</span>
              <span>→</span>
            </Link>

            <Link
              href="/explore"
              prefetch={false}
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded bg-[#111116] border border-[#ff5c00]/40 text-[#f4ede4] hover:border-[#ff5c00] flex items-center justify-between min-h-[44px]"
            >
              <span>Explore Mode (3D World)</span>
              <span className="text-[10px] text-[#ff5c00]">Launch →</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
