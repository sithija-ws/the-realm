// ==============================================================================
// THE REALM — Canvas Animation Scheduling Policy
// Governs demand rendering, ambient animation scheduling, reduced motion,
// and visibility-based throttling.
// ==============================================================================

export interface AnimationPolicyOptions {
  /** Whether the user has requested reduced motion */
  isReducedMotion: boolean;
  /** Whether the browser tab or document is hidden */
  isHidden?: boolean;
  /** Whether components in the scene have active animations (e.g. particles, breathing) */
  hasActiveAnimations?: boolean;
}

export interface FrameloopPolicyOptions {
  /** Whether the page is currently visible */
  isPageVisible: boolean;
  /** Whether reduced motion is active */
  isReducedMotion: boolean;
  /** Desired default frameloop ('demand' by default) */
  defaultFrameloop?: 'always' | 'demand' | 'never';
}

/**
 * Determines whether an ambient animation should schedule a subsequent frame.
 *
 * Rules:
 * 1. If tab is hidden (document.hidden), NEVER schedule next frame.
 * 2. If reduced motion is requested, NEVER schedule next frame (static presentation).
 * 3. If there are no active animations (idle scene), NEVER schedule next frame.
 * 4. Only schedule when visible, normal-motion, and actively animating.
 */
export function shouldScheduleAmbientFrame(options: AnimationPolicyOptions): boolean {
  if (options.isHidden) {
    return false;
  }
  if (options.isReducedMotion) {
    return false;
  }
  if (options.hasActiveAnimations === false) {
    return false;
  }
  return true;
}

/**
 * Schedules the next frame for an ambient animation if permitted by policy.
 * Returns true if a frame was scheduled, false otherwise.
 *
 * Under R3F frameloop="demand", calling invalidate() causes R3F to render the
 * next frame. When policy dictates that animation should stop (e.g. reduced motion,
 * tab hidden, or idle), invalidate() is not called and the rendering loop halts (0 FPS).
 */
export function scheduleAmbientFrame(
  invalidate: () => void,
  options: AnimationPolicyOptions
): boolean {
  const isHidden =
    options.isHidden ?? (typeof document !== 'undefined' ? document.hidden : false);

  const shouldSchedule = shouldScheduleAmbientFrame({
    ...options,
    isHidden,
  });

  if (shouldSchedule) {
    try {
      invalidate();
      return true;
    } catch {
      // Invalidation target unmounted or unavailable
      return false;
    }
  }

  return false;
}

/**
 * Resolves the effective R3F frameloop mode based on visibility and motion preferences.
 * - When hidden: 'never' to completely disconnect RAF loops.
 * - When reduced motion: 'demand' to render static frame and halt.
 * - Default: 'demand' for energy-efficient on-demand rendering.
 */
export function resolveEffectiveFrameloop({
  isPageVisible,
  isReducedMotion,
  defaultFrameloop = 'demand',
}: FrameloopPolicyOptions): 'always' | 'demand' | 'never' {
  if (!isPageVisible) return 'never';
  if (isReducedMotion) return 'demand';
  return defaultFrameloop;
}
