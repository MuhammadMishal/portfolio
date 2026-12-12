import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface State {
  hasError: boolean;
}

/** Catches render errors so a bug never leaves visitors with a blank screen. */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Portfolio crashed:", error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <main className="grid min-h-screen place-items-center bg-bg px-6 text-center text-fg">
        <div className="max-w-md">
          <AlertTriangle className="mx-auto size-10 text-warn" aria-hidden="true" />
          <h1 className="mt-6 font-display text-2xl font-semibold">Something went wrong</h1>
          <p className="mt-3 text-muted">
            The page hit an unexpected error. Reloading usually fixes it.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-fg px-6 text-sm font-medium text-bg"
          >
            <RefreshCw className="size-4" aria-hidden="true" /> Reload page
          </button>
        </div>
      </main>
    );
  }
}
