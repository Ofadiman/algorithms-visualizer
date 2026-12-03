import { Canvas } from "@react-three/fiber";
import preview from "../../../.storybook/preview";
import { GraphEdge } from "./GraphEdge";
import { graphEdgeProps } from "./GraphEdge.fixtures";

const meta = preview.meta({
  title: "Visualization/GraphEdge",
  component: GraphEdge,
  args: graphEdgeProps,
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
export const OnPath = meta.story({ args: { onPath: true } });
