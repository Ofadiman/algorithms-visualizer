import preview from "../../../.storybook/preview";
import { Home } from "./Home";

const meta = preview.meta({ title: "Pages/Home", component: Home, args: {} });

export const Default = meta.story({});
