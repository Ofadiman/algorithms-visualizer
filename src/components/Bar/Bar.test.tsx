import { create } from "@react-three/test-renderer";
import { expect, it } from "vitest";
import { Bar } from "./Bar";
import { barProps } from "./Bar.fixtures";

it("animates the visible bar height while keeping its base on the ground", async () => {
  const renderer = await create(<Bar {...barProps} />);
  await renderer.advanceFrames(180, 1 / 30);
  const mesh = renderer.scene.findByType("Mesh").instance;
  expect(mesh.position.x).toBe(barProps.x);
  expect(mesh.scale.y).toBeCloseTo(barProps.height);
  expect(mesh.position.y).toBeCloseTo(barProps.height / 2);
  await renderer.update(<Bar {...barProps} height={1} />);
  await renderer.advanceFrames(180, 1 / 30);
  expect(mesh.scale.y).toBeCloseTo(1);
  expect(mesh.position.y).toBeCloseTo(0.5);
  await renderer.unmount();
});
