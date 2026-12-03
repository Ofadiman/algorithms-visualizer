import { createRootRoute, HeadContent, Link, Outlet } from '@tanstack/react-router'
import { ArrowUpRight, Cuboid } from 'lucide-react'

import { DatasetProvider } from '../components/dataset'

function Shell() {
  return (
    <DatasetProvider>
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
    </DatasetProvider>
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
