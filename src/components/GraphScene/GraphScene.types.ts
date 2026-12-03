import type { Graph } from "../../algorithms/graphs";
import type { SearchFrame } from "../../algorithms/search";

export interface GraphSceneProps {
  graph: Graph;
  start: string;
  goal: string;
  frame: SearchFrame;
}
