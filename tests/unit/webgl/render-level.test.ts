import { describe, expect, it } from "vitest";
import { lowerRenderLevel, pixelRatioFor, raiseRenderLevel } from "@/webgl/render-level";

describe("render levels", () => {
  it("lowers one level at a time until the scene turns off", () => {
    expect(lowerRenderLevel("high")).toBe("medium");
    expect(lowerRenderLevel("medium")).toBe("low");
    expect(lowerRenderLevel("low")).toBe("off");
    expect(lowerRenderLevel("off")).toBe("off");
  });

  it("raises one level at a time and never turns the scene back on", () => {
    expect(raiseRenderLevel("low")).toBe("medium");
    expect(raiseRenderLevel("medium")).toBe("high");
    expect(raiseRenderLevel("high")).toBe("high");
    expect(raiseRenderLevel("off")).toBe("off");
  });

  it("limits the pixel ratio by device and scales it by level", () => {
    expect(pixelRatioFor("high", 3, false)).toBe(2);
    expect(pixelRatioFor("high", 3, true)).toBe(1.5);
    expect(pixelRatioFor("medium", 2, false)).toBe(1.5);
    expect(pixelRatioFor("low", 2, false)).toBe(1);
    expect(pixelRatioFor("high", 1, false)).toBe(1);
  });
});
