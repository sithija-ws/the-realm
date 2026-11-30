// ==============================================================================
// THE REALM — Third-Person Character Controller & Damped Follow Camera
// Executes kinematic locomotion, wall-sliding collision, and occlusion-safe camera.
// ==============================================================================

'use client';

import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { PLAYER_SPAWN } from '@/lib/explore/arenaLayout';
import { computeMovementAxes, exploreInput } from '@/lib/explore/inputState';
import {
  CAMERA_DISTANCE,
  computeFollowCameraTarget,
  stepLocomotion,
  type LocomotionState,
} from '@/lib/explore/locomotionMath';
import { PlayerAvatar, type AvatarMotionRef } from './PlayerAvatar';

interface ThirdPersonControllerProps {
  castShadow?: boolean;
  isReducedMotion?: boolean;
  isMobile?: boolean;
  onFirstMove?: () => void;
  onTelemetryUpdate?: (x: number, z: number, yaw: number, speed: number) => void;
}

export function ThirdPersonController({
  castShadow = true,
  isReducedMotion = false,
  isMobile = false,
  onFirstMove,
  onTelemetryUpdate,
}: ThirdPersonControllerProps) {
  const { camera } = useThree();
  const cameraDist = isMobile ? 4.8 : CAMERA_DISTANCE;

  const locomotionRef = useRef<LocomotionState>({
    x: PLAYER_SPAWN.x,
    y: PLAYER_SPAWN.y,
    z: PLAYER_SPAWN.z,
    vx: 0,
    vz: 0,
    yaw: PLAYER_SPAWN.yaw,
    speed: 0,
    camYaw: PLAYER_SPAWN.yaw,
    camPitch: 0.34,
  });

  const avatarMotionRef = useRef<AvatarMotionRef>({
    x: PLAYER_SPAWN.x,
    y: PLAYER_SPAWN.y,
    z: PLAYER_SPAWN.z,
    yaw: PLAYER_SPAWN.yaw,
    speed: 0,
  });

  const lookTargetRef = useRef(new THREE.Vector3(PLAYER_SPAWN.x, 1.48, PLAYER_SPAWN.z));
  const hasNotifiedMoveRef = useRef(false);
  const lastTelemetryTimeRef = useRef(0);

  // Set exact initial camera transform on mount so spawn framing is instantaneous
  useEffect(() => {
    const initial = computeFollowCameraTarget(locomotionRef.current, cameraDist);
    camera.position.set(initial.cameraPos.x, initial.cameraPos.y, initial.cameraPos.z);
    lookTargetRef.current.set(initial.pivot.x, initial.pivot.y, initial.pivot.z);
    camera.lookAt(lookTargetRef.current);
  }, [camera, cameraDist]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const axes = computeMovementAxes(exploreInput);

    // Consume pending mouse/touch camera look deltas
    const lookDeltaX = exploreInput.lookDeltaX;
    const lookDeltaY = exploreInput.lookDeltaY;
    exploreInput.lookDeltaX = 0;
    exploreInput.lookDeltaY = 0;

    if (
      !hasNotifiedMoveRef.current &&
      (Math.abs(axes.moveX) > 0.05 || Math.abs(axes.moveZ) > 0.05)
    ) {
      hasNotifiedMoveRef.current = true;
      exploreInput.hasMoved = true;
      onFirstMove?.();
    }

    const loco = locomotionRef.current;
    stepLocomotion(
      loco,
      {
        moveX: axes.moveX,
        moveZ: axes.moveZ,
        isSprinting: axes.isSprinting,
        lookDeltaX,
        lookDeltaY,
      },
      dt
    );

    // Sync avatar motion buffer
    avatarMotionRef.current.x = loco.x;
    avatarMotionRef.current.y = loco.y;
    avatarMotionRef.current.z = loco.z;
    avatarMotionRef.current.yaw = loco.yaw;
    avatarMotionRef.current.speed = loco.speed;

    // Compute collision-free third-person follow camera position
    const { pivot, cameraPos } = computeFollowCameraTarget(loco, cameraDist);

    const pivotVec = lookTargetRef.current;
    const followLambda = isReducedMotion ? 30 : 12;

    pivotVec.x = THREE.MathUtils.damp(pivotVec.x, pivot.x, followLambda, dt);
    pivotVec.y = THREE.MathUtils.damp(pivotVec.y, pivot.y, followLambda, dt);
    pivotVec.z = THREE.MathUtils.damp(pivotVec.z, pivot.z, followLambda, dt);

    // Pull camera inward quickly if occluded so it never penetrates walls
    const currentDistSq =
      (camera.position.x - pivotVec.x) ** 2 +
      (camera.position.y - pivotVec.y) ** 2 +
      (camera.position.z - pivotVec.z) ** 2;
    const targetDistSq =
      (cameraPos.x - pivot.x) ** 2 +
      (cameraPos.y - pivot.y) ** 2 +
      (cameraPos.z - pivot.z) ** 2;

    const camLambda = targetDistSq < currentDistSq ? 24 : isReducedMotion ? 30 : 11;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, cameraPos.x, camLambda, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, cameraPos.y, camLambda, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, cameraPos.z, camLambda, dt);

    camera.lookAt(pivotVec);

    // Throttled imperative telemetry readout (10Hz, zero React re-renders)
    if (onTelemetryUpdate && state.clock.elapsedTime - lastTelemetryTimeRef.current > 0.1) {
      lastTelemetryTimeRef.current = state.clock.elapsedTime;
      onTelemetryUpdate(loco.x, loco.z, loco.yaw, loco.speed);
    }
  });

  return (
    <PlayerAvatar
      motionRef={avatarMotionRef}
      castShadow={castShadow}
      isReducedMotion={isReducedMotion}
    />
  );
}
