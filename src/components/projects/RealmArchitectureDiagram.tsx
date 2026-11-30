// ==============================================================================
// THE REALM — Dual-Track Architecture Diagram (Accessible Vector SVG)
// Architectural schematic showing Route Group Bundle Partitioning and 2D/3D Tracks.
// ==============================================================================

'use client';

import React from 'react';

export function RealmArchitectureDiagram() {
  return (
    <div
      role="region"
      aria-label="The Realm Dual-Track Architecture Diagram"
      className="w-full my-6 p-4 sm:p-6 rounded-xl border border-[#26262e] bg-[#0c0c10] flex flex-col gap-4 font-mono text-xs overflow-x-auto"
    >
      <div className="flex items-center justify-between border-b border-[#26262e]/70 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#38bdf8]" />
          <span className="text-[#f4ede4] font-bold text-xs uppercase tracking-wider">
            Dual-Track Architecture & Route Group Isolation
          </span>
        </div>
        <span className="text-[10px] text-[#9ca3af]">Next.js 15 App Router // Bundle Partitioning</span>
      </div>

      <svg
        viewBox="0 0 860 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto min-w-[700px] select-none text-xs"
        aria-hidden="true"
      >
        <defs>
          <marker
            id="blue-arrow"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#38bdf8" />
          </marker>
          <marker
            id="amber-arrow-realm"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#ff5c00" />
          </marker>
          <linearGradient id="box-grad-realm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#18181f" />
            <stop offset="100%" stopColor="#111116" />
          </linearGradient>
        </defs>

        {/* Incoming Request Node */}
        <g id="router-node">
          <rect
            x="20"
            y="120"
            width="170"
            height="90"
            rx="8"
            fill="url(#box-grad-realm)"
            stroke="#26262e"
            strokeWidth="1.5"
          />
          <text x="35" y="148" fill="#f4ede4" fontWeight="bold" fontSize="12" fontFamily="var(--font-jetbrains-mono), monospace">
            HTTP REQUEST
          </text>
          <text x="35" y="170" fill="#9ca3af" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace">
            Next.js App Router
          </text>
          <text x="35" y="188" fill="#f59e0b" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
            URL Route Resolution
          </text>
        </g>

        {/* Routing Branches */}
        <path
          d="M 190 145 L 290 85"
          stroke="#38bdf8"
          strokeWidth="2"
          markerEnd="url(#blue-arrow)"
        />
        <text x="200" y="105" fill="#38bdf8" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
          Default / 2D Link
        </text>

        <path
          d="M 190 185 L 290 245"
          stroke="#ff5c00"
          strokeWidth="2"
          markerEnd="url(#amber-arrow-realm)"
        />
        <text x="200" y="235" fill="#ff5c00" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
          3D Opt-in
        </text>

        {/* Track B: Professional Mode (2D) */}
        <g id="track-2d">
          <rect
            x="300"
            y="30"
            width="280"
            height="120"
            rx="8"
            fill="url(#box-grad-realm)"
            stroke="#38bdf8"
            strokeWidth="1.5"
          />
          <text x="315" y="58" fill="#38bdf8" fontWeight="bold" fontSize="12.5" fontFamily="var(--font-jetbrains-mono), monospace">
            TRACK B: PROFESSIONAL MODE
          </text>
          <text x="315" y="80" fill="#f4ede4" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace">
            • Semantic HTML5 & Server Components
          </text>
          <text x="315" y="98" fill="#10b981" fontSize="10" fontWeight="bold" fontFamily="var(--font-jetbrains-mono), monospace">
            • 0 kB Three.js / WebGL in Client Bundle
          </text>
          <text x="315" y="118" fill="#9ca3af" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
            • Instant LCP, 100% WCAG 2.2 AA Accessible
          </text>
          <text x="315" y="136" fill="#f59e0b" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
            • First Load JS: ~114 kB (Verified)
          </text>
        </g>

        {/* Track A: Explore Mode (3D) */}
        <g id="track-3d">
          <rect
            x="300"
            y="185"
            width="280"
            height="120"
            rx="8"
            fill="url(#box-grad-realm)"
            stroke="#ff5c00"
            strokeWidth="1.5"
          />
          <text x="315" y="213" fill="#ff5c00" fontWeight="bold" fontSize="12.5" fontFamily="var(--font-jetbrains-mono), monospace">
            TRACK A: EXPLORE MODE (3D)
          </text>
          <text x="315" y="235" fill="#f4ede4" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace">
            • Dynamic R3F Canvas Container
          </text>
          <text x="315" y="253" fill="#9ca3af" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace">
            • Kinematic Controller & Follow Camera
          </text>
          <text x="315" y="271" fill="#9ca3af" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
            • Demand-based Rendering & Tab Suspend
          </text>
          <text x="315" y="289" fill="#f59e0b" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
            • Multi-Realm VRAM Buffer Disposal
          </text>
        </g>

        {/* Shared Data Layer */}
        <path
          d="M 580 90 L 650 145"
          stroke="#38bdf8"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <path
          d="M 580 245 L 650 185"
          stroke="#ff5c00"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />

        <g id="shared-data">
          <rect
            x="660"
            y="110"
            width="180"
            height="115"
            rx="8"
            fill="url(#box-grad-realm)"
            stroke="#10b981"
            strokeWidth="1.5"
          />
          <text x="675" y="138" fill="#10b981" fontWeight="bold" fontSize="12" fontFamily="var(--font-jetbrains-mono), monospace">
            SHARED DATA LAYER
          </text>
          <text x="675" y="160" fill="#f4ede4" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace">
            Single Source of Truth
          </text>
          <text x="675" y="180" fill="#9ca3af" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
            • src/content/*.ts
          </text>
          <text x="675" y="198" fill="#9ca3af" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
            • Supabase PostgreSQL
          </text>
          <text x="675" y="214" fill="#9ca3af" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
            • Bundled Static Fallback
          </text>
        </g>
      </svg>
    </div>
  );
}
