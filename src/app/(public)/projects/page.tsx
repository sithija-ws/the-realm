import Link from 'next/link';
import { getProjects } from '@/lib/data/portfolioData';
import { SectionShell, StructuralRule } from '@/components/primitives/BasaltPrimitives';
import { ProjectDirectoryView } from '@/components/projects/ProjectDirectoryView';

export const metadata = {
  title: 'Engineering Project Directory — THE SIGNAL',
  description:
    'Dedicated directory of all 6 primary software systems engineered by Sithija Himantha, organized by Flagship systems and Focused builds with verified technical stacks.',
};

export default async function ProjectsIndexPage() {
  const allProjects = await getProjects();

  return (
    <SectionShell className="pt-8 sm:pt-14 pb-20 sm:pb-28">
      <StructuralRule
        indexLabel="PROJECTS // DIRECTORY 02"
        metaLabel="6 VERIFIED BUILDS + 1 ARCHITECTURE STUDY"
        className="mb-8"
      />

      {/* Editorial Header */}
      <header className="flex flex-col gap-4 mb-10 max-w-4xl">
        <div className="flex items-center gap-2 font-mono text-xs text-[#9BA1AE]">
          <Link href="/" className="hover:text-[#FF5C00] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#FF5C00]">Projects</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#EFE9E0]">
          Engineering Project Directory
        </h1>

        <p className="text-base sm:text-lg text-[#9BA1AE] leading-relaxed">
          Comprehensive catalog of all 6 primary software systems engineered across desktop, full-stack web, and mobile architectures. Each case study documents the operational problem, system structure, verified technology justifications, and defensive design.
        </p>
      </header>

      {/* Directory with Classification & Technology Filters */}
      <ProjectDirectoryView projects={allProjects} />
    </SectionShell>
  );
}
