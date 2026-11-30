// ==============================================================================
// THE REALM — World-Aware Third-Person Controller & Damped Follow Camera
// Handles multi-environment collisions, safe portal arrival spawns, and proximity.
// ==============================================================================

'use client';

import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { computeMovementAxes, exploreInput } from '@/lib/explore/inputState';
import {
  findNearestInteractable,
  type ProximityMatch,
} from '@/lib/explore/interactionSystem';
import {
  CAMERA_DISTANCE,
  computeFollowCameraTarget,
  stepLocomotion,
  type LocomotionState,
} from '@/lib/explore/locomotionMath';
import type { SpawnPoint, WorldDefinition } from '@/lib/explore/worldTypes';
import { PlayerAvatar, type AvatarMotionRef } from './PlayerAvatar';

interface ThirdPersonControllerProps {
  world: WorldDefinition;
  spawnPoint: SpawnPoint;
  transitionRevision: number;
  isTransitioning?: boolean;
  isInputLocked?: boolean;
  castShadow?: boolean;
  isReducedMotion?: boolean;
  isMobile?: boolean;
  onFirstMove?: () => void;
  onProximityChange?: (match: ProximityMatch | null) => void;
  onTelemetryUpdate?: (x: number, z: number, yaw: number, speed: number) => void;
}

export function ThirdPersonController({
  world,
  spawnPoint,
  transitionRevision,
  isTransitioning = false,
  isInputLocked = false,
  castShadow = true,
  isReducedMotion = false,
  isMobile = false,
  onFirstMove,
  onProximityChange,
  onTelemetryUpdate,
}: ThirdPersonControllerProps) {
  const { camera } = useThree();
  const cameraDist = isMobile ? 4.8 : CAMERA_DISTANCE;

  const locomotionRef = useRef<LocomotionState>({
    x: spawnPoint.x,
    y: spawnPoint.y,
    z: spawnPoint.z,
    vx: 0,
    vz: 0,
    yaw: spawnPoint.yaw,
    speed: 0,
    camYaw: spawnPoint.yaw,
    camPitch: 0.34,
  });

  const avatarMotionRef = useRef<AvatarMotionRef>({
    x: spawnPoint.x,
    y: spawnPoint.y,
    z: spawnPoint.z,
    yaw: spawnPoint.yaw,
    speed: 0,
  });

  const lookTargetRef = useRef(new THREE.Vector3(spawnPoint.x, 1.48, spawnPoint.z));
  const hasNotifiedMoveRef = useRef(false);
  const lastTelemetryTimeRef = useRef(0);
  const activeInteractableIdRef = useRef<string | null>(null);

  // Reset character & camera cleanly whenever world/spawn changes via portal transition
  useEffect(() => {
    const loco = locomotionRef.current;
    loco.x = spawnPoint.x;
    loco.y = spawnPoint.y;
    loco.z = spawnPoint.z;
    loco.vx = 0;
    loco.vz = 0;
    loco.yaw = spawnPoint.yaw;
    loco.speed = 0;
    loco.camYaw = spawnPoint.yaw;
    loco.camPitch = 0.34;

    avatarMotionRef.current.x = spawnPoint.x;
    avatarMotionRef.current.y = spawnPoint.y;
    avatarMotionRef.current.z = spawnPoint.z;
    avatarMotionRef.current.yaw = spawnPoint.yaw;
    avatarMotionRef.current.speed = 0;

    const initialCam = computeFollowCameraTarget(
      loco,
      cameraDist,
      world.colliders,
      world.bounds
    );
    camera.position.set(initialCam.cameraPos.x, initialCam.cameraPos.y, initialCam.cameraPos.z);
    lookTargetRef.current.set(initialCam.pivot.x, initialCam.pivot.y, initialCam.pivot.z);
    camera.lookAt(lookTargetRef.current);

    activeInteractableIdRef.current = null;
    onProximityChange?.(null);
    onTelemetryUpdate?.(loco.x, loco.z, loco.yaw, 0);
  }, [world, spawnPoint, transitionRevision, camera, cameraDist, onProximityChange, onTelemetryUpdate]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const loco = locomotionRef.current;
    const locked = isTransitioning || isInputLocked;

    if (!locked) {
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

      stepLocomotion(
        loco,
        {
          moveX: axes.moveX,
          moveZ: axes.moveZ,
          isSprinting: axes.isSprinting,
          lookDeltaX,
          lookDeltaY,
        },
        dt,
        world.colliders,
        world.bounds
      );
    } else {
      // Zero transient deltas while transitioning
      exploreInput.lookDeltaX = 0;
      exploreInput.lookDeltaY = 0;
      loco.vx = 0;
      loco.vz = 0;
      loco.speed = 0;
    }

    // Sync avatar motion buffer
    avatarMotionRef.current.x = loco.x;
    avatarMotionRef.current.y = loco.y;
    avatarMotionRef.current.z = loco.z;
    avatarMotionRef.current.yaw = loco.yaw;
    avatarMotionRef.current.speed = loco.speed;

    // Evaluate proximity interactables & notify UI only on ID transitions
    if (!locked) {
      const match = findNearestInteractable(loco.x, loco.z, world.interactables);
      const nextId = match?.interactable.id ?? null;
      if (nextId !== activeInteractableIdRef.current) {
        activeInteractableIdRef.current = nextId;
        onProximityChange?.(match);
      }
    }

    // Compute collision-free third-person follow camera position against active world
    const { pivot, cameraPos } = computeFollowCameraTarget(
      loco,
      cameraDist,
      world.colliders,
      world.bounds
    );

    const pivotVec = lookTargetRef.current;
    const followLambda = isReducedMotion ? 30 : 12;

    pivotVec.x = THREE.MathUtils.damp(pivotVec.x, pivot.x, followLambda, dt);
    pivotVec.y = THREE.MathUtils.damp(pivotVec.y, pivot.y, followLambda, dt);
    pivotVec.z = THREE.MathUtils.damp(pivotVec.z, pivot.z, followLambda, dt);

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
