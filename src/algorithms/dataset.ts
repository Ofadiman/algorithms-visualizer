import { createContext, useContext } from 'react'

export const datasetSizes = [8, 12, 16, 20, 24, 28] as const

export interface Dataset {
  values: readonly number[]
  version: number
}

export function randomValues(length: number) {
  return Array.from({ length }, () => Math.floor(Math.random() * 20) + 1)
}

export const DatasetContext = createContext<{
  dataset: Dataset
  randomize(length: number): void
} | null>(null)

export function useDataset() {
  const context = useContext(DatasetContext)
  if (!context) throw new Error('DatasetContext is required')
  return context
}
