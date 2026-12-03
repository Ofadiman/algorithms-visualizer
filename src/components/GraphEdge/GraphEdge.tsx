import { Quaternion, Vector3 } from "three";
import { GraphLabel } from "../GraphLabel/GraphLabel";
import { graphColors } from "../GraphScene/GraphScene.constants";
import type { GraphEdgeProps } from "./GraphEdge.types";

const up = new Vector3(0, 1, 0);

export function GraphEdge({ from, to, weight, onPath }: GraphEdgeProps) {
  const start = new Vector3(...from);
  const end = new Vector3(...to);
  const direction = end.clone().sub(start);
  const midpoint = start.clone().lerp(end, 0.5);
  const rotation = new Quaternion().setFromUnitVectors(up, direction.clone().normalize());
  const radius = onPath ? 0.065 : 0.025;
  const color = onPath ? graphColors.path : "#6977a4";

  return (
    <>
      <mesh position={midpoint} quaternion={rotation}>
        <cylinderGeometry args={[radius, radius, direction.length(), 10]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <GraphLabel
        text={String(weight)}
        color={color}
        position={[midpoint.x, midpoint.y + 0.16, midpoint.z]}
        size={21}
      />
    </>
  );
}
