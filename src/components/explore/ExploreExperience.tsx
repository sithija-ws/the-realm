// ==============================================================================
// THE REALM — Phase 2: Explore Mode Experience (Client Canvas & HUD)
// Independently loaded 3D third-person exploration world with clean fallback.
// ==============================================================================

'use client';

import React, { Component, type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Canvas } from '@react-three/fiber';
import { useDeviceTier } from '@/hooks/useDeviceTier';
import { exploreInput, resetExploreInput } from '@/lib/explore/inputState';
import { TestArenaWorld } from './TestArenaWorld';
import { ThirdPersonController } from './ThirdPersonController';
import { TouchControls } from './TouchControls';
import type { PerformanceTier } from '@/types/store';

// Local Error Boundary tailored for Explore Mode with direct 2D fallback UI
interface ExploreErrorBoundaryProps {
  children: ReactNode;
  onErrorFallback: (msg: string) => void;
}

class ExploreErrorBoundary extends Component<
  ExploreErrorBoundaryProps,
  { hasError: boolean; message: string }
> {
  constructor(props: ExploreErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message || 'WebGL rendering failure' };
  }

  componentDidCatch(error: Error) {
    this.props.onErrorFallback(error.message || 'WebGL initialization error');
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function ExploreExperience() {
  const { profile, isInitialized } = useDeviceTier();
  const [manualTier, setManualTier] = useState<PerformanceTier | null>(null);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [isPointerLocked, setIsPointerLocked] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const isDraggingLookRef = useRef(false);
  const lastMouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const telemetryDomRef = useRef<HTMLSpanElement>(null);

  const activeTier: PerformanceTier = manualTier ?? (profile.tier === 'tier-0' ? 'tier-1' : profile.tier);

  // Detect touch support cleanly on client
  useEffect(() => {
    const touchCapable =
      profile.isMobile ||
      (typeof window !== 'undefined' &&
        ('ontouchstart' in window || navigator.maxTouchPoints > 0));
    setIsTouchDevice(touchCapable);
  }, [profile.isMobile]);

  // Monitor WebGL unavailability from device profiler
  useEffect(() => {
    if (isInitialized && !profile.isWebGLSupported) {
      setWebglError('WebGL 2/1 hardware acceleration is unavailable in this browser.');
    }
  }, [isInitialized, profile.isWebGLSupported]);

  // Tab visibility: suspend Canvas frameloop when backgrounded
  useEffect(() => {
    const handleVisibility = () => {
      const visible = !document.hidden;
      setIsPageVisible(visible);
      if (!visible) {
        resetExploreInput();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // Keyboard movement bindings (WASD + Arrow Keys + Shift)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      // Skip if typing into any future input
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          if (e.code === 'ArrowUp') e.preventDefault();
          exploreInput.forward = true;
          break;
        case 'KeyS':
        case 'ArrowDown':
          if (e.code === 'ArrowDown') e.preventDefault();
          exploreInput.backward = true;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          if (e.code === 'ArrowLeft') e.preventDefault();
          exploreInput.left = true;
          break;
        case 'KeyD':
        case 'ArrowRight':
          if (e.code === 'ArrowRight') e.preventDefault();
          exploreInput.right = true;
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
          exploreInput.sprint = true;
          break;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          exploreInput.forward = false;
          break;
        case 'KeyS':
        case 'ArrowDown':
          exploreInput.backward = false;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          exploreInput.left = false;
          break;
        case 'KeyD':
        case 'ArrowRight':
          exploreInput.right = false;
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
          exploreInput.sprint = false;
          break;
      }
    };

    const onBlur = () => {
      resetExploreInput();
      isDraggingLookRef.current = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      resetExploreInput();
    };
  }, []);

  // Pointer Lock state & mouse look listeners
  useEffect(() => {
    const onPointerLockChange = () => {
      const locked = document.pointerLockElement === viewportRef.current;
      setIsPointerLocked(locked);
    };

    const onMouseMove = (e: MouseEvent) => {
      if (document.pointerLockElement === viewportRef.current) {
        exploreInput.lookDeltaX += e.movementX * 0.0032;
        exploreInput.lookDeltaY += e.movementY * 0.0026;
      } else if (isDraggingLookRef.current) {
        const dx = e.clientX - lastMouseRef.current.x;
        const dy = e.clientY - lastMouseRef.current.y;
        lastMouseRef.current = { x: e.clientX, y: e.clientY };
        exploreInput.lookDeltaX += dx * 0.0052;
        exploreInput.lookDeltaY += dy * 0.0042;
      }
    };

    const onMouseUp = () => {
      isDraggingLookRef.current = false;
    };

    document.addEventListener('pointerlockchange', onPointerLockChange);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      if (document.pointerLockElement) {
        try {
          document.exitPointerLock();
        } catch {
          // Ignore exit lock errors during unmount
        }
      }
    };
  }, []);

  // WebGL context loss safety listener
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const handleLost = (e: Event) => {
      e.preventDefault();
      setWebglError('WebGL graphics context was interrupted by the device GPU.');
    };

    el.addEventListener('webglcontextlost', handleLost, true);
    return () => el.removeEventListener('webglcontextlost', handleLost, true);
  }, []);

  const togglePointerLock = useCallback(() => {
    if (document.pointerLockElement === viewportRef.current) {
      document.exitPointerLock();
    } else if (viewportRef.current?.requestPointerLock) {
      try {
        const maybePromise = viewportRef.current.requestPointerLock() as unknown as Promise<void> | undefined;
        if (maybePromise && typeof maybePromise.catch === 'function') {
          maybePromise.catch(() => {
            // Pointer lock blocked or unsupported; drag-to-look remains active
          });
        }
      } catch {
        // Fallback silently to drag-to-look
      }
    }
  }, []);

  const handleTelemetryUpdate = useCallback((x: number, z: number, _yaw: number, speed: number) => {
    if (telemetryDomRef.current) {
      telemetryDomRef.current.textContent = `POS (${x.toFixed(1)}, ${z.toFixed(1)})  |  ${speed.toFixed(1)} m/s`;
    }
  }, []);

  const dpr = useMemo<[number, number] | number>(() => {
    if (activeTier === 'tier-1') return 1;
    if (activeTier === 'tier-2') return [1, 1.5];
    return [1, 2];
  }, [activeTier]);

  const cycleQualityTier = () => {
    const order: PerformanceTier[] = ['tier-1', 'tier-2', 'tier-3'];
    const idx = order.indexOf(activeTier);
    setManualTier(order[(idx + 1) % order.length]);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#070709] text-[#f4ede4] select-none">
      {/* Persistent Top Explore HUD */}
      <header
        role="banner"
        className="fixed top-0 left-0 w-full z-40 bg-[#070709]/85 backdrop-blur-md border-b border-[#26262e]/80 px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3"
      >
        {/* Left: Branding & Active World Readout */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5c00] shadow-[0_0_8px_#ff5c00] animate-pulse shrink-0" />
            <div className="flex flex-col">
              <span className="font-display text-sm font-bold tracking-tight text-[#f4ede4] whitespace-nowrap">
                THE REALM
              </span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#9ca3af] hidden sm:inline whitespace-nowrap">
                EXPLORE MODE // TEST ARENA
              </span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-[#26262e] font-mono text-[11px] text-[#9ca3af] whitespace-nowrap">
            <span ref={telemetryDomRef}>POS (0.0, 12.0)  |  0.0 m/s</span>
          </div>
        </div>

        {/* Right: Quality Tier, Mouse Lock Toggle, Return to Professional Mode */}
        <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs shrink-0">
          {/* Hardware Quality Adjuster */}
          <button
            type="button"
            onClick={cycleQualityTier}
            className="px-2 sm:px-2.5 py-1.5 rounded border border-[#26262e] bg-[#111116] hover:border-[#f59e0b] text-[11px] text-[#9ca3af] hover:text-[#f4ede4] transition-colors min-h-[36px] whitespace-nowrap"
            title="Cycle Rendering Quality Tier (T1 Mobile / T2 Laptop / T3 Desktop)"
          >
            <span className="hidden sm:inline">QUALITY: </span>
            <strong className="text-[#f59e0b]">
              {activeTier === 'tier-1' ? 'T1 LOW' : activeTier === 'tier-2' ? 'T2 BAL' : 'T3 HIGH'}
            </strong>
          </button>

          {/* Mouse Look Lock / Release Toggle (Desktop) */}
          {!isTouchDevice && !webglError && (
            <button
              type="button"
              onClick={togglePointerLock}
              className={`hidden md:inline-flex items-center px-2.5 py-1.5 rounded border text-[11px] transition-colors min-h-[36px] whitespace-nowrap ${
                isPointerLocked
                  ? 'border-[#ff5c00] bg-[#ff5c00]/15 text-[#ff5c00] font-semibold'
                  : 'border-[#26262e] bg-[#111116] text-[#9ca3af] hover:text-[#f4ede4]'
              }`}
            >
              {isPointerLocked ? 'Mouse Locked (ESC to Release)' : 'Lock Mouse Look'}
            </button>
          )}

          {/* Persistent Dual-Mode Escape to Professional Mode */}
          <Link
            href="/"
            className="px-2.5 sm:px-3 py-1.5 rounded bg-[#ff5c00] hover:bg-[#e05200] text-white font-semibold transition-colors flex items-center gap-1.5 shadow-[0_0_12px_rgba(255,92,0,0.3)] min-h-[36px] whitespace-nowrap text-[11px] sm:text-xs"
          >
            <span className="sm:hidden">PORTFOLIO (2D)</span>
            <span className="hidden sm:inline">VIEW PORTFOLIO (2D)</span>
          </Link>
        </div>
      </header>

      {/* Main 3D Viewport or Graceful WebGL Fallback */}
      {webglError ? (
        <main
          role="main"
          className="w-full h-full flex items-center justify-center p-6 pt-20"
        >
          <div className="max-w-lg w-full p-6 sm:p-8 rounded-xl border border-[#ff5c00]/50 bg-[#111116] flex flex-col gap-4 shadow-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#ff5c00]">
              3D Subsystem Notice
            </span>
            <h1 className="font-display text-2xl font-bold text-[#f4ede4]">
              WebGL Acceleration Unavailable
            </h1>
            <p className="text-sm text-[#9ca3af] leading-relaxed">
              {webglError} Professional Mode remains 100% functional without 3D graphics hardware.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 font-mono text-xs">
              <Link
                href="/"
                className="px-4 py-2.5 rounded bg-[#ff5c00] text-white font-semibold hover:bg-[#e05200] transition-colors"
              >
                Open Professional Mode (2D) →
              </Link>
              <button
                type="button"
                onClick={() => setWebglError(null)}
                className="px-4 py-2.5 rounded border border-[#26262e] bg-[#070709] text-[#f4ede4] hover:border-[#ff5c00] transition-colors"
              >
                Retry 3D Initialization
              </button>
            </div>
          </div>
        </main>
      ) : (
        <ExploreErrorBoundary onErrorFallback={(msg) => setWebglError(msg)}>
          <div
            ref={viewportRef}
            onMouseDown={(e) => {
              if (e.button === 0 && document.pointerLockElement !== viewportRef.current) {
                isDraggingLookRef.current = true;
                lastMouseRef.current = { x: e.clientX, y: e.clientY };
              }
            }}
            className="w-full h-full cursor-grab active:cursor-grabbing"
          >
            <Canvas
              frameloop={isPageVisible ? 'always' : 'never'}
              shadows={activeTier !== 'tier-1'}
              dpr={dpr}
              camera={{ fov: 50, near: 0.15, far: 120 }}
              gl={{
                powerPreference: 'high-performance',
                antialias: activeTier !== 'tier-1',
                stencil: false,
                depth: true,
              }}
            >
              <TestArenaWorld tier={activeTier} isReducedMotion={profile.isReducedMotion} />
              <ThirdPersonController
                castShadow={activeTier !== 'tier-1'}
                isReducedMotion={profile.isReducedMotion}
                isMobile={isTouchDevice}
                onFirstMove={() => setHasMoved(true)}
                onTelemetryUpdate={handleTelemetryUpdate}
              />
            </Canvas>
          </div>

          {/* Mobile Touch Controls */}
          {isTouchDevice && <TouchControls onFirstMove={() => setHasMoved(true)} />}
        </ExploreErrorBoundary>
      )}

      {/* Minimal Bottom Control Hint Pill */}
      {!webglError && (
        <div
          aria-live="polite"
          className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-20 pointer-events-none transition-opacity duration-700 ${
            isTouchDevice ? 'hidden sm:flex' : 'flex'
          } ${hasMoved ? 'opacity-55' : 'opacity-95'}`}
        >
          <div className="px-4 py-2 rounded-full border border-[#26262e] bg-[#070709]/80 backdrop-blur-md font-mono text-[11px] text-[#d4d4d8] flex items-center gap-3 shadow-lg whitespace-nowrap">
            <span>
              <strong className="text-[#ff5c00]">WASD / Arrows</strong> Move
            </span>
            <span className="text-[#3f3f46]">•</span>
            <span>
              <strong className="text-[#ff5c00]">Shift</strong> Sprint
            </span>
            <span className="text-[#3f3f46]">•</span>
            <span>
              <strong className="text-[#f59e0b]">
                {isPointerLocked ? 'Mouse Look (ESC Release)' : 'Drag to Look'}
              </strong>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
