import { create } from "@react-three/test-renderer";
import { expect, it } from "vitest";
import { Bars } from "./Bars";
import { barsProps } from "./Bars.fixtures";

it("shows values in their supplied order with proportional heights", async () => {
  const renderer = await create(<Bars {...barsProps} />);
  await renderer.advanceFrames(180, 1 / 30);
  const meshes = renderer.scene.findAllByType("Mesh").map((mesh) => mesh.instance);
  expect(meshes).toHaveLength(3);
  expect(meshes[0].position.x).toBeLessThan(meshes[1].position.x);
  expect(meshes[1].position.x).toBeLessThan(meshes[2].position.x);
  meshes.forEach((mesh, index) =>
    expect(mesh.scale.y).toBeCloseTo(barsProps.values[index] * 0.205),
  );
  await renderer.unmount();
});
