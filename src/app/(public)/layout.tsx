import React from 'react';
import { HUD } from '@/components/dom/HUD';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden bg-obsidian-void text-ash-white">
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-forge-amber focus:text-white focus:rounded focus:outline-none focus:ring-2 focus:ring-white"
      >
        Skip to main content
      </a>

      {/* Persistent Navigation HUD */}
      <HUD />

      {/* Main Public Content Track — Instant Entry into Professional Mode */}
      <main id="main-content" className="relative z-10 flex-1 w-full pt-14" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}
