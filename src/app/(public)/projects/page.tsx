import Link from 'next/link';
import { getProjects } from '@/lib/data/portfolioData';
import { SectionShell, StructuralRule, ArchitecturalPlate, VerificationBadge } from '@/components/primitives/BasaltPrimitives';

export const metadata = {
  title: 'Engineering Project Ledger — THE SIGNAL',
  description: 'Complete inventory of software engineering systems, architectural case studies, and verified implementation stacks.',
};

export default async function ProjectsIndexPage() {
  const allProjects = await getProjects();
  const softwareProjects = allProjects.filter((p) => p.classification !== 'architecture-study');
  const architectureStudy = allProjects.find((p) => p.classification === 'architecture-study');

  const flagships = softwareProjects.filter((p) => p.classification === 'flagship');
  const focusedBuilds = softwareProjects.filter((p) => p.classification === 'focused-build');

  return (
    <SectionShell className="py-12 sm:py-16">
      <StructuralRule
        indexLabel="LEDGER // ARCHIVE 01"
        metaLabel="COMPLETE SOFTWARE ARCHITECTURE CATALOG"
        className="mb-8"
      />

      {/* Header */}
      <header className="flex flex-col gap-4 mb-12">
        <Link
          href="/#ledger"
          className="font-mono text-xs text-[#FF5C00] hover:underline flex items-center gap-1.5 w-fit min-h-[36px]"
        >
          <span>←</span>
          <span>Return to Dossier Overview</span>
        </Link>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#EFE9E0]">
          Engineering Project Ledger
        </h1>
        <p className="text-base text-[#9BA1AE] max-w-[70ch] leading-relaxed">
          Complete repository of implemented software systems, forensic case studies, technical challenge analyses, and verification states across desktop, web, and mobile platforms.
        </p>
      </header>

      {/* Flagship Systems */}
      <section className="flex flex-col gap-6 mb-16">
        <div className="flex items-center gap-3 border-b border-[#242936] pb-3">
          <span className="font-mono text-xs font-bold text-[#FF5C00]">01 //</span>
          <h2 className="font-display text-2xl font-bold text-[#EFE9E0]">
            Flagship Software Systems ({flagships.length})
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {flagships.map((project) => (
            <ArchitecturalPlate
              key={project.id}
              elevated
              className="p-6 flex flex-col justify-between gap-6 border border-[#242936]"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase text-[#E5A93C] font-semibold">
                    {project.category}
                  </span>
                  <VerificationBadge status={project.verificationState || 'awaiting-owner-evidence'} />
                </div>

                <h3 className="font-display text-2xl font-bold text-[#EFE9E0] hover:text-[#FF5C00] transition-colors">
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>

                <p className="text-xs text-[#9BA1AE] leading-relaxed line-clamp-3">
                  {project.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#242936] flex flex-col gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech.name}
                      className="font-mono text-[10px] px-2 py-0.5 rounded-[2px] bg-[#101218] border border-[#242936] text-[#EFE9E0]"
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="font-mono text-xs text-[#FF5C00] hover:underline flex items-center justify-between pt-2 min-h-[36px]"
                >
                  <span>Examine Case Study</span>
                  <span>→</span>
                </Link>
              </div>
            </ArchitecturalPlate>
          ))}
        </div>
      </section>

      {/* Focused Builds */}
      <section className="flex flex-col gap-6 mb-16">
        <div className="flex items-center gap-3 border-b border-[#242936] pb-3">
          <span className="font-mono text-xs font-bold text-[#E5A93C]">02 //</span>
          <h2 className="font-display text-2xl font-bold text-[#EFE9E0]">
            Focused Software Builds ({focusedBuilds.length})
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {focusedBuilds.map((project) => (
            <ArchitecturalPlate
              key={project.id}
              elevated
              className="p-6 flex flex-col justify-between gap-6 border border-[#242936]"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase text-[#E5A93C] font-semibold">
                    {project.category}
                  </span>
                  <VerificationBadge status={project.verificationState || 'awaiting-owner-evidence'} />
                </div>

                <h3 className="font-display text-2xl font-bold text-[#EFE9E0] hover:text-[#FF5C00] transition-colors">
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>

                <p className="text-xs text-[#9BA1AE] leading-relaxed line-clamp-3">
                  {project.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#242936] flex flex-col gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech.name}
                      className="font-mono text-[10px] px-2 py-0.5 rounded-[2px] bg-[#101218] border border-[#242936] text-[#EFE9E0]"
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="font-mono text-xs text-[#E5A93C] hover:underline flex items-center justify-between pt-2 min-h-[36px]"
                >
                  <span>Examine Case Study</span>
                  <span>→</span>
                </Link>
              </div>
            </ArchitecturalPlate>
          ))}
        </div>
      </section>

      {/* Architecture Study */}
      {architectureStudy && (
        <section className="flex flex-col gap-4">
          <div className="flex items-center gap-3 border-b border-[#242936] pb-3">
            <span className="font-mono text-xs font-bold text-[#60A5FA]">03 //</span>
            <h2 className="font-display text-2xl font-bold text-[#EFE9E0]">
              Architecture Studies (1)
            </h2>
          </div>

          <ArchitecturalPlate elevated className="p-6 border border-[#242936] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[#60A5FA] uppercase font-bold">
                  {architectureStudy.category}
                </span>
                <VerificationBadge status={architectureStudy.verificationState || 'verified'} />
              </div>
              <h3 className="font-display text-xl font-bold text-[#EFE9E0]">
                {architectureStudy.title}
              </h3>
              <p className="text-xs text-[#9BA1AE] max-w-[65ch]">
                {architectureStudy.summary}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href={`/projects/${architectureStudy.slug}`}
                className="font-mono text-xs px-4 py-2 rounded-[2px] border border-[#242936] bg-[#101218] text-[#EFE9E0] hover:border-[#60A5FA] transition-colors min-h-[40px] flex items-center"
              >
                Inspect Study ↗
              </Link>
              <Link
                href="/explore"
                prefetch={false}
                className="font-mono text-xs px-4 py-2 rounded-[2px] bg-[#FF5C00] text-[#08090C] hover:bg-[#ff7526] font-bold transition-colors min-h-[40px] flex items-center"
              >
                Launch 3D →
              </Link>
            </div>
          </ArchitecturalPlate>
        </section>
      )}
    </SectionShell>
  );
}
