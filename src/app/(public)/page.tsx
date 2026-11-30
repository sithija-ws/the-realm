import {
  getProfile,
  getSkills,
  getProjects,
  getTimeline,
  getADRs,
  getSiteConfig,
} from '@/lib/data/portfolioData';
import { SignalPortfolio } from '@/components/signal/SignalPortfolio';

export const metadata = {
  title: 'THE SIGNAL — Software Systems Engineering Portfolio',
  description:
    'Editorial engineering portfolio and system dossier of an undergraduate Software Systems engineer at the University of Kelaniya. Featuring 6 verified software builds and architecture studies.',
};

export default async function HomePage() {
  const [profile, skills, projects, timeline, adrs, siteConfig] = await Promise.all([
    getProfile(),
    getSkills(),
    getProjects(),
    getTimeline(),
    getADRs(),
    getSiteConfig(),
  ]);

  return (
    <SignalPortfolio
      profile={profile}
      skills={skills}
      projects={projects}
      timeline={timeline}
      adrs={adrs}
      siteConfig={siteConfig}
    />
  );
}
