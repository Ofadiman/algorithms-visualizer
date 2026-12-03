import { useBarAnimation } from "./Bar.hooks";
import type { BarProps } from "./Bar.types";

export function Bar({ x, width, height, color }: BarProps) {
  const mesh = useBarAnimation(height);
  return (
    <mesh ref={mesh} position-x={x}>
      <boxGeometry args={[width, 1, 0.58]} />
      <meshStandardMaterial color={color} roughness={0.47} metalness={0.15} />
    </mesh>
  );
}
