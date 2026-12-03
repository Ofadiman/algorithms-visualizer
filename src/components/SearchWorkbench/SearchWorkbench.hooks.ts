import { useMemo, useState } from "react";
import { graphs, type GraphId } from "../../algorithms/graphs";
import { traceSearch } from "../../algorithms/search";
import { usePlayback } from "../Playback/Playback.hooks";
import type { SearchWorkbenchProps } from "./SearchWorkbench.types";

export function useSearchWorkbench(algorithm: SearchWorkbenchProps["algorithm"]) {
  const [graphId, setGraphId] = useState<GraphId>("weighted-detour");
  const [start, setStart] = useState<string>(graphs[graphId].start);
  const [goal, setGoal] = useState<string>(graphs[graphId].goal);
  const graph = graphs[graphId];
  const weighted = algorithm === "dijkstra" || algorithm === "a-star";
  const frames = useMemo(
    () => traceSearch(algorithm, graph, start, goal),
    [algorithm, graph, start, goal],
  );
  const playback = usePlayback(frames);
  const { frame } = playback;

  function changeGraph(id: GraphId) {
    setGraphId(id);
    setStart(graphs[id].start);
    setGoal(graphs[id].goal);
  }

  return { graphId, graph, start, setStart, goal, setGoal, weighted, playback, frame, changeGraph };
}
