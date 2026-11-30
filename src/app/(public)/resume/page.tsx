import Link from 'next/link';
import { getProfile, getSkills, getProjects } from '@/lib/data/portfolioData';
import { PrintButton } from '@/components/dom/PrintButton';

export default async function ResumePage() {
  const [profile, skills, projects] = await Promise.all([
    getProfile(),
    getSkills(),
    getProjects(),
  ]);

  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-12 flex flex-col gap-10 bg-obsidian-void text-ash-white print:bg-white print:text-black">
      {/* Navigation & Print Action */}
      <div className="flex items-center justify-between border-b border-slate-border pb-4 print:hidden">
        <Link href="/#identity" className="font-mono text-xs text-forge-amber hover:underline">
          ← Return to THE SIGNAL
        </Link>
        <div className="flex items-center gap-3">
          <PrintButton />
        </div>
      </div>

      {/* Header */}
      <header className="flex flex-col gap-2 border-b border-slate-border pb-6 print:border-black">
        <h1 className="font-display text-3xl font-bold tracking-tight text-ash-white print:text-black">
          {profile.fullName}
        </h1>
        <p className="font-mono text-sm text-solar-gold print:text-black font-medium">
          {profile.title}
        </p>
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-ghost-silver print:text-black mt-2">
          <span>{profile.contactEmail}</span>
          <span>•</span>
          <span>{profile.education.institution}</span>
          <span>•</span>
          <span>{profile.location}</span>
        </div>
      </header>

      {/* Summary */}
      <section className="flex flex-col gap-2">
        <h2 className="font-display text-lg font-bold uppercase tracking-wider text-forge-amber print:text-black">
          Engineering Summary
        </h2>
        <p className="text-sm text-ghost-silver print:text-black leading-relaxed">
          {profile.bio}
        </p>
      </section>

      {/* Education */}
      <section className="flex flex-col gap-2">
        <h2 className="font-display text-lg font-bold uppercase tracking-wider text-forge-amber print:text-black">
          Education
        </h2>
        <div className="flex flex-col gap-1 text-sm">
          <div className="flex justify-between font-medium text-ash-white print:text-black">
            <span>{profile.education.institution}</span>
            <span className="font-mono text-xs text-ghost-muted print:text-black">Current</span>
          </div>
          <p className="text-xs text-ghost-silver print:text-black">
            {profile.education.degree} — Specialization in {profile.education.specialization}
          </p>
        </div>
      </section>

      {/* Core Technical Competencies */}
      <section className="flex flex-col gap-3">
        <h2 className="font-display text-lg font-bold uppercase tracking-wider text-forge-amber print:text-black">
          Technical Competencies (Honesty Protocol)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <h3 className="font-mono font-semibold text-solar-gold print:text-black mb-1">
              Applied Competence (Production / Tested):
            </h3>
            <p className="text-ghost-silver print:text-black leading-relaxed">
              {skills
                .filter((s) => s.level === 'applied')
                .map((s) => s.name)
                .join(', ')}
            </p>
          </div>
          <div>
            <h3 className="font-mono font-semibold text-sky-400 print:text-black mb-1">
              Foundational Knowledge (Academic / Systems):
            </h3>
            <p className="text-ghost-silver print:text-black leading-relaxed">
              {skills
                .filter((s) => s.level === 'foundational')
                .map((s) => s.name)
                .join(', ')}
            </p>
          </div>
        </div>
      </section>

      {/* Key Projects */}
      <section className="flex flex-col gap-4">
        <h2 className="font-display text-lg font-bold uppercase tracking-wider text-forge-amber print:text-black">
          Engineering Project Highlights
        </h2>
        <div className="flex flex-col gap-6">
          {projects.map((proj) => (
            <div key={proj.id} className="flex flex-col gap-1 text-xs">
              <div className="flex justify-between font-bold text-ash-white print:text-black">
                <span>{proj.title}</span>
                <span className="font-mono text-ghost-muted print:text-black">{proj.category}</span>
              </div>
              <p className="text-ghost-silver print:text-black leading-relaxed">
                {proj.summary}
              </p>
              <div className="font-mono text-[11px] text-ghost-muted print:text-black mt-1">
                Technologies: {proj.techStack.map((t) => t.name).join(', ')}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
