import { beforeEach, describe, expect, it, vi } from "vitest";
import { type ChapterRange, dissolveAt, StoryController } from "@/animation/story-controller";
import { useMotionStore } from "@/store/motion-store";
import { useSceneStore } from "@/store/scene-store";

const ranges: ChapterRange[] = [
  [0.1, 0.3],
  [0.4, 0.6],
];

describe("dissolveAt", () => {
  it("keeps the paper clear inside a chapter", () => {
    expect(dissolveAt(0.2, ranges)).toBe(0);
    expect(dissolveAt(0.5, ranges)).toBe(0);
  });

  it("covers the page with ink as a chapter ends", () => {
    expect(dissolveAt(0.27, ranges)).toBeCloseTo(0, 5);
    expect(dissolveAt(0.285, ranges)).toBeCloseTo(0.5, 5);
    expect(dissolveAt(0.32, ranges)).toBe(1);
  });

  it("clears the ink before the next chapter is pinned", () => {
    expect(dissolveAt(0.375, ranges)).toBeCloseTo(0.5, 5);
    expect(dissolveAt(0.4, ranges)).toBe(0);
  });

  it("never covers the page after the last chapter", () => {
    expect(dissolveAt(0.59, ranges)).toBe(0);
    expect(dissolveAt(0.9, ranges)).toBe(0);
  });
});

describe("StoryController", () => {
  beforeEach(() => {
    useMotionStore.setState({ chapterId: undefined });
    useSceneStore.setState({ effect: "paperGrain", uniforms: { dissolveProgress: 0 } });
  });

  function registerChapters(storyController: StoryController) {
    const timeline = vi.fn();
    storyController.register({
      id: "origin",
      range: () => [0.1, 0.3],
      effect: "inkDissolve",
      timeline,
    });
    storyController.register({
      id: "signal",
      range: () => [0.4, 0.6],
      effect: "inkDissolve",
      timeline,
    });
    return timeline;
  }

  it("builds the timeline of every registered chapter", () => {
    expect(registerChapters(new StoryController())).toHaveBeenCalledTimes(2);
  });

  it("tracks the current chapter and keeps it between chapters", () => {
    const storyController = new StoryController();
    registerChapters(storyController);

    storyController.onProgress(0.5);
    expect(storyController.currentChapter()?.id).toBe("signal");
    expect(useMotionStore.getState().chapterId).toBe("signal");

    storyController.onProgress(0.35);
    expect(storyController.currentChapter()).toBeUndefined();
    expect(useMotionStore.getState().chapterId).toBe("signal");
  });

  it("drives the ink dissolve between chapters", () => {
    const storyController = new StoryController();
    registerChapters(storyController);

    storyController.onProgress(0.32);
    expect(useSceneStore.getState().effect).toBe("inkDissolve");
    expect(useSceneStore.getState().uniforms.dissolveProgress).toBe(1);

    storyController.onProgress(0.5);
    expect(useSceneStore.getState().effect).toBe("paperGrain");
    expect(useSceneStore.getState().uniforms.dissolveProgress).toBe(0);
  });

  it("leaves the paper alone when the chapters do not use the ink", () => {
    const storyController = new StoryController();
    storyController.register({
      id: "origin",
      range: () => [0.1, 0.3],
      effect: "paperGrain",
      timeline: vi.fn(),
    });
    storyController.register({
      id: "signal",
      range: () => [0.4, 0.6],
      effect: "paperGrain",
      timeline: vi.fn(),
    });

    storyController.onProgress(0.32);
    expect(useSceneStore.getState().uniforms.dissolveProgress).toBe(0);
  });

  it("clears the story state on reset", () => {
    const storyController = new StoryController();
    registerChapters(storyController);
    storyController.onProgress(0.32);

    storyController.reset();
    expect(useMotionStore.getState().chapterId).toBeUndefined();
    expect(useSceneStore.getState().effect).toBe("paperGrain");
    expect(useSceneStore.getState().uniforms.dissolveProgress).toBe(0);
  });
});
