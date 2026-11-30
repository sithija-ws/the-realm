import type { ProfileData } from '@/types/content';

export const fallbackProfile: ProfileData = {
  fullName: 'Software Systems Undergraduate',
  title: 'Undergraduate in Software Systems',
  headline: 'Undergraduate studying Software Systems at the University of Kelaniya, developing real-world software applications and exploring system architectures.',
  bio: 'ICT undergraduate specializing in Software Systems at the Faculty of Computing & Technology, University of Kelaniya. Focused on full-stack development, database engineering, system architecture, and building practical software systems. Actively learning, building, and exploring modern computing paradigms.',
  engineeringPhilosophy: 'Understand the fundamentals, write clean and maintainable code, test defensively, and respect the underlying system.',
  education: {
    institution: 'University of Kelaniya',
    degree: 'BICT (Hons), Faculty of Computing & Technology',
    specialization: 'Software Systems',
  },
  contactEmail: 'inquiries.softwaresystems@gmail.com',
  location: 'Faculty of Computing & Technology, University of Kelaniya, Sri Lanka',
  // Verified resume file is not physically committed yet; UI provides full semantic CV and request action
  resumePdfUrl: undefined,
  githubUrl: undefined,
  linkedinUrl: undefined,
};
