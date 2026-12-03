import { useGraphLabel } from "./GraphLabel.hooks";
import type { GraphLabelProps } from "./GraphLabel.types";

export function GraphLabel({ text, color, secondColor, position, size }: GraphLabelProps) {
  const { sprite, texture } = useGraphLabel(text, color, secondColor, size);
  return (
    <sprite ref={sprite} position={[...position]} renderOrder={10}>
      <spriteMaterial
        map={texture}
        transparent
        depthTest={false}
        depthWrite={false}
        toneMapped={false}
      />
    </sprite>
  );
}
