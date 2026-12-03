import preview from "../../../.storybook/preview";
import { Scene } from "./Scene";
import { sceneProps } from "./Scene.fixtures";

const meta = preview.meta({
  title: "Visualization/Scene",
  component: Scene,
  args: {
    ...sceneProps,
    children: (
      <mesh>
        <boxGeometry />
        <meshNormalMaterial />
      </mesh>
    ),
  },
});

export const Default = meta.story({});
