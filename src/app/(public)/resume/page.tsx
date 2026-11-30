import Link from 'next/link';
import type { Metadata } from 'next';
import { getProfile, getSkills, getProjects } from '@/lib/data/portfolioData';
import { PrintButton } from '@/components/dom/PrintButton';

export const metadata: Metadata = {
  title: 'Sithija Himantha — Curriculum Vitae | THE SIGNAL',
  description:
    'Recruiter-ready ATS curriculum vitae of Sithija Himantha, Software Systems undergraduate at University of Kelaniya. Verified technical skills, projects, and computing education.',
};

export default async function ResumePage() {
  const [profile, skills, projects] = await Promise.all([
    getProfile(),
    getSkills(),
    getProjects(),
  ]);

  const primaryProjects = projects.filter((p) => p.classification !== 'architecture-study');

  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-12 flex flex-col gap-10 bg-[#08090C] text-[#EFE9E0] print:bg-white print:text-black">
      {/* Navigation & Print Action */}
      <div className="flex items-center justify-between border-b border-[#242936] pb-4 print:hidden">
        <div className="flex items-center gap-2 font-mono text-xs text-[#9BA1AE]">
          <Link href="/" className="hover:text-[#FF5C00] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#E5A93C]">Resume</span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="font-mono text-xs text-[#9BA1AE] hover:text-[#EFE9E0] transition-colors"
          >
            Contact Coordinates →
          </Link>
          <PrintButton />
        </div>
      </div>

      {/* Header */}
      <header className="flex flex-col gap-2 border-b border-[#242936] pb-6 print:border-black">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#EFE9E0] print:text-black">
          {profile.fullName}
        </h1>
        <p className="font-mono text-sm text-[#FF5C00] print:text-black font-semibold">
          {profile.title} <span className="text-[#9BA1AE] font-normal print:text-black">{'//'} Specializing in Software Systems</span>
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[#9BA1AE] print:text-black mt-2">
          <span>Email: <strong className="text-[#EFE9E0] print:text-black">{profile.contactEmail}</strong></span>
          <span>•</span>
          <span>WhatsApp / Tel: <strong className="text-[#EFE9E0] print:text-black">{profile.whatsappNumber || '0787494303'}</strong></span>
          <span>•</span>
          <span>{profile.education.institution}</span>
        </div>
      </header>

      {/* Engineering Summary */}
      <section className="flex flex-col gap-2">
        <h2 className="font-display text-base font-bold uppercase tracking-wider text-[#FF5C00] print:text-black">
          Engineering Summary
        </h2>
        <p className="text-sm text-[#9BA1AE] print:text-black leading-relaxed">
          {profile.bio}
        </p>
      </section>

      {/* Education */}
      <section className="flex flex-col gap-2">
        <h2 className="font-display text-base font-bold uppercase tracking-wider text-[#FF5C00] print:text-black">
          Education
        </h2>
        <div className="flex flex-col gap-1 text-sm p-4 rounded-[2px] bg-[#101218] border border-[#242936] print:border-black print:bg-transparent">
          <div className="flex justify-between font-bold text-[#EFE9E0] print:text-black">
            <span>{profile.education.institution}</span>
            <span className="font-mono text-xs text-[#E5A93C] print:text-black">2022 — Present</span>
          </div>
          <p className="text-xs text-[#9BA1AE] print:text-black">
            {profile.education.degree} — Specialization in <strong>{profile.education.specialization}</strong>
          </p>
        </div>
      </section>

      {/* Technical Competencies (Three-Tier Honesty Protocol) */}
      <section className="flex flex-col gap-3">
        <h2 className="font-display text-base font-bold uppercase tracking-wider text-[#FF5C00] print:text-black">
          Technical Competencies (Honesty Protocol)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-[2px] bg-[#101218] border border-[#242936] print:border-black print:bg-transparent">
            <h3 className="font-mono font-bold text-[#FF5C00] print:text-black mb-1">
              Applied Competencies (Shipped Projects):
            </h3>
            <p className="text-[#9BA1AE] print:text-black leading-relaxed">
              {skills
                .filter((s) => s.level === 'applied')
                .map((s) => s.name)
                .join(', ')}
            </p>
          </div>
          <div className="p-4 rounded-[2px] bg-[#101218] border border-[#242936] print:border-black print:bg-transparent">
            <h3 className="font-mono font-bold text-[#E5A93C] print:text-black mb-1">
              Academic Foundations (University Curricula):
            </h3>
            <p className="text-[#9BA1AE] print:text-black leading-relaxed">
              {skills
                .filter((s) => s.level === 'foundational')
                .map((s) => s.name)
                .join(', ')}
            </p>
          </div>
        </div>
      </section>

      {/* Verified Projects */}
      <section className="flex flex-col gap-4">
        <h2 className="font-display text-base font-bold uppercase tracking-wider text-[#FF5C00] print:text-black">
          Verified Software Engineering Builds ({primaryProjects.length})
        </h2>
        <div className="flex flex-col gap-4">
          {primaryProjects.map((proj) => (
            <div
              key={proj.id}
              className="p-4 rounded-[2px] bg-[#101218] border border-[#242936] flex flex-col gap-1.5 text-xs print:border-black print:bg-transparent"
            >
              <div className="flex justify-between font-bold text-[#EFE9E0] print:text-black">
                <span className="text-sm">{proj.title}</span>
                <span className="font-mono text-[10px] uppercase text-[#E5A93C] print:text-black">
                  {proj.classification}
                </span>
              </div>
              <p className="text-[#9BA1AE] print:text-black leading-relaxed">
                {proj.summary}
              </p>
              <div className="font-mono text-[11px] text-[#FF5C00] print:text-black mt-1">
                Technologies: {proj.techStack.map((t) => t.name).join(', ')}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recruiter Transparency Note */}
      <footer className="pt-6 border-t border-[#242936] font-mono text-[11px] text-[#9BA1AE] print:text-black flex flex-col sm:flex-row justify-between items-center gap-2">
        <span>Sithija Himantha // Faculty of Computing & Technology, University of Kelaniya</span>
        <span className="print:hidden">
          <Link href="/contact" className="text-[#FF5C00] hover:underline">
            Contact Coordinates →
          </Link>
        </span>
      </footer>
    </div>
  );
}
