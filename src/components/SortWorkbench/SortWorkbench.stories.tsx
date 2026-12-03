import preview from "../../../.storybook/preview";
import { SortWorkbench } from "./SortWorkbench";

const meta = preview.meta({
  title: "Workbench/SortWorkbench",
  component: SortWorkbench,
  args: { algorithm: "bubble-sort" },
});

export const Default = meta.story({});
export const MergeSort = meta.story({ args: { algorithm: "merge-sort" } });
