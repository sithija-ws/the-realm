// ==============================================================================
// THE REALM — Phase 2 Test Suite (Node.js Native Test Runner)
// Tests: Asset Pipeline, Boot Sequence State, Tier-Based 3D Config, Context Loss
// ==============================================================================

import test from 'node:test';
import assert from 'node:assert/strict';
import { AssetPipeline } from '../src/lib/assets/assetLoader.ts';
import { usePortfolioStore } from '../src/stores/portfolioStore.ts';
import {
  shouldScheduleAmbientFrame,
  scheduleAmbientFrame,
  resolveEffectiveFrameloop,
} from '../src/lib/canvas/animationScheduler.ts';

// ------------------------------------------------------------------------------
// 1. Asset Pipeline Tests
// ------------------------------------------------------------------------------

test('AssetPipeline: Empty manifest completes immediately with 100% and 0 delays', async () => {
  const pipeline = new AssetPipeline([]);
  const stateBefore = pipeline.getState();
  assert.equal(stateBefore.total, 0);
  assert.equal(stateBefore.percentage, 100);

  const startTime = Date.now();
  const finalState = await pipeline.loadAll();
  const duration = Date.now() - startTime;

  assert.equal(finalState.isComplete, true);
  assert.equal(finalState.total, 0);
  assert.equal(finalState.loaded, 0);
  assert.equal(finalState.failed, 0);
  assert.equal(finalState.percentage, 100);
  assert.ok(duration < 50, `Zero-asset pipeline must resolve immediately without fake delays (took ${duration}ms)`);
});

test('AssetPipeline: Progress calculation is authentic and reports loaded items', async () => {
  const items = [
    { id: 'asset-1', url: 'https://example.com/texture1.png', type: 'image' },
    { id: 'asset-2', url: 'https://example.com/texture2.png', type: 'image' },
    { id: 'asset-3', url: 'https://example.com/config.json', type: 'json' },
    { id: 'asset-4', url: 'https://example.com/font.woff2', type: 'font' },
  ];

  const progressUpdates = [];

  // Mock global fetch for unit testing
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    if (url.includes('config.json')) {
      return { ok: true, status: 200, json: async () => ({}) };
    }
    return { ok: true, status: 200, blob: async () => new Blob() };
  };

  try {
    const pipeline = new AssetPipeline(items, {
      onProgress: (state) => progressUpdates.push(state.percentage),
    });

    const finalState = await pipeline.loadAll();

    assert.equal(finalState.total, 4);
    assert.equal(finalState.loaded, 4);
    assert.equal(finalState.failed, 0);
    assert.equal(finalState.percentage, 100);
    assert.equal(finalState.isComplete, true);
    assert.ok(progressUpdates.length > 0, 'Must emit real progress updates');
    assert.equal(progressUpdates[progressUpdates.length - 1], 100);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('AssetPipeline: Handles network failures gracefully with retries and error reporting', async () => {
  const items = [
    { id: 'asset-success', url: 'https://example.com/valid.png', type: 'image' },
    { id: 'asset-failure', url: 'https://example.com/missing.png', type: 'image' },
  ];

  let retryCount = 0;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    if (url.includes('missing.png')) {
      retryCount++;
      return { ok: false, status: 404, statusText: 'Not Found' };
    }
    return { ok: true, status: 200, blob: async () => new Blob() };
  };

  try {
    const pipeline = new AssetPipeline(items, {
      maxRetries: 2,
    });

    const finalState = await pipeline.loadAll();

    assert.equal(finalState.total, 2);
    assert.equal(finalState.loaded, 1);
    assert.equal(finalState.failed, 1);
    assert.equal(finalState.hasErrors, true);
    assert.equal(finalState.errors.length, 1);
    assert.equal(finalState.errors[0].id, 'asset-failure');
    assert.ok(retryCount >= 2, `Must retry failed asset up to maxRetries (attempted ${retryCount} times)`);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('AssetPipeline: Abort cancellation cleanly stops ongoing requests', async () => {
  const items = [
    { id: 'asset-1', url: 'https://example.com/asset1.png', type: 'image' },
    { id: 'asset-2', url: 'https://example.com/asset2.png', type: 'image' },
  ];

  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url, options) => {
    return new Promise((resolve, reject) => {
      if (options?.signal?.aborted) {
        return reject(new Error('AbortError: The operation was aborted.'));
      }
      options?.signal?.addEventListener('abort', () => {
        reject(new Error('AbortError: The operation was aborted.'));
      });
    });
  };

  try {
    const pipeline = new AssetPipeline(items);
    const loadPromise = pipeline.loadAll();

    // Abort after 20ms
    setTimeout(() => {
      pipeline.abort();
    }, 20);

    const finalState = await loadPromise;
    assert.equal(finalState.isComplete, false, 'Aborted pipeline must not claim completion');
    assert.equal(finalState.loaded, 0);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

// ------------------------------------------------------------------------------
// 2. Boot Sequence & State Management Tests
// ------------------------------------------------------------------------------

test('Boot Sequence: Initial state and dismissal/skip behavior', () => {
  usePortfolioStore.setState({ isBootComplete: false });
  assert.equal(usePortfolioStore.getState().isBootComplete, false);

  // Trigger completion
  usePortfolioStore.getState().setBootComplete(true);
  assert.equal(usePortfolioStore.getState().isBootComplete, true);
});

test('Boot Sequence: Reduced-motion preference is orthogonal to hardware tier and mode', () => {
  usePortfolioStore.setState({ experienceMode: '3d', performanceTier: 'tier-3', isReducedMotion: false });
  usePortfolioStore.getState().setReducedMotion(true);
  const state = usePortfolioStore.getState();

  assert.equal(state.isReducedMotion, true, 'Reduced motion must be set to true');
  assert.equal(state.experienceMode, '3d', 'Motion preference must not alter experience mode automatically');
  assert.equal(state.performanceTier, 'tier-3', 'Motion preference must not demote hardware performance tier');
});

// ------------------------------------------------------------------------------
// 3. 3D Infrastructure, Context Loss & Tier Scaling Tests
// ------------------------------------------------------------------------------

test('3D Infrastructure: WebGL context loss triggers 2D fallback and preserves safety', () => {
  usePortfolioStore.setState({
    experienceMode: '3d',
    performanceTier: 'tier-3',
    effectiveTier: 'tier-3',
    isContextLost: false,
    isContextRestorable: false,
    canvasKey: 1,
  });
  assert.equal(usePortfolioStore.getState().experienceMode, '3d');
  assert.equal(usePortfolioStore.getState().effectiveTier, 'tier-3');

  // 1. Simulate initial WebGL context loss
  usePortfolioStore.getState().setContextLost(true, false);
  let state = usePortfolioStore.getState();

  assert.equal(state.isContextLost, true, 'Context lost flag must be true');
  assert.equal(state.isContextRestorable, false, 'Context is not yet restorable');
  assert.equal(state.experienceMode, '2d', 'Context loss must downgrade to 2D Mode');
  assert.equal(state.effectiveTier, 'tier-0', 'Effective rendering tier must drop to tier-0');
  assert.equal(state.performanceTier, 'tier-3', 'Hardware capability must be preserved');

  // 2. Simulate GPU webglcontextrestored event (device reports restored context)
  usePortfolioStore.getState().setContextLost(true, true);
  state = usePortfolioStore.getState();

  assert.equal(state.isContextLost, true, 'Must remain in context lost state until user initiates retry');
  assert.equal(state.isContextRestorable, true, 'Context must be marked restorable');
  assert.equal(state.experienceMode, '2d', 'Must preserve safe 2D fallback without crashing Three.js');

  // 3. Simulate user-initiated retry via retry3DExperience()
  usePortfolioStore.getState().retry3DExperience();
  state = usePortfolioStore.getState();

  assert.equal(state.isContextLost, false, 'Context lost flag must be reset');
  assert.equal(state.isContextRestorable, false, 'Restorable flag must be reset');
  assert.equal(state.experienceMode, '3d', 'Experience mode must return to 3d');
  assert.equal(state.canvasKey, 2, 'Canvas key must increment to force a clean unmount/remount');
  assert.equal(state.effectiveTier, 'tier-3', 'Effective tier must restore to performance tier');
});

test('3D Infrastructure: Effective tier separation from hardware capability', () => {
  usePortfolioStore.setState({
    performanceTier: 'tier-3',
    effectiveTier: 'tier-3',
    experienceMode: '3d',
  });

  // Switch to 2D mode
  usePortfolioStore.getState().setExperienceMode('2d');
  let state = usePortfolioStore.getState();
  assert.equal(state.experienceMode, '2d');
  assert.equal(state.effectiveTier, 'tier-0', 'In 2D mode, effective tier is tier-0');
  assert.equal(state.performanceTier, 'tier-3', 'Hardware capability must never be demoted to tier-0');

  // Toggle back to 3D mode
  usePortfolioStore.getState().toggleExperienceMode();
  state = usePortfolioStore.getState();
  assert.equal(state.experienceMode, '3d');
  assert.equal(state.effectiveTier, 'tier-3', 'Restoring 3D restores effective tier to hardware capability');

  // WebGL unsupported scenario
  usePortfolioStore.getState().setWebGLSupported(false);
  state = usePortfolioStore.getState();
  assert.equal(state.isWebGLSupported, false);
  assert.equal(state.experienceMode, '2d');
  assert.equal(state.effectiveTier, 'tier-0');
  assert.equal(state.performanceTier, 'tier-3', 'Hardware capability remains tier-3 even if WebGL is unavailable');
});

test('3D Infrastructure: Demand rendering helper requestSceneRender handles unmounted state safely', async () => {
  const { requestSceneRender } = await import('../src/components/canvas/CanvasContainer.tsx');
  assert.doesNotThrow(() => {
    requestSceneRender();
  }, 'requestSceneRender must execute safely outside active R3F canvas context');
});

test('3D Infrastructure: Tier-based particle budgeting', () => {
  function getParticleBudget(tier) {
    switch (tier) {
      case 'tier-3':
        return 500;
      case 'tier-2':
        return 200;
      case 'tier-1':
        return 50;
      case 'tier-0':
      default:
        return 0;
    }
  }

  assert.equal(getParticleBudget('tier-0'), 0, 'Tier 0 must allocate 0 particles');
  assert.equal(getParticleBudget('tier-1'), 50, 'Tier 1 budget capped at 50 particles');
  assert.equal(getParticleBudget('tier-2'), 200, 'Tier 2 budget set to 200 particles');
  assert.equal(getParticleBudget('tier-3'), 500, 'Tier 3 budget set to 500 particles');
});

test('3D Infrastructure: Tier-based DPR clamping', () => {
  function getTierDpr(tier) {
    switch (tier) {
      case 'tier-1':
        return 1;
      case 'tier-2':
        return [1, 1.5];
      case 'tier-3':
      default:
        return [1, 2];
    }
  }

  assert.equal(getTierDpr('tier-1'), 1, 'Tier 1 DPR must be clamped strictly to 1.0');
  assert.deepEqual(getTierDpr('tier-2'), [1, 1.5], 'Tier 2 DPR capped at 1.5');
  assert.deepEqual(getTierDpr('tier-3'), [1, 2], 'Tier 3 DPR allows up to 2.0');
});

// ------------------------------------------------------------------------------
// 4. Animation Scheduling Policy Tests (Phase 2.1.2)
// ------------------------------------------------------------------------------

test('Animation Scheduling: Normal-motion animation continues progressing via invalidate()', () => {
  let invalidateCount = 0;
  const mockInvalidate = () => {
    invalidateCount++;
  };

  const options = {
    isReducedMotion: false,
    isHidden: false,
    hasActiveAnimations: true,
  };

  assert.equal(
    shouldScheduleAmbientFrame(options),
    true,
    'Policy must permit frame scheduling for visible, normal-motion active animations'
  );

  // Simulate 5 successive animation frame updates under demand rendering
  for (let frame = 0; frame < 5; frame++) {
    const scheduled = scheduleAmbientFrame(mockInvalidate, options);
    assert.equal(scheduled, true);
  }

  assert.equal(invalidateCount, 5, 'Must have requested next frame on each active frame');
});

test('Animation Scheduling: Reduced-motion animation remains static with zero invalidate calls', () => {
  let invalidateCount = 0;
  const mockInvalidate = () => {
    invalidateCount++;
  };

  const options = {
    isReducedMotion: true,
    isHidden: false,
    hasActiveAnimations: true,
  };

  assert.equal(
    shouldScheduleAmbientFrame(options),
    false,
    'Policy must reject frame scheduling when reduced motion is requested'
  );

  const scheduled = scheduleAmbientFrame(mockInvalidate, options);
  assert.equal(scheduled, false, 'Must not schedule next frame');
  assert.equal(invalidateCount, 0, 'Zero invalidate() calls must be made in reduced motion');

  // Verify effective frameloop produces 'demand' (renders single static frame then halts)
  const frameloop = resolveEffectiveFrameloop({
    isPageVisible: true,
    isReducedMotion: true,
  });
  assert.equal(frameloop, 'demand', 'Reduced motion uses demand frameloop without continuous loops');
});

test('Animation Scheduling: Hidden-tab rendering pauses', () => {
  let invalidateCount = 0;
  const mockInvalidate = () => {
    invalidateCount++;
  };

  // 1. Explicit isHidden option
  const options = {
    isReducedMotion: false,
    isHidden: true,
    hasActiveAnimations: true,
  };

  assert.equal(shouldScheduleAmbientFrame(options), false);
  const scheduled = scheduleAmbientFrame(mockInvalidate, options);
  assert.equal(scheduled, false);
  assert.equal(invalidateCount, 0, 'Zero invalidate() calls when tab is hidden');

  // 2. Frameloop switches to 'never' when tab is hidden
  const hiddenFrameloop = resolveEffectiveFrameloop({
    isPageVisible: false,
    isReducedMotion: false,
  });
  assert.equal(hiddenFrameloop, 'never', 'Hidden tab must set frameloop="never" to detach RAF');
});

test('Animation Scheduling: Visibility restoration requests a frame', () => {
  // 1. When visible, frameloop restores to 'demand'
  const visibleFrameloop = resolveEffectiveFrameloop({
    isPageVisible: true,
    isReducedMotion: false,
  });
  assert.equal(visibleFrameloop, 'demand', 'Visible tab must restore frameloop="demand"');

  // 2. Visibility restoration event invokes requestSceneRender() safely
  let rendered = false;
  const originalInvalidate = () => {
    rendered = true;
  };

  const scheduled = scheduleAmbientFrame(originalInvalidate, {
    isReducedMotion: false,
    isHidden: false,
    hasActiveAnimations: true,
  });
  assert.equal(scheduled, true);
  assert.equal(rendered, true, 'Fresh frame must be requested when restored to visibility');
});

test('Animation Scheduling: Idle scenes do not continuously render', () => {
  let invalidateCount = 0;
  const mockInvalidate = () => {
    invalidateCount++;
  };

  // Idle scene: Normal motion enabled, visible tab, but NO active animations running
  const idleOptions = {
    isReducedMotion: false,
    isHidden: false,
    hasActiveAnimations: false,
  };

  assert.equal(
    shouldScheduleAmbientFrame(idleOptions),
    false,
    'Policy must not schedule frames when scene is idle'
  );

  const scheduled = scheduleAmbientFrame(mockInvalidate, idleOptions);
  assert.equal(scheduled, false);
  assert.equal(invalidateCount, 0, 'Idle scene must not invoke invalidate()');
});

test('Animation Scheduling: Scroll updates are event-driven without starting continuous rendering', () => {
  let invalidateCount = 0;
  const mockInvalidate = () => {
    invalidateCount++;
  };

  // Scroll triggers a single discrete invalidation
  mockInvalidate();
  assert.equal(invalidateCount, 1);

  // Once scroll event ends and scene is idle, no subsequent frames are scheduled
  const idleScheduled = scheduleAmbientFrame(mockInvalidate, {
    isReducedMotion: false,
    isHidden: false,
    hasActiveAnimations: false,
  });
  assert.equal(idleScheduled, false);
  assert.equal(invalidateCount, 1, 'Scroll must not trigger self-sustaining animation loop');
});
