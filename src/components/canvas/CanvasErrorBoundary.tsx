// ==============================================================================
// THE REALM — Canvas Error Boundary
// Catches WebGL initialization failures and gracefully falls back to 2D Mode.
// ==============================================================================

'use client';

import React, { Component, type ReactNode } from 'react';
import { usePortfolioStore } from '@/stores/portfolioStore';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string | null;
}

export class CanvasErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, errorMessage: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'WebGL initialization error',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.warn('[THE REALM] WebGL Canvas failure caught by Error Boundary:', error, info);
    // Smoothly downgrade to 2D Semantic Mode
    try {
      usePortfolioStore.getState().setExperienceMode('2d');
      usePortfolioStore.getState().setWebGLSupported(false);
    } catch {
      // Store update resilience
    }
  }

  render(): ReactNode {
    if (this.state.hasError) {
      // Return null so the pure semantic 2D track seamlessly handles display
      return null;
    }
    return this.props.children;
  }
}
