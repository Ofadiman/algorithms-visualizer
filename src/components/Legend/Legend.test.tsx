import { render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { Legend } from "./Legend";
import { legendItems } from "./Legend.fixtures";

it("pairs each label with its visual color key", () => {
  render(<Legend items={legendItems} />);
  const items = within(screen.getByRole("list", { name: "Color legend" })).getAllByRole("listitem");
  expect(items.map((item) => item.textContent)).toEqual(["Compare", "Complete"]);
  expect(items[0].querySelector("span")?.style.backgroundColor).toBe(legendItems[0][1]);
});
