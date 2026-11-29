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
  effectiveTier: 'tier-2',
  detectedFps: 60,
  experienceMode: '3d',
  userModePreference: 'auto',
  profilerReason: 'Initial SSR state',
  isReducedMotion: false,
  isWebGLSupported: true,
  isContextLost: false,
  isContextRestorable: false,
  canvasKey: 1,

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
  setPerformanceTier: (tier: PerformanceTier) =>
    set((state) => ({
      performanceTier: tier,
      effectiveTier: state.experienceMode === '2d' ? 'tier-0' : tier,
    })),
  setEffectiveTier: (tier: PerformanceTier) => set({ effectiveTier: tier }),
  setExperienceMode: (mode: ExperienceMode) =>
    set((state) => ({
      experienceMode: mode,
      effectiveTier: mode === '2d' ? 'tier-0' : state.performanceTier,
    })),
  setUserModePreference: (pref: UserModePreference) => set({ userModePreference: pref }),
  toggleExperienceMode: () =>
    set((state) => {
      const nextMode = state.experienceMode === '3d' ? '2d' : '3d';
      return {
        experienceMode: nextMode,
        userModePreference: nextMode,
        effectiveTier: nextMode === '2d' ? 'tier-0' : state.performanceTier,
      };
    }),
  setReducedMotion: (reduced: boolean) =>
    set({
      isReducedMotion: reduced,
    }),
  setWebGLSupported: (supported: boolean) =>
    set((state) => ({
      isWebGLSupported: supported,
      experienceMode: supported ? state.experienceMode : '2d',
      effectiveTier: supported ? (state.experienceMode === '2d' ? 'tier-0' : state.performanceTier) : 'tier-0',
    })),
  setContextLost: (lost: boolean, restorable = false) =>
    set((state) => ({
      isContextLost: lost,
      isContextRestorable: restorable,
      experienceMode: lost ? '2d' : '3d',
      effectiveTier: lost ? 'tier-0' : state.performanceTier,
    })),
  retry3DExperience: () =>
    set((state) => ({
      isContextLost: false,
      isContextRestorable: false,
      canvasKey: state.canvasKey + 1,
      experienceMode: '3d',
      userModePreference: '3d',
      effectiveTier: state.performanceTier,
    })),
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
