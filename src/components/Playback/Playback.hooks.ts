import { useEffect, useState } from "react";

export function usePlayback<Frame>(frames: readonly Frame[]) {
  const [session, setSession] = useState({ frames, index: 0, running: false });
  const [speed, setSpeed] = useState(1);
  const current = session.frames === frames ? session : { frames, index: 0, running: false };
  const { index, running } = current;
  const end = frames.length - 1;
  const playing = running && index < end;

  if (current !== session) setSession(current);

  useEffect(() => {
    if (!playing) return;

    const timer = window.setTimeout(() => {
      setSession((previous) => {
        if (previous.frames !== frames || !previous.running) return previous;
        const next = Math.min(previous.index + 1, end);
        return { frames, index: next, running: next < end };
      });
    }, 620 / speed);
    return () => window.clearTimeout(timer);
  }, [frames, index, end, playing, speed]);

  if (frames.length === 0) throw new Error("Playback requires at least one frame");

  function seek(next: number) {
    setSession({ frames, index: Math.min(end, Math.max(0, Math.trunc(next))), running: false });
  }

  function toggle() {
    setSession((previous) => {
      const index = previous.frames === frames ? previous.index : 0;
      return {
        frames,
        index: index === end ? 0 : index,
        running: end > 0 && !(previous.frames === frames && previous.running),
      };
    });
  }

  return { frame: frames[index], index, end, playing, speed, setSpeed, seek, toggle };
}
