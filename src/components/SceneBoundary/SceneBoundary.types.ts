import type { ReactNode } from "react";

export interface SceneBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}
export interface SceneBoundaryState {
  failed: boolean;
}
