// ==============================================================================
// THE REALM — Zero-Render Exploration Input State
// Mutable input buffer read at 60Hz+ inside R3F useFrame without React re-renders.
// ==============================================================================

export interface ExploreInputBuffer {
  // Keyboard digital states
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  sprint: boolean;

  // Virtual touch analog stick [-1, 1]
  touchMoveX: number;
  touchMoveY: number; // +1 = forward, -1 = backward

  // Pending camera look deltas (consumed and zeroed each frame)
  lookDeltaX: number;
  lookDeltaY: number;

  // Whether the user has provided any movement input yet
  hasMoved: boolean;
}

export const exploreInput: ExploreInputBuffer = {
  forward: false,
  backward: false,
  left: false,
  right: false,
  sprint: false,
  touchMoveX: 0,
  touchMoveY: 0,
  lookDeltaX: 0,
  lookDeltaY: 0,
  hasMoved: false,
};

export function resetExploreInput(): void {
  exploreInput.forward = false;
  exploreInput.backward = false;
  exploreInput.left = false;
  exploreInput.right = false;
  exploreInput.sprint = false;
  exploreInput.touchMoveX = 0;
  exploreInput.touchMoveY = 0;
  exploreInput.lookDeltaX = 0;
  exploreInput.lookDeltaY = 0;
}

/**
 * Computes normalized movement axes in camera-local XZ space.
 * Returns { moveX, moveZ } where +moveZ is forward along camera heading and +moveX is right.
 */
export function computeMovementAxes(input: ExploreInputBuffer): {
  moveX: number;
  moveZ: number;
  isSprinting: boolean;
} {
  let rawX = (input.right ? 1 : 0) - (input.left ? 1 : 0) + input.touchMoveX;
  let rawZ = (input.forward ? 1 : 0) - (input.backward ? 1 : 0) + input.touchMoveY;

  const mag = Math.sqrt(rawX * rawX + rawZ * rawZ);
  if (mag > 1) {
    rawX /= mag;
    rawZ /= mag;
  }

  return {
    moveX: rawX,
    moveZ: rawZ,
    isSprinting: input.sprint && mag > 0.1,
  };
}
