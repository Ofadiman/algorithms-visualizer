import { fireEvent, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { Home } from "./Home";
import { renderWithRouter } from "../Workbench/Workbench.test-utils";

it("offers all ten algorithms and focuses the catalog when exploring", async () => {
  Element.prototype.scrollIntoView = vi.fn();
  renderWithRouter(<Home />);
  fireEvent.click(await screen.findByRole("button", { name: "Explore algorithms" }));
  const catalog = screen.getByRole("region", { name: "Algorithms" });
  expect(document.activeElement).toBe(catalog);
  expect(within(catalog).getAllByRole("link")).toHaveLength(10);
  expect(screen.getByRole("link", { name: /Quick Sort/ }).getAttribute("href")).toBe(
    "/sort/quick-sort",
  );
});
