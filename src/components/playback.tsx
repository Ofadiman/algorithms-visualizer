import { Pause, Play, RotateCcw, StepBack, StepForward } from 'lucide-react'
import { useEffect, useState } from 'react'

import { buttonStyle, selectStyle } from './workbench'

const speeds = [0.5, 1, 2, 4]

export function usePlayback(frameCount: number) {
  const [index, setIndex] = useState(0)
  const [running, setRunning] = useState(false)
  const [speed, setSpeed] = useState(1)
  const end = frameCount - 1
  const playing = running && index < end

  useEffect(() => {
    if (!playing) return

    const timer = window.setTimeout(() => setIndex(index + 1), 620 / speed)
    return () => window.clearTimeout(timer)
  }, [index, playing, speed])

  function seek(next: number) {
    setRunning(false)
    setIndex(Math.min(end, Math.max(0, next)))
  }

  function toggle() {
    if (index === end) setIndex(0)
    setRunning(!playing)
  }

  return { index, end, playing, speed, setSpeed, seek, toggle }
}

export function Playback({ playback }: { playback: ReturnType<typeof usePlayback> }) {
  const { index, end, playing, speed, setSpeed, seek, toggle } = playback
  const label = playing ? 'Pause' : index === end ? 'Replay' : 'Play'

  return (
    <div className="border-t border-line bg-white p-4 sm:px-5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          className={`${buttonStyle} min-w-24 border-accent bg-accent text-white hover:border-accent-dark hover:bg-accent-dark`}
          onClick={toggle}
          type="button"
        >
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          {label}
        </button>
        <button
          aria-label="Previous step"
          title="Previous step"
          className={buttonStyle}
          disabled={index === 0}
          onClick={() => seek(index - 1)}
          type="button"
        >
          <StepBack size={16} aria-hidden="true" />
        </button>
        <button
          aria-label="Next step"
          title="Next step"
          className={buttonStyle}
          disabled={index === end}
          onClick={() => seek(index + 1)}
          type="button"
        >
          <StepForward size={16} aria-hidden="true" />
        </button>
        <button className={buttonStyle} disabled={index === 0 && !playing} onClick={() => seek(0)} type="button">
          <RotateCcw size={15} aria-hidden="true" />
          Reset
        </button>
        <label className="ml-auto flex items-center gap-2 text-sm font-semibold text-muted">
          Speed
          <select
            className={`${selectStyle} px-2`}
            value={speed}
            onChange={(event) => setSpeed(Number(event.currentTarget.value))}
          >
            {speeds.map((value) => (
              <option key={value} value={value}>
                {value}×
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-3 flex items-center gap-3 sm:gap-4">
        <input
          aria-label="Playback step"
          aria-valuetext={`Step ${index} of ${end}`}
          className="h-6 min-w-0 flex-1"
          type="range"
          min={0}
          max={end}
          value={index}
          onChange={(event) => seek(Number(event.currentTarget.value))}
        />
        <span className="shrink-0 font-mono text-xs font-medium text-muted">
          Step {index} / {end}
        </span>
      </div>
    </div>
  )
}
