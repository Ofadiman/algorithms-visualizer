import { useFrame, useThree } from "@react-three/fiber";
import { useLayoutEffect, useRef } from "react";
import { MathUtils, type Mesh } from "three";

export function useBarAnimation(height: number) {
  const mesh = useRef<Mesh>(null);
  const invalidate = useThree((state) => state.invalidate);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useLayoutEffect(() => invalidate(), [height, invalidate]);

  useFrame((_, delta) => {
    if (!mesh.current) return;

    const nextHeight = MathUtils.damp(mesh.current.scale.y, height, 19, Math.min(delta, 1 / 30));
    const settled = reducedMotion || Math.abs(nextHeight - height) < 0.004;
    const scale = settled ? height : nextHeight;
    mesh.current.scale.y = scale;
    mesh.current.position.y = scale / 2;
    if (!settled) invalidate();
  });

  return mesh;
}
