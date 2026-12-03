import preview from "../../../.storybook/preview";
import { SortPage } from "./SortPage";

const meta = preview.meta({
  title: "Pages/SortPage",
  component: SortPage,
  args: {},
  parameters: { routerPath: "/sort/bubble-sort" },
});

export const Default = meta.story({});
