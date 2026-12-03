import preview from "../../../.storybook/preview";
import { SceneBoundary } from "./SceneBoundary";

const meta = preview.meta({
  title: "Visualization/SceneBoundary",
  component: SceneBoundary,
  args: { children: "Scene available", fallback: "Scene unavailable" },
});

export const Default = meta.story({});
export const Failed = meta.story({ args: { children: <Failure /> } });

function Failure(): never {
  throw new Error("WebGL unavailable");
}
