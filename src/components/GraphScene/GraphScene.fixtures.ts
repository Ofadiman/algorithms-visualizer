import { graphs } from "../../algorithms/graphs";
import { traceSearch } from "../../algorithms/search";

export const graph = graphs["weighted-detour"];
const frames = traceSearch("dijkstra", graph, graph.start, graph.goal);
export const readyFrame = frames[0];
export const foundFrame = frames.at(-1)!;
