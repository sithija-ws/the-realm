import React from 'react';
import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full flex bg-[#0d0d11] text-[#f4ede4] antialiased">
      {/* Enterprise Dark Admin Sidebar */}
      <aside className="w-64 border-r border-[#22222a] bg-[#14141a] flex flex-col justify-between p-6">
        <div className="flex flex-col gap-8">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#ff5c00]">
              Administrative Console
            </span>
            <h1 className="font-display text-lg font-bold text-white">THE REALM CMS</h1>
          </div>

          <nav aria-label="Admin Navigation" className="flex flex-col gap-1 text-sm font-sans">
            <Link
              href="/admin"
              className="px-3 py-2 rounded text-[#9ca3af] hover:text-white hover:bg-[#1c1c24] transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/admin/projects"
              className="px-3 py-2 rounded text-[#9ca3af] hover:text-white hover:bg-[#1c1c24] transition-colors"
            >
              Projects Studio
            </Link>
            <Link
              href="/admin/skills"
              className="px-3 py-2 rounded text-[#9ca3af] hover:text-white hover:bg-[#1c1c24] transition-colors"
            >
              Skills & Honesty Matrix
            </Link>
            <Link
              href="/admin/engineering"
              className="px-3 py-2 rounded text-[#9ca3af] hover:text-white hover:bg-[#1c1c24] transition-colors"
            >
              Engineering Chamber (ADRs)
            </Link>
            <Link
              href="/admin/timeline"
              className="px-3 py-2 rounded text-[#9ca3af] hover:text-white hover:bg-[#1c1c24] transition-colors"
            >
              Expedition Log
            </Link>
            <Link
              href="/admin/media"
              className="px-3 py-2 rounded text-[#9ca3af] hover:text-white hover:bg-[#1c1c24] transition-colors"
            >
              Media Library
            </Link>
            <Link
              href="/admin/settings"
              className="px-3 py-2 rounded text-[#9ca3af] hover:text-white hover:bg-[#1c1c24] transition-colors"
            >
              Site Settings
            </Link>
          </nav>
        </div>

        <div className="pt-6 border-t border-[#22222a] flex flex-col gap-3 text-xs font-mono text-[#9ca3af]">
          <Link
            href="/"
            className="hover:text-[#ff5c00] transition-colors flex items-center gap-1"
          >
            ← View Public Portfolio
          </Link>
          <span className="text-[10px] text-[#6b7280]">
            RBAC: Protected | Zero 3D Load
          </span>
        </div>
      </aside>

      {/* Main Admin Content Body */}
      <main className="flex-1 min-h-screen overflow-y-auto p-8 md:p-12">
        {children}
      </main>
    </div>
  );
}
