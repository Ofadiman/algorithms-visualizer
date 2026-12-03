import { searches } from "../../algorithms/catalog";
import { graphs, type GraphId } from "../../algorithms/graphs";
import { GraphScene } from "../GraphScene/GraphScene";
import { graphColors } from "../GraphScene/GraphScene.constants";
import { Playback } from "../Playback/Playback";
import { Legend } from "../Legend/Legend";
import { Panel } from "../Panel/Panel";
import { PlaybackLayout } from "../PlaybackLayout/PlaybackLayout";
import { playbackStage } from "../PlaybackLayout/PlaybackLayout.constants";
import { Workbench } from "../Workbench/Workbench";
import { selectStyle } from "../Workbench/Workbench.constants";
import { useSearchWorkbench } from "./SearchWorkbench.hooks";
import { messages } from "./SearchWorkbench.i18n";
import type { SearchWorkbenchProps } from "./SearchWorkbench.types";

const legend = [
  [messages.startLabel, graphColors.start],
  [messages.goalLabel, graphColors.goal],
  [messages.frontier, graphColors.frontier],
  [messages.visiting, graphColors.active],
  [messages.visited, graphColors.visited],
  [messages.path, graphColors.path],
] as const;

export function SearchWorkbench({ algorithm }: SearchWorkbenchProps) {
  const { graphId, graph, start, setStart, goal, setGoal, weighted, playback, frame, changeGraph } =
    useSearchWorkbench(algorithm);
  return (
    <Workbench algorithm={algorithm}>
      <PlaybackLayout
        settings={
          <Panel title={messages.graph}>
            <label className="mb-3 flex flex-col gap-1 text-xs font-semibold text-muted">
              {messages.scenario}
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
                {messages.start}
                <select
                  className={selectStyle}
                  value={start}
                  onChange={(event) => setStart(event.currentTarget.value)}
                >
                  {graph.nodes.map(({ id }) => (
                    <option key={id} value={id}>
                      {messages.node(id)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1 text-xs font-semibold text-muted">
                {messages.goal}
                <select
                  className={selectStyle}
                  value={goal}
                  onChange={(event) => setGoal(event.currentTarget.value)}
                >
                  {graph.nodes.map(({ id }) => (
                    <option key={id} value={id}>
                      {messages.node(id)}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              {weighted ? messages.weighted : messages.unweighted}
            </p>
            <details className="mt-3 rounded-lg bg-paper px-3 py-2 text-xs text-muted">
              <summary className="cursor-pointer font-semibold text-ink">{messages.edges}</summary>
              <dl className="mt-2 grid grid-cols-2 gap-1.5">
                {graph.edges.map(({ from, to, weight }) => (
                  <div
                    key={`${from}-${to}`}
                    className="flex justify-between gap-2 rounded-md bg-white px-2 py-1"
                  >
                    <dt>
                      {messages.edge(from, to)}
                      <span className="sr-only">{messages.weight}</span>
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
        <section aria-label={messages.playback} className={playbackStage}>
          <GraphScene graph={graph} start={start} goal={goal} frame={frame} />
          <Legend items={legend} />
          <Playback playback={playback} />
        </section>
        <div className="order-3 lg:col-start-2">
          <Panel title={messages.current}>
            <p
              aria-live={playback.playing ? "off" : "polite"}
              className="text-sm leading-relaxed text-muted"
            >
              {frame.message}
            </p>
            <dl className="mt-4 grid gap-3 text-sm">
              <div>
                <dt className="font-semibold text-ink">{messages.frontier}</dt>
                <dd className="mt-0.5 font-mono text-xs leading-relaxed text-muted">
                  {messages.nodes(frame.frontier)}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">{messages.visitOrder}</dt>
                <dd className="mt-0.5 font-mono text-xs leading-relaxed text-muted">
                  {messages.nodes(frame.visited)}
                </dd>
              </div>
              {frame.state === "found" && (
                <div className="rounded-xl bg-emerald-50 p-3 text-emerald-950">
                  <dt className="font-semibold">{messages.path}</dt>
                  <dd className="mt-1 font-mono text-xs font-semibold">
                    {messages.nodes(frame.path)}
                  </dd>
                  <dd className="mt-1 text-xs">
                    {messages.pathCost(frame.path.length - 1, frame.cost)}
                  </dd>
                </div>
              )}
            </dl>
          </Panel>
        </div>
      </PlaybackLayout>
    </Workbench>
  );
}
