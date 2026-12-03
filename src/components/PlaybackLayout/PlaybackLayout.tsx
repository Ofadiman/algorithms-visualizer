import type { PlaybackLayoutProps } from "./PlaybackLayout.types";

export function PlaybackLayout({ settings, children }: PlaybackLayoutProps) {
  return (
    <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_19rem] lg:grid-rows-[auto_1fr]">
      {children}
      <div className="order-2 lg:col-start-2 lg:row-start-1">{settings}</div>
    </div>
  );
}
