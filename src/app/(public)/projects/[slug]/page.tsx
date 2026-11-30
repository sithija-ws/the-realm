import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getProjectBySlug, getProjects } from '@/lib/data/portfolioData';
import { EdvoraArchitectureDiagram } from '@/components/projects/EdvoraArchitectureDiagram';
import { RealmArchitectureDiagram } from '@/components/projects/RealmArchitectureDiagram';
import { InteractiveLayerViewer } from '@/components/projects/InteractiveLayerViewer';
import { SectionShell, ArchitecturalPlate, VerificationBadge } from '@/components/primitives/BasaltPrimitives';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found — THE SIGNAL',
    };
  }

  return {
    title: `${project.title} — Case Study | Sithija Himantha`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getProjects(),
  ]);

  if (!project) {
    notFound();
  }

  const isEdvora = slug === 'edvora-learning-platform';
  const isRealm = slug === 'the-realm-portfolio';
  const otherProjects = allProjects.filter(
    (p) => p.slug !== slug && p.classification !== 'architecture-study'
  );

  return (
    <SectionShell className="pt-8 sm:pt-14 pb-20 sm:pb-28">
      {/* Editorial Top Rule */}
      <div className="w-full flex items-center justify-between gap-4 border-b border-[#242936] pb-3 mb-8">
        <span className="font-mono text-xs uppercase tracking-wider text-[#9BA1AE]">
          Project Case Study
        </span>
        <span className="font-mono text-xs text-[#9BA1AE] uppercase">
          {project.category}
        </span>
      </div>

      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 font-mono text-xs text-[#9BA1AE] mb-6 flex-wrap">
        <Link href="/" className="hover:text-[#FF5C00] transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/projects" className="hover:text-[#FF5C00] transition-colors">
          Projects
        </Link>
        <span>/</span>
        <span className="text-[#FF5C00] truncate max-w-[240px] sm:max-w-none">
          {project.title}
        </span>
      </div>

      {/* Header */}
      <header className="flex flex-col gap-4 mb-10">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <Link
            href="/projects"
            className="font-mono text-xs text-[#FF5C00] hover:underline flex items-center gap-1.5 min-h-[36px]"
          >
            <span>←</span>
            <span>All Projects</span>
          </Link>

          <VerificationBadge status={project.verificationState || 'awaiting-owner-evidence'} />
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs uppercase text-[#E5A93C] px-2.5 py-0.5 rounded-[2px] border border-[#E5A93C]/40 bg-[#E5A93C]/10 font-medium">
            {project.category}
          </span>
          <span className="font-mono text-xs text-[#9BA1AE] capitalize">
            {project.classification?.replace('-', ' ')}
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#EFE9E0]">
          {project.title}
        </h1>

        {project.tagline && (
          <p className="font-mono text-sm text-[#FF5C00] font-medium">
            {project.tagline}
          </p>
        )}

        <p className="text-base sm:text-lg text-[#9BA1AE] max-w-[72ch] leading-relaxed">
          {project.description}
        </p>
      </header>

      {/* Quick Overview Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs mb-12">
        <div className="p-3.5 rounded-[2px] bg-[#101218] border border-[#242936] flex flex-col gap-1">
          <span className="text-[10px] text-[#FF5C00] uppercase font-medium">Category</span>
          <span className="text-[#EFE9E0] font-semibold text-xs capitalize">{project.category.replace('-', ' ')}</span>
        </div>
        <div className="p-3.5 rounded-[2px] bg-[#101218] border border-[#242936] flex flex-col gap-1">
          <span className="text-[10px] text-[#E5A93C] uppercase font-medium">Scope</span>
          <span className="text-[#EFE9E0] font-semibold text-xs capitalize">{(project.classification || 'project').replace('-', ' ')}</span>
        </div>
        <div className="p-3.5 rounded-[2px] bg-[#101218] border border-[#242936] flex flex-col gap-1">
          <span className="text-[10px] text-[#60A5FA] uppercase font-medium">Core Stack</span>
          <span className="text-[#EFE9E0] font-semibold text-xs truncate" title={project.techStack.map(t => t.name).join(', ')}>
            {project.techStack.slice(0, 2).map(t => t.name).join(', ')}
          </span>
        </div>
        <div className="p-3.5 rounded-[2px] bg-[#101218] border border-[#242936] flex flex-col gap-1">
          <span className="text-[10px] text-[#34D399] uppercase font-medium">Code Status</span>
          <span className="text-[#34D399] font-semibold text-xs">
            {project.githubUrl ? 'Public Repo' : 'Code on Request'}
          </span>
        </div>
      </div>

      {/* Visual System Topology Diagrams (when present) */}
      {isEdvora && (
        <section className="flex flex-col gap-3 mb-12">
          <div className="flex items-center gap-2 border-b border-[#242936] pb-2 font-mono text-xs text-[#FF5C00] font-bold">
            <span>●</span>
            <span>System Topology & Role Authorization Architecture</span>
          </div>
          <EdvoraArchitectureDiagram />
        </section>
      )}

      {isRealm && (
        <section className="flex flex-col gap-3 mb-12">
          <div className="flex items-center gap-2 border-b border-[#242936] pb-2 font-mono text-xs text-[#FF5C00] font-bold">
            <span>●</span>
            <span>Dual-Track Route Isolation & WebGL Mount Boundaries</span>
          </div>
          <RealmArchitectureDiagram />
        </section>
      )}

      {/* Interactive Architecture Layers (when present) */}
      {project.interactiveLayers && project.interactiveLayers.length > 0 && (
        <section className="mb-12">
          <InteractiveLayerViewer layers={project.interactiveLayers} />
        </section>
      )}

      <div className="flex flex-col gap-12">
        {/* Section 1: Problem & Objectives */}
        <section className="flex flex-col gap-4">
          <h2 className="font-display text-2xl font-bold text-[#EFE9E0] border-l-2 border-[#FF5C00] pl-3">
            Problem & Objectives
          </h2>
          <ArchitecturalPlate elevated className="p-6 border border-[#242936] flex flex-col gap-4 text-sm">
            <div>
              <span className="font-mono text-xs uppercase text-[#FF5C00] font-medium block mb-1">
                The Problem
              </span>
              <p className="text-[#EFE9E0] leading-relaxed">
                {project.problemStatement}
              </p>
            </div>
            <div className="pt-3 border-t border-[#242936]">
              <span className="font-mono text-xs uppercase text-[#E5A93C] font-medium block mb-1">
                Engineering Objectives
              </span>
              <p className="text-[#9BA1AE] leading-relaxed">
                {project.objectives}
              </p>
            </div>
          </ArchitecturalPlate>
        </section>

        {/* Section 2: Architecture & Justification */}
        <section className="flex flex-col gap-4">
          <h2 className="font-display text-2xl font-bold text-[#EFE9E0] border-l-2 border-[#FF5C00] pl-3">
            System Architecture & Technologies
          </h2>
          <ArchitecturalPlate elevated className="p-6 border border-[#242936] flex flex-col gap-5 text-sm">
            <p className="text-[#9BA1AE] leading-relaxed">
              {project.architectureSummary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {project.techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="p-4 rounded-[2px] bg-[#101218] border border-[#242936] flex flex-col gap-1 font-mono text-xs"
                >
                  <div className="font-bold text-[#EFE9E0] flex items-center justify-between">
                    <span>{tech.name}</span>
                    <span className="text-[10px] text-[#FF5C00] uppercase font-medium">{tech.role}</span>
                  </div>
                  <div className="text-[11px] text-[#9BA1AE] mt-1 leading-relaxed">
                    {tech.justification}
                  </div>
                </div>
              ))}
            </div>
          </ArchitecturalPlate>
        </section>

        {/* Section 3: Technical Challenges & Solutions */}
        <section className="flex flex-col gap-4">
          <h2 className="font-display text-2xl font-bold text-[#EFE9E0] border-l-2 border-[#FF5C00] pl-3">
            Key Technical Challenges & Solutions
          </h2>
          <div className="flex flex-col gap-4">
            {project.challenges.map((c, i) => (
              <ArchitecturalPlate
                key={i}
                elevated
                className="p-6 border border-[#242936] flex flex-col gap-2.5 text-xs sm:text-sm"
              >
                <div className="font-mono text-xs text-[#FF5C00] font-medium">
                  Challenge {i + 1}
                </div>
                <h3 className="text-base font-bold text-[#EFE9E0]">{c.challenge}</h3>
                <div className="p-3.5 rounded-[2px] bg-[#101218] border border-[#242936] text-[#9BA1AE] leading-relaxed">
                  <strong className="text-[#EFE9E0]">Solution:</strong> {c.solution}
                </div>
                <div className="font-mono text-xs text-[#E5A93C]">
                  <strong>System Impact:</strong> {c.technicalImpact}
                </div>
              </ArchitecturalPlate>
            ))}
          </div>
        </section>

        {/* Section 4: Security & Testing Strategy */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ArchitecturalPlate elevated className="p-6 border border-[#242936] flex flex-col gap-3">
            <h3 className="font-display text-xl font-bold text-[#EFE9E0]">
              Defensive Design & Security
            </h3>
            <ul className="list-disc pl-5 text-xs text-[#9BA1AE] space-y-2">
              {project.securityPractices.map((sec, i) => (
                <li key={i}>{sec}</li>
              ))}
            </ul>
          </ArchitecturalPlate>

          <ArchitecturalPlate elevated className="p-6 border border-[#242936] flex flex-col gap-3">
            <h3 className="font-display text-xl font-bold text-[#EFE9E0]">
              Testing & Quality
            </h3>
            <div className="flex flex-col gap-2">
              {project.testingStrategy.map((t, i) => (
                <div key={i} className="p-3 rounded-[2px] bg-[#101218] border border-[#242936] text-xs font-mono">
                  <span className="uppercase text-[#E5A93C] font-semibold">{t.type}:</span>{' '}
                  <span className="text-[#EFE9E0]">{t.description}</span>
                  <div className="text-[10px] text-[#9BA1AE] mt-1">Tools: {t.tools.join(', ')}</div>
                </div>
              ))}
            </div>
          </ArchitecturalPlate>
        </section>

        {/* Section 5: Verified Features */}
        {project.verifiedFeatures && project.verifiedFeatures.length > 0 && (
          <section className="flex flex-col gap-4">
            <h2 className="font-display text-2xl font-bold text-[#EFE9E0] border-l-2 border-[#34D399] pl-3">
              Key Implemented Features
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
              {project.verifiedFeatures.map((feat, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-[2px] bg-[#101218] border border-[#242936] flex items-start gap-2.5"
                >
                  <span className="text-[#34D399] font-bold">✓</span>
                  <span className="text-[#EFE9E0]">{feat}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Next / Related Projects Navigation */}
      <div className="mt-16 pt-8 border-t border-[#242936] flex flex-col gap-4">
        <div className="font-mono text-xs uppercase tracking-wider text-[#9BA1AE]">
          Other Projects
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
          {otherProjects.slice(0, 3).map((rel) => (
            <Link
              key={rel.id}
              href={`/projects/${rel.slug}`}
              className="p-3.5 rounded-[2px] bg-[#101218] border border-[#242936] hover:border-[#FF5C00] transition-colors flex flex-col justify-between gap-2 group min-h-[44px]"
            >
              <span className="font-bold text-[#EFE9E0] group-hover:text-[#FF5C00] line-clamp-1">
                {rel.title}
              </span>
              <span className="text-[10px] text-[#9BA1AE] uppercase">
                {rel.category} →
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer Navigation */}
      <footer className="mt-8 pt-6 border-t border-[#242936] flex flex-col sm:row items-center justify-between gap-4 font-mono text-xs">
        <Link
          href="/projects"
          className="text-[#FF5C00] hover:underline flex items-center gap-1.5 min-h-[36px]"
        >
          <span>←</span>
          <span>Back to Projects</span>
        </Link>

        <div className="flex items-center gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-[2px] border border-[#242936] bg-[#101218] text-[#EFE9E0] hover:border-[#FF5C00] transition-colors min-h-[40px] flex items-center"
            >
              View GitHub Repository ↗
            </a>
          ) : (
            <span className="text-[#9BA1AE] text-xs px-3 py-2 border border-[#242936] rounded-[2px] bg-[#101218]">
              Repository details available on request
            </span>
          )}
        </div>
      </footer>
    </SectionShell>
  );
}
