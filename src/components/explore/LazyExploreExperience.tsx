// ==============================================================================
// THE REALM — Lazy-Loaded Explore Mode Container
// Dynamically imports Three.js/R3F only inside /explore route.
// ==============================================================================

'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import React from 'react';

const DynamicExploreExperience = dynamic(
  () => import('./ExploreExperience').then((mod) => mod.ExploreExperience),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-screen bg-[#070709] text-[#f4ede4] flex flex-col items-center justify-center p-6 gap-4 font-mono">
        <div className="w-10 h-10 rounded-full border-2 border-[#26262e] border-t-[#ff5c00] animate-spin" />
        <div className="text-xs tracking-widest uppercase text-[#f59e0b]">
          Initializing 3D World Engine...
        </div>
        <Link
          href="/"
          className="mt-2 px-4 py-2 rounded border border-[#26262e] bg-[#111116] text-xs text-[#9ca3af] hover:text-[#f4ede4] hover:border-[#ff5c00] transition-colors"
        >
          Return to Professional Mode (2D)
        </Link>
      </div>
    ),
  }
);

export function LazyExploreExperience() {
  return <DynamicExploreExperience />;
}
