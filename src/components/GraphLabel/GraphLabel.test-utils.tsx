import { vi } from "vitest";

export function provideCanvas2D() {
  const context = {
    beginPath() {},
    roundRect() {},
    fill() {},
    stroke() {},
    fillText() {},
    createLinearGradient() {
      return { addColorStop() {} };
    },
  } as unknown as CanvasRenderingContext2D;
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(() => context);
}
