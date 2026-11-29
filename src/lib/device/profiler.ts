// ==============================================================================
// THE REALM — Device Capability Profiler & Tiering Engine
// ==============================================================================

import { detectWebGLCapability, type WebGLCapability } from './webglDetect';
import type { PerformanceTier, ExperienceMode } from '@/types/store';

export type UserModePreference = 'auto' | '3d' | '2d';

export interface DeviceProfile {
  tier: PerformanceTier;            // Hardware capability tier (tier-1, tier-2, tier-3, or tier-0 if WebGL unsupported)
  effectiveTier: PerformanceTier;   // Effective rendering tier (tier-0 when 2D mode is active, matches tier in 3D)
  effectiveMode: ExperienceMode;    // '3d' or '2d'
  selectedMode: UserModePreference; // 'auto', '3d', or '2d'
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
  effectiveTier: 'tier-2',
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
 * Evaluates browser and device capabilities to determine:
 * 1. Hardware capability tier (Tier 0 to Tier 3) reflecting machine capacity.
 * 2. Effective experience mode (3D vs 2D) based on user preference and WebGL availability.
 * 3. Effective visual tier (Tier 0 in 2D mode, hardware tier in 3D mode).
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

  // 6. Evaluate Hardware Capability Tier independently
  let hardwareTier: PerformanceTier = 'tier-2';
  let hardwareReason = '';

  if (!webgl.isSupported) {
    hardwareTier = 'tier-0';
    hardwareReason = 'WebGL is not supported by device/browser';
  } else if (webgl.isSoftwareRenderer) {
    hardwareTier = 'tier-0';
    hardwareReason = 'Software-emulated GPU detected (CPU rasterization fallback)';
  } else {
    // Multi-metric scoring based strictly on hardware capabilities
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

    // Assign Hardware Tier
    if (hardwareScore >= 6) {
      hardwareTier = 'tier-3';
      hardwareReason = `Tier 3 High-Performance (Score: ${hardwareScore}, ${hardwareConcurrency} cores, GPU texture: ${webgl.maxTextureSize}px)`;
    } else if (hardwareScore >= 3) {
      hardwareTier = 'tier-2';
      hardwareReason = `Tier 2 Balanced (Score: ${hardwareScore}, ${hardwareConcurrency} cores, mobile: ${isMobile})`;
    } else {
      hardwareTier = 'tier-1';
      hardwareReason = `Tier 1 Budget Device (Score: ${hardwareScore}, low resources or constrained texture size)`;
    }
  }

  // 7. Determine Effective Experience Mode and Effective Rendering Tier
  let effectiveMode: ExperienceMode = '3d';
  let effectiveTier: PerformanceTier = hardwareTier;
  let reason = hardwareReason;

  if (selectedMode === '2d') {
    effectiveMode = '2d';
    effectiveTier = 'tier-0';
    reason = `User explicitly chose 2D mode (Hardware capability: ${hardwareTier.toUpperCase()})`;
  } else if (hardwareTier === 'tier-0') {
    effectiveMode = '2d';
    effectiveTier = 'tier-0';
    reason = hardwareReason;
  } else {
    effectiveMode = '3d';
    effectiveTier = hardwareTier;
    if (isReducedMotion) {
      reason = `${hardwareReason} [Accessible Static 3D Composition]`;
    }
  }

  return {
    tier: hardwareTier,
    effectiveTier,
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
