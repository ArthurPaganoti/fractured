import { pinnedChapter, revealedChapter } from "@/animation/chapter-timelines";
import type { ChapterRange, StoryController } from "@/animation/story-controller";
import type { Quality } from "@/store/motion-store";

type Gsap = typeof import("gsap").gsap;
type ScrollTriggerClass = typeof import("gsap/ScrollTrigger").ScrollTrigger;

function isOutsideViewport(element: Element) {
  return element.getBoundingClientRect().top > window.innerHeight;
}

export function mountStory(
  gsap: Gsap,
  scrollTrigger: ScrollTriggerClass,
  quality: Quality,
  storyController: StoryController,
) {
  const chapters = [...document.querySelectorAll<HTMLElement>("[data-chapter]")];
  const pinsChapters =
    quality === "full" && chapters.every((element) => element.offsetHeight <= window.innerHeight);
  for (const element of chapters) {
    let trigger: InstanceType<ScrollTriggerClass> | undefined;
    const range = (): ChapterRange => {
      const maximum = scrollTrigger.maxScroll(window) || 1;
      return trigger ? [trigger.start / maximum, trigger.end / maximum] : [0, 0];
    };
    storyController.register({
      id: element.dataset.chapter ?? "",
      range,
      effect: pinsChapters ? "inkDissolve" : "paperGrain",
      timeline: () => {
        if (pinsChapters) {
          trigger = pinnedChapter(gsap, element);
          return;
        }
        if (isOutsideViewport(element)) {
          revealedChapter(gsap, element, quality === "full" ? "lite" : quality);
        }
        trigger = scrollTrigger.create({
          trigger: element,
          start: "top center",
          end: "bottom center",
        });
      },
    });
  }
}
