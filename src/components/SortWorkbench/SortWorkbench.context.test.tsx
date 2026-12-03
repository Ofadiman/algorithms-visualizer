import { act, cleanup, renderHook } from "@testing-library/react";
import { StrictMode, useMemo, type ReactNode } from "react";
import { afterEach, expect, it, vi } from "vitest";

import type { SortId } from "../../algorithms/catalog";
import { traceSort } from "../../algorithms/sort";
import { DatasetProvider, useDataset } from "./SortWorkbench.context";
import { datasetSizes } from "./SortWorkbench.constants";
import { usePlayback } from "../Playback/Playback.hooks";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function Wrapper({ children }: { children: ReactNode }) {
  return (
    <StrictMode>
      <DatasetProvider>{children}</DatasetProvider>
    </StrictMode>
  );
}

it("provides an initial dataset with supported values", () => {
  const { result } = renderHook(() => useDataset(), { wrapper: Wrapper });

  expect(result.current.values).toHaveLength(20);
  expect(
    result.current.values.every((value) => Number.isInteger(value) && value >= 1 && value <= 20),
  ).toBe(true);
});

it.each(datasetSizes)("replaces the dataset with %i values", (size) => {
  const { result } = renderHook(() => useDataset(), { wrapper: Wrapper });
  const original = result.current.values;
  const snapshot = [...original];

  act(() => result.current.randomize(size));

  expect(result.current.values).toHaveLength(size);
  expect(result.current.values).not.toBe(original);
  expect(original).toEqual(snapshot);
});

it("preserves the dataset between sorting algorithms and resets playback without remounting", () => {
  const { result, rerender } = renderHook(
    ({ algorithm }: { algorithm: SortId }) => {
      const dataset = useDataset();
      const frames = useMemo(
        () => traceSort(algorithm, dataset.values),
        [algorithm, dataset.values],
      );
      return { dataset, playback: usePlayback(frames) };
    },
    { initialProps: { algorithm: "bubble-sort" }, wrapper: Wrapper },
  );
  const values = result.current.dataset.values;

  act(() => result.current.playback.setSpeed(2));
  act(() => result.current.playback.seek(3));
  rerender({ algorithm: "merge-sort" });

  expect(result.current.dataset.values).toBe(values);
  expect(result.current.playback).toMatchObject({ index: 0, playing: false, speed: 2 });
  expect(result.current.playback.frame).toMatchObject({ operation: "ready", values });
});

it("starts a fresh trace even when randomizing produces identical values", () => {
  vi.spyOn(Math, "random").mockReturnValue(0.5);
  const { result } = renderHook(
    () => {
      const dataset = useDataset();
      const frames = useMemo(() => traceSort("bubble-sort", dataset.values), [dataset.values]);
      return { dataset, playback: usePlayback(frames) };
    },
    { wrapper: Wrapper },
  );
  const original = result.current.dataset.values;

  act(() => result.current.playback.seek(3));
  act(() => result.current.dataset.randomize(original.length));

  expect(result.current.dataset.values).toEqual(original);
  expect(result.current.dataset.values).not.toBe(original);
  expect(result.current.playback).toMatchObject({ index: 0, playing: false });
  expect(result.current.playback.frame.operation).toBe("ready");
});

it("requires a dataset provider", () => {
  expect(() => renderHook(() => useDataset())).toThrow("DatasetProvider is required");
});
