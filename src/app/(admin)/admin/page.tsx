import Link from 'next/link';
import { requireAdminSession } from '@/lib/auth/requireAdmin';
import { getProjects, getSkills, getTimeline, getADRs } from '@/lib/data/portfolioData';

export default async function AdminDashboardPage() {
  // Independent Server-Side Authorization Boundary
  await requireAdminSession();

  const [projects, skills, timeline, adrs] = await Promise.all([
    getProjects(),
    getSkills(),
    getTimeline(),
    getADRs(),
  ]);

  const publishedProjects = projects.filter((p) => p.publicationStatus === 'published').length;
  const draftProjects = projects.filter((p) => p.publicationStatus === 'draft').length;

  return (
    <div className="flex flex-col gap-10 max-w-6xl">
      <header className="flex flex-col gap-2">
        <span className="font-mono text-xs text-[#ff5c00] uppercase tracking-wider">
          System Overview & Telemetry
        </span>
        <h1 className="font-display text-3xl font-bold text-white">Operations Dashboard</h1>
        <p className="text-sm text-[#9ca3af]">
          Manage forensic case studies, technical competencies, and publication status without code redeployment.
        </p>
      </header>

      {/* Telemetry Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-lg border border-[#22222a] bg-[#14141a] flex flex-col gap-2">
          <span className="font-mono text-xs text-[#9ca3af]">Published Projects</span>
          <span className="text-3xl font-bold text-white font-mono">{publishedProjects}</span>
          <span className="text-xs text-emerald-400 font-mono">Live on Portfolio</span>
        </div>

        <div className="p-5 rounded-lg border border-[#22222a] bg-[#14141a] flex flex-col gap-2">
          <span className="font-mono text-xs text-[#9ca3af]">Draft Projects</span>
          <span className="text-3xl font-bold text-white font-mono">{draftProjects}</span>
          <span className="text-xs text-amber-400 font-mono">Hidden from Public</span>
        </div>

        <div className="p-5 rounded-lg border border-[#22222a] bg-[#14141a] flex flex-col gap-2">
          <span className="font-mono text-xs text-[#9ca3af]">Active Skills</span>
          <span className="text-3xl font-bold text-white font-mono">{skills.length}</span>
          <span className="text-xs text-sky-400 font-mono">3-Tier Honesty Protocol</span>
        </div>

        <div className="p-5 rounded-lg border border-[#22222a] bg-[#14141a] flex flex-col gap-2">
          <span className="font-mono text-xs text-[#9ca3af]">Architecture Records</span>
          <span className="text-3xl font-bold text-white font-mono">{adrs.length}</span>
          <span className="text-xs text-purple-400 font-mono">ADRs & Timeline ({timeline.length})</span>
        </div>
      </div>

      {/* Quick Action Station */}
      <section className="p-6 rounded-lg border border-[#22222a] bg-[#14141a] flex flex-col gap-4">
        <h2 className="font-display text-lg font-bold text-white">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/projects"
            className="px-4 py-2 rounded bg-[#ff5c00] text-white font-medium text-xs hover:bg-[#e05200] transition-colors"
          >
            + Create Forensic Case Study
          </Link>
          <Link
            href="/admin/skills"
            className="px-4 py-2 rounded border border-[#22222a] bg-[#1c1c24] text-white font-medium text-xs hover:border-[#ff5c00] transition-colors"
          >
            Update Competencies
          </Link>
          <Link
            href="/"
            target="_blank"
            className="px-4 py-2 rounded border border-[#22222a] bg-[#1c1c24] text-[#9ca3af] hover:text-white text-xs transition-colors"
          >
            Live Site Preview ↗
          </Link>
        </div>
      </section>

      {/* Recent Published Projects Snapshot */}
      <section className="flex flex-col gap-4">
        <h2 className="font-display text-lg font-bold text-white">Current Projects in Registry</h2>
        <div className="overflow-x-auto rounded border border-[#22222a]">
          <table className="w-full text-left text-sm text-[#9ca3af]">
            <thead className="bg-[#1c1c24] text-xs font-mono uppercase text-[#9ca3af] border-b border-[#22222a]">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Order</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#22222a] bg-[#14141a]">
              {projects.map((proj) => (
                <tr key={proj.id} className="hover:bg-[#1c1c24]/50">
                  <td className="px-4 py-3 font-medium text-white">{proj.title}</td>
                  <td className="px-4 py-3 font-mono text-xs">{proj.category}</td>
                  <td className="px-4 py-3 font-mono text-xs">
                    <span className="text-emerald-400">● {proj.publicationStatus}</span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-right">{proj.displayOrder}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
