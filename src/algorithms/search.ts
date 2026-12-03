import type { SearchId } from "./catalog";
import { distance, type Graph } from "./graphs";

type SearchState = "ready" | "visit" | "found" | "unreachable";

export interface SearchFrame {
  state: SearchState;
  frontier: readonly string[];
  visited: readonly string[];
  active: string | null;
  path: readonly string[];
  cost: number | null;
  message: string;
}

interface Neighbor {
  id: string;
  weight: number;
}

interface Candidate {
  id: string;
  parent: string | null;
  cost: number;
  priority: number;
}

function getAdjacency(graph: Graph) {
  const adjacency = new Map<string, Neighbor[]>(graph.nodes.map(({ id }) => [id, []]));

  for (const { from, to, weight } of graph.edges) {
    adjacency.get(from)?.push({ id: to, weight });
    adjacency.get(to)?.push({ id: from, weight });
  }

  return adjacency;
}

function getEstimate(graph: Graph, goal: string) {
  const positions = new Map(graph.nodes.map(({ id, position }) => [id, position]));
  const goalPosition = positions.get(goal);
  let scale = Infinity;

  for (const { from, to, weight } of graph.edges) {
    const start = positions.get(from);
    const end = positions.get(to);
    if (!start || !end) continue;

    const length = distance(start, end);
    if (length > 0) scale = Math.min(scale, weight / length);
  }

  return (id: string) => {
    const position = positions.get(id);
    return position && goalPosition && Number.isFinite(scale)
      ? distance(position, goalPosition) * scale
      : 0;
  };
}

function restorePath(goal: string, parents: Map<string, string>) {
  const path = [];
  for (let node: string | undefined = goal; node !== undefined; node = parents.get(node))
    path.push(node);
  return path.reverse();
}

export function traceSearch(
  algorithm: SearchId,
  graph: Graph,
  start: string,
  goal: string,
): SearchFrame[] {
  const adjacency = getAdjacency(graph);
  const weighted = algorithm === "dijkstra" || algorithm === "a-star";
  const depthFirst = algorithm === "depth-first-search";
  const estimate = algorithm === "a-star" ? getEstimate(graph, goal) : () => 0;
  const frontier: Candidate[] = [{ id: start, parent: null, cost: 0, priority: estimate(start) }];
  const visited = new Set<string>();
  const parents = new Map<string, string>();
  const bestCost = new Map([[start, 0]]);
  const frames: SearchFrame[] = [];

  function record(
    state: SearchState,
    message: string,
    active: string | null = null,
    path: string[] = [],
  ) {
    const cost = path.length
      ? path.slice(1).reduce((total, id, index) => {
          const edge = adjacency.get(path[index])?.find((neighbor) => neighbor.id === id);
          return total + (edge?.weight ?? 0);
        }, 0)
      : null;

    const pending = depthFirst ? [...frontier].reverse() : frontier;
    frames.push({
      state,
      frontier: [...new Set(pending.map(({ id }) => id).filter((id) => !visited.has(id)))],
      visited: [...visited],
      active,
      path,
      cost,
      message,
    });
  }

  record("ready", `Play or step forward to search from ${start} to ${goal}.`);

  while (frontier.length) {
    const next = depthFirst ? frontier.pop()! : frontier.shift()!;
    if (visited.has(next.id)) continue;

    visited.add(next.id);
    if (next.parent !== null) parents.set(next.id, next.parent);

    if (next.id === goal) {
      const path = restorePath(goal, parents);
      record("found", `Reached ${goal} from ${start}.`, next.id, path);
      return frames;
    }

    const neighbors = adjacency.get(next.id) ?? [];
    for (const { id, weight } of depthFirst ? [...neighbors].reverse() : neighbors) {
      if (visited.has(id)) continue;

      const cost = next.cost + (weighted ? weight : 1);
      if (!depthFirst && cost >= (bestCost.get(id) ?? Infinity)) continue;

      bestCost.set(id, cost);
      frontier.push({ id, parent: next.id, cost, priority: cost + estimate(id) });
    }

    if (weighted) frontier.sort((a, b) => a.priority - b.priority);

    let message = `Visit ${next.id}.`;
    if (algorithm === "dijkstra") message = `Visit ${next.id} with a total cost of ${next.cost}.`;
    if (algorithm === "a-star") {
      message = `Visit ${next.id}. Cost so far ${next.cost}, estimated cost to the goal ${estimate(next.id).toFixed(1)}.`;
    }
    record("visit", message, next.id);
  }

  record("unreachable", `No path connects ${start} to ${goal}.`);
  return frames;
}
