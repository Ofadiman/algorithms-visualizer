import preview from "../../../.storybook/preview";
import { SearchPage } from "./SearchPage";

const meta = preview.meta({
  title: "Pages/SearchPage",
  component: SearchPage,
  args: {},
  parameters: { routerPath: "/search/dijkstra" },
});

export const Default = meta.story({});
