export type Position = readonly [number, number, number];

export interface GraphNode {
  id: string;
  position: Position;
}

export interface GraphEdge {
  from: string;
  to: string;
  weight: number;
}

export interface Graph {
  name: string;
  start: string;
  goal: string;
  nodes: readonly GraphNode[];
  edges: readonly GraphEdge[];
}

export const graphs = {
  "weighted-detour": {
    name: "Weighted detour",
    start: "A",
    goal: "F",
    nodes: [
      { id: "A", position: [-4.1, 0.25, 0.1] },
      { id: "B", position: [-1.8, 0.5, -2.3] },
      { id: "C", position: [1.2, 0.85, -2.6] },
      { id: "D", position: [-2.65, 0.2, 2.45] },
      { id: "E", position: [-0.1, 0.35, 1.9] },
      { id: "F", position: [4, 0.5, -0.7] },
      { id: "G", position: [2.5, 0.25, 2.35] },
    ],
    edges: [
      { from: "A", to: "B", weight: 7 },
      { from: "A", to: "D", weight: 1 },
      { from: "B", to: "C", weight: 3 },
      { from: "B", to: "F", weight: 6 },
      { from: "C", to: "F", weight: 4 },
      { from: "C", to: "E", weight: 3 },
      { from: "D", to: "E", weight: 2 },
      { from: "E", to: "G", weight: 1 },
      { from: "G", to: "F", weight: 2 },
    ],
  },
  "branching-network": {
    name: "Branching network",
    start: "A",
    goal: "H",
    nodes: [
      { id: "A", position: [-4, 0.3, 0.1] },
      { id: "B", position: [-2.35, 0.3, -2.1] },
      { id: "C", position: [-2.55, 0.65, 2.4] },
      { id: "D", position: [0.1, 0.55, -2.5] },
      { id: "E", position: [-0.1, 0.2, 1.1] },
      { id: "F", position: [2.1, 0.7, -1.8] },
      { id: "G", position: [2, 0.4, 2.4] },
      { id: "H", position: [4, 0.45, 0.1] },
    ],
    edges: [
      { from: "A", to: "B", weight: 2 },
      { from: "A", to: "C", weight: 2 },
      { from: "B", to: "D", weight: 3 },
      { from: "B", to: "E", weight: 5 },
      { from: "C", to: "E", weight: 1 },
      { from: "D", to: "F", weight: 3 },
      { from: "E", to: "G", weight: 2 },
      { from: "F", to: "H", weight: 4 },
      { from: "G", to: "H", weight: 2 },
    ],
  },
  disconnected: {
    name: "Disconnected groups",
    start: "A",
    goal: "F",
    nodes: [
      { id: "A", position: [-4.1, 0.2, 0.1] },
      { id: "B", position: [-1.6, 0.6, -1.8] },
      { id: "C", position: [-1.5, 0.35, 2.3] },
      { id: "D", position: [0.8, 0.3, 0.2] },
      { id: "E", position: [3.4, 0.8, -2.2] },
      { id: "F", position: [3.8, 0.3, 2.2] },
    ],
    edges: [
      { from: "A", to: "B", weight: 2 },
      { from: "A", to: "C", weight: 3 },
      { from: "B", to: "C", weight: 1 },
      { from: "D", to: "E", weight: 2 },
      { from: "E", to: "F", weight: 2 },
    ],
  },
} as const satisfies Record<string, Graph>;

export type GraphId = keyof typeof graphs;

export const distance = (a: Position, b: Position) =>
  Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
