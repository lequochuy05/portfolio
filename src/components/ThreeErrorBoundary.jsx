import { Component } from 'react';

const isUnclearableError = (error) => {
  const message = `${error?.name ?? ''} ${error?.message ?? ''}`;
  return /ChunkLoadError|dynamically imported module|Importing a module script failed|useVideoTexture|HTMLVideoElement|WebGL|context lost/i.test(
    message,
  );
};

class ThreeErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      attempts: 0,
      retryKey: 0,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) {
      console.error('[3D ErrorBoundary]', error);
    }
  }

  handleRetry = () => {
    const { onRetry } = this.props;
    if (typeof onRetry === 'function') {
      onRetry();
    }

    this.setState((prev) => ({
      hasError: false,
      error: null,
      attempts: prev.attempts + 1,
      retryKey: prev.retryKey + 1,
    }));
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    const { hasError, error, attempts, retryKey } = this.state;
    const { children, title = '3D preview unavailable', requireReload = false, className = '' } = this.props;

    if (hasError) {
      const mustReload = requireReload || attempts >= 1 || isUnclearableError(error);

      return (
        <div
          className={`flex h-full w-full flex-col items-center justify-center gap-4 p-6 text-center ${className}`}
          role="alert"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-300">{title}</p>
          <p className="max-w-xs text-sm leading-6 text-white-600">
            {mustReload
              ? 'This 3D preview failed to load and may be cached. Reload the page to fetch it again.'
              : 'Unable to load the interactive 3D preview right now. You can retry loading it.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {!mustReload && (
              <button type="button" onClick={this.handleRetry} className="btn px-5 py-2 text-xs">
                Try again
              </button>
            )}
            <button
              type="button"
              onClick={this.handleReload}
              className={mustReload ? 'btn px-5 py-2 text-xs' : 'btn-dark px-5 py-2 text-xs'}
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return (
      <div key={retryKey} className="h-full w-full">
        {children}
      </div>
    );
  }
}

export default ThreeErrorBoundary;
