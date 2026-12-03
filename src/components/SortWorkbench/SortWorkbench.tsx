import { Shuffle } from "lucide-react";
import { sorts } from "../../algorithms/catalog";
import { Playback } from "../Playback/Playback";
import { SortScene } from "../SortScene/SortScene";
import { sortColors } from "../SortScene/SortScene.constants";
import { Legend } from "../Legend/Legend";
import { Panel } from "../Panel/Panel";
import { PlaybackLayout } from "../PlaybackLayout/PlaybackLayout";
import { playbackStage } from "../PlaybackLayout/PlaybackLayout.constants";
import { Workbench } from "../Workbench/Workbench";
import { buttonStyle, selectStyle } from "../Workbench/Workbench.constants";
import { datasetSizes } from "./SortWorkbench.constants";
import { useSortWorkbench } from "./SortWorkbench.hooks";
import { messages } from "./SortWorkbench.i18n";
import type { SortWorkbenchProps } from "./SortWorkbench.types";

const legend = [
  [messages.value, sortColors.idle],
  [messages.compare, sortColors.compare],
  [messages.change, sortColors.change],
  [messages.sorted, sortColors.complete],
] as const;

export function SortWorkbench({ algorithm }: SortWorkbenchProps) {
  const { values, randomize, playback, frame } = useSortWorkbench(algorithm);
  return (
    <Workbench algorithm={algorithm}>
      <PlaybackLayout
        settings={
          <Panel title={messages.dataset}>
            <div className="flex items-end gap-2">
              <label className="flex min-w-0 flex-1 flex-col gap-1 text-xs font-semibold text-muted">
                {messages.size}
                <select
                  className={selectStyle}
                  value={values.length}
                  onChange={(event) => randomize(Number(event.currentTarget.value))}
                >
                  {datasetSizes.map((size) => (
                    <option key={size} value={size}>
                      {messages.datasetSize(size)}
                    </option>
                  ))}
                </select>
              </label>
              <button
                className={buttonStyle}
                type="button"
                onClick={() => randomize(values.length)}
              >
                <Shuffle size={15} aria-hidden="true" />
                {messages.randomize}
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">{messages.sharedDataset}</p>
            <p className="mt-3 border-t border-line pt-3 font-mono text-xs font-semibold text-accent-dark">
              {sorts[algorithm].measure}
            </p>
          </Panel>
        }
      >
        <section aria-label={messages.playback} className={playbackStage}>
          <SortScene frame={frame} />
          <Legend items={legend} />
          <Playback playback={playback} />
        </section>
        <div className="order-3 lg:col-start-2">
          <Panel title={messages.current}>
            <p
              aria-live={playback.playing ? "off" : "polite"}
              className="min-h-12 text-sm leading-relaxed text-muted"
            >
              {frame.message}
            </p>
            <dl className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-paper p-3">
                <dt className="text-xs font-medium text-muted">{messages.comparisons}</dt>
                <dd className="mt-1 font-display text-2xl leading-none font-bold tabular-nums">
                  {frame.comparisons}
                </dd>
              </div>
              <div className="rounded-xl bg-paper p-3">
                <dt className="text-xs font-medium text-muted">
                  {algorithm === "merge-sort" ? messages.writes : messages.swaps}
                </dt>
                <dd className="mt-1 font-display text-2xl leading-none font-bold tabular-nums">
                  {frame.changes}
                </dd>
              </div>
            </dl>
            <h3 className="mt-4 mb-2 text-xs font-semibold text-muted">{messages.values}</h3>
            <ol aria-label={messages.values} className="flex flex-wrap gap-1">
              {frame.values.map((value, index) => (
                <li
                  key={index}
                  className={`inline-flex min-w-7 justify-center rounded-md px-1.5 py-1 font-mono text-xs ${frame.active.includes(index) ? "bg-[#e4e5ff] font-bold text-accent-dark" : "bg-paper text-muted"}`}
                >
                  {value}
                </li>
              ))}
            </ol>
          </Panel>
        </div>
      </PlaybackLayout>
    </Workbench>
  );
}
