import { Canvas } from "@react-three/fiber";
import preview from "../../../.storybook/preview";
import { Bars } from "./Bars";
import { barsProps } from "./Bars.fixtures";

const meta = preview.meta({
  title: "Visualization/Bars",
  component: Bars,
  args: barsProps,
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
