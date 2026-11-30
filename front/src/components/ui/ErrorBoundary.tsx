import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled UI error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 py-20 text-center font-comfortaa">
          <h1 className="text-2xl font-bold text-slate-900">Что-то пошло не так</h1>
          <p className="text-slate-600">Попробуйте обновить страницу.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-xl bg-[#8400FF] px-5 py-2.5 font-medium text-white transition-colors hover:bg-[#a442ff]"
          >
            Обновить страницу
          </button>
        </section>
      );
    }

    return this.props.children;
  }
}
