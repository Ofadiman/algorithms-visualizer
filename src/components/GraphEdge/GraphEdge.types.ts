import type { Position } from "../../algorithms/graphs";

export interface GraphEdgeProps {
  from: Position;
  to: Position;
  weight: number;
  onPath: boolean;
}
