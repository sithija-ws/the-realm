// ==============================================================================
// THE REALM — Asset Loading Architecture Types
// ==============================================================================

export type AssetType = 'texture' | 'font' | 'shader' | 'json' | 'binary' | 'image';

export interface AssetItem {
  id: string;
  url: string;
  type: AssetType;
  required?: boolean;
  priority?: number;
}

export interface AssetLoadError {
  id: string;
  url: string;
  error: string;
  retries: number;
}

export interface AssetLoadingState {
  total: number;
  loaded: number;
  failed: number;
  percentage: number;
  isComplete: boolean;
  hasErrors: boolean;
  activeItem?: string;
  errors: AssetLoadError[];
}

export interface AssetLoaderOptions {
  maxRetries?: number;
  timeoutMs?: number;
  onProgress?: (state: AssetLoadingState) => void;
  onItemLoaded?: (item: AssetItem) => void;
  onItemFailed?: (item: AssetItem, error: Error) => void;
}
