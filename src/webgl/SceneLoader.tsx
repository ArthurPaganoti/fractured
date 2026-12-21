"use client";

import { type ComponentType, useEffect, useState } from "react";
import { waitForIdle, waitForInteraction } from "@/lib/browser-readiness";
import { selectQuality, useMotionStore } from "@/store/motion-store";
import { useSceneStore } from "@/store/scene-store";

export function SceneLoader() {
  const quality = useMotionStore(selectQuality);
  const renderLevel = useSceneStore((state) => state.renderLevel);
  const [LoadedScene, setLoadedScene] = useState<ComponentType>();
  const isEnabled = quality === "full" && renderLevel !== "off";

  useEffect(() => {
    if (!isEnabled || LoadedScene) {
      return;
    }
    const abortController = new AbortController();

    async function load() {
      await waitForInteraction(abortController.signal);
      await waitForIdle();
      if (abortController.signal.aborted) {
        return;
      }
      const { Scene } = await import("@/webgl/Scene");
      if (!abortController.signal.aborted) {
        setLoadedScene(() => Scene);
      }
    }

    void load();
    return () => abortController.abort();
  }, [isEnabled, LoadedScene]);

  return isEnabled && LoadedScene ? <LoadedScene /> : null;
}
