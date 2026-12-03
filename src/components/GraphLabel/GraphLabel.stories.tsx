import { Canvas } from "@react-three/fiber";
import preview from "../../../.storybook/preview";
import { GraphLabel } from "./GraphLabel";
import { graphLabelProps } from "./GraphLabel.fixtures";

const meta = preview.meta({
  title: "Visualization/GraphLabel",
  component: GraphLabel,
  args: graphLabelProps,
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
export const StartAndGoal = meta.story({ args: { secondColor: "#ffa8d7" } });
