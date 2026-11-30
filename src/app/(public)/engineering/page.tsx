import Link from 'next/link';
import { getSkills, getADRs } from '@/lib/data/portfolioData';
import { SignalCapabilityMatrix } from '@/components/signal/SignalCapabilityMatrix';
import { SignalEngineeringDecisions } from '@/components/signal/SignalEngineeringDecisions';
import { SectionShell } from '@/components/primitives/BasaltPrimitives';

export const metadata = {
  title: 'Engineering Capabilities & ADRs — THE SIGNAL',
  description:
    'Technical competency matrix and architecture decision records of Sithija Himantha. Applied software engineering, academic foundations, and defensive architecture trade-offs.',
};

export default async function EngineeringPage() {
  const [skills, adrs] = await Promise.all([getSkills(), getADRs()]);

  return (
    <div className="w-full flex flex-col bg-[#08090C] text-[#EFE9E0] pb-20 sm:pb-28">
      {/* Editorial Header */}
      <SectionShell className="pt-8 sm:pt-14 pb-4">
        <div className="w-full flex items-center justify-between gap-4 border-b border-[#242936] pb-3 mb-8">
          <span className="font-mono text-xs uppercase tracking-wider text-[#9BA1AE]">
            Engineering & Decisions
          </span>
          <span className="font-mono text-xs text-[#9BA1AE] hidden sm:inline">
            Technical Foundations & Architecture
          </span>
        </div>

        <div className="flex flex-col gap-4 max-w-4xl">
          <div className="flex items-center gap-2 font-mono text-xs text-[#9BA1AE]">
            <Link href="/" className="hover:text-[#FF5C00] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#FF5C00]">Engineering</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#EFE9E0]">
            Engineering Capabilities & Architecture Decisions
          </h1>

          <p className="text-base sm:text-lg text-[#9BA1AE] leading-relaxed">
            A transparent inventory of applied technologies backed by shipped code, theoretical computing foundations from University of Kelaniya, and documented Architecture Decision Records (ADRs) evaluating practical trade-offs.
          </p>
        </div>
      </SectionShell>

      {/* Part 1: Technical Capabilities Matrix (Honesty Protocol) */}
      <SignalCapabilityMatrix skills={skills} />

      {/* Part 2: Architecture Decision Records */}
      <SignalEngineeringDecisions adrs={adrs} />

      {/* Bottom Cross-Navigation Plate */}
      <SectionShell className="pt-8">
        <div className="p-6 rounded-[2px] bg-[#101218] border border-[#242936] flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs">
          <div className="text-[#9BA1AE]">
            Inspect how these capabilities are implemented across real software products:
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/projects"
              className="px-4 py-2 rounded-[2px] bg-[#FF5C00] text-[#08090C] font-bold uppercase hover:bg-[#ff7526] transition-colors min-h-[40px] flex items-center"
            >
              Explore Projects (6) →
            </Link>
            <Link
              href="/journey"
              className="px-4 py-2 rounded-[2px] border border-[#242936] text-[#EFE9E0] hover:border-[#9BA1AE] transition-colors min-h-[40px] flex items-center"
            >
              Learning Journey →
            </Link>
          </div>
        </div>
      </SectionShell>
    </div>
  );
}
