import { fireEvent, screen, waitFor } from "@testing-library/react";
import { expect, it } from "vitest";
import { Workbench } from "./Workbench";
import { renderWithRouter } from "./Workbench.test-utils";

it("names the selected algorithm and navigates to another algorithm", async () => {
  const { router } = renderWithRouter(
    <Workbench algorithm="bubble-sort">Playback stage</Workbench>,
    "/sort/bubble-sort",
  );
  expect(await screen.findByRole("heading", { name: "Bubble Sort" })).toBeTruthy();
  expect(screen.getByRole("combobox", { name: "Algorithm" })).toBeTruthy();
  fireEvent.change(screen.getByRole("combobox", { name: "Algorithm" }), {
    target: { value: "dijkstra" },
  });
  await waitFor(() => expect(router.state.location.pathname).toBe("/search/dijkstra"));
  expect(screen.getByText("Playback stage")).toBeTruthy();
});
