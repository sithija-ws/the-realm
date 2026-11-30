// ==============================================================================
// THE REALM — Cinematic Narrative Discovery Overlay
// Accessible modal presentation for environmental story discoveries.
// ==============================================================================

'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { DiscoveryEntry } from '@/types/discovery';

interface DiscoveryOverlayProps {
  entry: DiscoveryEntry;
  isReducedMotion: boolean;
  onClose: () => void;
}

export function DiscoveryOverlay({
  entry,
  isReducedMotion,
  onClose,
}: DiscoveryOverlayProps) {
  const [showExtended, setShowExtended] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const accent = entry.accentColor || '#ff5c00';

  // Reset extended toggle and move keyboard focus into the dialog on open
  useEffect(() => {
    setShowExtended(false);
    const frame = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [entry.id]);

  // Guard keyboard navigation inside modal (Escape / E dismisses cleanly)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.code === 'KeyE') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [onClose]);

  const hasExtended = Boolean(entry.extendedContent && entry.extendedContent.length > 0);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#050507]/75 backdrop-blur-md ${
        isReducedMotion ? '' : 'animate-in fade-in duration-200'
      }`}
      onClick={onClose}
      onMouseDown={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="discovery-dialog-title"
        aria-describedby="discovery-dialog-summary"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl max-h-[86vh] overflow-y-auto rounded-2xl border border-[#26262e] bg-[#0c0d12]/95 shadow-[0_24px_80px_rgba(0,0,0,0.85)] flex flex-col"
      >
        {/* Top Architectural Hairline Accent */}
        <div
          className="w-full h-[2px] shrink-0"
          style={{
            background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          }}
        />

        <div className="p-6 sm:p-8 flex flex-col gap-5">
          {/* Header Row: Category + Timeframe + Close */}
          <div className="flex items-start justify-between gap-4 border-b border-[#26262e]/80 pb-4">
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest">
                <span
                  className="inline-block w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: accent, boxShadow: `0 0 8px ${accent}` }}
                />
                <span style={{ color: accent }} className="font-bold">
                  {entry.categoryLabel}
                </span>
                {entry.metadata?.timeframe && (
                  <span className="text-[#9ca3af] border-l border-[#26262e] pl-2">
                    {entry.metadata.timeframe}
                  </span>
                )}
              </div>
              {entry.metadata?.chapterTag && (
                <span className="font-mono text-[10px] text-[#6b7280] uppercase tracking-wider">
                  {entry.metadata.chapterTag}
                </span>
              )}
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded border border-[#26262e] bg-[#14151c] hover:border-[#ff5c00] text-xs font-mono text-[#d4d4d8] hover:text-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#ff5c00] shrink-0 min-h-[38px]"
              aria-label="Close discovery and resume exploring"
            >
              Close [Esc]
            </button>
          </div>

          {/* Title & Subtitle */}
          <div className="flex flex-col gap-1.5">
            <h2
              id="discovery-dialog-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#f4ede4]"
            >
              {entry.title}
            </h2>
            {entry.subtitle && (
              <p className="font-mono text-xs sm:text-sm text-[#f59e0b]">
                {entry.subtitle}
              </p>
            )}
          </div>

          {/* Core Concise Discovery Content */}
          <p
            id="discovery-dialog-summary"
            className="text-sm sm:text-base text-[#e4e4e7] leading-relaxed"
          >
            {entry.briefContent}
          </p>

          {/* Optional Highlights / Engineering Principles */}
          {entry.highlights && entry.highlights.length > 0 && (
            <ul className="flex flex-col gap-2.5 p-4 rounded-xl border border-[#26262e]/80 bg-[#070709]/80 text-xs sm:text-sm text-[#d4d4d8]">
              {entry.highlights.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: accent }}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Optional Extended Narrative Context (Progressive Disclosure) */}
          {hasExtended && (
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setShowExtended((prev) => !prev)}
                aria-expanded={showExtended}
                className="self-start font-mono text-xs text-[#f59e0b] hover:text-[#ff5c00] transition-colors flex items-center gap-1.5 outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b] rounded py-1"
              >
                <span>{showExtended ? 'Hide Deeper Context ▲' : 'Read Deeper Context ▼'}</span>
              </button>

              {showExtended && (
                <div className="flex flex-col gap-3 pl-3.5 border-l border-[#26262e] text-xs sm:text-sm text-[#a1a1aa] leading-relaxed">
                  {entry.extendedContent?.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Optional Technology Tags */}
          {entry.techTags && entry.techTags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {entry.techTags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] px-2.5 py-1 rounded bg-[#14151c] border border-[#26262e] text-[#d4d4d8]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Optional Links & Resume Action Footer */}
          <div className="pt-4 border-t border-[#26262e]/80 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {entry.links?.map((lnk) =>
                lnk.isExternal ? (
                  <a
                    key={lnk.href}
                    href={lnk.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-[#38bdf8] hover:underline"
                  >
                    {lnk.label} ↗
                  </a>
                ) : (
                  <Link
                    key={lnk.href}
                    href={lnk.href}
                    className="font-mono text-xs text-[#ff5c00] hover:underline"
                  >
                    {lnk.label} →
                  </Link>
                )
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded bg-[#ff5c00] hover:bg-[#e05200] text-white font-mono text-xs font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#ff5c00] min-h-[40px]"
            >
              Resume Exploration
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
