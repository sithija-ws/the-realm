import Link from 'next/link';
import { getTimeline } from '@/lib/data/portfolioData';
import { SignalEngineeringJourney } from '@/components/signal/SignalEngineeringJourney';
import { SectionShell } from '@/components/primitives/BasaltPrimitives';

export const metadata = {
  title: 'Engineering Journey & Trajectory — THE SIGNAL',
  description:
    'Authentic chronological progression of Sithija Himantha from discovering programming in Grade 9 to Software Systems studies at University of Kelaniya and shipping software systems.',
};

export default async function JourneyPage() {
  const timeline = await getTimeline();

  return (
    <div className="w-full flex flex-col bg-[#08090C] text-[#EFE9E0] pb-20 sm:pb-28">
      {/* Editorial Header */}
      <SectionShell className="pt-8 sm:pt-14 pb-4">
        <div className="w-full flex items-center justify-between gap-4 border-b border-[#242936] pb-3 mb-8">
          <span className="font-mono text-xs uppercase tracking-wider text-[#9BA1AE]">
            Learning & Growth
          </span>
          <span className="font-mono text-xs text-[#9BA1AE] hidden sm:inline">
            From Foundations to Systems
          </span>
        </div>

        <div className="flex flex-col gap-4 max-w-4xl">
          <div className="flex items-center gap-2 font-mono text-xs text-[#9BA1AE]">
            <Link href="/" className="hover:text-[#FF5C00] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#FF5C00]">Journey</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#EFE9E0]">
            Engineering & Learning Journey
          </h1>

          <p className="text-base sm:text-lg text-[#9BA1AE] leading-relaxed">
            An authentic narrative of how early curiosity in algorithmic logic matured into rigorous undergraduate computing studies at the University of Kelaniya and independent software engineering development.
          </p>
        </div>
      </SectionShell>

      {/* Chronological 6-Stage Progression Rail */}
      <SignalEngineeringJourney timeline={timeline} />

      {/* Bottom Cross-Navigation Plate */}
      <SectionShell className="pt-8">
        <div className="p-6 rounded-[2px] bg-[#101218] border border-[#242936] flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs">
          <div className="text-[#9BA1AE]">
            Explore the software systems shipped during this trajectory:
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/projects"
              className="px-4 py-2 rounded-[2px] bg-[#FF5C00] text-[#08090C] font-bold uppercase hover:bg-[#ff7526] transition-colors min-h-[40px] flex items-center"
            >
              View Projects (6) →
            </Link>
            <Link
              href="/engineering"
              className="px-4 py-2 rounded-[2px] border border-[#242936] text-[#EFE9E0] hover:border-[#9BA1AE] transition-colors min-h-[40px] flex items-center"
            >
              Capabilities & ADRs →
            </Link>
          </div>
        </div>
      </SectionShell>
    </div>
  );
}
