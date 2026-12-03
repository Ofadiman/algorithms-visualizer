import { fireEvent, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { SortWorkbench } from "./SortWorkbench";
import { renderWithRouter } from "../Workbench/Workbench.test-utils";

it("steps through comparisons and resets after changing dataset size", async () => {
  renderWithRouter(<SortWorkbench algorithm="bubble-sort" />, "/sort/bubble-sort");
  await screen.findByRole("heading", { name: "Bubble Sort" });
  fireEvent.change(screen.getByRole("combobox", { name: "Speed" }), { target: { value: "4" } });
  fireEvent.click(screen.getByRole("button", { name: "Next step" }));
  expect(screen.getByText(/^Compare \d+ and \d+\.$/)).toBeTruthy();
  fireEvent.change(screen.getByRole("combobox", { name: "Size" }), { target: { value: "8" } });
  expect(
    within(screen.getByRole("list", { name: "Values in order" })).getAllByRole("listitem"),
  ).toHaveLength(8);
  expect(screen.getByText("Play or step forward to begin sorting.")).toBeTruthy();
  expect(screen.getByRole<HTMLSelectElement>("combobox", { name: "Speed" }).value).toBe("4");
});

it("clears comparisons when a new dataset is randomized", async () => {
  renderWithRouter(<SortWorkbench algorithm="merge-sort" />, "/sort/merge-sort");
  await screen.findByRole("heading", { name: "Merge Sort" });
  fireEvent.click(screen.getByRole("button", { name: "Next step" }));
  fireEvent.click(screen.getByRole("button", { name: "Randomize" }));
  expect(screen.getByText("Play or step forward to begin sorting.")).toBeTruthy();
  expect(screen.getByText("Writes")).toBeTruthy();
});
