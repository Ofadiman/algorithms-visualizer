import { screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { Home } from "./Home";
import { renderWithRouter } from "../Workbench/Workbench.test-utils";

it("offers direct links to all ten algorithms", async () => {
  renderWithRouter(<Home />);
  const catalog = await screen.findByRole("region", { name: "Algorithms" });
  expect(within(catalog).getAllByRole("link")).toHaveLength(10);
  expect(screen.queryByRole("button", { name: "Explore algorithms" })).toBeNull();
  expect(screen.getByRole("link", { name: /Quick Sort/ }).getAttribute("href")).toBe(
    "/sort/quick-sort",
  );
});
