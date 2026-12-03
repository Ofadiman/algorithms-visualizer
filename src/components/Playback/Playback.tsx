import { Pause, Play, RotateCcw, StepBack, StepForward } from "lucide-react";
import { buttonStyle, primaryButtonStyle, selectStyle } from "../Workbench/Workbench.constants";
import { speeds } from "./Playback.constants";
import { messages } from "./Playback.i18n";
import type { PlaybackProps } from "./Playback.types";

export function Playback({ playback }: PlaybackProps) {
  const { index, end, playing, speed, setSpeed, seek, toggle } = playback;
  const label = playing ? messages.pause : index === end ? messages.replay : messages.play;

  return (
    <div className="border-t border-line bg-white p-4 sm:px-5">
      <div className="flex flex-wrap items-center gap-2">
        <button className={`${primaryButtonStyle} min-w-24`} onClick={toggle} type="button">
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          {label}
        </button>
        <button
          aria-label={messages.previous}
          title={messages.previous}
          className={buttonStyle}
          disabled={index === 0}
          onClick={() => seek(index - 1)}
          type="button"
        >
          <StepBack size={16} aria-hidden="true" />
        </button>
        <button
          aria-label={messages.next}
          title={messages.next}
          className={buttonStyle}
          disabled={index === end}
          onClick={() => seek(index + 1)}
          type="button"
        >
          <StepForward size={16} aria-hidden="true" />
        </button>
        <button
          className={buttonStyle}
          disabled={index === 0 && !playing}
          onClick={() => seek(0)}
          type="button"
        >
          <RotateCcw size={15} aria-hidden="true" />
          {messages.reset}
        </button>
        <label className="ml-auto flex items-center gap-2 text-sm font-semibold text-muted">
          {messages.speed}
          <select
            className={`${selectStyle} px-2`}
            value={speed}
            onChange={(event) => setSpeed(Number(event.currentTarget.value))}
          >
            {speeds.map((value) => (
              <option key={value} value={value}>
                {messages.speedValue(value)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-3 flex items-center gap-3 sm:gap-4">
        <input
          aria-label={messages.stepLabel}
          aria-valuetext={messages.stepDescription(index, end)}
          className="h-6 min-w-0 flex-1"
          type="range"
          min={0}
          max={end}
          value={index}
          onChange={(event) => seek(Number(event.currentTarget.value))}
        />
        <span className="shrink-0 font-mono text-xs font-medium text-muted">
          {messages.stepCount(index, end)}
        </span>
      </div>
    </div>
  );
}
