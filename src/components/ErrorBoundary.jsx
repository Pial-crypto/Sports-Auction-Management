// src/components/ErrorBoundary.jsx
"use client";
import React from "react";
import { getLogger } from "@/lib/logger";

const logger = getLogger({ component: "ErrorBoundary" });

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    logger.error("component.crash", { message: error?.message, stack: error?.stack, componentStack: errorInfo?.componentStack });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    if (typeof this.props.onReset === "function") this.props.onReset();
  };

  render() {
    if (this.state.hasError) {
      if (typeof this.props.fallback === "function") {
        return this.props.fallback({ error: this.state.error, reset: this.handleReset });
      }
      return (
        <div role="alert" style={{ padding: 24, textAlign: "center" }}>
          <h2>Something went wrong.</h2>
          <p>{this.state.error?.message || "An unexpected error occurred."}</p>
          <button onClick={this.handleReset} type="button">Try again</button>
        </div>
      );
    }
    return this.props.children;
  }
}

