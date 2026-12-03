import { Bars } from "../Bars/Bars";
import { Scene } from "../Scene/Scene";
import { messages } from "./SortPreview.i18n";
import type { SortPreviewProps } from "./SortPreview.types";

const previewValues = [7, 11, 9, 14, 10, 16, 13, 19, 16, 20];
const previewColors = [
  "#6965e8",
  "#8285f9",
  "#7772f1",
  "#a084ff",
  "#8082ff",
  "#8e7aff",
  "#70a4ff",
  "#6ad9f2",
  "#789bff",
  "#b099ff",
];

export function SortPreview(_props: SortPreviewProps) {
  return (
    <Scene
      label={messages.label}
      position={[6.8, 6.3, 12]}
      target={[0, 1.72, 0]}
      width={11}
      height={6.2}
      className="h-[17rem] rounded-[1.65rem] sm:h-[22rem]"
      badge={
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
          <span className="size-1.5 rounded-full bg-[#8de9ff]" />
          {messages.badge}
        </span>
      }
    >
      <Bars values={previewValues} colors={previewColors} />
    </Scene>
  );
}
