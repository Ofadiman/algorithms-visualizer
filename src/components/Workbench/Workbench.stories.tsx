import preview from "../../../.storybook/preview";
import { Workbench } from "./Workbench";

const meta = preview.meta({
  title: "Workbench/Workbench",
  component: Workbench,
  args: { algorithm: "bubble-sort", children: "Playback stage" },
});

export const Default = meta.story({});
export const GraphSearch = meta.story({ args: { algorithm: "dijkstra" } });
