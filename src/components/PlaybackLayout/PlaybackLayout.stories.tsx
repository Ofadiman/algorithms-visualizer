import preview from "../../../.storybook/preview";
import { PlaybackLayout } from "./PlaybackLayout";

const meta = preview.meta({
  title: "Workbench/PlaybackLayout",
  component: PlaybackLayout,
  args: { settings: "Settings", children: "Playback stage" },
});

export const Default = meta.story({});
