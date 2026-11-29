'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    const supabase = createClient();
    if (!supabase) {
      setErrorMessage(
        'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.'
      );
      setIsLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error || !data.user) {
        setErrorMessage(error?.message || 'Authentication failed. Invalid credentials.');
        setIsLoading(false);
        return;
      }

      // Check admin status before redirecting
      const { data: isAdmin, error: roleError } = await supabase.rpc('is_admin');
      if (roleError || !isAdmin) {
        setErrorMessage('Access denied: You do not possess administrator authorization.');
        await supabase.auth.signOut();
        setIsLoading(false);
        return;
      }

      router.push('/admin');
      router.refresh();
    } catch {
      setErrorMessage('Unexpected network or server error during authentication.');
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

        {errorMessage && (
          <div className="p-3 rounded border border-rose-500/30 bg-rose-500/10 text-xs font-mono text-rose-400 leading-relaxed">
            {errorMessage}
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
            {isLoading ? 'Verifying Credentials...' : 'Authenticate'}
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
