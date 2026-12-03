import type { ReactNode } from "react";
import type { SortId, SearchId } from "../../algorithms/catalog";

export interface WorkbenchProps {
  algorithm: SortId | SearchId;
  children: ReactNode;
}
