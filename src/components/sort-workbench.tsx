import { Shuffle } from 'lucide-react'
import { useMemo } from 'react'

import { sorts, type SortId } from '../algorithms/catalog'
import { datasetSizes, useDataset } from '../algorithms/dataset'
import { traceSort } from '../algorithms/sort'
import { Playback, usePlayback } from './playback'
import { SortScene, sortColors } from './sort-scene'
import { Legend, Panel, PlaybackLayout, Workbench, playbackStage, buttonStyle, selectStyle } from './workbench'

const legend = [
  ['Value', sortColors.idle],
  ['Compare', sortColors.compare],
  ['Swap or write', sortColors.change],
  ['Sorted', sortColors.complete]
] as const

function SortRun({ algorithm, values }: { algorithm: SortId; values: readonly number[] }) {
  const frames = useMemo(() => traceSort(algorithm, values), [algorithm, values])
  const playback = usePlayback(frames.length)
  const frame = frames[playback.index]

  return (
    <>
      <section aria-label="Sorting playback" className={playbackStage}>
        <SortScene frame={frame} />
        <Legend items={legend} />
        <Playback playback={playback} />
      </section>
      <div className="order-3 lg:col-start-2">
        <Panel title="Current step">
          <p aria-live={playback.playing ? 'off' : 'polite'} className="min-h-12 text-sm leading-relaxed text-muted">
            {frame.message}
          </p>
          <dl className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-paper p-3">
              <dt className="text-xs font-medium text-muted">Comparisons</dt>
              <dd className="mt-1 font-display text-2xl leading-none font-bold tabular-nums">{frame.comparisons}</dd>
            </div>
            <div className="rounded-xl bg-paper p-3">
              <dt className="text-xs font-medium text-muted">{algorithm === 'merge-sort' ? 'Writes' : 'Swaps'}</dt>
              <dd className="mt-1 font-display text-2xl leading-none font-bold tabular-nums">{frame.changes}</dd>
            </div>
          </dl>
          <h3 className="mt-4 mb-2 text-xs font-semibold text-muted">Values in order</h3>
          <ol aria-label="Values in order" className="flex flex-wrap gap-1">
            {frame.values.map((value, index) => (
              <li
                key={index}
                className={`inline-flex min-w-7 justify-center rounded-md px-1.5 py-1 font-mono text-xs ${frame.active.includes(index) ? 'bg-[#e4e5ff] font-bold text-accent-dark' : 'bg-paper text-muted'}`}
              >
                {value}
              </li>
            ))}
          </ol>
        </Panel>
      </div>
    </>
  )
}

export function SortWorkbench({ algorithm }: { algorithm: SortId }) {
  const { dataset, randomize } = useDataset()

  return (
    <Workbench algorithm={algorithm}>
      <PlaybackLayout
        settings={
          <Panel title="Dataset">
            <div className="flex items-end gap-2">
              <label className="flex min-w-0 flex-1 flex-col gap-1 text-xs font-semibold text-muted">
                Size
                <select
                  className={selectStyle}
                  value={dataset.values.length}
                  onChange={(event) => randomize(Number(event.currentTarget.value))}
                >
                  {datasetSizes.map((size) => (
                    <option key={size} value={size}>
                      {size} values
                    </option>
                  ))}
                </select>
              </label>
              <button className={buttonStyle} type="button" onClick={() => randomize(dataset.values.length)}>
                <Shuffle size={15} aria-hidden="true" />
                Randomize
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              The same dataset follows you between sorting algorithms.
            </p>
            <p className="mt-3 border-t border-line pt-3 font-mono text-xs font-semibold text-accent-dark">
              {sorts[algorithm].measure}
            </p>
          </Panel>
        }
      >
        <SortRun key={`${algorithm}-${dataset.version}`} algorithm={algorithm} values={dataset.values} />
      </PlaybackLayout>
    </Workbench>
  )
}
