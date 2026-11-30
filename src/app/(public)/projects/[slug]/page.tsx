import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getProjectBySlug, getProjects } from '@/lib/data/portfolioData';
import { EdvoraArchitectureDiagram } from '@/components/projects/EdvoraArchitectureDiagram';
import { RealmArchitectureDiagram } from '@/components/projects/RealmArchitectureDiagram';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const isEdvora = slug === 'edvora-learning-platform';
  const isRealm = slug === 'the-realm-portfolio';

  return (
    <article className="w-full max-w-4xl mx-auto px-6 py-16 flex flex-col gap-12">
      <header className="flex flex-col gap-4 border-b border-slate-border pb-8">
        <Link href="/projects" className="font-mono text-xs text-forge-amber hover:underline">
          ← Back to All Projects
        </Link>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs uppercase text-solar-gold px-2 py-0.5 rounded border border-solar-gold/30 bg-solar-gold/10">
            {project.category}
          </span>
          <span className="font-mono text-xs text-emerald-400">
            ● Status: {project.publicationStatus}
          </span>
        </div>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-ash-white">
          {project.title}
        </h1>
        <p className="text-lg text-ghost-silver leading-relaxed">
          {project.description}
        </p>
      </header>

      {/* Architecture Visual Topology */}
      {isEdvora && (
        <section className="flex flex-col gap-2">
          <h2 className="font-display text-2xl font-bold text-ash-white border-l-2 border-forge-amber pl-3">
            System Topology & Authorization Flow
          </h2>
          <EdvoraArchitectureDiagram />
        </section>
      )}

      {isRealm && (
        <section className="flex flex-col gap-2">
          <h2 className="font-display text-2xl font-bold text-ash-white border-l-2 border-forge-amber pl-3">
            Dual-Track Architecture & Route Isolation
          </h2>
          <RealmArchitectureDiagram />
        </section>
      )}

      {/* Forensic Section 1: Problem & Objectives */}
      <section className="flex flex-col gap-4">
        <h2 className="font-display text-2xl font-bold text-ash-white border-l-2 border-forge-amber pl-3">
          1. Problem Statement & Objectives
        </h2>
        <div className="p-5 rounded border border-slate-border bg-basalt-surface text-sm text-ghost-silver leading-relaxed">
          <p className="mb-4"><strong>The Problem:</strong> {project.problemStatement}</p>
          <p><strong>Primary Objectives:</strong> {project.objectives}</p>
        </div>
      </section>

      {/* Forensic Section 2: Architecture & Justification */}
      <section className="flex flex-col gap-4">
        <h2 className="font-display text-2xl font-bold text-ash-white border-l-2 border-forge-amber pl-3">
          2. System Architecture & Topology
        </h2>
        <div className="p-5 rounded border border-slate-border bg-basalt-surface text-sm text-ghost-silver leading-relaxed">
          <p className="mb-4">{project.architectureSummary}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            {project.techStack.map((tech) => (
              <div key={tech.name} className="p-3 rounded border border-slate-border/60 bg-obsidian-base">
                <div className="font-mono text-xs font-bold text-solar-gold">{tech.name} — {tech.role}</div>
                <div className="text-xs text-ghost-silver mt-1">{tech.justification}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Forensic Section 3: Technical Challenges & Solutions */}
      <section className="flex flex-col gap-4">
        <h2 className="font-display text-2xl font-bold text-ash-white border-l-2 border-forge-amber pl-3">
          3. Technical Challenges & Edge Cases Handled
        </h2>
        <div className="flex flex-col gap-4">
          {project.challenges.map((c, i) => (
            <div key={i} className="p-5 rounded border border-slate-border bg-basalt-surface text-sm flex flex-col gap-2">
              <span className="font-mono text-xs text-forge-amber font-semibold">Challenge #{i + 1}</span>
              <p className="text-ash-white font-medium">{c.challenge}</p>
              <p className="text-ghost-silver text-xs leading-relaxed"><strong className="text-ash-white">Solution:</strong> {c.solution}</p>
              <p className="text-solar-gold text-xs font-mono"><strong className="text-ash-white">Impact:</strong> {c.technicalImpact}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Forensic Section 4: Security & Testing */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-3">
          <h3 className="font-display text-xl font-bold text-ash-white">Defensive Engineering</h3>
          <ul className="list-disc pl-5 text-xs text-ghost-silver space-y-2">
            {project.securityPractices.map((sec, i) => (
              <li key={i}>{sec}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-display text-xl font-bold text-ash-white">Testing & Verification</h3>
          <div className="flex flex-col gap-2">
            {project.testingStrategy.map((t, i) => (
              <div key={i} className="p-3 rounded border border-slate-border/60 bg-basalt-surface text-xs">
                <span className="font-mono uppercase text-solar-gold font-bold">{t.type}:</span> {t.description}
                <div className="text-[10px] font-mono text-ghost-muted mt-1">Tools: {t.tools.join(', ')}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Navigation */}
      <footer className="border-t border-slate-border pt-8 flex items-center justify-between">
        <Link href="/projects" className="font-mono text-xs text-forge-amber hover:underline">
          ← Return to All Projects
        </Link>
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded border border-slate-border bg-basalt-surface font-mono text-xs text-ash-white hover:border-forge-amber transition-colors"
          >
            Inspect GitHub Repository
          </a>
        )}
      </footer>
    </article>
  );
}
