import type { ProfileData } from '@/types/content';

export const fallbackProfile: ProfileData = {
  fullName: 'Sithija Himantha',
  title: 'Undergraduate in Software Systems',
  headline:
    'Software Systems undergraduate at University of Kelaniya (Faculty of Computing & Technology).',
  bio: 'Software systems undergraduate at the University of Kelaniya focusing on full-stack development, mobile app development, relational databases, and clean architecture. I enjoy understanding how systems work under the hood and building practical, reliable applications.',
  engineeringPhilosophy:
    'Understand the fundamentals, write clean and maintainable code, test defensively, and respect the underlying system.',
  education: {
    institution: 'University of Kelaniya',
    degree: 'BICT (Hons), Faculty of Computing & Technology',
    specialization: 'Software Systems',
  },
  contactEmail: 'sithija.ws@gmail.com',
  whatsappNumber: '0787494303',
  whatsappUrl: 'https://wa.me/94787494303',
  portraitUrl: '/images/portrait.jpg',
  location: 'Faculty of Computing & Technology, University of Kelaniya, Sri Lanka',
  // Verified resume file is not physically committed yet; UI provides full semantic CV and print-to-PDF action
  resumePdfUrl: undefined,
  githubUrl: undefined,
  linkedinUrl: undefined,
};
