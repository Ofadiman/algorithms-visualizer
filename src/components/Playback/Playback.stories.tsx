import { useEffect } from "react";
import { expect, userEvent, within } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Playback } from "./Playback";
import { speeds } from "./Playback.constants";
import { playbackFrames } from "./Playback.fixtures";
import { usePlayback } from "./Playback.hooks";

const meta = preview.type<{ args: { speed: number } }>().meta({
  title: "Workbench/Playback",
  args: { speed: 1 },
  argTypes: { speed: { control: "select", options: speeds } },
  render: function Player({ speed }) {
    const playback = usePlayback(playbackFrames);
    const { setSpeed } = playback;
    useEffect(() => setSpeed(speed), [speed, setSpeed]);
    return <Playback playback={playback} />;
  },
});

export const Default = meta.story({});
export const Fast = meta.story({ args: { speed: 4 } });
export const Stepping = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(await canvas.findByRole("button", { name: "Next step" }));
    await expect(
      canvas.getByRole("slider", { name: "Playback step" }).getAttribute("aria-valuetext"),
    ).toBe("Step 1 of 3");
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(
      canvas.getByRole("slider", { name: "Playback step" }).getAttribute("aria-valuetext"),
    ).toBe("Step 0 of 3");
  },
});
