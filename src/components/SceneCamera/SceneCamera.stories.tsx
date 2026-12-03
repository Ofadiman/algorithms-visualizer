import { Canvas } from "@react-three/fiber";
import preview from "../../../.storybook/preview";
import { SceneCamera } from "./SceneCamera";
import { cameraProps } from "./SceneCamera.fixtures";

const meta = preview.meta({
  title: "Visualization/SceneCamera",
  component: SceneCamera,
  args: { ...cameraProps, active: true },
  decorators: [
    (Story) => (
      <div className="h-80 bg-slate-950">
        <Canvas orthographic camera={{ position: [8, 6, 12], zoom: 50 }}>
          <ambientLight intensity={2} />
          <Story />
          <mesh>
            <boxGeometry args={[2, 2, 2]} />
            <meshNormalMaterial />
          </mesh>
          <gridHelper />
        </Canvas>
      </div>
    ),
  ],
});

export const Default = meta.story({});
