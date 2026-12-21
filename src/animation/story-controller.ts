import { useMotionStore } from "@/store/motion-store";
import type { EffectName } from "@/store/scene-store";
import { sceneManager } from "@/webgl/scene-manager";

export type ChapterRange = readonly [number, number];

export type Chapter = {
  id: string;
  range: () => ChapterRange;
  effect: EffectName;
  timeline: () => void;
};

const transitionShare = 0.15;

export function dissolveAt(progress: number, ranges: readonly ChapterRange[]) {
  for (const [index, current] of ranges.entries()) {
    const next = ranges[index + 1];
    if (!next) {
      break;
    }
    const [currentStart, currentEnd] = current;
    const [nextStart] = next;
    const fadeOutStart = currentEnd - (currentEnd - currentStart) * transitionShare;
    const middle = (currentEnd + nextStart) / 2;
    if (progress >= fadeOutStart && progress < currentEnd) {
      return (progress - fadeOutStart) / (currentEnd - fadeOutStart);
    }
    if (progress >= currentEnd && progress <= middle) {
      return 1;
    }
    if (progress > middle && progress < nextStart) {
      return 1 - (progress - middle) / (nextStart - middle);
    }
  }
  return 0;
}

export class StoryController {
  private chapters: Chapter[] = [];
  private progress = 0;

  register(chapter: Chapter) {
    this.chapters = [...this.chapters, chapter];
    chapter.timeline();
  }

  currentChapter(): Chapter | undefined {
    return this.chapters.find((chapter) => {
      const [start, end] = chapter.range();
      return this.progress >= start && this.progress <= end;
    });
  }

  onProgress(progress: number) {
    this.progress = progress;
    const chapterId = this.currentChapter()?.id;
    const motionState = useMotionStore.getState();
    if (chapterId && motionState.chapterId !== chapterId) {
      motionState.setChapterId(chapterId);
    }

    const dissolveProgress = dissolveAt(
      progress,
      this.chapters
        .filter((chapter) => chapter.effect === "inkDissolve")
        .map((chapter) => chapter.range()),
    );
    sceneManager.setEffect(dissolveProgress > 0 ? "inkDissolve" : "paperGrain");
    sceneManager.setUniform("dissolveProgress", dissolveProgress);
  }

  reset() {
    this.chapters = [];
    useMotionStore.getState().setChapterId(undefined);
    sceneManager.setEffect("paperGrain");
    sceneManager.setUniform("dissolveProgress", 0);
  }
}
