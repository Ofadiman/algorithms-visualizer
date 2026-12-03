export const messages = {
  play: "Play",
  pause: "Pause",
  replay: "Replay",
  previous: "Previous step",
  next: "Next step",
  reset: "Reset",
  speed: "Speed",
  stepLabel: "Playback step",
  stepDescription: (index: number, end: number) => `Step ${index} of ${end}`,
  stepCount: (index: number, end: number) => `Step ${index} / ${end}`,
  speedValue: (value: number) => `${value}×`,
} as const;
