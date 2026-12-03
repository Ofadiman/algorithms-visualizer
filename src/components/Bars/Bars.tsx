import { Bar } from "../Bar/Bar";
import type { BarsProps } from "./Bars.types";

export function Bars({ values, colors }: BarsProps) {
  const pitch = 9.5 / values.length;

  return values.map((value, index) => (
    <Bar
      key={index}
      x={(index - (values.length - 1) / 2) * pitch}
      width={Math.min(pitch * 0.74, 0.8)}
      height={value * 0.205}
      color={colors[index]}
    />
  ));
}
