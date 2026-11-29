// ==============================================================================
// THE REALM — Chapter 0: Cinematic Boot Sequence (BootOverlay.tsx)
// Atmospheric Obsidian & Forge Amber initialization with real telemetry and instant skip.
// ==============================================================================

'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { usePortfolioStore } from '@/stores/portfolioStore';
import { useDeviceTier } from '@/hooks/useDeviceTier';

interface BootOverlayProps {
  onBootDismissed?: () => void;
}

export function BootOverlay({ onBootDismissed }: BootOverlayProps) {
  const isBootComplete = usePortfolioStore((s) => s.isBootComplete);
  const setBootComplete = usePortfolioStore((s) => s.setBootComplete);
  const { profile, isInitialized } = useDeviceTier();

  const [isDismissing, setIsDismissing] = useState(false);
  const [isMounted, setIsMounted] = useState(!isBootComplete);

  // Immediate dismiss action
  const handleDismiss = useCallback(() => {
    if (isDismissing) return;
    setIsDismissing(true);

    // Fade out over 500ms then unmount completely
    setTimeout(() => {
      setBootComplete(true);
      setIsMounted(false);
      onBootDismissed?.();
    }, 500);
  }, [isDismissing, setBootComplete, onBootDismissed]);

  // Keyboard shortcut listener: ESC or Enter immediately skips
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        handleDismiss();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleDismiss]);

  // Auto-advance if reduced-motion is requested or if already complete
  useEffect(() => {
    if (profile.isReducedMotion) {
      // Instantly ready without animation delay
      const timer = setTimeout(() => {
        handleDismiss();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [profile.isReducedMotion, handleDismiss]);

  if (!isMounted || isBootComplete) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="System Initialization Overlay"
      aria-live="polite"
      className={`fixed inset-0 z-50 flex flex-col justify-between p-6 sm:p-10 bg-[#070709] text-[#f4ede4] transition-opacity duration-500 ease-out ${
        isDismissing ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* 1. Top Telemetry Header */}
      <header className="w-full flex items-center justify-between border-b border-[#26262e] pb-4 font-mono text-xs">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5c00] shadow-[0_0_8px_#ff5c00] animate-pulse" />
          <div className="flex flex-col">
            <span className="font-display font-bold tracking-tight text-[#f4ede4]">
              THE REALM // INITIALIZATION
            </span>
            <span className="text-[10px] text-[#9ca3af]">
              CHAPTER 00 : SYSTEM BOOT
            </span>
          </div>
        </div>

        {/* Immediate Skip Button (Accessible from Millisecond 0) */}
        <button
          type="button"
          onClick={handleDismiss}
          className="px-3.5 py-1.5 rounded border border-[#26262e] bg-[#111116] hover:border-[#ff5c00] hover:text-[#ff5c00] text-xs font-mono text-[#f4ede4] transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#ff5c00]"
          aria-label="Bypass boot sequence and enter portfolio"
        >
          Bypass Sequence [Esc] →
        </button>
      </header>

      {/* 2. Center Atmosphere: Geometric Aperture & Identity */}
      <main className="flex-1 flex flex-col items-center justify-center text-center my-8">
        <div className="relative flex flex-col items-center justify-center p-8 max-w-lg">
          {/* Subtle Ambient Obsidian Silhouette Ring */}
          <div className="relative mb-6 flex items-center justify-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-2 border-[#26262e] bg-[#111116]/80 flex items-center justify-center shadow-[0_0_30px_rgba(255,92,0,0.1)]">
              <div className="w-10 h-10 border border-[#ff5c00]/60 rotate-45 flex items-center justify-center">
                <div className="w-3 h-3 bg-[#ff5c00] rounded-sm shadow-[0_0_8px_#ff5c00]" />
              </div>
            </div>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#f4ede4] mb-2">
            THE REALM
          </h1>
          <p className="font-mono text-xs sm:text-sm text-[#f59e0b] tracking-wider uppercase mb-6">
            Cinematic Engineering Portfolio
          </p>

          {/* Authentic Initialization Status */}
          <div className="w-full max-w-xs rounded border border-[#26262e] bg-[#111116] p-3 text-left font-mono text-[11px] flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[#9ca3af]">
              <span>Hardware Profile:</span>
              <span className="text-[#ff5c00] font-bold uppercase">{profile.tier}</span>
            </div>
            <div className="flex items-center justify-between text-[#9ca3af]">
              <span>Rendering Track:</span>
              <span className="text-[#f59e0b] font-bold uppercase">
                {profile.effectiveMode === '3d' ? '3D Canvas' : '2D Semantic'}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#9ca3af]">
              <span>Graphics Engine:</span>
              <span className={profile.isWebGL2 ? 'text-emerald-400 font-semibold' : 'text-rose-400'}>
                {profile.isWebGL2 ? 'WebGL 2.0' : profile.isWebGLSupported ? 'WebGL 1.0' : 'Fallback HTML5'}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#9ca3af]">
              <span>Telemetry State:</span>
              <span className="text-emerald-400 font-semibold">
                {isInitialized ? 'Ready' : 'Calibrating'}
              </span>
            </div>
          </div>

          {/* Action Trigger */}
          <button
            type="button"
            onClick={handleDismiss}
            className="mt-8 px-6 py-2.5 rounded bg-[#ff5c00] text-white font-mono text-xs font-semibold hover:bg-[#e05200] transition-all shadow-[0_0_16px_rgba(255,92,0,0.3)] outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Enter The Realm →
          </button>
        </div>
      </main>

      {/* 3. Bottom Telemetry Bar */}
      <footer className="w-full flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-[#26262e] font-mono text-[10px] text-[#6b7280] gap-2">
        <div>
          <span>UNIVERSITY OF KELANIYA // BICT (HONS) SOFTWARE SYSTEMS</span>
        </div>
        <div className="flex items-center gap-4">
          <span>ZERO SIMULATED COUNTERS</span>
          <span>•</span>
          <span>DUAL-TRACK PIPELINE</span>
        </div>
      </footer>
    </div>
  );
}
