import { screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { SortPage } from "./SortPage";
import { renderWithRouter } from "../Workbench/Workbench.test-utils";

it("uses the algorithm selected by the route", async () => {
  renderWithRouter(<SortPage />, "/sort/quick-sort");
  expect(await screen.findByRole("heading", { name: "Quick Sort" })).toBeTruthy();
});
