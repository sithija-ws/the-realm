// ==============================================================================
// THE REALM — Device Capability Profiler & Tiering Engine
// ==============================================================================

import { detectWebGLCapability, type WebGLCapability } from './webglDetect';
import type { PerformanceTier, ExperienceMode } from '@/types/store';

export type UserModePreference = 'auto' | '3d' | '2d';

export interface DeviceProfile {
  tier: PerformanceTier;
  effectiveMode: ExperienceMode;
  selectedMode: UserModePreference;
  isWebGLSupported: boolean;
  isWebGL2: boolean;
  isReducedMotion: boolean;
  isSoftwareRenderer: boolean;
  hardwareConcurrency: number;
  deviceMemoryGb?: number;
  maxTextureSize: number;
  devicePixelRatio: number;
  isMobile: boolean;
  reason: string;
}

const PREFERENCE_STORAGE_KEY = 'the_realm_render_mode_pref';

/**
 * Default fallback profile used during SSR and before client hydration.
 * Matches Tier 2 Balanced with Auto mode to prevent layout shifts.
 */
export const DEFAULT_SSR_PROFILE: DeviceProfile = {
  tier: 'tier-2',
  effectiveMode: '3d',
  selectedMode: 'auto',
  isWebGLSupported: true,
  isWebGL2: true,
  isReducedMotion: false,
  isSoftwareRenderer: false,
  hardwareConcurrency: 4,
  deviceMemoryGb: 4,
  maxTextureSize: 4096,
  devicePixelRatio: 1,
  isMobile: false,
  reason: 'Initial server-rendered default',
};

/**
 * Safely retrieves stored mode preference from localStorage with try/catch
 * to handle private browsing restrictions.
 */
export function getStoredModePreference(): UserModePreference {
  if (typeof window === 'undefined') return 'auto';
  try {
    const stored = localStorage.getItem(PREFERENCE_STORAGE_KEY);
    if (stored === '3d' || stored === '2d' || stored === 'auto') {
      return stored;
    }
  } catch {
    // localStorage inaccessible (e.g. sandbox or strict privacy)
  }
  return 'auto';
}

/**
 * Safely persists user mode preference into localStorage.
 */
export function setStoredModePreference(pref: UserModePreference): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PREFERENCE_STORAGE_KEY, pref);
  } catch {
    // Silently continue if storage is restricted
  }
}

/**
 * Evaluates browser and device capabilities to determine the optimal
 * rendering tier (Tier 0 to Tier 3) and effective experience mode (3D vs 2D).
 */
export function profileDeviceCapabilities(
  manualPreference?: UserModePreference,
  forceRecheck: boolean = false
): DeviceProfile {
  // 1. SSR Guard
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return DEFAULT_SSR_PROFILE;
  }

  // 2. Read user preference (explicitly passed or from storage)
  const selectedMode = manualPreference ?? getStoredModePreference();

  // 3. Probe WebGL
  const webgl: WebGLCapability = detectWebGLCapability(forceRecheck);

  // 4. Probe Reduced Motion
  let isReducedMotion = false;
  try {
    isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    isReducedMotion = false;
  }

  // 5. Probe System & Hardware Hints safely
  const hardwareConcurrency = navigator.hardwareConcurrency || 4;
  const deviceMemoryGb = (navigator as unknown as { deviceMemory?: number }).deviceMemory;
  const dpr = window.devicePixelRatio || 1;
  const isMobile =
    window.innerWidth < 768 ||
    (typeof navigator.maxTouchPoints === 'number' && navigator.maxTouchPoints > 1);

  // 6. Evaluate Constraints & Determine Effective Mode
  let effectiveMode: ExperienceMode = '3d';
  let tier: PerformanceTier = 'tier-2';
  let reason = '';

  // Constraint Check A: Explicit 2D Mode Selected
  if (selectedMode === '2d') {
    effectiveMode = '2d';
    tier = 'tier-0';
    reason = 'User explicitly chose 2D mode';
    return {
      tier,
      effectiveMode,
      selectedMode,
      isWebGLSupported: webgl.isSupported,
      isWebGL2: webgl.isWebGL2,
      isReducedMotion,
      isSoftwareRenderer: webgl.isSoftwareRenderer,
      hardwareConcurrency,
      deviceMemoryGb,
      maxTextureSize: webgl.maxTextureSize,
      devicePixelRatio: dpr,
      isMobile,
      reason,
    };
  }

  // Constraint Check B: Missing WebGL or Software Emulation
  if (!webgl.isSupported) {
    effectiveMode = '2d';
    tier = 'tier-0';
    reason = 'WebGL is not supported by device/browser';
    return {
      tier,
      effectiveMode,
      selectedMode,
      isWebGLSupported: false,
      isWebGL2: false,
      isReducedMotion,
      isSoftwareRenderer: false,
      hardwareConcurrency,
      deviceMemoryGb,
      maxTextureSize: 0,
      devicePixelRatio: dpr,
      isMobile,
      reason,
    };
  }

  if (webgl.isSoftwareRenderer) {
    effectiveMode = '2d';
    tier = 'tier-0';
    reason = 'Software-emulated GPU detected (CPU rasterization fallback)';
    return {
      tier,
      effectiveMode,
      selectedMode,
      isWebGLSupported: true,
      isWebGL2: webgl.isWebGL2,
      isReducedMotion,
      isSoftwareRenderer: true,
      hardwareConcurrency,
      deviceMemoryGb,
      maxTextureSize: webgl.maxTextureSize,
      devicePixelRatio: dpr,
      isMobile,
      reason,
    };
  }

  // Constraint Check C: Reduced Motion Preference
  if (isReducedMotion && selectedMode !== '3d') {
    effectiveMode = '2d';
    tier = 'tier-0';
    reason = 'prefers-reduced-motion detected (Tier 0 Semantic 2D)';
    return {
      tier,
      effectiveMode,
      selectedMode,
      isWebGLSupported: true,
      isWebGL2: webgl.isWebGL2,
      isReducedMotion: true,
      isSoftwareRenderer: false,
      hardwareConcurrency,
      deviceMemoryGb,
      maxTextureSize: webgl.maxTextureSize,
      devicePixelRatio: dpr,
      isMobile,
      reason,
    };
  }

  // 7. Multi-Metric Scoring for 3D Performance Tiers
  effectiveMode = '3d';
  let hardwareScore = 0;

  // CPU Concurrency Scoring
  if (hardwareConcurrency >= 8) hardwareScore += 2;
  else if (hardwareConcurrency >= 4) hardwareScore += 1;

  // Device Memory Scoring (if supported by browser)
  if (deviceMemoryGb !== undefined) {
    if (deviceMemoryGb >= 8) hardwareScore += 2;
    else if (deviceMemoryGb >= 4) hardwareScore += 1;
    else if (deviceMemoryGb <= 2) hardwareScore -= 1;
  }

  // GPU Texture Capability Scoring
  if (webgl.maxTextureSize >= 8192) hardwareScore += 2;
  else if (webgl.maxTextureSize >= 4096) hardwareScore += 1;
  else hardwareScore -= 1;

  // WebGL 2.0 Feature Scoring
  if (webgl.isWebGL2) hardwareScore += 1;

  // Desktop vs Mobile Bonus
  if (!isMobile) hardwareScore += 1;

  // Assign Tier based on aggregate score
  if (hardwareScore >= 6) {
    tier = 'tier-3';
    reason = `Tier 3 High-Performance (Score: ${hardwareScore}, ${hardwareConcurrency} cores, GPU texture: ${webgl.maxTextureSize}px)`;
  } else if (hardwareScore >= 3) {
    tier = 'tier-2';
    reason = `Tier 2 Balanced (Score: ${hardwareScore}, ${hardwareConcurrency} cores, mobile: ${isMobile})`;
  } else {
    tier = 'tier-1';
    reason = `Tier 1 Budget Device (Score: ${hardwareScore}, low resources or constrained texture size)`;
  }

  return {
    tier,
    effectiveMode,
    selectedMode,
    isWebGLSupported: true,
    isWebGL2: webgl.isWebGL2,
    isReducedMotion,
    isSoftwareRenderer: false,
    hardwareConcurrency,
    deviceMemoryGb,
    maxTextureSize: webgl.maxTextureSize,
    devicePixelRatio: dpr,
    isMobile,
    reason,
  };
}
