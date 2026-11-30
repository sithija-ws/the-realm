import Link from 'next/link';
import { getProfile } from '@/lib/data/portfolioData';
import { SectionShell } from '@/components/primitives/BasaltPrimitives';
import { ContactActionsView } from '@/components/contact/ContactActionsView';

export const metadata = {
  title: 'Engineering Coordinates & Contact — THE SIGNAL',
  description:
    'Direct contact channels for Sithija Himantha, Software Systems undergraduate at University of Kelaniya. Email: sithija.ws@gmail.com, WhatsApp: 0787494303.',
};

export default async function ContactPage() {
  const profile = await getProfile();

  return (
    <SectionShell className="pt-8 sm:pt-14 pb-20 sm:pb-28">
      {/* Editorial Header Rule */}
      <div className="w-full flex items-center justify-between gap-4 border-b border-[#242936] pb-3 mb-8">
        <span className="font-mono text-xs uppercase tracking-wider text-[#9BA1AE]">
          Direct Contact
        </span>
        <span className="font-mono text-xs text-[#9BA1AE] hidden sm:inline">
          Email & WhatsApp
        </span>
      </div>

      {/* Editorial Header */}
      <header className="flex flex-col gap-4 mb-10 max-w-4xl">
        <div className="flex items-center gap-2 font-mono text-xs text-[#9BA1AE]">
          <Link href="/" className="hover:text-[#FF5C00] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#FF5C00]">Contact</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#EFE9E0]">
          Get in Touch
        </h1>

        <p className="text-base sm:text-lg text-[#9BA1AE] leading-relaxed">
          Direct communication channels for software engineering roles, internships, technical questions, and project collaborations.
        </p>
      </header>

      {/* Direct Contact Actions */}
      <ContactActionsView profile={profile} />
    </SectionShell>
  );
}
