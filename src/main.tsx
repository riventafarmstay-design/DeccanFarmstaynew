import {Component, type ErrorInfo, type ReactNode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{children: ReactNode}, ErrorBoundaryState> {
  state: ErrorBoundaryState = {hasError: false};

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('DeccanFarmstay render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F8F7F4] text-[#1A1A1A] flex items-center justify-center px-6 py-12">
          <div className="max-w-md w-full bg-white border border-[#E5E1D9] rounded-xl p-8 text-center">
            <h1 className="font-serif text-3xl font-medium">DeccanFarmstay</h1>
            <p className="mt-3 text-sm text-[#5A5A5A] leading-relaxed">
              Something interrupted loading the page. Please refresh your browser, or contact us
              directly for bookings.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="w-full px-5 py-2.5 text-sm font-medium rounded-md bg-[#1A1A1A] text-white hover:bg-[#333333] cursor-pointer"
              >
                Reload Page
              </button>
              <a
                href="https://wa.me/919346123497"
                className="w-full px-5 py-2.5 text-sm font-medium rounded-md border border-[#E5E1D9] text-[#1A1A1A] hover:bg-[#F8F7F4]"
              >
                WhatsApp +91 93461 23497
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  );
}
