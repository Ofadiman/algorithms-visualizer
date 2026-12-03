import { describe, expect, it } from "vitest";

import { sorts, type SortId } from "./catalog";
import { traceSort } from "./sort";

const algorithms = Object.keys(sorts) as SortId[];

describe.each(algorithms)("%s", (algorithm) => {
  it.each([
    { input: [5, 1, 5, 2, 9, 3], expected: [1, 2, 3, 5, 5, 9] },
    { input: [1, 2, 3, 4], expected: [1, 2, 3, 4] },
    { input: [5, 4, 3, 2, 1], expected: [1, 2, 3, 4, 5] },
    { input: [4, 4, 4], expected: [4, 4, 4] },
    { input: [4], expected: [4] },
    { input: [], expected: [] },
  ])("sorts $input without mutating the input", ({ input, expected }) => {
    const original = [...input];
    const frames = traceSort(algorithm, Object.freeze(input));

    expect(frames[0]).toMatchObject({
      operation: "ready",
      values: original,
      comparisons: 0,
      changes: 0,
    });
    expect(frames.at(-1)).toMatchObject({ operation: "complete", values: expected });
    expect(input).toEqual(original);
  });

  it("records the actual comparisons and mutations in independent frames", () => {
    const frames = traceSort(algorithm, [4, 2, 3, 1]);
    const comparisons = frames.filter(({ operation }) => operation === "compare");
    const mutations = frames.filter(
      ({ operation }) => operation === "swap" || operation === "write",
    );

    expect(comparisons.length).toBeGreaterThan(0);
    expect(mutations.length).toBeGreaterThan(0);
    expect(frames.at(-1)).toMatchObject({
      comparisons: comparisons.length,
      changes: mutations.length,
    });

    frames.slice(1).forEach((frame, index) => {
      const previous = frames[index];
      if (frame.operation === "swap") {
        const [a, b] = frame.active;
        expect(frame.values[a]).toBe(previous.values[b]);
        expect(frame.values[b]).toBe(previous.values[a]);
      }
      if (frame.operation === "write") {
        const [position] = frame.active;
        expect(frame.values.filter((_, i) => i !== position)).toEqual(
          previous.values.filter((_, i) => i !== position),
        );
      }
      if (frame.operation === "compare") {
        const [a, b] = frame.active;
        expect(frame.values).toEqual(previous.values);
        expect(frame.message).toBe(`Compare ${frame.values[a]} and ${frame.values[b]}.`);
      }
    });
  });
});
