import { screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { SearchPage } from "./SearchPage";
import { renderWithRouter } from "../Workbench/Workbench.test-utils";

it("uses the algorithm selected by the route", async () => {
  renderWithRouter(<SearchPage />, "/search/a-star");
  expect(await screen.findByRole("heading", { name: "A* Search" })).toBeTruthy();
});
