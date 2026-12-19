import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error?.message || 'An unexpected error occurred.' };
  }

  componentDidCatch(error: Error) {
    console.error('Application boundary caught error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF9F6] text-[#161917] flex items-center justify-center px-6">
          <div className="max-w-lg w-full border border-[#DFDCD3] bg-white p-8">
            <h1 className="text-2xl font-bold text-[#113224] mb-3">
              Unable to render this view
            </h1>
            <p className="text-sm text-[#5C635F] mb-6 leading-relaxed">
              We encountered an unexpected application error. You can reload the page or return to
              the Solar Bhavan home screen.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 text-sm font-semibold bg-[#113224] text-[#FAF9F6] hover:bg-[#184532] transition-colors"
              >
                Reload Page
              </button>
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, message: '' });
                  window.location.hash = '';
                }}
                className="px-5 py-2.5 text-sm font-semibold border border-[#113224] text-[#113224] hover:bg-[#F2F0EA] transition-colors"
              >
                Return Home
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
