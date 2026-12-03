import preview from "../../../.storybook/preview";
import { SearchWorkbench } from "./SearchWorkbench";

const meta = preview.meta({
  title: "Workbench/SearchWorkbench",
  component: SearchWorkbench,
  args: { algorithm: "dijkstra" },
});

export const Default = meta.story({});
export const BreadthFirstSearch = meta.story({ args: { algorithm: "breadth-first-search" } });
export const AStar = meta.story({ args: { algorithm: "a-star" } });
