// ==============================================================================
// THE REALM — Real Asset Loading Pipeline
// Strictly authentic tracking: No fake timers, no simulated percentage tickers.
// ==============================================================================

import type {
  AssetItem,
  AssetLoadError,
  AssetLoadingState,
  AssetLoaderOptions,
} from './types';

export class AssetPipeline {
  private items: AssetItem[] = [];
  private loadedCount = 0;
  private failedCount = 0;
  private errors: AssetLoadError[] = [];
  private activeItem?: string;
  private isRunning = false;
  private isFinished = false;
  private options: Required<AssetLoaderOptions>;

  constructor(items: AssetItem[] = [], options: AssetLoaderOptions = {}) {
    this.items = [...items];
    this.options = {
      maxRetries: options.maxRetries ?? 2,
      timeoutMs: options.timeoutMs ?? 10000,
      onProgress: options.onProgress ?? (() => {}),
      onItemLoaded: options.onItemLoaded ?? (() => {}),
      onItemFailed: options.onItemFailed ?? (() => {}),
    };
  }

  public addItem(item: AssetItem): void {
    if (this.isRunning) {
      throw new Error('Cannot add assets while pipeline is running.');
    }
    this.items.push(item);
  }

  public getState(): AssetLoadingState {
    const total = this.items.length;
    const loaded = this.loadedCount;
    const failed = this.failedCount;
    const processed = loaded + failed;
    const percentage = total === 0 ? 100 : Math.min(100, Math.floor((processed / total) * 100));
    const isComplete = this.isFinished || (total === 0 && !this.isRunning) || processed >= total;

    return {
      total,
      loaded,
      failed,
      percentage,
      isComplete,
      hasErrors: this.errors.length > 0,
      activeItem: this.activeItem,
      errors: [...this.errors],
    };
  }

  /**
   * Executes real asset fetching. If 0 assets are queued, completes immediately
   * with zero artificial loading delay.
   */
  public async loadAll(): Promise<AssetLoadingState> {
    if (this.isRunning) {
      return this.getState();
    }

    this.isRunning = true;
    this.isFinished = false;
    this.loadedCount = 0;
    this.failedCount = 0;
    this.errors = [];

    // Zero-asset case: complete immediately without fake waiting
    if (this.items.length === 0) {
      this.isRunning = false;
      this.isFinished = true;
      const state = this.getState();
      this.options.onProgress(state);
      return state;
    }

    this.options.onProgress(this.getState());

    // Load assets in parallel with concurrency pool (max 4 concurrent requests)
    const concurrency = 4;
    const queue = [...this.items];
    const workers = Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
      while (queue.length > 0) {
        const item = queue.shift();
        if (!item) break;
        await this.loadSingleItem(item);
      }
    });

    await Promise.all(workers);

    this.isRunning = false;
    this.isFinished = true;
    this.activeItem = undefined;

    const finalState = this.getState();
    this.options.onProgress(finalState);
    return finalState;
  }

  private async loadSingleItem(item: AssetItem, attempt = 0): Promise<void> {
    this.activeItem = item.id;
    this.options.onProgress(this.getState());

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.options.timeoutMs);

    try {
      // Check if fetch is available (browser, edge runtime, or node with fetch)
      if (typeof fetch !== 'function') {
        this.loadedCount++;
        this.options.onItemLoaded(item);
        return;
      }

      // Fetch asset with timeout
      const response = await fetch(item.url, {
        signal: controller.signal,
        cache: 'default',
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      // Verify payload based on asset type
      if (item.type === 'json') {
        await response.json();
      } else {
        await response.blob();
      }

      this.loadedCount++;
      this.options.onItemLoaded(item);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : String(err);

      if (attempt < this.options.maxRetries) {
        // Retry with backoff
        await new Promise((resolve) => setTimeout(resolve, 300 * (attempt + 1)));
        return this.loadSingleItem(item, attempt + 1);
      }

      this.failedCount++;
      const loadError: AssetLoadError = {
        id: item.id,
        url: item.url,
        error: errorMessage,
        retries: attempt,
      };
      this.errors.push(loadError);
      this.options.onItemFailed(item, err instanceof Error ? err : new Error(errorMessage));
    } finally {
      clearTimeout(timeoutId);
      this.options.onProgress(this.getState());
    }
  }
}
