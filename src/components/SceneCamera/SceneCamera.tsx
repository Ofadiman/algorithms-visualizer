import { OrbitControls } from "@react-three/drei";
import { useSceneCamera } from "./SceneCamera.hooks";
import type { SceneCameraProps } from "./SceneCamera.types";

export function SceneCamera({ width, height, target, controls, active, touch }: SceneCameraProps) {
  const fitZoom = useSceneCamera({ width, height, target });
  const [x, y, z] = target;

  return active ? (
    <OrbitControls
      ref={controls}
      target={[x, y, z]}
      enablePan={false}
      enableDamping={!window.matchMedia("(prefers-reduced-motion: reduce)").matches}
      enableZoom={touch}
      minZoom={fitZoom * 0.92}
      maxZoom={fitZoom * 2}
      maxPolarAngle={Math.PI / 2.08}
    />
  ) : null;
}
