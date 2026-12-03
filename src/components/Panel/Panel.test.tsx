import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Panel } from "./Panel";
import { panelContent } from "./Panel.fixtures";

it("labels its contents with the supplied heading", () => {
  render(<Panel {...panelContent} />);
  expect(screen.getByRole("heading", { name: panelContent.title, level: 2 })).toBeTruthy();
  expect(screen.getByText(panelContent.children)).toBeTruthy();
});
