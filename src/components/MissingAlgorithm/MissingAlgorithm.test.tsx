import { screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { MissingAlgorithm } from "./MissingAlgorithm";
import { renderWithRouter } from "../Workbench/Workbench.test-utils";

it("explains the missing algorithm and provides a route back to the catalog", async () => {
  renderWithRouter(<MissingAlgorithm />);
  expect(await screen.findByRole("heading", { name: "Algorithm not found" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "Browse algorithms" }).getAttribute("href")).toBe("/");
});
