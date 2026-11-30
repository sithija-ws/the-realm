// ==============================================================================
// THE SIGNAL — Multi-Page Persistent Architectural Navigation HUD
// Architectural Brutalism × Live Engineering Workbench
// WCAG 2.2 AA compliant, active route indication, responsive mobile drawer.
// ==============================================================================

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { usePortfolioStore } from '@/stores/portfolioStore';

export const PRIMARY_NAV_LINKS = [
  { id: 'overview', label: 'Overview', numeral: '01', href: '/' },
  { id: 'projects', label: 'Projects', numeral: '02', href: '/projects' },
  { id: 'engineering', label: 'Engineering', numeral: '03', href: '/engineering' },
  { id: 'journey', label: 'Journey', numeral: '04', href: '/journey' },
  { id: 'resume', label: 'Resume', numeral: '05', href: '/resume' },
  { id: 'contact', label: 'Contact', numeral: '06', href: '/contact' },
] as const;

export function HUD() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname() || '/';
  const isAudioMuted = usePortfolioStore((s) => s.isAudioMuted);
  const toggleAudio = usePortfolioStore((s) => s.toggleAudio);

  const isNavActive = (href: string): boolean => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Close menu on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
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
      {/* Top Architectural Workbench Navigation Bar */}
      <div className="w-full bg-[#08090C]/94 backdrop-blur-md border-b border-[#242936] px-4 sm:px-6 py-2.5 pointer-events-auto flex items-center justify-between gap-4">
        {/* Left: Branding & Role Identity */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-2.5 group outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00] rounded px-1 min-h-[44px] whitespace-nowrap"
            aria-label="THE SIGNAL — Sithija Himantha Portfolio Home"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5C00] shadow-[0_0_8px_#FF5C00] shrink-0" />
            <div className="flex flex-col">
              <span className="font-display text-sm font-bold tracking-tight text-[#EFE9E0] group-hover:text-[#FF5C00] transition-colors whitespace-nowrap">
                THE SIGNAL
              </span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#9BA1AE] hidden sm:inline whitespace-nowrap">
                SITHIJA HIMANTHA // UOK FCT
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Desktop Waypoint Navigation with Active State */}
        <nav
          aria-label="Primary Multi-Page Navigation"
          className="hidden md:flex items-center gap-1 font-mono text-xs whitespace-nowrap"
        >
          {PRIMARY_NAV_LINKS.map((link) => {
            const active = isNavActive(link.href);
            return (
              <Link
                key={link.id}
                href={link.href}
                className={`px-3 py-1.5 rounded-[2px] transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00] min-h-[36px] flex items-center border ${
                  active
                    ? 'text-[#EFE9E0] bg-[#161A22] border-[#FF5C00]/50 font-semibold shadow-[0_0_10px_rgba(255,92,0,0.18)]'
                    : 'text-[#9BA1AE] hover:text-[#EFE9E0] hover:bg-[#161A22]/70 border-transparent hover:border-[#242936]'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                <span className="text-[10px] text-[#FF5C00] mr-1.5 font-bold">{link.numeral}.</span>
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Mode Switcher, Audio Toggle & Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 whitespace-nowrap">
          {/* Direct 3D Realm Launch Button */}
          <Link
            href="/explore"
            prefetch={false}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] border border-[#FF5C00]/35 bg-[#101218] hover:border-[#FF5C00] text-xs font-mono font-medium text-[#FF5C00] hover:bg-[#FF5C00]/10 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00] min-h-[36px]"
            title="Launch THE REALM (3D Exploration Mode)"
          >
            <span>Enter 3D Realm</span>
            <span className="text-[11px]">↗</span>
          </Link>

          {/* Ambient Audio Opt-In Button */}
          <button
            type="button"
            onClick={toggleAudio}
            className={`p-2 rounded-[2px] border border-[#242936] bg-[#101218] text-xs font-mono transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00] min-w-[36px] min-h-[36px] flex items-center justify-center ${
              !isAudioMuted
                ? 'text-[#FF5C00] border-[#FF5C00]/40 shadow-[0_0_6px_rgba(255,92,0,0.2)]'
                : 'text-[#9BA1AE] hover:text-[#EFE9E0]'
            }`}
            aria-label={isAudioMuted ? 'Unmute Ambient Sound' : 'Mute Ambient Sound'}
            title={isAudioMuted ? 'Ambient Audio Muted (Click to Opt-In)' : 'Ambient Audio Active (Click to Mute)'}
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

          {/* Mobile Navigation Drawer Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2.5 rounded-[2px] border border-[#242936] bg-[#101218] text-[#9BA1AE] hover:text-[#EFE9E0] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00] min-w-[44px] min-h-[44px] flex items-center justify-center"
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
        <div className="md:hidden fixed inset-0 top-[57px] bg-[#08090C]/80 backdrop-blur-sm pointer-events-auto flex flex-col justify-start">
          <nav
            aria-label="Mobile Navigation Menu"
            className="w-full bg-[#08090C]/98 border-b border-[#242936] p-6 flex flex-col gap-2 font-mono text-sm shadow-2xl animate-in slide-in-from-top-2 duration-200"
          >
            <div className="text-[10px] uppercase text-[#9BA1AE] tracking-widest border-b border-[#242936] pb-2 mb-2 flex items-center justify-between">
              <span>Primary Destinations</span>
              <span className="text-[#FF5C00] font-bold">THE SIGNAL</span>
            </div>

            {PRIMARY_NAV_LINKS.map((link) => {
              const active = isNavActive(link.href);
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`py-3 px-4 rounded-[2px] flex items-center justify-between transition-colors min-h-[44px] border ${
                    active
                      ? 'text-[#EFE9E0] bg-[#161A22] border-[#FF5C00]/40 font-semibold'
                      : 'text-[#9BA1AE] hover:text-[#EFE9E0] hover:bg-[#161A22] border-transparent'
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[#FF5C00] font-bold">{link.numeral}</span>
                </Link>
              );
            })}

            <div className="pt-4 border-t border-[#242936] flex flex-col gap-3 font-mono text-xs">
              <Link
                href="/explore"
                prefetch={false}
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-[2px] bg-[#101218] border border-[#FF5C00]/40 text-[#FF5C00] hover:border-[#FF5C00] flex items-center justify-between min-h-[44px]"
              >
                <span>Launch 3D Realm (Exploration)</span>
                <span className="text-[11px] text-[#FF5C00]">Explore ↗</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
