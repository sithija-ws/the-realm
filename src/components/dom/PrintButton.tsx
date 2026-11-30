// ==============================================================================
// THE REALM — PrintButton Component
// Native browser print trigger for ATS-friendly resume export
// ==============================================================================

'use client';

import React from 'react';

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="px-3 py-1.5 rounded border border-[#26262e] bg-[#111116] hover:border-[#f59e0b] hover:text-[#f59e0b] text-xs font-mono text-[#f4ede4] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
      aria-label="Print or Save Resume as PDF"
    >
      Print / Save PDF (Ctrl+P) ⎙
    </button>
  );
}
