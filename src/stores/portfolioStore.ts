// ==============================================================================
// THE REALM — Zustand Portfolio Store
// ==============================================================================

import { create } from 'zustand';
import type { PortfolioState, ChapterId, PerformanceTier, ExperienceMode, UserModePreference } from '@/types/store';

export const usePortfolioStore = create<PortfolioState>((set) => ({
  // Navigation Defaults
  activeChapter: 'boot',
  scrollProgress: 0,
  chapterProgress: 0,

  // Hardware & Quality Tier Defaults (Tier 2 Balanced default before profiling)
  performanceTier: 'tier-2',
  detectedFps: 60,
  experienceMode: '3d',
  userModePreference: 'auto',
  profilerReason: 'Initial SSR state',
  isReducedMotion: false,
  isWebGLSupported: true,
  isContextLost: false,

  // Audio Defaults (Strict Zero-Autoplay Protocol: Muted)
  isAudioMuted: true,
  isAudioInitialized: false,

  // Render Throttling & Interactions
  isInteracting: false,
  isScrolling: false,
  activeModal: null,

  // System Boot Defaults
  isBootComplete: false,
  bootProgress: 0,

  // Actions
  setActiveChapter: (chapter: ChapterId) => set({ activeChapter: chapter }),
  setScrollProgress: (progress: number) => set({ scrollProgress: progress }),
  setChapterProgress: (progress: number) => set({ chapterProgress: progress }),
  setPerformanceTier: (tier: PerformanceTier) => set({ performanceTier: tier }),
  setExperienceMode: (mode: ExperienceMode) => set({ experienceMode: mode }),
  setUserModePreference: (pref: UserModePreference) => set({ userModePreference: pref }),
  toggleExperienceMode: () =>
    set((state) => {
      const nextMode = state.experienceMode === '3d' ? '2d' : '3d';
      return {
        experienceMode: nextMode,
        userModePreference: nextMode,
      };
    }),
  setReducedMotion: (reduced: boolean) =>
    set({
      isReducedMotion: reduced,
      experienceMode: reduced ? '2d' : '3d',
      performanceTier: reduced ? 'tier-0' : 'tier-2',
    }),
  setWebGLSupported: (supported: boolean) =>
    set({
      isWebGLSupported: supported,
      experienceMode: supported ? '3d' : '2d',
      performanceTier: supported ? 'tier-2' : 'tier-0',
    }),
  setContextLost: (lost: boolean) =>
    set({
      isContextLost: lost,
      experienceMode: lost ? '2d' : '3d',
    }),
  toggleAudio: () =>
    set((state) => ({
      isAudioMuted: !state.isAudioMuted,
      isAudioInitialized: true,
    })),
  setInteracting: (interacting: boolean) => set({ isInteracting: interacting }),
  setScrolling: (scrolling: boolean) => set({ isScrolling: scrolling }),
  openModal: (id: string) => set({ activeModal: id, isInteracting: true }),
  closeModal: () => set({ activeModal: null, isInteracting: false }),
  setBootComplete: (complete: boolean) => set({ isBootComplete: complete }),
  setBootProgress: (progress: number) => set({ bootProgress: progress }),
}));
