import { traceSort } from "../../algorithms/sort";

const frames = traceSort("bubble-sort", [4, 2, 3, 1]);
export const readyFrame = frames[0];
export const compareFrame = frames.find((frame) => frame.operation === "compare")!;
export const completeFrame = frames.at(-1)!;
