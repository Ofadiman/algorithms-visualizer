import { createContext, useContext, useState, type ReactNode } from 'react'

export const datasetSizes = [8, 12, 16, 20, 24, 28] as const

function randomValues(length: number) {
  return Array.from({ length }, () => Math.floor(Math.random() * 20) + 1)
}

const DatasetContext = createContext<{
  values: readonly number[]
  randomize(length: number): void
} | null>(null)

export function DatasetProvider({ children }: { children: ReactNode }) {
  const [values, setValues] = useState(() => randomValues(20))

  function randomize(length: number) {
    setValues(randomValues(length))
  }

  return <DatasetContext value={{ values, randomize }}>{children}</DatasetContext>
}

export function useDataset() {
  const context = useContext(DatasetContext)
  if (!context) throw new Error('DatasetProvider is required')
  return context
}
