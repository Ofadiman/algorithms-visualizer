import { create } from "@react-three/test-renderer";
import type { ReactNode } from "react";
import { expect, it, vi } from "vitest";
import { SortPreview } from "./SortPreview";

vi.mock("../Scene/Scene", () => ({
  Scene: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

it("shows the ten-bar sorting preview", async () => {
  const renderer = await create(<SortPreview />);
  await renderer.advanceFrames(180, 1 / 30);
  const meshes = renderer.scene.findAllByType("Mesh");
  expect(meshes).toHaveLength(10);
  expect(meshes[0].instance.scale.y).toBeCloseTo(7 * 0.205);
  expect(meshes[9].instance.scale.y).toBeCloseTo(20 * 0.205);
  await renderer.unmount();
});
