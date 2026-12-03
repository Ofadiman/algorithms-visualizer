import { useMemo, useState } from 'react'

import { searches, type SearchId } from '../algorithms/catalog'
import { graphs, type Graph, type GraphId } from '../algorithms/graphs'
import { traceSearch } from '../algorithms/search'
import { GraphScene, graphColors } from './graph-scene'
import { Playback, usePlayback } from './playback'
import { Legend, Panel, PlaybackLayout, Workbench, playbackStage, selectStyle } from './workbench'

const legend = [
  ['Start label', graphColors.start],
  ['Goal label', graphColors.goal],
  ['Frontier', graphColors.frontier],
  ['Visiting', graphColors.active],
  ['Visited', graphColors.visited],
  ['Final path', graphColors.path]
] as const

function NodeList({ nodes }: { nodes: readonly string[] }) {
  return nodes.length ? nodes.join(' → ') : 'Empty'
}

function SearchRun({
  algorithm,
  graph,
  start,
  goal
}: {
  algorithm: SearchId
  graph: Graph
  start: string
  goal: string
}) {
  const frames = useMemo(() => traceSearch(algorithm, graph, start, goal), [algorithm, graph, start, goal])
  const playback = usePlayback(frames.length)
  const frame = frames[playback.index]

  return (
    <>
      <section aria-label="Graph search playback" className={playbackStage}>
        <GraphScene graph={graph} start={start} goal={goal} frame={frame} />
        <Legend items={legend} />
        <Playback playback={playback} />
      </section>
      <div className="order-3 lg:col-start-2">
        <Panel title="Current step">
          <p aria-live={playback.playing ? 'off' : 'polite'} className="text-sm leading-relaxed text-muted">
            {frame.message}
          </p>
          <dl className="mt-4 grid gap-3 text-sm">
            <div>
              <dt className="font-semibold text-ink">Frontier</dt>
              <dd className="mt-0.5 font-mono text-xs leading-relaxed text-muted">
                <NodeList nodes={frame.frontier} />
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Visit order</dt>
              <dd className="mt-0.5 font-mono text-xs leading-relaxed text-muted">
                <NodeList nodes={frame.visited} />
              </dd>
            </div>
            {frame.state === 'found' && (
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-950">
                <dt className="font-semibold">Final path</dt>
                <dd className="mt-1 font-mono text-xs font-semibold">
                  <NodeList nodes={frame.path} />
                </dd>
                <dd className="mt-1 text-xs">
                  {frame.path.length - 1} edges · Total cost {frame.cost}
                </dd>
              </div>
            )}
          </dl>
        </Panel>
      </div>
    </>
  )
}

export function SearchWorkbench({ algorithm }: { algorithm: SearchId }) {
  const [graphId, setGraphId] = useState<GraphId>('weighted-detour')
  const [start, setStart] = useState<string>(graphs[graphId].start)
  const [goal, setGoal] = useState<string>(graphs[graphId].goal)
  const graph = graphs[graphId]
  const weighted = algorithm === 'dijkstra' || algorithm === 'a-star'

  function changeGraph(id: GraphId) {
    setGraphId(id)
    setStart(graphs[id].start)
    setGoal(graphs[id].goal)
  }

  return (
    <Workbench algorithm={algorithm}>
      <PlaybackLayout
        settings={
          <Panel title="Graph">
            <label className="mb-3 flex flex-col gap-1 text-xs font-semibold text-muted">
              Scenario
              <select
                className={selectStyle}
                value={graphId}
                onChange={(event) => changeGraph(event.currentTarget.value as GraphId)}
              >
                {Object.entries(graphs).map(([id, item]) => (
                  <option key={id} value={id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="flex flex-col gap-1 text-xs font-semibold text-muted">
                Start
                <select className={selectStyle} value={start} onChange={(event) => setStart(event.currentTarget.value)}>
                  {graph.nodes.map(({ id }) => (
                    <option key={id} value={id}>
                      Node {id}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1 text-xs font-semibold text-muted">
                Goal
                <select className={selectStyle} value={goal} onChange={(event) => setGoal(event.currentTarget.value)}>
                  {graph.nodes.map(({ id }) => (
                    <option key={id} value={id}>
                      Node {id}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              {weighted
                ? 'Numbers on edges show the cost of traversing them.'
                : 'This search treats every edge as one step.'}
            </p>
            <details className="mt-3 rounded-lg bg-paper px-3 py-2 text-xs text-muted">
              <summary className="cursor-pointer font-semibold text-ink">Edges and weights</summary>
              <dl className="mt-2 grid grid-cols-2 gap-1.5">
                {graph.edges.map(({ from, to, weight }) => (
                  <div key={`${from}-${to}`} className="flex justify-between gap-2 rounded-md bg-white px-2 py-1">
                    <dt>
                      {from} to {to}
                      <span className="sr-only"> weight</span>
                    </dt>
                    <dd className="font-mono">{weight}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <p className="mt-3 border-t border-line pt-3 font-mono text-xs font-semibold text-accent-dark">
              {searches[algorithm].measure}
            </p>
          </Panel>
        }
      >
        <SearchRun
          key={`${algorithm}-${graphId}-${start}-${goal}`}
          algorithm={algorithm}
          graph={graph}
          start={start}
          goal={goal}
        />
      </PlaybackLayout>
    </Workbench>
  )
}
