// ==============================================================================
// THE REALM — Edvora System Architecture Diagram (Accessible Vector SVG)
// Forensic architectural schematic representing the real-world platform topology.
// ==============================================================================

'use client';

import React from 'react';

export function EdvoraArchitectureDiagram() {
  return (
    <div
      role="region"
      aria-label="Edvora Platform System Architecture Diagram"
      className="w-full my-6 p-4 sm:p-6 rounded-xl border border-[#26262e] bg-[#0c0c10] flex flex-col gap-4 font-mono text-xs overflow-x-auto"
    >
      <div className="flex items-center justify-between border-b border-[#26262e]/70 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#ff5c00]" />
          <span className="text-[#f4ede4] font-bold text-xs uppercase tracking-wider">
            Edvora Platform Topology & RLS Authorization Flow
          </span>
        </div>
        <span className="text-[10px] text-[#9ca3af]">Next.js App Router // Supabase PostgreSQL</span>
      </div>

      <svg
        viewBox="0 0 860 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto min-w-[700px] select-none text-xs"
        aria-hidden="true"
      >
        {/* Defs: Gradients & Markers */}
        <defs>
          <marker
            id="amber-arrow"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#ff5c00" />
          </marker>
          <marker
            id="emerald-arrow"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#10b981" />
          </marker>
          <linearGradient id="box-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#18181f" />
            <stop offset="100%" stopColor="#111116" />
          </linearGradient>
        </defs>

        {/* 1. Client Tier */}
        <g id="client-tier">
          <rect
            x="20"
            y="40"
            width="220"
            height="130"
            rx="8"
            fill="url(#box-grad)"
            stroke="#26262e"
            strokeWidth="1.5"
          />
          <text x="35" y="68" fill="#f4ede4" fontWeight="bold" fontSize="13" fontFamily="var(--font-jetbrains-mono), monospace">
            CLIENT TIER
          </text>
          <text x="35" y="90" fill="#9ca3af" fontSize="11" fontFamily="var(--font-jetbrains-mono), monospace">
            • Authenticated Student / Tutor
          </text>
          <text x="35" y="110" fill="#9ca3af" fontSize="11" fontFamily="var(--font-jetbrains-mono), monospace">
            • Next.js Client Hydration
          </text>
          <text x="35" y="130" fill="#f59e0b" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace">
            • HTTP-Only Auth Cookie
          </text>
        </g>

        {/* Connection Arrow 1: Client -> App Router */}
        <path
          d="M 240 105 L 310 105"
          stroke="#ff5c00"
          strokeWidth="2"
          markerEnd="url(#amber-arrow)"
        />
        <text x="248" y="95" fill="#ff5c00" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
          HTTPS / Actions
        </text>

        {/* 2. Application Server Tier */}
        <g id="app-tier">
          <rect
            x="320"
            y="40"
            width="240"
            height="180"
            rx="8"
            fill="url(#box-grad)"
            stroke="#3f3f4e"
            strokeWidth="1.5"
          />
          <text x="335" y="68" fill="#f4ede4" fontWeight="bold" fontSize="13" fontFamily="var(--font-jetbrains-mono), monospace">
            NEXT.JS APP ROUTER
          </text>
          <text x="335" y="90" fill="#9ca3af" fontSize="11" fontFamily="var(--font-jetbrains-mono), monospace">
            • Server Components (SSR)
          </text>
          <text x="335" y="110" fill="#9ca3af" fontSize="11" fontFamily="var(--font-jetbrains-mono), monospace">
            • Secure Server Actions
          </text>
          <text x="335" y="130" fill="#9ca3af" fontSize="11" fontFamily="var(--font-jetbrains-mono), monospace">
            • Supabase SSR Client
          </text>
          <rect x="335" y="145" width="210" height="60" rx="4" fill="#070709" stroke="#26262e" />
          <text x="345" y="165" fill="#38bdf8" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace">
            Role Authorization Check:
          </text>
          <text x="345" y="182" fill="#9ca3af" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
            User identity verified server-side
          </text>
          <text x="345" y="196" fill="#9ca3af" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
            before passing query to database
          </text>
        </g>

        {/* Connection Arrow 2: App Router -> Supabase */}
        <path
          d="M 560 105 L 630 105"
          stroke="#ff5c00"
          strokeWidth="2"
          markerEnd="url(#amber-arrow)"
        />
        <text x="568" y="95" fill="#ff5c00" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
          SQL Query
        </text>

        {/* 3. Database & Security Tier */}
        <g id="db-tier">
          <rect
            x="640"
            y="40"
            width="200"
            height="310"
            rx="8"
            fill="url(#box-grad)"
            stroke="#10b981"
            strokeWidth="1.5"
          />
          <text x="655" y="68" fill="#10b981" fontWeight="bold" fontSize="13" fontFamily="var(--font-jetbrains-mono), monospace">
            SUPABASE / POSTGRES
          </text>
          
          {/* Tables Container */}
          <rect x="655" y="85" width="170" height="90" rx="4" fill="#070709" stroke="#26262e" />
          <text x="665" y="105" fill="#f4ede4" fontSize="10.5" fontWeight="bold" fontFamily="var(--font-jetbrains-mono), monospace">
            Relational Schema:
          </text>
          <text x="665" y="123" fill="#9ca3af" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace">
            • courses
          </text>
          <text x="665" y="141" fill="#9ca3af" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace">
            • student_enrollments
          </text>
          <text x="665" y="159" fill="#9ca3af" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace">
            • course_materials
          </text>

          {/* RLS Enforcement Box */}
          <rect x="655" y="190" width="170" height="145" rx="4" fill="#070709" stroke="#10b981" strokeDasharray="3 3" />
          <text x="665" y="210" fill="#10b981" fontSize="10" fontWeight="bold" fontFamily="var(--font-jetbrains-mono), monospace">
            Row Level Security (RLS):
          </text>
          <text x="665" y="230" fill="#f4ede4" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
            POLICY &quot;enrolled_access&quot;
          </text>
          <text x="665" y="246" fill="#9ca3af" fontSize="8.5" fontFamily="var(--font-jetbrains-mono), monospace">
            ON course_materials
          </text>
          <text x="665" y="262" fill="#9ca3af" fontSize="8.5" fontFamily="var(--font-jetbrains-mono), monospace">
            FOR SELECT USING (
          </text>
          <text x="665" y="278" fill="#38bdf8" fontSize="8.5" fontFamily="var(--font-jetbrains-mono), monospace">
            auth.uid() IN (
          </text>
          <text x="675" y="294" fill="#38bdf8" fontSize="8.5" fontFamily="var(--font-jetbrains-mono), monospace">
            SELECT student_id
          </text>
          <text x="675" y="310" fill="#38bdf8" fontSize="8.5" fontFamily="var(--font-jetbrains-mono), monospace">
            FROM enrollments...
          </text>
          <text x="665" y="326" fill="#9ca3af" fontSize="8.5" fontFamily="var(--font-jetbrains-mono), monospace">
            ));
          </text>
        </g>

        {/* Return Pipeline Arrow */}
        <path
          d="M 640 260 L 450 260 L 450 220"
          stroke="#10b981"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          markerEnd="url(#emerald-arrow)"
        />
        <text x="475" y="252" fill="#10b981" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
          Filtered Authorized Data Only
        </text>

        {/* Defense-in-depth Note Callout */}
        <rect x="20" y="250" width="380" height="95" rx="6" fill="#111116" stroke="#26262e" />
        <text x="35" y="274" fill="#f59e0b" fontSize="10.5" fontWeight="bold" fontFamily="var(--font-jetbrains-mono), monospace">
          Security Architecture Highlight:
        </text>
        <text x="35" y="295" fill="#9ca3af" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
          Even if an unauthorized student manipulates frontend state or API
        </text>
        <text x="35" y="312" fill="#9ca3af" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
          requests, PostgreSQL RLS guarantees zero data leakage at the
        </text>
        <text x="35" y="329" fill="#9ca3af" fontSize="9.5" fontFamily="var(--font-jetbrains-mono), monospace">
          database engine level.
        </text>
      </svg>
    </div>
  );
}
