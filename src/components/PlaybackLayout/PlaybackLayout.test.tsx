import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { PlaybackLayout } from "./PlaybackLayout";

it("keeps the stage and settings available together", () => {
  render(
    <PlaybackLayout
      settings={
        <label>
          Speed
          <input aria-label="Speed" />
        </label>
      }
    >
      <section aria-label="Playback" />
    </PlaybackLayout>,
  );
  expect(screen.getByRole("region", { name: "Playback" })).toBeTruthy();
  expect(screen.getByRole("textbox", { name: "Speed" })).toBeTruthy();
});
