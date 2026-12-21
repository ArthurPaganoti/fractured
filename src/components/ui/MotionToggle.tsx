"use client";

import { motionManager } from "@/animation/motion-manager";
import { joinClassNames } from "@/lib/join-class-names";
import { selectQuality, useMotionStore } from "@/store/motion-store";

type MotionToggleProperties = {
  className?: string;
};

export function MotionToggle({ className }: MotionToggleProperties) {
  const quality = useMotionStore(selectQuality);
  const detectedQuality = useMotionStore((state) => state.detectedQuality);
  const isReduced = quality === "reduced";

  function toggle() {
    if (!isReduced) {
      motionManager.override("reduced");
    } else if (detectedQuality === "reduced") {
      motionManager.override("lite");
    } else {
      motionManager.override(undefined);
    }
  }

  return (
    <button
      type="button"
      aria-pressed={isReduced}
      disabled={!quality}
      onClick={toggle}
      className={joinClassNames(
        "flex min-h-11 min-w-11 items-center gap-2 border-3 border-ink bg-paper px-4 text-caption font-extrabold uppercase shadow-caption transition-colors hover:text-crimson focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-crimson disabled:opacity-60 aria-pressed:bg-ink aria-pressed:text-paper motion-reduce:transition-none",
        className,
      )}
    >
      Menos movimento
    </button>
  );
}
