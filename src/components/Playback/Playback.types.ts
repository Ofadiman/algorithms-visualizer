export interface PlaybackControls {
  index: number;
  end: number;
  playing: boolean;
  speed: number;
  setSpeed(speed: number): void;
  seek(index: number): void;
  toggle(): void;
}

export interface PlaybackProps {
  playback: PlaybackControls;
}
