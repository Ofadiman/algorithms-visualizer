import { Canvas } from "@react-three/fiber";
import preview from "../../../.storybook/preview";
import { Bar } from "./Bar";
import { barProps } from "./Bar.fixtures";

const meta = preview.meta({
  title: "Visualization/Bar",
  component: Bar,
  args: barProps,
  decorators: [
    (Story) => (
      <div className="h-80 bg-slate-950">
        <Canvas orthographic camera={{ position: [8, 6, 12], zoom: 50 }}>
          <ambientLight intensity={2} />
          <Story />
        </Canvas>
      </div>
    ),
  ],
});

export const Default = meta.story({});
export const Taller = meta.story({ args: { height: 5 } });
