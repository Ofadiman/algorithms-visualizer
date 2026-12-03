import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { CanvasTexture, OrthographicCamera, SRGBColorSpace, type Sprite } from "three";

function makeLabel(text: string, color: string, secondColor?: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 96;
  canvas.height = 80;

  const context = canvas.getContext("2d")!;
  context.beginPath();
  context.roundRect(3, 3, 90, 74, 18);
  context.fillStyle = "#171d37";
  context.fill();
  const border = context.createLinearGradient(0, 0, canvas.width, 0);
  border.addColorStop(0.5, color);
  border.addColorStop(0.5, secondColor ?? color);
  context.strokeStyle = border;
  context.lineWidth = 4;
  context.stroke();
  context.fillStyle = "#f3f6ff";
  context.font = "bold 42px system-ui";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(text, 48, 42);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

export function useGraphLabel(
  text: string,
  color: string,
  secondColor: string | undefined,
  size: number,
) {
  const sprite = useRef<Sprite>(null);
  const texture = useMemo(() => makeLabel(text, color, secondColor), [text, color, secondColor]);

  useEffect(() => () => texture.dispose(), [texture]);

  useFrame(({ camera }) => {
    if (sprite.current && camera instanceof OrthographicCamera) {
      const labelWidth = size / Math.max(camera.zoom, 36);
      sprite.current.scale.set(labelWidth, labelWidth * (80 / 96), 1);
    }
  });

  return { sprite, texture };
}
