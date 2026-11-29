// ==============================================================================
// THE REALM — Global Store Types (Zustand)
// ==============================================================================

export type PerformanceTier = 'tier-0' | 'tier-1' | 'tier-2' | 'tier-3';

export type ExperienceMode = '3d' | '2d';

export type UserModePreference = 'auto' | '3d' | '2d';

export type ChapterId = 
  | 'boot'
  | 'entrance'
  | 'origin'
  | 'knowledge'
  | 'projects'
  | 'chamber'
  | 'timeline'
  | 'portal';

export interface PortfolioState {
  // Navigation & Chapters
  activeChapter: ChapterId;
  scrollProgress: number; // 0.0 to 1.0 overall
  chapterProgress: number; // 0.0 to 1.0 within active chapter
  
  // Hardware & Quality Tier
  performanceTier: PerformanceTier;
  detectedFps: number;
  experienceMode: ExperienceMode;
  userModePreference: UserModePreference;
  profilerReason: string;
  isReducedMotion: boolean;
  isWebGLSupported: boolean;
  isContextLost: boolean;
  
  // Audio State (Strict Opt-in)
  isAudioMuted: boolean;
  isAudioInitialized: boolean;
  
  // Interaction & Render Throttling
  isInteracting: boolean;
  isScrolling: boolean;
  activeModal: string | null; // e.g. project slug or ADR id
  
  // System Boot State
  isBootComplete: boolean;
  bootProgress: number;
  
  // Actions
  setActiveChapter: (chapter: ChapterId) => void;
  setScrollProgress: (progress: number) => void;
  setChapterProgress: (progress: number) => void;
  setPerformanceTier: (tier: PerformanceTier) => void;
  setExperienceMode: (mode: ExperienceMode) => void;
  setUserModePreference: (pref: UserModePreference) => void;
  toggleExperienceMode: () => void;
  setReducedMotion: (reduced: boolean) => void;
  setWebGLSupported: (supported: boolean) => void;
  setContextLost: (lost: boolean) => void;
  toggleAudio: () => void;
  setInteracting: (interacting: boolean) => void;
  setScrolling: (scrolling: boolean) => void;
  openModal: (id: string) => void;
  closeModal: () => void;
  setBootComplete: (complete: boolean) => void;
  setBootProgress: (progress: number) => void;
}
