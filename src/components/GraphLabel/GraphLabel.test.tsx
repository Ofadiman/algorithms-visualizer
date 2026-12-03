import { create } from "@react-three/test-renderer";
import { expect, it } from "vitest";
import type { Sprite } from "three";
import { GraphLabel } from "./GraphLabel";
import { graphLabelProps } from "./GraphLabel.fixtures";
import { provideCanvas2D } from "./GraphLabel.test-utils";

it("keeps graph labels readable at different orthographic zoom levels", async () => {
  provideCanvas2D();
  const renderer = await create(<GraphLabel {...graphLabelProps} />, {
    orthographic: true,
    camera: { zoom: 52 },
  });
  await renderer.advanceFrames(1, 1 / 60);
  const sprite = renderer.scene.findByType("Sprite").instance as Sprite;
  expect(sprite.scale.x).toBeCloseTo(0.5);
  expect(sprite.scale.y).toBeCloseTo((0.5 * 80) / 96);
  expect(sprite.material.depthTest).toBe(false);
  const texture = sprite.material.map;
  expect(texture).not.toBeNull();
  expect((texture!.image as HTMLCanvasElement).width).toBe(96);
  let disposed = false;
  texture!.addEventListener("dispose", () => {
    disposed = true;
  });
  await renderer.unmount();
  expect(disposed).toBe(true);
});
