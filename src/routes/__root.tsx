import { createRootRoute, HeadContent, Link, Outlet } from '@tanstack/react-router'
import { ArrowUpRight, Cuboid } from 'lucide-react'
import { useState } from 'react'

import { DatasetContext, randomValues } from '../algorithms/dataset'

function Shell() {
  const [dataset, setDataset] = useState(() => ({ values: randomValues(20), version: 0 }))

  function randomize(length: number) {
    const values = randomValues(length)
    setDataset((previous) => ({ values, version: previous.version + 1 }))
  }

  return (
    <DatasetContext value={{ dataset, randomize }}>
      <HeadContent />
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex min-h-17 max-w-[82rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <Link to="/" className="flex items-center gap-2.5 font-display text-base font-bold tracking-tight sm:text-lg">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent text-white">
              <Cuboid size={21} aria-hidden="true" />
            </span>
            Algorithm Visualizer
          </Link>
          <nav aria-label="Main navigation" className="flex items-center gap-4 sm:gap-6">
            <Link to="/" className="hidden text-sm font-semibold text-muted hover:text-accent sm:inline">
              Algorithms
            </Link>
            <a
              className="flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-accent"
              href="https://github.com/Ofadiman/algorithms-visualizer"
            >
              GitHub <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>
      <Outlet />
    </DatasetContext>
  )
}

function MissingAlgorithm() {
  return (
    <main className="mx-auto max-w-[82rem] px-5 py-16 sm:px-8 lg:px-12">
      <h1 className="font-display text-4xl font-bold tracking-tight">Algorithm not found</h1>
      <Link to="/" className="mt-4 inline-flex font-semibold text-accent hover:underline">
        Browse algorithms
      </Link>
    </main>
  )
}

export const Route = createRootRoute({
  head: () => ({ meta: [{ title: 'Algorithm Visualizer' }] }),
  component: Shell,
  notFoundComponent: MissingAlgorithm
})
