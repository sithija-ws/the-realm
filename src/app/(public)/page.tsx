import { getProfile, getProjects } from '@/lib/data/portfolioData';
import { SignalOverviewPage } from '@/components/signal/SignalOverviewPage';

export const metadata = {
  title: 'Sithija Himantha — Software Systems Portfolio | THE SIGNAL',
  description:
    'Editorial engineering portfolio of Sithija Himantha, an undergraduate Software Systems engineer at the University of Kelaniya, Faculty of Computing & Technology.',
};

export default async function HomePage() {
  const [profile, projects] = await Promise.all([
    getProfile(),
    getProjects(),
  ]);

  return <SignalOverviewPage profile={profile} projects={projects} />;
}
