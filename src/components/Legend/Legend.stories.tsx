import preview from "../../../.storybook/preview";
import { Legend } from "./Legend";
import { legendItems } from "./Legend.fixtures";

const meta = preview.meta({
  title: "Workbench/Legend",
  component: Legend,
  args: { items: legendItems },
});

export const Default = meta.story({});
export const Empty = meta.story({ args: { items: [] } });
