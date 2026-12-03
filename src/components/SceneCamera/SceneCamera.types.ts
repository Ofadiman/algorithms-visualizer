import type { Ref } from "react";
import type { Position } from "../../algorithms/graphs";
import type { Orbit } from "../Scene/Scene.types";

export interface SceneCameraProps {
  width: number;
  height: number;
  target: Position;
  controls: Ref<Orbit>;
  active: boolean;
  touch: boolean;
}
