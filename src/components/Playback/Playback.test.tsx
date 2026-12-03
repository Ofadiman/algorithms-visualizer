import { act, cleanup, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { StrictMode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Playback } from "./Playback";
import { usePlayback } from "./Playback.hooks";
import { playbackFrames as frames } from "./Playback.fixtures";

beforeEach(() => vi.useFakeTimers());

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function advance(milliseconds: number) {
  act(() => vi.advanceTimersByTime(milliseconds));
}

describe("playback lifecycle", () => {
  it("starts paused and plays each frame through completion", () => {
    const { result } = renderHook(() => usePlayback(frames), { wrapper: StrictMode });

    expect(result.current).toMatchObject({
      frame: "Ready",
      index: 0,
      end: 3,
      playing: false,
      speed: 1,
    });
    act(() => result.current.toggle());
    advance(619);
    expect(result.current.frame).toBe("Ready");
    advance(1);
    expect(result.current).toMatchObject({ frame: "Compare", playing: true });
    advance(620);
    expect(result.current.frame).toBe("Swap");
    advance(620);
    expect(result.current).toMatchObject({ frame: "Complete", playing: false });
    advance(6200);
    expect(result.current.frame).toBe("Complete");
  });

  it("pauses pending playback and resumes from the current frame", () => {
    const { result } = renderHook(() => usePlayback(frames));

    act(() => result.current.toggle());
    advance(620);
    act(() => result.current.toggle());
    advance(6200);
    expect(result.current).toMatchObject({ frame: "Compare", playing: false });
    act(() => result.current.toggle());
    advance(620);
    expect(result.current).toMatchObject({ frame: "Swap", playing: true });
  });

  it("replays from the first frame after completion", () => {
    const { result } = renderHook(() => usePlayback(frames));

    act(() => result.current.seek(3));
    act(() => result.current.toggle());
    expect(result.current).toMatchObject({ frame: "Ready", playing: true });
    advance(620);
    expect(result.current.frame).toBe("Compare");
  });

  it("seeks to bounded whole steps and cancels pending playback", () => {
    const { result } = renderHook(() => usePlayback(frames));

    act(() => result.current.toggle());
    act(() => result.current.seek(2.8));
    advance(6200);
    expect(result.current).toMatchObject({ frame: "Swap", index: 2, playing: false });
    act(() => result.current.seek(-10));
    expect(result.current).toMatchObject({ frame: "Ready", index: 0 });
    act(() => result.current.seek(100));
    expect(result.current).toMatchObject({ frame: "Complete", index: 3 });
  });

  it("changes speed without allowing the previous timer to advance playback", () => {
    const { result } = renderHook(() => usePlayback(frames));

    act(() => result.current.toggle());
    advance(400);
    act(() => result.current.setSpeed(2));
    advance(220);
    expect(result.current.frame).toBe("Ready");
    advance(90);
    expect(result.current.frame).toBe("Compare");
  });

  it.each([
    ["a shorter trace", ["New ready", "New complete"]],
    ["an equal-length trace", ["New ready", "New compare", "New swap", "New complete"]],
    ["a longer trace", ["New ready", "One", "Two", "Three", "New complete"]],
  ])("resets for %s while preserving speed and cancelling the old timer", (_, replacement) => {
    const { result, rerender } = renderHook(({ trace }) => usePlayback(trace), {
      initialProps: { trace: frames as readonly string[] },
      wrapper: StrictMode,
    });

    act(() => result.current.setSpeed(4));
    act(() => result.current.seek(2));
    act(() => result.current.toggle());
    advance(100);
    rerender({ trace: replacement });

    expect(result.current).toMatchObject({
      frame: "New ready",
      index: 0,
      playing: false,
      speed: 4,
    });
    advance(6200);
    expect(result.current.frame).toBe("New ready");
    act(() => result.current.toggle());
    advance(155);
    expect(result.current.frame).toBe(replacement[1]);
  });

  it("continues playback when the trace identity is unchanged", () => {
    const { result, rerender } = renderHook(() => usePlayback(frames));

    act(() => result.current.toggle());
    advance(400);
    rerender();
    advance(220);
    expect(result.current).toMatchObject({ frame: "Compare", playing: true });
  });

  it("keeps a single-frame trace paused", () => {
    const trace = ["Only frame"];
    const { result } = renderHook(() => usePlayback(trace));

    act(() => result.current.toggle());
    advance(6200);
    expect(result.current).toMatchObject({ frame: "Only frame", index: 0, end: 0, playing: false });
  });

  it("requires a nonempty trace", () => {
    expect(() => renderHook(() => usePlayback([]))).toThrow("Playback requires at least one frame");
  });

  it("cleans up the active timer when unmounted", () => {
    const { result, unmount } = renderHook(() => usePlayback(frames), { wrapper: StrictMode });

    act(() => result.current.toggle());
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});

it("connects playback controls to the selected frame", () => {
  function Player() {
    const playback = usePlayback(frames);
    return (
      <>
        <output>{playback.frame}</output>
        <Playback playback={playback} />
      </>
    );
  }

  render(<Player />);
  expect(screen.getByRole<HTMLButtonElement>("button", { name: "Previous step" }).disabled).toBe(
    true,
  );
  fireEvent.click(screen.getByRole("button", { name: "Next step" }));
  expect(screen.getByRole("status").textContent).toBe("Compare");
  fireEvent.click(screen.getByRole("button", { name: "Play" }));
  expect(screen.getByRole("button", { name: "Pause" })).toBeTruthy();
  fireEvent.change(screen.getByRole("combobox", { name: "Speed" }), { target: { value: "4" } });
  advance(155);
  advance(155);
  expect(screen.getByRole("status").textContent).toBe("Complete");
  expect(screen.getByRole<HTMLButtonElement>("button", { name: "Next step" }).disabled).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "Replay" }));
  expect(screen.getByRole("status").textContent).toBe("Ready");
  fireEvent.change(screen.getByRole("slider", { name: "Playback step" }), {
    target: { value: "2" },
  });
  expect(screen.getByRole("status").textContent).toBe("Swap");
  expect(screen.getByRole("button", { name: "Play" })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Reset" }));
  expect(screen.getByRole("status").textContent).toBe("Ready");
});
