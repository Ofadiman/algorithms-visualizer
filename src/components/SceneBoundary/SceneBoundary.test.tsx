import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { SceneBoundary } from "./SceneBoundary";

function BrokenScene(): never {
  throw new Error("WebGL unavailable");
}

it("replaces a failed scene with the supplied fallback", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  render(
    <SceneBoundary fallback={<p>This 3D view requires WebGL.</p>}>
      <BrokenScene />
    </SceneBoundary>,
  );
  expect(screen.getByText("This 3D view requires WebGL.")).toBeTruthy();
});

it("shows its children when rendering succeeds", () => {
  render(<SceneBoundary fallback="Unavailable">Scene content</SceneBoundary>);
  expect(screen.getByText("Scene content")).toBeTruthy();
  expect(screen.queryByText("Unavailable")).toBeNull();
});
