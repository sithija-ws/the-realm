import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#070709] text-[#f4ede4] p-6 text-center">
      <div className="w-16 h-16 rounded-2xl border border-[#26262e] bg-[#111116] flex items-center justify-center mb-6">
        <span className="font-mono text-sm text-[#ff5c00] font-bold">404</span>
      </div>
      <h1 className="font-display text-3xl font-bold tracking-tight mb-2">
        Sector Not Found
      </h1>
      <p className="font-mono text-xs text-[#9ca3af] max-w-md mb-8">
        The coordinates you attempted to access do not exist within THE REALM.
      </p>
      <Link
        href="/"
        className="px-5 py-2.5 rounded bg-[#ff5c00] text-white font-mono text-xs font-semibold hover:bg-[#e05200] transition-colors"
      >
        Return to Sector Entrance →
      </Link>
    </div>
  );
}
