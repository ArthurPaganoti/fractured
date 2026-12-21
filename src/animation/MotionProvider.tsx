"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { motionManager } from "@/animation/motion-manager";
import { isPresetName, presets } from "@/animation/presets";
import { selectQuality, useMotionStore } from "@/store/motion-store";
import "lenis/dist/lenis.css";

const interactionEvents = ["scroll", "wheel", "touchstart", "pointerdown", "keydown"] as const;

let hasInteracted = false;

function isOutsideViewport(element: Element) {
  return element.getBoundingClientRect().top > window.innerHeight;
}

function waitForInteraction(signal: AbortSignal) {
  return new Promise<void>((resolve) => {
    if (hasInteracted) {
      resolve();
      return;
    }
    const handleInteraction = () => {
      hasInteracted = true;
      resolve();
    };
    for (const eventName of interactionEvents) {
      window.addEventListener(eventName, handleInteraction, { once: true, passive: true, signal });
    }
  });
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

      const context = gsap.context(() => {
        for (const element of document.querySelectorAll<HTMLElement>("[data-animate]")) {
          const presetName = element.dataset.animate;
          if (isPresetName(presetName) && isOutsideViewport(element)) {
            presets[presetName](gsap, element, quality);
          }
        }
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (trigger) => useMotionStore.getState().setProgress(trigger.progress),
        });
      });

      cleanup = () => {
        context.revert();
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
