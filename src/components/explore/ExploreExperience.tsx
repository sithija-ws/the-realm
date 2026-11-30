// ==============================================================================
// THE REALM — Phase 3: Exploration World Engine Host & HUD
// Multi-world 3D exploration canvas, proximity interactions, portal transitions,
// mobile touch controls, WebGL recovery, and persistent Professional Mode exit.
// ==============================================================================

'use client';

import React, { Component, type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Canvas } from '@react-three/fiber';
import { useDeviceTier } from '@/hooks/useDeviceTier';
import { exploreInput, resetExploreInput } from '@/lib/explore/inputState';
import type { ProximityMatch } from '@/lib/explore/interactionSystem';
import {
  createInitialTransitionState,
  executePortalTransition,
  type TransitionPhase,
} from '@/lib/explore/transitionManager';
import { getWorldDefinition } from '@/lib/explore/worldRegistry';
import type { SpawnPoint, WorldId, WorldInteractable } from '@/lib/explore/worldTypes';
import type { PerformanceTier } from '@/types/store';
import { ThirdPersonController } from './ThirdPersonController';
import { TouchControls } from './TouchControls';
import { preloadWorldModule, WorldSceneHost } from './world/WorldSceneHost';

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

  // World Engine & Transition State
  const initialTransition = useMemo(() => createInitialTransitionState('gate-courtyard'), []);
  const [activeWorldId, setActiveWorldId] = useState<WorldId>(initialTransition.activeWorldId);
  const [activeSpawn, setActiveSpawn] = useState<SpawnPoint>(initialTransition.activeSpawn);
  const [transitionRevision, setTransitionRevision] = useState(0);
  const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>('idle');
  const [transitionLabel, setTransitionLabel] = useState<string>('');
  const [transitionError, setTransitionError] = useState<string | null>(null);

  // Proximity Interaction State
  const [nearbyInteractable, setNearbyInteractable] = useState<WorldInteractable | null>(null);
  const [activeInspection, setActiveInspection] = useState<WorldInteractable | null>(null);

  const viewportRef = useRef<HTMLDivElement>(null);
  const isDraggingLookRef = useRef(false);
  const lastMouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const telemetryDomRef = useRef<HTMLSpanElement>(null);
  const transitionLockRef = useRef(false);

  const activeWorld = useMemo(() => getWorldDefinition(activeWorldId), [activeWorldId]);
  const activeTier: PerformanceTier =
    manualTier ?? (profile.tier === 'tier-0' ? 'tier-1' : profile.tier);
  const isTransitioning = transitionPhase !== 'idle';

  // Detect touch support cleanly on client
  useEffect(() => {
    const touchCapable =
      profile.isMobile ||
      (typeof window !== 'undefined' &&
        ('ontouchstart' in window || navigator.maxTouchPoints > 0));
    setIsTouchDevice(touchCapable);
  }, [profile.isMobile]);

  // Monitor WebGL unavailability
  useEffect(() => {
    if (isInitialized && !profile.isWebGLSupported) {
      setWebglError('WebGL 2/1 hardware acceleration is unavailable in this browser.');
    }
  }, [isInitialized, profile.isWebGLSupported]);

  // Tab visibility suspension & input reset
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

  // Interaction Trigger Handler (Supports Portals + Waystone/Terminal Nodes)
  const triggerInteraction = useCallback(
    async (target: WorldInteractable | null) => {
      if (!target || transitionLockRef.current) return;

      // Toggle closed if inspection card is already showing
      if (activeInspection && activeInspection.id === target.id) {
        setActiveInspection(null);
        return;
      }

      if (target.kind === 'portal' && target.portalConfig) {
        transitionLockRef.current = true;
        setActiveInspection(null);
        setNearbyInteractable(null);
        setTransitionError(null);

        const targetWorldDef = getWorldDefinition(target.portalConfig.targetWorldId);
        setTransitionLabel(targetWorldDef.name);

        await executePortalTransition(target.portalConfig, {
          preloadWorldModule,
          isReducedMotion: profile.isReducedMotion,
          onPhaseChange: (phase) => setTransitionPhase(phase),
          onWorldCommit: (nextWorldId, safeSpawn) => {
            setActiveWorldId(nextWorldId);
            setActiveSpawn(safeSpawn);
            setTransitionRevision((rev) => rev + 1);
          },
          onError: (msg) => {
            setTransitionError(msg);
          },
        });

        transitionLockRef.current = false;
      } else {
        // Non-portal inspection interaction (Waystone / Terminal)
        resetExploreInput();
        setActiveInspection(target);
      }
    },
    [activeInspection, profile.isReducedMotion]
  );

  // Close inspection modal automatically if player walks away
  const handleProximityChange = useCallback((match: ProximityMatch | null) => {
    setNearbyInteractable(match?.interactable ?? null);
    if (!match) {
      setActiveInspection(null);
    }
  }, []);

  // Keyboard bindings (WASD, Arrows, Shift Sprint, E Interact, Escape Dismiss)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.code === 'KeyE' && !e.repeat) {
        if (activeInspection) {
          setActiveInspection(null);
        } else if (nearbyInteractable && !transitionLockRef.current) {
          void triggerInteraction(nearbyInteractable);
        }
        return;
      }

      if (e.code === 'Escape' && activeInspection) {
        setActiveInspection(null);
        return;
      }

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
  }, [activeInspection, nearbyInteractable, triggerInteraction]);

  // Pointer Lock & Mouse Look listeners
  useEffect(() => {
    const onPointerLockChange = () => {
      const locked = document.pointerLockElement === viewportRef.current;
      setIsPointerLocked(locked);
    };

    const onMouseMove = (e: MouseEvent) => {
      if (transitionLockRef.current) return;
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
          // Ignore unmount pointer lock release errors
        }
      }
    };
  }, []);

  // WebGL context loss listener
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
          maybePromise.catch(() => {});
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
        {/* Left: Branding & Active World Identity */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full animate-pulse shrink-0"
              style={{
                backgroundColor: activeWorld.atmosphere.accentLightColor,
                boxShadow: `0 0 8px ${activeWorld.atmosphere.accentLightColor}`,
              }}
            />
            <div className="flex flex-col">
              <span className="font-display text-sm font-bold tracking-tight text-[#f4ede4] whitespace-nowrap">
                {activeWorld.name.toUpperCase()}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#9ca3af] hidden sm:inline whitespace-nowrap">
                {activeWorld.sectorCode}
              </span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-[#26262e] font-mono text-[11px] text-[#9ca3af] whitespace-nowrap">
            <span ref={telemetryDomRef}>
              POS ({activeSpawn.x.toFixed(1)}, {activeSpawn.z.toFixed(1)})  |  0.0 m/s
            </span>
          </div>
        </div>

        {/* Right: Quality Tier, Mouse Lock Toggle, Return to Professional Mode */}
        <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs shrink-0">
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
        <main role="main" className="w-full h-full flex items-center justify-center p-6 pt-20">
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
              <WorldSceneHost
                world={activeWorld}
                tier={activeTier}
                isReducedMotion={profile.isReducedMotion}
                activeInteractableId={nearbyInteractable?.id ?? null}
                isTransitioning={isTransitioning}
              />
              <ThirdPersonController
                world={activeWorld}
                spawnPoint={activeSpawn}
                transitionRevision={transitionRevision}
                isTransitioning={isTransitioning}
                castShadow={activeTier !== 'tier-1'}
                isReducedMotion={profile.isReducedMotion}
                isMobile={isTouchDevice}
                onFirstMove={() => setHasMoved(true)}
                onProximityChange={handleProximityChange}
                onTelemetryUpdate={handleTelemetryUpdate}
              />
            </Canvas>
          </div>

          {isTouchDevice && !isTransitioning && (
            <TouchControls onFirstMove={() => setHasMoved(true)} />
          )}
        </ExploreErrorBoundary>
      )}

      {/* Contextual Proximity Interaction Prompt (Portals & Discovery Nodes) */}
      {!webglError && nearbyInteractable && !isTransitioning && !activeInspection && (
        <div
          role="region"
          aria-live="polite"
          className={`fixed left-1/2 -translate-x-1/2 z-30 ${
            isTouchDevice ? 'bottom-36 sm:bottom-16' : 'bottom-16'
          }`}
        >
          <button
            type="button"
            onClick={() => void triggerInteraction(nearbyInteractable)}
            className="px-5 py-3 rounded-xl border border-[#ff5c00]/75 bg-[#070709]/92 backdrop-blur-md text-xs font-mono text-[#f4ede4] hover:bg-[#111116] hover:border-[#ff5c00] shadow-[0_0_24px_rgba(255,92,0,0.3)] flex items-center gap-3 transition-all min-h-[46px] whitespace-nowrap cursor-pointer"
          >
            <span className="px-2 py-0.5 rounded bg-[#ff5c00] text-white font-bold text-[11px]">
              {isTouchDevice ? 'TAP' : 'E'}
            </span>
            <span className="font-semibold tracking-wide">{nearbyInteractable.actionLabel}</span>
            {nearbyInteractable.kind === 'portal' && (
              <span className="text-[#f59e0b] hidden sm:inline">→</span>
            )}
          </button>
        </div>
      )}

      {/* Non-Portal Architectural Inspection Card (Waystone / Terminal Demo) */}
      {activeInspection && !isTransitioning && (
        <div
          role="dialog"
          aria-label={activeInspection.title}
          className="fixed bottom-16 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-md p-5 rounded-xl border border-[#f59e0b]/60 bg-[#0c0d12]/95 backdrop-blur-md shadow-2xl flex flex-col gap-3 font-mono"
        >
          <div className="flex items-center justify-between border-b border-[#26262e] pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#f59e0b]">
              {activeInspection.title}
            </span>
            <button
              type="button"
              onClick={() => setActiveInspection(null)}
              className="text-xs text-[#9ca3af] hover:text-white px-2 py-0.5 rounded border border-[#26262e]"
            >
              Close [E]
            </button>
          </div>
          <p className="text-xs text-[#d4d4d8] leading-relaxed font-sans">
            {activeInspection.inspectionNote}
          </p>
        </div>
      )}

      {/* Transition Error Banner */}
      {transitionError && (
        <div
          role="alert"
          className="fixed top-16 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded border border-rose-500/60 bg-[#181014] text-xs font-mono text-rose-300 flex items-center gap-3"
        >
          <span>{transitionError}</span>
          <button
            type="button"
            onClick={() => setTransitionError(null)}
            className="text-white hover:text-rose-200"
          >
            ✕
          </button>
        </div>
      )}

      {/* Subtle Visual World Transition Curtain */}
      <div
        aria-hidden={!isTransitioning}
        className={`fixed inset-0 z-50 bg-[#050507] flex flex-col items-center justify-center gap-3 pointer-events-none transition-opacity duration-300 ${
          transitionPhase === 'fading-out' || transitionPhase === 'loading'
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0'
        }`}
      >
        <div className="w-8 h-8 rounded-full border-2 border-[#26262e] border-t-[#ff5c00] animate-spin" />
        <span className="font-mono text-xs uppercase tracking-widest text-[#f59e0b]">
          {transitionLabel ? `Entering ${transitionLabel}` : 'Traversing Portal...'}
        </span>
      </div>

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
              <strong className="text-[#ff5c00]">E</strong> Interact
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
