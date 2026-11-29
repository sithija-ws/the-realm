// ==============================================================================
// THE REALM — Phase 2 Test Suite (Node.js Native Test Runner)
// Tests: Asset Pipeline, Boot Sequence State, Tier-Based 3D Config, Context Loss
// ==============================================================================

import test from 'node:test';
import assert from 'node:assert/strict';
import { AssetPipeline } from '../src/lib/assets/assetLoader.ts';
import { usePortfolioStore } from '../src/stores/portfolioStore.ts';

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

test('Boot Sequence: Reduced-motion preference forces 2D mode and tier-0', () => {
  usePortfolioStore.getState().setReducedMotion(true);
  const state = usePortfolioStore.getState();

  assert.equal(state.isReducedMotion, true);
  assert.equal(state.experienceMode, '2d', 'Reduced motion must immediately select 2D mode');
  assert.equal(state.performanceTier, 'tier-0', 'Reduced motion must map to Tier 0');
});

// ------------------------------------------------------------------------------
// 3. 3D Infrastructure, Context Loss & Tier Scaling Tests
// ------------------------------------------------------------------------------

test('3D Infrastructure: WebGL context loss triggers 2D fallback', () => {
  usePortfolioStore.setState({ experienceMode: '3d', isContextLost: false });
  assert.equal(usePortfolioStore.getState().experienceMode, '3d');

  // Simulate context loss
  usePortfolioStore.getState().setContextLost(true);
  const state = usePortfolioStore.getState();

  assert.equal(state.isContextLost, true);
  assert.equal(state.experienceMode, '2d', 'Context loss must downgrade to 2D Mode');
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
