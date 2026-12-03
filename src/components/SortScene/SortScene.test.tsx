import type { Mesh, BufferGeometry, MeshStandardMaterial } from "three";
import { create } from "@react-three/test-renderer";
import type { ReactNode } from "react";
import { expect, it, vi } from "vitest";
import { SortScene } from "./SortScene";
import { readyFrame, compareFrame, completeFrame } from "./SortScene.fixtures";
import { sortColors } from "./SortScene.constants";

vi.mock("../Scene/Scene", () => ({
  Scene: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

it("distinguishes comparisons from completed sorting", async () => {
  const renderer = await create(<SortScene frame={readyFrame} />);
  const color = () =>
    (
      renderer.scene.findAllByType("Mesh")[0].instance as Mesh<BufferGeometry, MeshStandardMaterial>
    ).material.color.getHexString();
  expect(color()).toBe(sortColors.idle.slice(1));
  await renderer.update(<SortScene frame={compareFrame} />);
  expect(color()).toBe(sortColors.compare.slice(1));
  await renderer.update(<SortScene frame={completeFrame} />);
  expect(color()).toBe(sortColors.complete.slice(1));
  await renderer.unmount();
});
