import { useMemo } from "react";
import { traceSort } from "../../algorithms/sort";
import { usePlayback } from "../Playback/Playback.hooks";
import { useDataset } from "./SortWorkbench.context";
import type { SortWorkbenchProps } from "./SortWorkbench.types";

export function useSortWorkbench(algorithm: SortWorkbenchProps["algorithm"]) {
  const { values, randomize } = useDataset();
  const frames = useMemo(() => traceSort(algorithm, values), [algorithm, values]);
  const playback = usePlayback(frames);
  const { frame } = playback;

  return { values, randomize, playback, frame };
}
