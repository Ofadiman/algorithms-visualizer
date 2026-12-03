import type { Position } from "../../algorithms/graphs";

export interface GraphLabelProps {
  text: string;
  color: string;
  secondColor?: string;
  position: Position;
  size: number;
}
