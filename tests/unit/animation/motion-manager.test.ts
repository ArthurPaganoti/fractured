import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MotionManager } from "@/animation/motion-manager";
import { useMotionStore } from "@/store/motion-store";

function mockEnvironment({
  prefersReducedMotion = false,
  deviceMemory = 8,
  hardwareConcurrency = 8,
  saveData = false,
}: {
  prefersReducedMotion?: boolean;
  deviceMemory?: number;
  hardwareConcurrency?: number;
  saveData?: boolean;
}) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: prefersReducedMotion && query.includes("reduce"),
  }));
  vi.spyOn(navigator, "hardwareConcurrency", "get").mockReturnValue(hardwareConcurrency);
  Object.assign(navigator, { deviceMemory, connection: { saveData } });
}

describe("MotionManager", () => {
  beforeEach(() => {
    window.localStorage.clear();
    useMotionStore.setState({ detectedQuality: undefined, chosenQuality: undefined });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("detects the full level on a capable device", async () => {
    mockEnvironment({});
    expect(await new MotionManager().detect()).toBe("full");
  });

  it("detects the reduced level when the system asks for less motion", async () => {
    mockEnvironment({ prefersReducedMotion: true });
    expect(await new MotionManager().detect()).toBe("reduced");
  });

  it("detects the lite level on a weak device", async () => {
    mockEnvironment({ deviceMemory: 2 });
    expect(await new MotionManager().detect()).toBe("lite");
  });

  it("detects the lite level when the visitor saves data", async () => {
    mockEnvironment({ saveData: true });
    expect(await new MotionManager().detect()).toBe("lite");
  });

  it("keeps the visitor choice over the detected level", async () => {
    mockEnvironment({});
    const motionManager = new MotionManager();
    motionManager.override("reduced");
    await motionManager.detect();
    expect(motionManager.quality).toBe("reduced");
    motionManager.override(undefined);
    expect(motionManager.quality).toBe("full");
  });
});
