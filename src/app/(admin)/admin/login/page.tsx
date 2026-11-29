'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatusMessage(null);

    try {
      // In Phase 0, we verify the form inputs and client readiness
      if (!email || !password) {
        setStatusMessage('Email and password credentials are required.');
        setIsLoading(false);
        return;
      }

      setStatusMessage('Authenticating with Supabase Auth session engine...');
      // Full Supabase signInWithPassword will be wired with backend in Phase 9
      setTimeout(() => {
        setStatusMessage('Phase 0 Scaffolding: Authentication form ready. Connect Supabase credentials in Phase 9.');
        setIsLoading(false);
      }, 600);
    } catch {
      setStatusMessage('Authentication service error.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 bg-[#0d0d11]">
      <div className="w-full max-w-md p-8 rounded-xl border border-[#22222a] bg-[#14141a] flex flex-col gap-6 shadow-2xl">
        <header className="flex flex-col gap-1 text-center">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#ff5c00]">
            The Realm // Restricted
          </span>
          <h1 className="font-display text-2xl font-bold text-white">Administrator Access</h1>
          <p className="text-xs text-[#9ca3af]">
            No public registration. Privileged session required.
          </p>
        </header>

        {statusMessage && (
          <div className="p-3 rounded border border-[#ff5c00]/30 bg-[#ff5c00]/10 text-xs font-mono text-[#ff5c00] leading-relaxed">
            {statusMessage}
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="admin-email" className="font-mono text-xs text-[#9ca3af]">
              Admin Identity (Email)
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@therealm.dev"
              className="px-3 py-2 rounded border border-[#22222a] bg-[#0d0d11] text-white text-sm focus:outline-none focus:border-[#ff5c00] transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="admin-pass" className="font-mono text-xs text-[#9ca3af]">
              Master Secret (Password)
            </label>
            <input
              id="admin-pass"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="px-3 py-2 rounded border border-[#22222a] bg-[#0d0d11] text-white text-sm focus:outline-none focus:border-[#ff5c00] transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 mt-2 rounded bg-[#ff5c00] text-white font-medium text-sm hover:bg-[#e05200] disabled:opacity-50 transition-colors"
          >
            {isLoading ? 'Verifying Session...' : 'Authenticate'}
          </button>
        </form>

        <footer className="pt-4 border-t border-[#22222a] text-center">
          <Link href="/" className="font-mono text-xs text-[#9ca3af] hover:text-[#ff5c00] transition-colors">
            ← Return to Public Portfolio
          </Link>
        </footer>
      </div>
    </div>
  );
}
