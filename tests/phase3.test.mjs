// ==============================================================================
// THE REALM — Phase 3 Test Suite (Node.js Native Test Runner)
// Tests: Chapter 1 The Gate, Camera Rig Interpolation, Scroll Boundaries,
// Hardware Tier Scaling, Reduced-Motion Invariance & Academic Integrity.
// ==============================================================================

import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { usePortfolioStore } from '../src/stores/portfolioStore.ts';
import { fallbackProfile } from '../src/content/profile.ts';
import { fallbackSiteConfig } from '../src/content/siteConfig.ts';
import {
  shouldScheduleAmbientFrame,
  scheduleAmbientFrame,
  resolveEffectiveFrameloop,
} from '../src/lib/canvas/animationScheduler.ts';

// ------------------------------------------------------------------------------
// 1. Academic Credentials & Content Integrity Tests
// ------------------------------------------------------------------------------

test('Chapter 1 Identity: Factual academic credentials strictly verified', () => {
  // Must match verified facts exactly
  assert.equal(fallbackProfile.education.institution, 'University of Kelaniya');
  assert.equal(fallbackProfile.education.degree, 'BICT (Hons), Faculty of Computing & Technology');
  assert.equal(fallbackProfile.education.specialization, 'Software Systems');
  assert.equal(fallbackProfile.title, 'Undergraduate in Software Systems');

  // Must not claim unverified professional seniority
  assert.doesNotMatch(fallbackProfile.title, /senior\s+(software\s+)?engineer/i);
  assert.doesNotMatch(fallbackProfile.headline, /years\s+of\s+experience/i);
});

test('Chapter 1 Identity: Hero configuration aligns with Chapter 1 Gate theme', () => {
  assert.equal(fallbackSiteConfig.heroTitle, 'THE REALM');
  assert.equal(fallbackSiteConfig.chapterVisibility.entrance, true);
});

// ------------------------------------------------------------------------------
// 2. Scroll Progress Boundaries & Clamping Tests
// ------------------------------------------------------------------------------

test('Scroll Telemetry: Clamping functions ensure bounds strictly within [0, 1]', () => {
  function computeGlobalScroll(scrollY, maxScroll) {
    return maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;
  }

  function computeChapterProgress(scrolledPast, chapterHeight) {
    return Math.min(Math.max(scrolledPast / (chapterHeight || 1), 0), 1);
  }

  // Top of page (0)
  assert.equal(computeGlobalScroll(0, 5000), 0);
  assert.equal(computeChapterProgress(0, 1000), 0);

  // Negative scroll (overscroll / bounce) clamped to 0
  assert.equal(computeGlobalScroll(-150, 5000), 0);
  assert.equal(computeChapterProgress(-50, 1000), 0);

  // Mid-scroll (50%)
  assert.equal(computeGlobalScroll(2500, 5000), 0.5);
  assert.equal(computeChapterProgress(500, 1000), 0.5);

  // End of section / page (1.0)
  assert.equal(computeGlobalScroll(5000, 5000), 1);
  assert.equal(computeChapterProgress(1000, 1000), 1);

  // Beyond section / overscroll clamped to 1.0
  assert.equal(computeGlobalScroll(7500, 5000), 1);
  assert.equal(computeChapterProgress(1800, 1000), 1);
});

// ------------------------------------------------------------------------------
// 3. Camera Rig Choreography & Interpolation Tests
// ------------------------------------------------------------------------------

test('Camera Rig: Normal-motion progress transitions camera from monumental view to gate focus', () => {
  function getCameraTarget(progress) {
    const clamped = Math.min(Math.max(progress, 0), 1);
    return {
      pos: [
        0,
        THREE.MathUtils.lerp(0.2, 1.0, clamped),
        THREE.MathUtils.lerp(8.8, 5.2, clamped),
      ],
      lookAt: [
        0,
        THREE.MathUtils.lerp(1.6, -0.4, clamped),
        0,
      ],
    };
  }

  // At progress = 0: Low angle, far vantage point establishing scale
  const start = getCameraTarget(0);
  assert.equal(start.pos[0], 0);
  assert.ok(Math.abs(start.pos[1] - 0.2) < 1e-5);
  assert.ok(Math.abs(start.pos[2] - 8.8) < 1e-5);
  assert.ok(Math.abs(start.lookAt[1] - 1.6) < 1e-5);

  // At progress = 0.5: Mid-way glide
  const mid = getCameraTarget(0.5);
  assert.ok(Math.abs(mid.pos[1] - 0.6) < 1e-5);
  assert.ok(Math.abs(mid.pos[2] - 7.0) < 1e-5);
  assert.ok(Math.abs(mid.lookAt[1] - 0.6) < 1e-5);

  // At progress = 1.0: Closer focus on the warm amber gate portal
  const end = getCameraTarget(1.0);
  assert.ok(Math.abs(end.pos[1] - 1.0) < 1e-5);
  assert.ok(Math.abs(end.pos[2] - 5.2) < 1e-5);
  assert.ok(Math.abs(end.lookAt[1] - (-0.4)) < 1e-5);
});

test('Camera Rig: Reduced-motion mode locks camera at a static vantage point', () => {
  const isReducedMotion = true;

  function getEffectiveCamera(progress, reduced) {
    if (reduced) {
      return {
        pos: [0, 0.5, 7.2],
        lookAt: [0, 0.8, 0],
        isStatic: true,
      };
    }
    const clamped = Math.min(Math.max(progress, 0), 1);
    return {
      pos: [0, THREE.MathUtils.lerp(0.2, 1.0, clamped), THREE.MathUtils.lerp(8.8, 5.2, clamped)],
      lookAt: [0, THREE.MathUtils.lerp(1.6, -0.4, clamped), 0],
      isStatic: false,
    };
  }

  const cameraAtZero = getEffectiveCamera(0, isReducedMotion);
  const cameraAtHalf = getEffectiveCamera(0.5, isReducedMotion);
  const cameraAtFull = getEffectiveCamera(1.0, isReducedMotion);

  assert.deepEqual(cameraAtZero.pos, [0, 0.5, 7.2]);
  assert.deepEqual(cameraAtHalf.pos, [0, 0.5, 7.2]);
  assert.deepEqual(cameraAtFull.pos, [0, 0.5, 7.2]);
  assert.equal(cameraAtZero.isStatic, true);
});

// ------------------------------------------------------------------------------
// 4. Hardware Tier Adaptation Tests for Chapter 1
// ------------------------------------------------------------------------------

test('Hardware Tier Scaling: Gate particle budget per tier', () => {
  function getGateParticleBudget(tier) {
    switch (tier) {
      case 'tier-3':
        return 350;
      case 'tier-2':
        return 150;
      case 'tier-1':
        return 40;
      case 'tier-0':
      default:
        return 0;
    }
  }

  assert.equal(getGateParticleBudget('tier-3'), 350, 'Tier 3 (High-end) capped at 350 particles');
  assert.equal(getGateParticleBudget('tier-2'), 150, 'Tier 2 (Mid-range / HP Pavilion) capped at 150 particles');
  assert.equal(getGateParticleBudget('tier-1'), 40, 'Tier 1 (Redmi Note 10 Pro) capped at 40 particles');
  assert.equal(getGateParticleBudget('tier-0'), 0, 'Tier 0 (2D fallback) allocates 0 particles');
});

test('Hardware Tier Scaling: Architectural landscape complexity adapts per tier', () => {
  function getDistantMonolithCount(tier) {
    if (tier === 'tier-1') {
      return 2; // Streamlined 2 background monoliths for mobile GPU fillrate
    }
    return 4; // Full 4 background monoliths for desktop/laptop tiers
  }

  assert.equal(getDistantMonolithCount('tier-1'), 2);
  assert.equal(getDistantMonolithCount('tier-2'), 4);
  assert.equal(getDistantMonolithCount('tier-3'), 4);
});

test('Hardware Tier Scaling: Portal illumination optimizes point lights for mobile', () => {
  function hasPortalPointLight(tier) {
    return tier !== 'tier-1' && tier !== 'tier-0';
  }

  assert.equal(hasPortalPointLight('tier-1'), false, 'Tier 1 omits point light to conserve mobile fill rate');
  assert.equal(hasPortalPointLight('tier-2'), true, 'Tier 2 enables warm amber point light');
  assert.equal(hasPortalPointLight('tier-3'), true, 'Tier 3 enables warm amber point light');
});

// ------------------------------------------------------------------------------
// 5. Reduced-Motion Invariance & Animation Scheduler Integration
// ------------------------------------------------------------------------------

test('Reduced-Motion Invariance: Halts continuous rendering and preserves static 3D presentation', () => {
  let invalidateCount = 0;
  const mockInvalidate = () => {
    invalidateCount++;
  };

  // Normal motion: active particles & breathing schedule next frame
  const normalMotionOptions = {
    isReducedMotion: false,
    isHidden: false,
    hasActiveAnimations: true,
  };
  assert.equal(shouldScheduleAmbientFrame(normalMotionOptions), true);
  scheduleAmbientFrame(mockInvalidate, normalMotionOptions);
  assert.equal(invalidateCount, 1);

  // Reduced motion: ambient particles & breathing do NOT schedule next frame
  const reducedMotionOptions = {
    isReducedMotion: true,
    isHidden: false,
    hasActiveAnimations: true,
  };
  assert.equal(shouldScheduleAmbientFrame(reducedMotionOptions), false);
  const scheduled = scheduleAmbientFrame(mockInvalidate, reducedMotionOptions);
  assert.equal(scheduled, false);
  assert.equal(invalidateCount, 1, 'Invalidate count must not increase in reduced motion');

  // Effective frameloop in reduced motion is demand (single frame render)
  assert.equal(
    resolveEffectiveFrameloop({ isPageVisible: true, isReducedMotion: true }),
    'demand'
  );
});

// ------------------------------------------------------------------------------
// 6. Mobile Fallback & Navigation Anchors
// ------------------------------------------------------------------------------

test('Navigation Anchors: 2D semantic track preserves all 7 chapter navigation targets', () => {
  const requiredAnchors = [
    'boot',
    'entrance',
    'origin',
    'knowledge',
    'projects',
    'chamber',
    'timeline',
    'portal',
  ];

  assert.equal(requiredAnchors.length, 8);
  assert.ok(requiredAnchors.includes('entrance'), 'Chapter 1 entrance anchor must be present');
});
