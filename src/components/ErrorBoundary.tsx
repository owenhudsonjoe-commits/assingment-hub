import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: { componentStack: string }) {
    console.error("App crashed:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#0f172a",
            color: "#e2e8f0",
            fontFamily: "sans-serif",
            padding: "2rem",
            textAlign: "center",
          }}
        >
          <h1 style={{ fontSize: "1.5rem", marginBottom: "1rem", color: "#4ade80" }}>
            AssignEarn
          </h1>
          <p style={{ marginBottom: "0.5rem", opacity: 0.8 }}>
            Something went wrong while loading the app.
          </p>
          <pre
            style={{
              background: "#1e293b",
              padding: "1rem",
              borderRadius: "0.5rem",
              fontSize: "0.75rem",
              maxWidth: "600px",
              overflow: "auto",
              color: "#f87171",
              marginTop: "1rem",
            }}
          >
            {this.state.error?.message}
          </pre>
          <button
            onClick={() => window.location.reload()}
            style={{
              marginTop: "1.5rem",
              padding: "0.75rem 2rem",
              background: "#4ade80",
              color: "#0f172a",
              border: "none",
              borderRadius: "0.5rem",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Reload
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
