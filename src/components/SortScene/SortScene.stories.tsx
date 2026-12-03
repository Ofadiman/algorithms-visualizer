import preview from "../../../.storybook/preview";
import { SortScene } from "./SortScene";
import { readyFrame, compareFrame, completeFrame } from "./SortScene.fixtures";

const meta = preview.meta({
  title: "Visualization/SortScene",
  component: SortScene,
  args: { frame: readyFrame },
});

export const Default = meta.story({});
export const Comparing = meta.story({ args: { frame: compareFrame } });
export const Complete = meta.story({ args: { frame: completeFrame } });
