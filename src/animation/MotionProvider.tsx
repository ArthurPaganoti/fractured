"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { motionManager } from "@/animation/motion-manager";
import { isPresetName, presets } from "@/animation/presets";
import { mountStory } from "@/animation/story";
import { StoryController } from "@/animation/story-controller";
import { waitForInteraction } from "@/lib/browser-readiness";
import { selectQuality, useMotionStore } from "@/store/motion-store";
import "lenis/dist/lenis.css";

function isOutsideViewport(element: Element) {
  return element.getBoundingClientRect().top > window.innerHeight;
}

export function MotionProvider() {
  const pathname = usePathname();
  const quality = useMotionStore(selectQuality);

  useEffect(() => {
    void motionManager.detect();
  }, []);

  useEffect(() => {
    if (!quality) {
      return;
    }
    document.documentElement.dataset.motion = quality;

    const abortController = new AbortController();
    let cleanup = () => {};

    async function start() {
      await waitForInteraction(abortController.signal);
      if (abortController.signal.aborted) {
        return;
      }
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      const Lenis = quality === "full" ? (await import("lenis")).default : undefined;
      if (abortController.signal.aborted || !quality) {
        return;
      }
      gsap.registerPlugin(ScrollTrigger);

      const lenis = Lenis ? new Lenis({ autoRaf: false }) : undefined;
      const advanceLenis = (time: number) => lenis?.raf(time * 1000);
      if (lenis) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(advanceLenis);
        gsap.ticker.lagSmoothing(0);
      }

      const storyController = new StoryController();
      const context = gsap.context(() => {
        for (const element of document.querySelectorAll<HTMLElement>("[data-animate]")) {
          const presetName = element.dataset.animate;
          if (isPresetName(presetName) && isOutsideViewport(element)) {
            presets[presetName](gsap, element, quality);
          }
        }
        mountStory(gsap, ScrollTrigger, quality, storyController);
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (trigger) => {
            useMotionStore.getState().setProgress(trigger.progress);
            storyController.onProgress(trigger.progress);
          },
        });
      });

      cleanup = () => {
        context.revert();
        storyController.reset();
        gsap.ticker.remove(advanceLenis);
        lenis?.destroy();
      };
    }

    void start();

    return () => {
      abortController.abort();
      cleanup();
    };
  }, [quality, pathname]);

  return null;
}
