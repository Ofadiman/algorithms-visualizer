import preview from "../../../.storybook/preview";
import { Panel } from "./Panel";
import { panelContent } from "./Panel.fixtures";

const meta = preview.meta({ title: "Workbench/Panel", component: Panel, args: panelContent });

export const Default = meta.story({});
