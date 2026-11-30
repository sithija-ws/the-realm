import React from 'react';

export default function ExploreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full overflow-hidden bg-obsidian-void text-ash-white">
      {children}
    </div>
  );
}
