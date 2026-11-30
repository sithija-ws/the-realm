// ==============================================================================
// THE REALM — Mobile Touch Virtual Thumbstick & Look Surface
// Supports simultaneous left-thumb locomotion and right-side camera drag-to-look.
// ==============================================================================

'use client';

import React, { useRef } from 'react';
import { exploreInput } from '@/lib/explore/inputState';

interface TouchControlsProps {
  onFirstMove?: () => void;
}

const STICK_RADIUS = 44;

export function TouchControls({ onFirstMove }: TouchControlsProps) {
  const stickBaseRef = useRef<HTMLDivElement>(null);
  const puckRef = useRef<HTMLDivElement>(null);
  const movePointerIdRef = useRef<number | null>(null);
  const lookPointerIdRef = useRef<number | null>(null);
  const lastLookPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const hasNotifiedRef = useRef(false);

  const updateStick = (clientX: number, clientY: number) => {
    const base = stickBaseRef.current;
    if (!base) return;
    const rect = base.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    let dx = clientX - centerX;
    let dy = clientY - centerY;
    const dist = Math.hypot(dx, dy);

    if (dist > STICK_RADIUS) {
      dx = (dx / dist) * STICK_RADIUS;
      dy = (dy / dist) * STICK_RADIUS;
    }

    if (puckRef.current) {
      puckRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    }

    // Screen +Y is down, so moving thumb UP (negative dy) means forward (+touchMoveY)
    exploreInput.touchMoveX = dx / STICK_RADIUS;
    exploreInput.touchMoveY = -dy / STICK_RADIUS;

    if (!hasNotifiedRef.current && dist > 6) {
      hasNotifiedRef.current = true;
      exploreInput.hasMoved = true;
      onFirstMove?.();
    }
  };

  const resetStick = () => {
    movePointerIdRef.current = null;
    exploreInput.touchMoveX = 0;
    exploreInput.touchMoveY = 0;
    if (puckRef.current) {
      puckRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  return (
    <>
      {/* Left Thumb Virtual Analog Stick (Bottom-Left) */}
      <div
        ref={stickBaseRef}
        role="group"
        aria-label="Virtual movement thumbstick"
        onPointerDown={(e) => {
          e.stopPropagation();
          movePointerIdRef.current = e.pointerId;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateStick(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (movePointerIdRef.current !== e.pointerId) return;
          updateStick(e.clientX, e.clientY);
        }}
        onPointerUp={(e) => {
          if (movePointerIdRef.current !== e.pointerId) return;
          resetStick();
        }}
        onPointerCancel={(e) => {
          if (movePointerIdRef.current !== e.pointerId) return;
          resetStick();
        }}
        className="fixed bottom-6 left-6 z-30 w-28 h-28 rounded-full border border-[#ff5c00]/40 bg-[#070709]/65 backdrop-blur-sm flex items-center justify-center touch-none select-none shadow-[0_0_20px_rgba(0,0,0,0.6)]"
      >
        {/* Crosshair lines */}
        <div className="absolute w-16 h-[1px] bg-[#26262e]" />
        <div className="absolute h-16 w-[1px] bg-[#26262e]" />

        {/* Thumb Puck */}
        <div
          ref={puckRef}
          className="w-11 h-11 rounded-full bg-[#181820] border-2 border-[#ff5c00] shadow-[0_0_12px_rgba(255,92,0,0.35)] pointer-events-none transition-transform duration-75"
        />
      </div>

      {/* Right-Side Touch Drag-to-Look Zone */}
      <div
        aria-label="Touch camera look pad"
        onPointerDown={(e) => {
          lookPointerIdRef.current = e.pointerId;
          lastLookPosRef.current = { x: e.clientX, y: e.clientY };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (lookPointerIdRef.current !== e.pointerId) return;
          const dx = e.clientX - lastLookPosRef.current.x;
          const dy = e.clientY - lastLookPosRef.current.y;
          lastLookPosRef.current = { x: e.clientX, y: e.clientY };

          exploreInput.lookDeltaX += dx * 0.0065;
          exploreInput.lookDeltaY += dy * 0.005;
        }}
        onPointerUp={(e) => {
          if (lookPointerIdRef.current === e.pointerId) {
            lookPointerIdRef.current = null;
          }
        }}
        onPointerCancel={(e) => {
          if (lookPointerIdRef.current === e.pointerId) {
            lookPointerIdRef.current = null;
          }
        }}
        className="fixed bottom-6 right-6 z-20 w-36 h-28 rounded-xl border border-[#26262e]/70 bg-[#070709]/45 backdrop-blur-sm flex flex-col items-center justify-center touch-none select-none text-[10px] font-mono text-[#9ca3af]"
      >
        <span className="text-[#f59e0b] uppercase tracking-wider font-semibold">Camera</span>
        <span>Drag to Look</span>
      </div>
    </>
  );
}
