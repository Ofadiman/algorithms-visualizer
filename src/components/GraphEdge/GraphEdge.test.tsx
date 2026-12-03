import type { Mesh, CylinderGeometry, MeshBasicMaterial } from "three";
import { create } from "@react-three/test-renderer";
import { expect, it } from "vitest";
import { GraphEdge } from "./GraphEdge";
import { graphEdgeProps } from "./GraphEdge.fixtures";
import { provideCanvas2D } from "../GraphLabel/GraphLabel.test-utils";
import { graphColors } from "../GraphScene/GraphScene.constants";

it("connects endpoints and emphasizes edges on the final path", async () => {
  provideCanvas2D();
  const renderer = await create(<GraphEdge {...graphEdgeProps} />);
  const mesh = renderer.scene.findByType("Mesh").instance as Mesh<
    CylinderGeometry,
    MeshBasicMaterial
  >;
  expect(mesh.position.toArray()).toEqual([1.5, 0, 2]);
  expect(mesh.geometry.parameters.height).toBe(5);
  await renderer.update(<GraphEdge {...graphEdgeProps} onPath />);
  expect(mesh.geometry.parameters.radiusTop).toBe(0.065);
  expect(mesh.material.color.getHexString()).toBe(graphColors.path.slice(1));
  await renderer.unmount();
});
