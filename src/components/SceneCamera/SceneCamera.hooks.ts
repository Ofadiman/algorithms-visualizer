import { useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect } from "react";
import { OrthographicCamera } from "three";
import type { SceneCameraProps } from "./SceneCamera.types";

export function useSceneCamera({
  width,
  height,
  target,
}: Pick<SceneCameraProps, "width" | "height" | "target">) {
  const get = useThree((state) => state.get);
  const { width: canvasWidth, height: canvasHeight } = useThree((state) => state.size);
  const fitZoom = Math.min(canvasWidth / width, canvasHeight / height);
  const [x, y, z] = target;

  useLayoutEffect(() => {
    const { camera } = get();
    camera.lookAt(x, y, z);
  }, [get, x, y, z]);

  useLayoutEffect(() => {
    const { camera, invalidate } = get();
    if (!(camera instanceof OrthographicCamera)) return;

    camera.zoom = fitZoom;
    camera.updateProjectionMatrix();
    invalidate();
  }, [fitZoom, get]);

  useEffect(() => {
    const { gl, invalidate } = get();
    const resume = () => invalidate();
    gl.domElement.addEventListener("webglcontextrestored", resume);
    return () => gl.domElement.removeEventListener("webglcontextrestored", resume);
  }, [get]);

  return fitZoom;
}
