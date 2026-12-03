import type { ReactNode } from "react";
import type { SortId } from "../../algorithms/catalog";

export interface SortWorkbenchProps {
  algorithm: SortId;
}
export interface DatasetProviderProps {
  children: ReactNode;
}
export interface DatasetValue {
  values: readonly number[];
  randomize(length: number): void;
}
