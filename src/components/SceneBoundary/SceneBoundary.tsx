import { Component } from "react";
import type { SceneBoundaryProps, SceneBoundaryState } from "./SceneBoundary.types";

export class SceneBoundary extends Component<SceneBoundaryProps, SceneBoundaryState> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
