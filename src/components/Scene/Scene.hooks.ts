import { useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { MathUtils, OrthographicCamera } from "three";
import type { Orbit } from "./Scene.types";

const touchQuery = "(pointer: coarse)";

function subscribeToPointer(onChange: () => void) {
  const query = window.matchMedia(touchQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const hasTouchPointer = () => window.matchMedia(touchQuery).matches;

export function useScene() {
  const controls = useRef<Orbit>(null);
  const hint = useId();
  const touch = useSyncExternalStore(subscribeToPointer, hasTouchPointer);
  const [rotating, setRotating] = useState(false);
  const active = !touch || rotating;

  function moveCamera(event: KeyboardEvent<HTMLElement>) {
    const orbit = controls.current;
    if (
      !orbit ||
      event.target !== event.currentTarget ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    )
      return;

    const turn = Math.PI / 12;
    switch (event.key) {
      case "ArrowLeft":
        orbit.setAzimuthalAngle(orbit.getAzimuthalAngle() + turn);
        break;
      case "ArrowRight":
        orbit.setAzimuthalAngle(orbit.getAzimuthalAngle() - turn);
        break;
      case "ArrowUp":
        orbit.setPolarAngle(orbit.getPolarAngle() + turn);
        break;
      case "ArrowDown":
        orbit.setPolarAngle(orbit.getPolarAngle() - turn);
        break;
      case "+":
      case "=":
      case "-": {
        const camera = orbit.object;
        if (!(camera instanceof OrthographicCamera)) return;
        const factor = event.key === "-" ? 1 / 1.15 : 1.15;
        camera.zoom = MathUtils.clamp(camera.zoom * factor, orbit.minZoom, orbit.maxZoom);
        camera.updateProjectionMatrix();
        orbit.dispatchEvent({ type: "change", target: orbit });
        break;
      }
      default:
        return;
    }
    event.preventDefault();
  }

  return { controls, hint, touch, rotating, setRotating, active, moveCamera };
}
