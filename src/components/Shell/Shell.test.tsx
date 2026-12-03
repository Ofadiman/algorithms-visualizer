import { screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { Shell } from "./Shell";
import { renderWithRouter } from "../Workbench/Workbench.test-utils";

it("provides home navigation and a link to the source repository", async () => {
  renderWithRouter(<Shell />);
  expect(await screen.findByRole("link", { name: "Algorithm Visualizer" })).toBeTruthy();
  const navigation = screen.getByRole("navigation", { name: "Main navigation" });
  expect(within(navigation).getAllByRole("link")).toHaveLength(1);
  expect(screen.getByRole("link", { name: "GitHub" }).getAttribute("href")).toBe(
    "https://github.com/Ofadiman/algorithms-visualizer",
  );
});
