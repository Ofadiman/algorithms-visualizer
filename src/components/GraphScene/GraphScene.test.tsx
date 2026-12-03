import type { Mesh, BufferGeometry, MeshStandardMaterial } from "three";
import { create } from "@react-three/test-renderer";
import type { ReactNode } from "react";
import { expect, it, vi } from "vitest";
import { GraphScene } from "./GraphScene";
import { graph, readyFrame, foundFrame } from "./GraphScene.fixtures";
import { graphColors } from "./GraphScene.constants";
import { provideCanvas2D } from "../GraphLabel/GraphLabel.test-utils";

vi.mock("../Scene/Scene", () => ({
  Scene: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

it("highlights exactly the nodes and edges of the final path", async () => {
  provideCanvas2D();
  const renderer = await create(
    <GraphScene graph={graph} start={graph.start} goal={graph.goal} frame={readyFrame} />,
  );
  await renderer.update(
    <GraphScene graph={graph} start={graph.start} goal={graph.goal} frame={foundFrame} />,
  );
  const meshes = renderer.scene
    .findAllByType("Mesh")
    .map((item) => item.instance as Mesh<BufferGeometry, MeshStandardMaterial>);
  const highlighted = meshes.filter(
    (mesh) => mesh.material.color.getHexString() === graphColors.path.slice(1),
  );
  expect(highlighted.filter((mesh) => mesh.geometry.type === "SphereGeometry")).toHaveLength(
    foundFrame.path.length,
  );
  expect(highlighted.filter((mesh) => mesh.geometry.type === "CylinderGeometry")).toHaveLength(
    foundFrame.path.length - 1,
  );
  await renderer.unmount();
});
