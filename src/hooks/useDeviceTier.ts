// ==============================================================================
// THE REALM — useDeviceTier Hook
// ==============================================================================

'use client';

import { useEffect, useState, useCallback } from 'react';
import { usePortfolioStore } from '@/stores/portfolioStore';
import {
  profileDeviceCapabilities,
  setStoredModePreference,
  DEFAULT_SSR_PROFILE,
  type DeviceProfile,
  type UserModePreference,
} from '@/lib/device/profiler';

export function useDeviceTier() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [profile, setProfile] = useState<DeviceProfile>(DEFAULT_SSR_PROFILE);

  const setPerformanceTier = usePortfolioStore((s) => s.setPerformanceTier);
  const setEffectiveTier = usePortfolioStore((s) => s.setEffectiveTier);
  const setExperienceMode = usePortfolioStore((s) => s.setExperienceMode);
  const setUserModePreference = usePortfolioStore((s) => s.setUserModePreference);
  const setReducedMotion = usePortfolioStore((s) => s.setReducedMotion);
  const setWebGLSupported = usePortfolioStore((s) => s.setWebGLSupported);

  const applyProfile = useCallback(
    (newProfile: DeviceProfile) => {
      setProfile(newProfile);
      setPerformanceTier(newProfile.tier);
      setEffectiveTier(newProfile.effectiveTier);
      setExperienceMode(newProfile.effectiveMode);
      setUserModePreference(newProfile.selectedMode);
      setReducedMotion(newProfile.isReducedMotion);
      setWebGLSupported(newProfile.isWebGLSupported);
    },
    [
      setPerformanceTier,
      setEffectiveTier,
      setExperienceMode,
      setUserModePreference,
      setReducedMotion,
      setWebGLSupported,
    ]
  );

  // Initial Profiling on Mount
  useEffect(() => {
    const detected = profileDeviceCapabilities();
    applyProfile(detected);
    setIsInitialized(true);

    // Dynamic OS Reduced Motion change listener
    let mediaQuery: MediaQueryList | null = null;
    const handleMotionChange = () => {
      const updated = profileDeviceCapabilities(undefined, true);
      applyProfile(updated);
    };

    try {
      mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', handleMotionChange);
      } else {
        // Legacy Safari support
        mediaQuery.addListener(handleMotionChange);
      }
    } catch {
      // matchMedia unsupported
    }

    return () => {
      if (mediaQuery) {
        if (mediaQuery.removeEventListener) {
          mediaQuery.removeEventListener('change', handleMotionChange);
        } else {
          mediaQuery.removeListener(handleMotionChange);
        }
      }
    };
  }, [applyProfile]);

  // Mode Preference Switcher
  const setModePreference = useCallback(
    (pref: UserModePreference) => {
      setStoredModePreference(pref);
      const updated = profileDeviceCapabilities(pref);
      applyProfile(updated);
    },
    [applyProfile]
  );

  // Quick 3D / 2D Toggle
  const toggleMode = useCallback(() => {
    const nextPref: UserModePreference = profile.effectiveMode === '3d' ? '2d' : '3d';
    setModePreference(nextPref);
  }, [profile.effectiveMode, setModePreference]);

  return {
    profile,
    isInitialized,
    setModePreference,
    toggleMode,
  };
}
