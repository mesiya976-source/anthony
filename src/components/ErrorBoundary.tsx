import React, { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  public render() {
    if (this.state.hasError) {
      let friendlyMessage = this.state.message;
      try {
        const parsed = JSON.parse(this.state.message) as { error?: string; operationType?: string; path?: string };
        if (parsed && parsed.error) {
          friendlyMessage = `Database ${parsed.operationType || 'operation'} error on ${parsed.path || 'record'}: ${parsed.error}`;
        }
      } catch {
        // Not JSON, keep message as-is
      }

      return (
        <div className="min-h-screen bg-[#060D1E] text-slate-100 flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-[#0D1A38] border border-[#D4AF37]/30 rounded-xl p-8 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#F3D37A]">
              AASH LOFT PESALAI, MANNAR
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">{friendlyMessage}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 bg-[#D4AF37] text-[#060D1E] font-semibold text-sm rounded-lg hover:bg-[#F3D37A] transition-colors"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
