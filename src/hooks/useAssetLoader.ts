// ==============================================================================
// THE REALM — useAssetLoader Hook
// ==============================================================================

'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { AssetPipeline } from '@/lib/assets/assetLoader';
import type { AssetItem, AssetLoadingState, AssetLoaderOptions } from '@/lib/assets/types';

export function useAssetLoader(
  manifest: AssetItem[] = [],
  options: AssetLoaderOptions = {}
) {
  const [state, setState] = useState<AssetLoadingState>({
    total: manifest.length,
    loaded: 0,
    failed: 0,
    percentage: manifest.length === 0 ? 100 : 0,
    isComplete: manifest.length === 0,
    hasErrors: false,
    errors: [],
  });

  const pipelineRef = useRef<AssetPipeline | null>(null);

  const startLoading = useCallback(async () => {
    const pipeline = new AssetPipeline(manifest, {
      ...options,
      onProgress: (updated) => {
        setState(updated);
        options.onProgress?.(updated);
      },
    });
    pipelineRef.current = pipeline;
    return await pipeline.loadAll();
  }, [manifest, options]);

  useEffect(() => {
    startLoading();
  }, [startLoading]);

  return {
    ...state,
    retry: startLoading,
  };
}
