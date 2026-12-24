"use client";

import { Component, type ReactNode } from "react";

/** If WebGL is missing or a scene crashes, show the fallback instead of breaking the page. */
export default class SceneBoundary extends Component<{ fallback?: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}
