import { describe, expect, it } from "vitest";

import { searches, type SearchId } from "./catalog";
import { graphs } from "./graphs";
import { traceSearch } from "./search";

const algorithms = Object.keys(searches) as SearchId[];
const detour = graphs["weighted-detour"];

it("BFS finds the fewest-hop route even when its cost is higher", () => {
  const frames = traceSearch("breadth-first-search", detour, "A", "F");

  expect(frames[1]).toMatchObject({ active: "A", frontier: ["B", "D"], visited: ["A"] });
  expect(frames.at(-1)).toMatchObject({ state: "found", path: ["A", "B", "F"], cost: 13 });
});

it("DFS explores a branch before backtracking to the remaining frontier", () => {
  const frames = traceSearch("depth-first-search", detour, "A", "F");

  expect(frames[1]).toMatchObject({ active: "A", frontier: ["B", "D"], visited: ["A"] });
  expect(frames.at(-1)).toMatchObject({
    state: "found",
    visited: ["A", "B", "C", "F"],
    path: ["A", "B", "C", "F"],
    cost: 14,
  });
});

it("Dijkstra and A* find the longer route with the lowest total cost", () => {
  for (const algorithm of ["dijkstra", "a-star"] as const) {
    const frames = traceSearch(algorithm, detour, "A", "F");
    expect(frames.at(-1)).toMatchObject({
      state: "found",
      path: ["A", "D", "E", "G", "F"],
      cost: 6,
    });
  }
});

it("A* uses the estimate to reach the goal before exploring a detour", () => {
  const aStar = traceSearch("a-star", detour, "A", "F").at(-1);
  const dijkstra = traceSearch("dijkstra", detour, "A", "F").at(-1);

  expect(aStar?.visited).toEqual(["A", "D", "E", "G", "F"]);
  expect(dijkstra?.visited).toEqual(["A", "D", "E", "G", "C", "F"]);
});

it("A* matches Dijkstra for every pair of nodes in the presets", () => {
  for (const graph of Object.values(graphs)) {
    for (const { id: start } of graph.nodes) {
      for (const { id: goal } of graph.nodes) {
        const dijkstra = traceSearch("dijkstra", graph, start, goal).at(-1)!;
        const aStar = traceSearch("a-star", graph, start, goal).at(-1)!;
        expect(aStar).toMatchObject({ state: dijkstra.state, cost: dijkstra.cost });
      }
    }
  }
});

describe.each(algorithms)("%s", (algorithm) => {
  it("reports unreachable and shows the exhausted frontier", () => {
    const frames = traceSearch(algorithm, graphs.disconnected, "A", "F");
    expect(frames.at(-1)).toMatchObject({
      state: "unreachable",
      frontier: [],
      path: [],
      cost: null,
    });
    expect([...frames.at(-1)!.visited].sort()).toEqual(["A", "B", "C"]);
  });

  it("recognizes the start node as a zero-cost path to itself", () => {
    const frames = traceSearch(algorithm, detour, "A", "A");
    expect(frames.at(-1)).toMatchObject({
      state: "found",
      frontier: [],
      visited: ["A"],
      path: ["A"],
      cost: 0,
    });
  });

  it("shows distinct visitors and pending nodes in each frame", () => {
    for (const frame of traceSearch(algorithm, detour, "A", "F")) {
      expect(new Set(frame.visited).size).toBe(frame.visited.length);
      expect(new Set(frame.frontier).size).toBe(frame.frontier.length);
      expect(frame.frontier.some((id) => frame.visited.includes(id))).toBe(false);
    }
  });
});
