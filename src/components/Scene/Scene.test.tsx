import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { Scene } from "./Scene";
import { sceneProps } from "./Scene.fixtures";

it("provides a keyboard focus target and camera instructions", () => {
  render(
    <Scene {...sceneProps}>
      <mesh />
    </Scene>,
  );
  const scene = screen.getByRole("figure", { name: sceneProps.label });
  expect(scene.tabIndex).toBe(0);
  expect(screen.getByText("Drag or use arrow keys to rotate")).toBeTruthy();
});

it("requires touch users to activate rotation before taking scene gestures", () => {
  const query = window.matchMedia("(pointer: coarse)");
  Object.defineProperty(query, "matches", { value: true });
  const matchMedia = window.matchMedia.bind(window);
  vi.spyOn(window, "matchMedia").mockImplementation((value) =>
    value === "(pointer: coarse)" ? query : matchMedia(value),
  );
  render(
    <Scene {...sceneProps}>
      <mesh />
    </Scene>,
  );
  const scene = screen.getByRole("figure", { name: sceneProps.label });
  expect(scene.tabIndex).toBe(-1);
  fireEvent.click(screen.getByRole("button", { name: "Rotate scene" }));
  expect(scene.tabIndex).toBe(0);
  fireEvent.click(screen.getByRole("button", { name: "Done rotating" }));
  expect(scene.tabIndex).toBe(-1);
});
