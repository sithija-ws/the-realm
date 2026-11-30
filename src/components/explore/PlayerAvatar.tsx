// ==============================================================================
// THE REALM — Procedural Third-Person Avatar (Wayfarer Sentinel)
// Obsidian & Charcoal articulated rig with Forge Amber conduits and walk/idle cycles.
// Local forward axis: -Z.
// ==============================================================================

'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface AvatarMotionRef {
  x: number;
  y: number;
  z: number;
  yaw: number;
  speed: number;
}

interface PlayerAvatarProps {
  motionRef: React.MutableRefObject<AvatarMotionRef>;
  castShadow?: boolean;
  isReducedMotion?: boolean;
}

export function PlayerAvatar({
  motionRef,
  castShadow = true,
  isReducedMotion = false,
}: PlayerAvatarProps) {
  const rootRef = useRef<THREE.Group>(null);
  const torsoPivotRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);

  const stridePhaseRef = useRef(0);
  const idlePhaseRef = useRef(0);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const { x, y, z, yaw, speed } = motionRef.current;

    if (rootRef.current) {
      rootRef.current.position.set(x, y, z);
      rootRef.current.rotation.y = yaw;
    }

    const isMoving = speed > 0.1;
    const walkFactor = Math.min(speed / 4.4, 1.25);

    if (isMoving && !isReducedMotion) {
      stridePhaseRef.current += dt * (4.8 + speed * 1.35);
    } else {
      idlePhaseRef.current += dt * 1.9;
    }

    const targetLegAngle =
      isMoving && !isReducedMotion ? Math.sin(stridePhaseRef.current) * 0.58 * walkFactor : 0;
    const targetArmAngle =
      isMoving && !isReducedMotion ? -Math.sin(stridePhaseRef.current) * 0.44 * walkFactor : 0;
    const targetBob =
      isMoving && !isReducedMotion
        ? Math.abs(Math.sin(stridePhaseRef.current)) * 0.045 * Math.min(walkFactor, 1)
        : !isReducedMotion
        ? Math.sin(idlePhaseRef.current) * 0.012
        : 0;
    const targetLean = isMoving && !isReducedMotion ? -0.09 * Math.min(walkFactor, 1.2) : 0;

    // Smooth damping for natural stops and starts
    const dampLambda = isMoving ? 14 : 10;

    if (leftLegRef.current && rightLegRef.current) {
      leftLegRef.current.rotation.x = THREE.MathUtils.damp(
        leftLegRef.current.rotation.x,
        targetLegAngle,
        dampLambda,
        dt
      );
      rightLegRef.current.rotation.x = THREE.MathUtils.damp(
        rightLegRef.current.rotation.x,
        -targetLegAngle,
        dampLambda,
        dt
      );
    }

    if (leftArmRef.current && rightArmRef.current) {
      leftArmRef.current.rotation.x = THREE.MathUtils.damp(
        leftArmRef.current.rotation.x,
        targetArmAngle,
        dampLambda,
        dt
      );
      rightArmRef.current.rotation.x = THREE.MathUtils.damp(
        rightArmRef.current.rotation.x,
        -targetArmAngle,
        dampLambda,
        dt
      );
    }

    if (torsoPivotRef.current) {
      torsoPivotRef.current.position.y = THREE.MathUtils.damp(
        torsoPivotRef.current.position.y,
        0.92 + targetBob,
        12,
        dt
      );
      torsoPivotRef.current.rotation.x = THREE.MathUtils.damp(
        torsoPivotRef.current.rotation.x,
        targetLean,
        10,
        dt
      );
    }

    if (headRef.current) {
      // Counter-stabilize head slightly against torso lean
      headRef.current.rotation.x = THREE.MathUtils.damp(
        headRef.current.rotation.x,
        -targetLean * 0.5,
        10,
        dt
      );
    }
  });

  return (
    <group ref={rootRef} name="WayfarerAvatar">
      {/* Grounded contact shadow disc (always visible across all hardware tiers) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <circleGeometry args={[0.42, 24]} />
        <meshBasicMaterial color="#020203" transparent opacity={0.55} depthWrite={false} />
      </mesh>

      {/* Upper Body & Torso Assembly */}
      <group ref={torsoPivotRef} position={[0, 0.92, 0]}>
        {/* Torso Chassis */}
        <mesh position={[0, 0.28, 0]} castShadow={castShadow} receiveShadow>
          <boxGeometry args={[0.46, 0.54, 0.25]} />
          <meshStandardMaterial color="#272936" roughness={0.45} metalness={0.32} />
        </mesh>

        {/* Shoulder Mantle */}
        <mesh position={[0, 0.5, 0]} castShadow={castShadow}>
          <boxGeometry args={[0.56, 0.11, 0.29]} />
          <meshStandardMaterial color="#333647" roughness={0.38} metalness={0.38} />
        </mesh>

        {/* Dorsal Forge Amber Conduit Strip (+Z Back, primary orientation cue for player) */}
        <mesh position={[0, 0.3, 0.132]}>
          <boxGeometry args={[0.045, 0.36, 0.018]} />
          <meshStandardMaterial
            color="#ff5c00"
            emissive="#ff5c00"
            emissiveIntensity={1.6}
            roughness={0.2}
          />
        </mesh>

        {/* Subtle Chest Core Accent (-Z Front) */}
        <mesh position={[0, 0.36, -0.13]}>
          <boxGeometry args={[0.14, 0.035, 0.015]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={1.2}
            roughness={0.2}
          />
        </mesh>

        {/* Head / Helmet */}
        <group ref={headRef} position={[0, 0.69, 0]}>
          <mesh castShadow={castShadow}>
            <boxGeometry args={[0.26, 0.27, 0.27]} />
            <meshStandardMaterial color="#222430" roughness={0.36} metalness={0.35} />
          </mesh>
          {/* Directional Visor (-Z Forward) */}
          <mesh position={[0, 0.02, -0.138]}>
            <boxGeometry args={[0.2, 0.04, 0.014]} />
            <meshStandardMaterial
              color="#ff5c00"
              emissive="#ff5c00"
              emissiveIntensity={2.0}
              roughness={0.15}
            />
          </mesh>
        </group>

        {/* Left Arm */}
        <group ref={leftArmRef} position={[-0.34, 0.48, 0]}>
          <mesh position={[0, -0.22, 0]} castShadow={castShadow}>
            <boxGeometry args={[0.13, 0.48, 0.14]} />
            <meshStandardMaterial color="#2c2f3e" roughness={0.48} metalness={0.3} />
          </mesh>
          <mesh position={[0, -0.42, 0]}>
            <boxGeometry args={[0.11, 0.1, 0.12]} />
            <meshStandardMaterial color="#3c4052" roughness={0.42} metalness={0.35} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group ref={rightArmRef} position={[0.34, 0.48, 0]}>
          <mesh position={[0, -0.22, 0]} castShadow={castShadow}>
            <boxGeometry args={[0.13, 0.48, 0.14]} />
            <meshStandardMaterial color="#2c2f3e" roughness={0.48} metalness={0.3} />
          </mesh>
          <mesh position={[0, -0.42, 0]}>
            <boxGeometry args={[0.11, 0.1, 0.12]} />
            <meshStandardMaterial color="#3c4052" roughness={0.42} metalness={0.35} />
          </mesh>
        </group>
      </group>

      {/* Left Leg (Pivot at hip height y = 0.88) */}
      <group ref={leftLegRef} position={[-0.125, 0.88, 0]}>
        <mesh position={[0, -0.34, 0]} castShadow={castShadow}>
          <boxGeometry args={[0.16, 0.68, 0.17]} />
          <meshStandardMaterial color="#232531" roughness={0.52} metalness={0.28} />
        </mesh>
        {/* Boot */}
        <mesh position={[0, -0.78, -0.025]} castShadow={castShadow}>
          <boxGeometry args={[0.17, 0.18, 0.24]} />
          <meshStandardMaterial color="#343747" roughness={0.44} metalness={0.35} />
        </mesh>
      </group>

      {/* Right Leg (Pivot at hip height y = 0.88) */}
      <group ref={rightLegRef} position={[0.125, 0.88, 0]}>
        <mesh position={[0, -0.34, 0]} castShadow={castShadow}>
          <boxGeometry args={[0.16, 0.68, 0.17]} />
          <meshStandardMaterial color="#232531" roughness={0.52} metalness={0.28} />
        </mesh>
        {/* Boot */}
        <mesh position={[0, -0.78, -0.025]} castShadow={castShadow}>
          <boxGeometry args={[0.17, 0.18, 0.24]} />
          <meshStandardMaterial color="#343747" roughness={0.44} metalness={0.35} />
        </mesh>
      </group>
    </group>
  );
}
