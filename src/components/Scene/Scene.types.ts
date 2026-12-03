import type { OrbitControls } from "@react-three/drei";
import type { ComponentRef, ReactNode } from "react";
import type { Position } from "../../algorithms/graphs";

export type Orbit = ComponentRef<typeof OrbitControls>;
export interface SceneProps {
  children: ReactNode;
  label: string;
  position: Position;
  target: Position;
  width: number;
  height: number;
  className: string;
  badge?: ReactNode;
}
