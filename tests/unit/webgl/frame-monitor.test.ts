import { describe, expect, it } from "vitest";
import { type FrameVerdict, FrameMonitor } from "@/webgl/frame-monitor";

const targetDuration = 1000 / 60;

function recordFrames(frameMonitor: FrameMonitor, duration: number, count: number) {
  const verdicts: FrameVerdict[] = [];
  for (let frame = 0; frame < count; frame++) {
    verdicts.push(frameMonitor.record(duration));
  }
  return verdicts;
}

describe("FrameMonitor", () => {
  it("keeps the level while frames stay on target", () => {
    const verdicts = recordFrames(new FrameMonitor(targetDuration), 15, 300);
    expect(verdicts.every((verdict) => verdict === "keep")).toBe(true);
  });

  it("lowers the level after two seconds of slow frames", () => {
    const verdicts = recordFrames(new FrameMonitor(targetDuration), 40, 120);
    expect(verdicts.indexOf("lower")).toBeGreaterThan(59);
    expect(verdicts.filter((verdict) => verdict === "lower")).toHaveLength(1);
  });

  it("raises the level after two seconds of fast frames", () => {
    const verdicts = recordFrames(new FrameMonitor(targetDuration), 8, 400);
    expect(verdicts).toContain("raise");
    expect(verdicts).not.toContain("lower");
  });

  it("ignores pauses between renders", () => {
    const verdicts = recordFrames(new FrameMonitor(targetDuration), 500, 300);
    expect(verdicts.every((verdict) => verdict === "keep")).toBe(true);
  });

  it("does not react to a short slowdown", () => {
    const frameMonitor = new FrameMonitor(targetDuration);
    recordFrames(frameMonitor, 15, 60);
    const verdicts = [
      ...recordFrames(frameMonitor, 40, 30),
      ...recordFrames(frameMonitor, 15, 200),
    ];
    expect(verdicts).not.toContain("lower");
  });
});
