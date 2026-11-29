import {
  getProfile,
  getSkills,
  getProjects,
  getTimeline,
  getADRs,
  getSiteConfig,
} from '@/lib/data/portfolioData';
import { SemanticPortfolio2D } from '@/components/fallback/SemanticPortfolio2D';

export const metadata = {
  title: 'THE REALM — Interactive Cinematic Portfolio',
  description:
    'A cinematic, story-driven interactive portfolio presenting real-world software engineering, systems architecture, and distributed system design.',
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
    <SemanticPortfolio2D
      profile={profile}
      skills={skills}
      projects={projects}
      timeline={timeline}
      adrs={adrs}
      siteConfig={siteConfig}
    />
  );
}
