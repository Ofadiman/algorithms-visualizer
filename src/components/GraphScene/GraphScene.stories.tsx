import preview from "../../../.storybook/preview";
import { GraphScene } from "./GraphScene";
import { graph, readyFrame, foundFrame } from "./GraphScene.fixtures";

const meta = preview.meta({
  title: "Visualization/GraphScene",
  component: GraphScene,
  args: { graph, start: graph.start, goal: graph.goal, frame: readyFrame },
});

export const Default = meta.story({});
export const Found = meta.story({ args: { frame: foundFrame } });
