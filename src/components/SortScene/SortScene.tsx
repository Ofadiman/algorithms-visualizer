import { Bars } from "../Bars/Bars";
import { Scene } from "../Scene/Scene";
import { sortColors } from "./SortScene.constants";
import { messages } from "./SortScene.i18n";
import type { SortSceneProps } from "./SortScene.types";

export function SortScene({ frame }: SortSceneProps) {
  const colors = frame.values.map((_, index) => {
    if (frame.operation === "complete") return sortColors.complete;
    if (!frame.active.includes(index)) return sortColors.idle;
    return frame.operation === "compare" ? sortColors.compare : sortColors.change;
  });

  return (
    <Scene
      label={messages.label}
      position={[4.3, 6.6, 14]}
      target={[0, 1.75, 0]}
      width={11.4}
      height={6.6}
      className="h-[19rem] sm:h-[26rem]"
    >
      <Bars values={frame.values} colors={colors} />
    </Scene>
  );
}
