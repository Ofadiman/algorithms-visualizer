import { create } from "@react-three/test-renderer";
import { expect, it } from "vitest";
import { OrthographicCamera, Vector3 } from "three";
import { SceneCamera } from "./SceneCamera";
import { cameraProps } from "./SceneCamera.fixtures";

it("fits the scene into the available viewport and aims at its target", async () => {
  let camera = new OrthographicCamera();
  const renderer = await create(<SceneCamera {...cameraProps} />, {
    orthographic: true,
    width: 1100,
    height: 660,
    camera: { position: [4, 6, 14] },
    onCreated: (state) => {
      camera = state.camera as OrthographicCamera;
    },
  });
  expect(camera.zoom).toBeCloseTo(100);
  const direction = camera.getWorldDirection(new Vector3());
  expect(direction.distanceTo(new Vector3().sub(camera.position).normalize())).toBeLessThan(0.001);
  await renderer.update(<SceneCamera {...cameraProps} width={22} />);
  expect(camera.zoom).toBeCloseTo(50);
  await renderer.unmount();
});
