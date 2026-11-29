import Link from 'next/link';
import { getProfile, getSkills, getProjects, getTimeline, getADRs, getSiteConfig } from '@/lib/data/portfolioData';

export default async function HomePage() {
  const [profile, skills, projects, timeline, adrs, siteConfig] = await Promise.all([
    getProfile(),
    getSkills(),
    getProjects(),
    getTimeline(),
    getADRs(),
    getSiteConfig(),
  ]);

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 py-12 md:py-20 flex flex-col gap-24">
      {/* HUD Navigation Shell Placeholder (Phase 0 Foundation) */}
      <header className="flex items-center justify-between border-b border-slate-border/60 pb-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-forge-amber">
            System Status: Initialized
          </span>
          <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-ash-white">
            {siteConfig.heroTitle}
          </h1>
        </div>

        <nav aria-label="Quick Navigation" className="flex items-center gap-4 text-sm font-mono">
          <Link
            href="/projects"
            className="text-ghost-silver hover:text-forge-amber transition-colors"
          >
            Projects ({projects.length})
          </Link>
          <Link
            href="/resume"
            className="text-ghost-silver hover:text-forge-amber transition-colors"
          >
            Resume
          </Link>
          <Link
            href="/admin"
            className="px-3 py-1.5 rounded border border-slate-border bg-basalt-surface text-xs text-ghost-silver hover:border-forge-amber hover:text-ash-white transition-all"
          >
            Admin CMS
          </Link>
        </nav>
      </header>

      {/* Hero / Chapter 1: The Entrance */}
      <section id="entrance" aria-labelledby="hero-title" className="flex flex-col gap-6 py-12">
        <span className="font-mono text-xs uppercase tracking-widest text-solar-gold">
          {profile.title}
        </span>
        <h2 id="hero-title" className="font-display text-4xl md:text-6xl font-bold leading-tight text-ash-white max-w-4xl">
          {profile.headline}
        </h2>
        <p className="text-lg md:text-xl text-ghost-silver max-w-2xl leading-relaxed">
          {profile.bio}
        </p>
        <blockquote className="border-l-2 border-forge-amber pl-4 italic text-ghost-silver font-mono text-sm max-w-2xl">
          &ldquo;{profile.engineeringPhilosophy}&rdquo;
        </blockquote>
      </section>

      {/* Chapter 3: The Knowledge Realm (Honesty Matrix) */}
      <section id="knowledge" aria-labelledby="skills-heading" className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-forge-amber">
            Chapter 03 // Competency Matrix
          </span>
          <h2 id="skills-heading" className="font-display text-3xl font-bold text-ash-white">
            The Knowledge Realm
          </h2>
          <p className="text-sm text-ghost-silver">
            Governed by the Three-Tier Honesty Protocol: Applied Competence, Foundational Knowledge, and Active Exploration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill) => (
            <article
              key={skill.id}
              className="p-5 rounded-lg border border-slate-border bg-basalt-surface/70 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-semibold text-ash-white">{skill.name}</h3>
                  <span
                    className={`font-mono text-[10px] uppercase px-2 py-0.5 rounded border ${
                      skill.level === 'applied'
                        ? 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10'
                        : skill.level === 'foundational'
                        ? 'border-sky-500/40 text-sky-400 bg-sky-500/10'
                        : 'border-purple-500/40 text-purple-400 bg-purple-500/10'
                    }`}
                  >
                    {skill.level}
                  </span>
                </div>
                <p className="text-xs text-ghost-silver leading-relaxed">{skill.description}</p>
              </div>

              {skill.experienceYears && (
                <span className="font-mono text-[11px] text-ghost-muted">
                  Engaged: {skill.experienceYears} yrs
                </span>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Chapter 4: The Worlds Built (Featured Projects) */}
      <section id="projects" aria-labelledby="projects-heading" className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-forge-amber">
            Chapter 04 // Featured Case Studies
          </span>
          <h2 id="projects-heading" className="font-display text-3xl font-bold text-ash-white">
            The Worlds Built
          </h2>
          <p className="text-sm text-ghost-silver">
            Forensic engineering breakdowns of software systems, architectural trade-offs, and security practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="p-6 rounded-lg border border-slate-border bg-basalt-surface flex flex-col justify-between gap-6 hover:border-slate-muted transition-colors"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-solar-gold uppercase">{project.category}</span>
                  <span className="font-mono text-xs text-emerald-400">● {project.publicationStatus}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-ash-white">
                  <Link href={`/projects/${project.slug}`} className="hover:text-forge-amber transition-colors">
                    {project.title}
                  </Link>
                </h3>
                <p className="text-sm text-ghost-silver leading-relaxed">{project.summary}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span key={tech.name} className="font-mono text-[11px] px-2 py-0.5 rounded bg-obsidian-base border border-slate-border text-ghost-silver">
                    {tech.name}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-border/50 flex items-center justify-between">
                <Link
                  href={`/projects/${project.slug}`}
                  className="font-mono text-xs text-forge-amber hover:underline flex items-center gap-1"
                >
                  Read Forensic Case Study →
                </Link>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-ghost-silver hover:text-white"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Chapter 5 & 6: Chamber & Timeline Highlights */}
      <section id="expedition" className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="flex flex-col gap-6">
          <span className="font-mono text-xs uppercase tracking-widest text-forge-amber">
            Chapter 05 // Architecture Decisions
          </span>
          <h2 className="font-display text-2xl font-bold text-ash-white">Engineering Chamber</h2>
          <div className="flex flex-col gap-4">
            {adrs.map((adr) => (
              <div key={adr.id} className="p-4 rounded border border-slate-border bg-basalt-surface/50">
                <div className="flex items-center justify-between text-xs font-mono text-ghost-muted mb-1">
                  <span>{adr.slug}</span>
                  <span className="text-solar-gold">{adr.status}</span>
                </div>
                <h4 className="font-display font-semibold text-sm text-ash-white mb-2">{adr.title}</h4>
                <p className="text-xs text-ghost-silver leading-relaxed line-clamp-2">{adr.decision}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <span className="font-mono text-xs uppercase tracking-widest text-forge-amber">
            Chapter 06 // Chronology
          </span>
          <h2 className="font-display text-2xl font-bold text-ash-white">Expedition Log</h2>
          <div className="flex flex-col gap-4">
            {timeline.map((entry) => (
              <div key={entry.id} className="border-l-2 border-slate-border pl-4 flex flex-col gap-1">
                <span className="font-mono text-[11px] text-forge-amber">{entry.dateDisplay}</span>
                <h4 className="font-display font-medium text-sm text-ash-white">{entry.title}</h4>
                <p className="text-xs text-ghost-silver leading-relaxed">{entry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Chapter 7: The Final Portal */}
      <footer id="portal" className="border-t border-slate-border pt-8 pb-12 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-ghost-muted">
        <div>
          <span>THE REALM // Systems Engineering Documentary</span>
        </div>
        <div className="flex items-center gap-6">
          <a href={`mailto:${profile.contactEmail}`} className="hover:text-forge-amber transition-colors">
            {profile.contactEmail}
          </a>
          {profile.githubUrl && (
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-forge-amber transition-colors">
              GitHub
            </a>
          )}
          {profile.linkedinUrl && (
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-forge-amber transition-colors">
              LinkedIn
            </a>
          )}
        </div>
      </footer>
    </div>
  );
}
