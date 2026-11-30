import Link from 'next/link';
import { getProjects } from '@/lib/data/portfolioData';
import { SectionShell } from '@/components/primitives/BasaltPrimitives';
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
      {/* Editorial Header Rule */}
      <div className="w-full flex items-center justify-between gap-4 border-b border-[#242936] pb-3 mb-8">
        <span className="font-mono text-xs uppercase tracking-wider text-[#9BA1AE]">
          Project Directory
        </span>
        <span className="font-mono text-xs text-[#9BA1AE] hidden sm:inline">
          6 Software Projects & 1 Architecture Study
        </span>
      </div>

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
