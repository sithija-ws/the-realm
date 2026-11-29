// ==============================================================================
// THE REALM — WebGL2 Capability Detection Utility
// ==============================================================================

export interface WebGLCapability {
  isSupported: boolean;
  isWebGL2: boolean;
  renderer: string | null;
  maxTextureSize: number;
  maxDrawBuffers: number;
  isSoftwareRenderer: boolean;
}

// In-memory cached result to avoid creating multiple temporary contexts
let cachedCapability: WebGLCapability | null = null;

const DEFAULT_UNSUPPORTED: WebGLCapability = {
  isSupported: false,
  isWebGL2: false,
  renderer: null,
  maxTextureSize: 0,
  maxDrawBuffers: 0,
  isSoftwareRenderer: false,
};

/**
 * Probes browser WebGL2 capability safely and releases the WebGL context
 * immediately to prevent context leaks or resource hogging during profiling.
 */
export function detectWebGLCapability(forceRecheck: boolean = false): WebGLCapability {
  // 1. Guard against Server-Side Rendering
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return DEFAULT_UNSUPPORTED;
  }

  // 2. Return cached result if already detected
  if (cachedCapability && !forceRecheck) {
    return cachedCapability;
  }

  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;

  let gl: WebGL2RenderingContext | WebGLRenderingContext | null = null;
  let isWebGL2 = false;

  try {
    // Attempt WebGL2 first
    gl = canvas.getContext('webgl2', {
      failIfMajorPerformanceCaveat: false,
      powerPreference: 'default',
    }) as WebGL2RenderingContext | null;

    if (gl) {
      isWebGL2 = true;
    } else {
      // Fallback probe for WebGL1
      gl = (canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;
    }

    if (!gl) {
      cachedCapability = DEFAULT_UNSUPPORTED;
      return cachedCapability;
    }

    // Probe parameters safely
    const maxTextureSize = gl.getParameter(gl.MAX_TEXTURE_SIZE) || 2048;
    const maxDrawBuffers = isWebGL2
      ? (gl as WebGL2RenderingContext).getParameter((gl as WebGL2RenderingContext).MAX_DRAW_BUFFERS) || 1
      : 1;

    // Safely probe unmasked renderer if debug extension is allowed by browser
    let renderer: string | null = null;
    let isSoftware = false;

    try {
      const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
      if (debugExt && 'UNMASKED_RENDERER_WEBGL' in debugExt) {
        const val = gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL);
        if (typeof val === 'string') {
          renderer = val;
        }
      }
    } catch {
      // Browsers with strict privacy protections may throw or block debug extension
      renderer = null;
    }

    // Fallback to standard renderer if unmasked is blocked
    if (!renderer) {
      try {
        const val = gl.getParameter(gl.RENDERER);
        if (typeof val === 'string') {
          renderer = val;
        }
      } catch {
        renderer = null;
      }
    }

    // Detect software emulated renderers (SwiftShader, llvmpipe, etc.)
    if (typeof renderer === 'string') {
      const lower = renderer.toLowerCase();
      if (
        lower.includes('swiftshader') ||
        lower.includes('llvmpipe') ||
        lower.includes('software') ||
        lower.includes('microsoft basic render')
      ) {
        isSoftware = true;
      }
    }

    cachedCapability = {
      isSupported: true,
      isWebGL2,
      renderer,
      maxTextureSize,
      maxDrawBuffers,
      isSoftwareRenderer: isSoftware,
    };
  } catch {
    cachedCapability = DEFAULT_UNSUPPORTED;
  } finally {
    // Cleanly destroy and release the WebGL context immediately
    try {
      if (gl) {
        const loseContextExt = gl.getExtension('WEBGL_lose_context');
        if (loseContextExt) {
          loseContextExt.loseContext();
        }
      }
    } catch {
      // Ignore errors during context release
    }
    // Detach and dereference temporary canvas
    gl = null;
    canvas.remove();
  }

  return cachedCapability;
}

/**
 * Resets the cached capability (used for test suites or after WebGL context restoration)
 */
export function resetWebGLCapabilityCache(): void {
  cachedCapability = null;
}
