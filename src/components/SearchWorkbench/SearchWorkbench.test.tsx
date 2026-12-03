import { fireEvent, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { SearchWorkbench } from "./SearchWorkbench";
import { renderWithRouter } from "../Workbench/Workbench.test-utils";

it("shows the lowest-cost path and resets when a scenario changes", async () => {
  renderWithRouter(<SearchWorkbench algorithm="dijkstra" />, "/search/dijkstra");
  await screen.findByRole("heading", { name: "Dijkstra’s Algorithm" });
  const slider = screen.getByRole<HTMLInputElement>("slider", { name: "Playback step" });
  fireEvent.change(slider, { target: { value: slider.max } });
  expect(screen.getByText("4 edges · Total cost 6")).toBeTruthy();
  expect(screen.getByText("A → D → E → G → F")).toBeTruthy();
  fireEvent.change(screen.getByRole("combobox", { name: "Scenario" }), {
    target: { value: "disconnected" },
  });
  expect(slider.value).toBe("0");
  fireEvent.change(slider, { target: { value: slider.max } });
  expect(screen.getByText("No path connects A to F.")).toBeTruthy();
});

it("restarts search when the start and goal change", async () => {
  renderWithRouter(
    <SearchWorkbench algorithm="breadth-first-search" />,
    "/search/breadth-first-search",
  );
  await screen.findByRole("heading", { name: "Breadth-First Search" });
  fireEvent.change(screen.getByRole("combobox", { name: "Start" }), { target: { value: "B" } });
  fireEvent.change(screen.getByRole("combobox", { name: "Goal" }), { target: { value: "B" } });
  fireEvent.click(screen.getByRole("button", { name: "Next step" }));
  expect(screen.getByText("0 edges · Total cost 0")).toBeTruthy();
  expect(screen.getByText("This search treats every edge as one step.")).toBeTruthy();
});
