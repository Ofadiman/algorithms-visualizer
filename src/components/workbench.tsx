import { Link, useNavigate } from '@tanstack/react-router'
import { ChevronRight } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'

import { isSearchId, isSortId, searches, sorts, type SearchId, type SortId } from '../algorithms/catalog'

const buttonLayout =
  'inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold transition-colors disabled:opacity-40'

export const buttonStyle = `${buttonLayout} border-line hover:border-[#bbc2db] hover:bg-paper`

export const primaryButtonStyle = `${buttonLayout} border-accent bg-accent text-white hover:border-accent-dark hover:bg-accent-dark`

export const selectStyle = 'min-h-10 rounded-xl border border-line bg-white px-3 text-sm font-semibold text-ink'

export function Workbench({ algorithm, children }: { algorithm: SortId | SearchId; children: ReactNode }) {
  const navigate = useNavigate()
  const heading = useRef<HTMLHeadingElement>(null)
  const sorting = isSortId(algorithm)
  const details = sorting ? sorts[algorithm] : searches[algorithm]

  useEffect(() => {
    if (document.activeElement === document.body) heading.current?.focus({ preventScroll: true })
  }, [algorithm])

  async function changeAlgorithm(id: string) {
    if (isSortId(id)) await navigate({ to: '/sort/$algorithm', params: { algorithm: id } })
    if (isSearchId(id)) await navigate({ to: '/search/$algorithm', params: { algorithm: id } })

    window.requestAnimationFrame(() => {
      const select = document.querySelector<HTMLSelectElement>('#algorithm-selector')
      const focused = document.activeElement
      if (select?.value === id && (focused === document.body || focused?.id === 'algorithm-heading')) {
        select.focus({ preventScroll: true })
      }
    })
  }

  return (
    <main className="mx-auto max-w-[82rem] px-5 pt-6 pb-12 sm:px-8 lg:px-12">
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-sm font-medium text-muted">
        <Link to="/" className="hover:text-accent">
          Algorithms
        </Link>
        <ChevronRight size={14} aria-hidden="true" />
        <span aria-current="page">{sorting ? 'Sorting' : 'Graph search'}</span>
      </nav>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div className="min-w-0">
          <h1
            id="algorithm-heading"
            ref={heading}
            tabIndex={-1}
            className="focus-visible:outline-none font-display text-4xl leading-tight font-bold tracking-[-0.05em] sm:text-5xl"
          >
            {details.name}
          </h1>
          <p className="mt-1.5 max-w-2xl text-base leading-relaxed text-muted">{details.summary}</p>
        </div>
        <label className="flex w-full flex-col gap-1 text-sm font-semibold text-muted sm:w-auto">
          Algorithm
          <select
            id="algorithm-selector"
            className={`${selectStyle} min-w-44`}
            value={algorithm}
            onChange={(event) => void changeAlgorithm(event.currentTarget.value)}
          >
            <optgroup label="Sorting">
              {Object.entries(sorts).map(([id, item]) => (
                <option key={id} value={id}>
                  {item.name}
                </option>
              ))}
            </optgroup>
            <optgroup label="Graph search">
              {Object.entries(searches).map(([id, item]) => (
                <option key={id} value={id}>
                  {item.name}
                </option>
              ))}
            </optgroup>
          </select>
        </label>
      </div>
      {children}
    </main>
  )
}

export function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5">
      <h2 className="mb-3 font-display text-lg font-bold tracking-tight">{title}</h2>
      {children}
    </section>
  )
}

export function Legend({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <ul
      aria-label="Color legend"
      className="flex flex-wrap gap-x-4 gap-y-2 border-t border-white/10 bg-[#151a33] px-4 py-3 text-xs font-medium text-slate-200 sm:px-5"
    >
      {items.map(([label, color]) => (
        <li key={label} className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full" style={{ backgroundColor: color }} />
          {label}
        </li>
      ))}
    </ul>
  )
}

export const playbackStage =
  'order-1 min-w-0 overflow-hidden rounded-[1.3rem] border border-line bg-white sm:col-span-2 lg:col-span-1 lg:row-span-2'

export function PlaybackLayout({ settings, children }: { settings: ReactNode; children: ReactNode }) {
  return (
    <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_19rem] lg:grid-rows-[auto_1fr]">
      {children}
      <div className="order-2 lg:col-start-2 lg:row-start-1">{settings}</div>
    </div>
  )
}
