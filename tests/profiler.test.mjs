// ==============================================================================
// THE REALM — Phase 1 Test Suite (Node.js Native Test Runner)
// Tests: WebGL2 detection, Hardware Profiling, Tier Evaluation, Mode Selection
// ==============================================================================

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectWebGLCapability,
  resetWebGLCapabilityCache,
} from '../src/lib/device/webglDetect.ts';
import {
  profileDeviceCapabilities,
  getStoredModePreference,
  setStoredModePreference,
  DEFAULT_SSR_PROFILE,
} from '../src/lib/device/profiler.ts';

function mockNavigator(props = {}) {
  try {
    Object.defineProperty(globalThis, 'navigator', {
      value: {
        hardwareConcurrency: 4,
        maxTouchPoints: 0,
        ...props,
      },
      configurable: true,
      writable: true,
    });
  } catch {
    // If global navigator exists, define individual properties
    for (const [key, val] of Object.entries(props)) {
      try {
        Object.defineProperty(globalThis.navigator, key, {
          value: val,
          configurable: true,
          writable: true,
        });
      } catch {}
    }
  }
}

// ------------------------------------------------------------------------------
// 1. WebGL Detection Tests
// ------------------------------------------------------------------------------

test('detectWebGLCapability: SSR safety (no window/document object)', () => {
  const originalWindow = globalThis.window;
  const originalDocument = globalThis.document;

  delete globalThis.window;
  delete globalThis.document;

  resetWebGLCapabilityCache();
  const result = detectWebGLCapability();

  assert.equal(result.isSupported, false);
  assert.equal(result.isWebGL2, false);
  assert.equal(result.renderer, null);
  assert.equal(result.maxTextureSize, 0);
  assert.equal(result.isSoftwareRenderer, false);

  if (originalWindow) globalThis.window = originalWindow;
  if (originalDocument) globalThis.document = originalDocument;
});

test('detectWebGLCapability: Mock WebGL2 context with context cleanup', () => {
  let loseContextCalled = false;
  resetWebGLCapabilityCache();

  const mockGL = {
    MAX_TEXTURE_SIZE: 0x0d33,
    MAX_DRAW_BUFFERS: 0x8824,
    RENDERER: 0x1f01,
    getParameter(param) {
      if (param === 0x0d33) return 8192;
      if (param === 0x8824) return 8;
      if (param === 0x1f01) return 'ANGLE (NVIDIA RTX 4080)';
      return 0;
    },
    getExtension(name) {
      if (name === 'WEBGL_lose_context') {
        return {
          loseContext: () => {
            loseContextCalled = true;
          },
        };
      }
      return null;
    },
  };

  const mockCanvas = {
    getContext(type) {
      if (type === 'webgl2') return mockGL;
      return null;
    },
    remove() {},
  };

  globalThis.window = {};
  globalThis.document = {
    createElement(tag) {
      if (tag === 'canvas') return mockCanvas;
      return {};
    },
  };

  const cap = detectWebGLCapability(true);

  assert.equal(cap.isSupported, true);
  assert.equal(cap.isWebGL2, true);
  assert.equal(cap.maxTextureSize, 8192);
  assert.equal(cap.maxDrawBuffers, 8);
  assert.equal(cap.renderer, 'ANGLE (NVIDIA RTX 4080)');
  assert.equal(cap.isSoftwareRenderer, false);
  assert.equal(loseContextCalled, true, 'WEBGL_lose_context.loseContext() must be called to release GPU resources');
});

test('detectWebGLCapability: Detects software emulated renderers', () => {
  resetWebGLCapabilityCache();

  const mockGL = {
    MAX_TEXTURE_SIZE: 0x0d33,
    getParameter(param) {
      if (param === 0x0d33) return 2048;
      return 0;
    },
    getExtension(name) {
      if (name === 'WEBGL_lose_context') return { loseContext() {} };
      if (name === 'WEBGL_debug_renderer_info') {
        return { UNMASKED_RENDERER_WEBGL: 0x9246 };
      }
      return null;
    },
  };
  mockGL.getParameter = function (param) {
    if (param === 0x9246) return 'Google SwiftShader';
    return 2048;
  };

  globalThis.window = {};
  globalThis.document = {
    createElement: () => ({
      getContext: () => mockGL,
      remove() {},
    }),
  };

  const cap = detectWebGLCapability(true);
  assert.equal(cap.isSupported, true);
  assert.equal(cap.isSoftwareRenderer, true, 'SwiftShader must be identified as software emulated');
});

test('detectWebGLCapability: Cache avoids recreating context unless forceRecheck is true', () => {
  resetWebGLCapabilityCache();
  let contextRequests = 0;

  const mockGL = {
    MAX_TEXTURE_SIZE: 0x0d33,
    getParameter: () => 4096,
    getExtension: () => ({ loseContext() {} }),
  };

  globalThis.window = {};
  globalThis.document = {
    createElement: () => ({
      getContext: () => {
        contextRequests++;
        return mockGL;
      },
      remove() {},
    }),
  };

  detectWebGLCapability();
  assert.equal(contextRequests, 1);

  // Subsequent call should use cache
  detectWebGLCapability();
  assert.equal(contextRequests, 1);

  // forceRecheck should re-probe
  detectWebGLCapability(true);
  assert.equal(contextRequests, 2);
});

// ------------------------------------------------------------------------------
// 2. Storage & Mode Preference Tests
// ------------------------------------------------------------------------------

test('getStoredModePreference & setStoredModePreference: localStorage persistence & validation', () => {
  const store = new Map();
  globalThis.window = {};
  globalThis.localStorage = {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, val) => store.set(key, String(val)),
  };

  // Default is 'auto'
  assert.equal(getStoredModePreference(), 'auto');

  // Set and retrieve '3d'
  setStoredModePreference('3d');
  assert.equal(getStoredModePreference(), '3d');

  // Set and retrieve '2d'
  setStoredModePreference('2d');
  assert.equal(getStoredModePreference(), '2d');

  // Set and retrieve 'auto'
  setStoredModePreference('auto');
  assert.equal(getStoredModePreference(), 'auto');

  // Corrupted / invalid value in localStorage
  store.set('the_realm_render_mode_pref', 'malformed_value');
  assert.equal(getStoredModePreference(), 'auto', 'Invalid preference must safely fall back to auto');

  // Storage throwing (e.g. Safari Private Browsing quota error)
  globalThis.localStorage.getItem = () => {
    throw new Error('SecurityError: The operation is insecure.');
  };
  assert.equal(getStoredModePreference(), 'auto', 'Storage exceptions must be swallowed safely');
});

// ------------------------------------------------------------------------------
// 3. Hardware Profiler & Tiering Engine Tests
// ------------------------------------------------------------------------------

test('profileDeviceCapabilities: SSR fallback matches DEFAULT_SSR_PROFILE', () => {
  delete globalThis.window;
  delete globalThis.document;

  const profile = profileDeviceCapabilities();
  assert.deepEqual(profile, DEFAULT_SSR_PROFILE);
});

test('profileDeviceCapabilities: Explicit 2D mode preserves hardware capability tier while setting effectiveMode 2D and effectiveTier 0', () => {
  const mockGL = {
    MAX_TEXTURE_SIZE: 0x0d33,
    MAX_DRAW_BUFFERS: 0x8824,
    RENDERER: 0x1f01,
    getParameter: (param) => (param === 0x0d33 ? 8192 : 4),
    getExtension: (name) => (name === 'WEBGL_lose_context' ? { loseContext() {} } : null),
  };
  globalThis.window = {
    innerWidth: 2560,
    devicePixelRatio: 1,
    matchMedia: () => ({ matches: false }),
  };
  globalThis.document = {
    createElement: () => ({
      getContext: (type) => (type === 'webgl2' ? mockGL : null),
      remove() {},
    }),
  };
  mockNavigator({ hardwareConcurrency: 16, deviceMemory: 16 });
  resetWebGLCapabilityCache();

  const profile = profileDeviceCapabilities('2d');
  assert.equal(profile.effectiveMode, '2d', 'Must switch to 2D mode');
  assert.equal(profile.effectiveTier, 'tier-0', 'Effective rendering tier must be tier-0 (Semantic 2D)');
  assert.equal(profile.tier, 'tier-3', 'Hardware capability must remain Tier 3 and not be falsely degraded');
  assert.equal(profile.selectedMode, '2d');
  assert.match(profile.reason, /chose 2D mode/i);
});

test('profileDeviceCapabilities: Missing WebGL forces Tier 0 and 2D mode even if user requested 3D', () => {
  globalThis.window = {
    innerWidth: 1920,
    devicePixelRatio: 1,
    matchMedia: () => ({ matches: false }),
  };
  globalThis.document = {
    createElement: () => ({
      getContext: () => null, // No WebGL
      remove() {},
    }),
  };
  mockNavigator({ hardwareConcurrency: 16 });
  resetWebGLCapabilityCache();

  const profile = profileDeviceCapabilities('3d');
  assert.equal(profile.effectiveMode, '2d', 'Cannot enable 3D mode if WebGL is unavailable');
  assert.equal(profile.tier, 'tier-0');
  assert.equal(profile.isWebGLSupported, false);
  assert.match(profile.reason, /WebGL is not supported/i);
});

test('profileDeviceCapabilities: prefers-reduced-motion is captured without demoting hardware tier', () => {
  const mockGL = {
    MAX_TEXTURE_SIZE: 0x0d33,
    MAX_DRAW_BUFFERS: 0x8824,
    RENDERER: 0x1f01,
    getParameter: () => 4096,
    getExtension: (name) => {
      if (name === 'WEBGL_lose_context') return { loseContext() {} };
      return null;
    },
  };
  globalThis.window = {
    innerWidth: 1920,
    devicePixelRatio: 1,
    matchMedia: (query) => ({
      matches: query.includes('prefers-reduced-motion'),
    }),
  };
  globalThis.document = {
    createElement: () => ({
      getContext: () => mockGL,
      remove() {},
    }),
  };
  mockNavigator({ hardwareConcurrency: 8, deviceMemory: 8 });
  resetWebGLCapabilityCache();

  const profile = profileDeviceCapabilities('auto');
  // Motion preference is strictly orthogonal to hardware tier:
  assert.equal(profile.isReducedMotion, true, 'Reduced motion flag must be captured');
  assert.notEqual(profile.tier, 'tier-0', 'Hardware tier must reflect hardware specs, not motion preferences');
  assert.equal(profile.effectiveMode, '3d', 'Allows static 3D presentation when WebGL is capable');

  // Explicit 2D mode remains preserved
  const explicit2D = profileDeviceCapabilities('2d');
  assert.equal(explicit2D.effectiveMode, '2d');
  assert.equal(explicit2D.effectiveTier, 'tier-0');
  assert.notEqual(explicit2D.tier, 'tier-0');
});

test('profileDeviceCapabilities: High-performance hardware maps to Tier 3', () => {
  const mockGL = {
    MAX_TEXTURE_SIZE: 0x0d33,
    MAX_DRAW_BUFFERS: 0x8824,
    RENDERER: 0x1f01,
    getParameter(param) {
      if (param === 0x0d33) return 8192; // 8K textures
      return 4;
    },
    getExtension: (name) => {
      if (name === 'WEBGL_lose_context') return { loseContext() {} };
      return null;
    },
  };
  globalThis.window = {
    innerWidth: 2560,
    devicePixelRatio: 1,
    matchMedia: () => ({ matches: false }),
  };
  globalThis.document = {
    createElement: () => ({
      getContext: (type) => (type === 'webgl2' ? mockGL : null),
      remove() {},
    }),
  };
  mockNavigator({
    hardwareConcurrency: 16, // High CPU
    deviceMemory: 16,        // High RAM
    maxTouchPoints: 0,
  });
  resetWebGLCapabilityCache();

  const profile = profileDeviceCapabilities('auto');
  assert.equal(profile.effectiveMode, '3d');
  assert.equal(profile.tier, 'tier-3');
  assert.equal(profile.isWebGL2, true);
  assert.match(profile.reason, /Tier 3 High-Performance/i);
});

test('profileDeviceCapabilities: Balanced hardware maps to Tier 2', () => {
  const mockGL = {
    MAX_TEXTURE_SIZE: 0x0d33,
    MAX_DRAW_BUFFERS: 0x8824,
    RENDERER: 0x1f01,
    getParameter(param) {
      if (param === 0x0d33) return 4096;
      return 1;
    },
    getExtension: (name) => {
      if (name === 'WEBGL_lose_context') return { loseContext() {} };
      return null;
    },
  };
  globalThis.window = {
    innerWidth: 1366,
    devicePixelRatio: 1,
    matchMedia: () => ({ matches: false }),
  };
  globalThis.document = {
    createElement: () => ({
      getContext: (type) => (type === 'webgl2' ? mockGL : null),
      remove() {},
    }),
  };
  mockNavigator({
    hardwareConcurrency: 4,
    deviceMemory: 4,
    maxTouchPoints: 0,
  });
  resetWebGLCapabilityCache();

  const profile = profileDeviceCapabilities('auto');
  assert.equal(profile.effectiveMode, '3d');
  assert.equal(profile.tier, 'tier-2');
  assert.match(profile.reason, /Tier 2 Balanced/i);
});

test('profileDeviceCapabilities: Constrained hardware maps to Tier 1', () => {
  const mockGL = {
    MAX_TEXTURE_SIZE: 0x0d33,
    getParameter: () => 2048, // Low texture limit
    getExtension: (name) => {
      if (name === 'WEBGL_lose_context') return { loseContext() {} };
      return null;
    },
  };
  globalThis.window = {
    innerWidth: 375, // Mobile width
    devicePixelRatio: 2,
    matchMedia: () => ({ matches: false }),
  };
  globalThis.document = {
    createElement: () => ({
      // WebGL 1 only
      getContext: (type) => (type === 'webgl' ? mockGL : null),
      remove() {},
    }),
  };
  mockNavigator({
    hardwareConcurrency: 2,
    deviceMemory: 2,
    maxTouchPoints: 5,
  });
  resetWebGLCapabilityCache();

  const profile = profileDeviceCapabilities('auto');
  assert.equal(profile.effectiveMode, '3d');
  assert.equal(profile.tier, 'tier-1');
  assert.equal(profile.isWebGL2, false);
  assert.match(profile.reason, /Tier 1 Budget Device/i);
});
