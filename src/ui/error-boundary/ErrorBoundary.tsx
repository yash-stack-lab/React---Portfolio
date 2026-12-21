import type { ReactNode } from "react";
import { Component } from "react";

export interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: (error: Error, reset: () => void) => ReactNode;
}

export interface ErrorBoundaryState {
  error: Error | null;
}

/**
 * Catches render errors in its child tree so a single broken section
 * doesn't take down the whole config page. Provides a reset button to
 * attempt recovery.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(_error: Error): ErrorBoundaryState {
    return { error: _error };
  }

  handleReset = () => {
    this.setState({ error: null });
  };

  render() {
    const { error } = this.state;

    if (error) {
      const { fallback } = this.props;
      if (fallback) {
        return fallback(error, this.handleReset);
      }
      return (
        <div
          role="alert"
          style={{
            padding: "var(--ui-s-4)",
            color: "var(--ui-ink)",
            background: "var(--ui-surface-alt)",
            border: "1px solid var(--ui-line)",
            borderRadius: "var(--ui-radius)",
          }}
        >
          <h3 style={{ margin: "0 0 var(--ui-s-2) 0" }}>
            Something went wrong in this section.
          </h3>
          <p style={{ margin: "0 0 var(--ui-s-3) 0", fontSize: "var(--ui-t-body-2)" }}>
            {error.message}
          </p>
          <button
            onClick={this.handleReset}
            style={{
              background: "var(--ui-link)",
              color: "var(--ui-paper)",
              border: "none",
              padding: "var(--ui-sp-2) var(--ui-sp-4)",
              borderRadius: "var(--ui-radius)",
              cursor: "pointer",
              fontSize: "var(--ui-t-body-2)",
            }}
          >
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
