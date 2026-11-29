import Link from 'next/link';
import { getProjects } from '@/lib/data/portfolioData';

export default async function ProjectsIndexPage() {
  const projects = await getProjects();

  return (
    <div className="w-full max-w-5xl mx-auto px-6 py-16 flex flex-col gap-12">
      <header className="flex flex-col gap-3 border-b border-slate-border pb-6">
        <Link href="/" className="font-mono text-xs text-forge-amber hover:underline mb-2">
          ← Return to The Realm
        </Link>
        <h1 className="font-display text-4xl font-bold text-ash-white">
          All Project Case Studies
        </h1>
        <p className="text-sm text-ghost-silver">
          Complete repository of software engineering projects, system architectures, and technical post-mortems.
        </p>
      </header>

      <div className="flex flex-col gap-8">
        {projects.map((project) => (
          <article
            key={project.id}
            className="p-6 rounded-lg border border-slate-border bg-basalt-surface flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-solar-gold uppercase">{project.category}</span>
              <span className="font-mono text-xs text-emerald-400">● {project.publicationStatus}</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-ash-white">
              <Link href={`/projects/${project.slug}`} className="hover:text-forge-amber transition-colors">
                {project.title}
              </Link>
            </h2>
            <p className="text-sm text-ghost-silver leading-relaxed">{project.summary}</p>

            <div className="pt-2 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech.name}
                  className="font-mono text-xs px-2.5 py-1 rounded bg-obsidian-base border border-slate-border text-ghost-silver"
                >
                  {tech.name}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-border/60 flex items-center justify-between">
              <Link
                href={`/projects/${project.slug}`}
                className="font-mono text-xs text-forge-amber hover:underline"
              >
                Inspect Forensic Case Study →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
