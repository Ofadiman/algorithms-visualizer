import preview from "../../../.storybook/preview";
import { MissingAlgorithm } from "./MissingAlgorithm";

const meta = preview.meta({
  title: "Pages/MissingAlgorithm",
  component: MissingAlgorithm,
  args: {},
});

export const Default = meta.story(() => <MissingAlgorithm />);
