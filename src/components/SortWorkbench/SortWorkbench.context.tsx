import { createContext, useContext, useState } from "react";
import type { DatasetProviderProps, DatasetValue } from "./SortWorkbench.types";

function randomValues(length: number) {
  return Array.from({ length }, () => Math.floor(Math.random() * 20) + 1);
}

const DatasetContext = createContext<DatasetValue | null>(null);

export function DatasetProvider({ children }: DatasetProviderProps) {
  const [values, setValues] = useState(() => randomValues(20));

  function randomize(length: number) {
    setValues(randomValues(length));
  }

  return <DatasetContext value={{ values, randomize }}>{children}</DatasetContext>;
}

export function useDataset() {
  const context = useContext(DatasetContext);
  if (!context) throw new Error("DatasetProvider is required");
  return context;
}
