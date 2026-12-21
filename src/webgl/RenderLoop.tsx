import { useThree } from "@react-three/fiber";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import { useMotionStore } from "@/store/motion-store";
import { useSceneStore } from "@/store/scene-store";
import { type FrameVerdict, FrameMonitor } from "@/webgl/frame-monitor";
import { lowerRenderLevel, raiseRenderLevel } from "@/webgl/render-level";

const desktopTargetDuration = 1000 / 60;
const touchTargetDuration = 1000 / 30;

function applyVerdict(verdict: FrameVerdict) {
  const { renderLevel, setRenderLevel } = useSceneStore.getState();
  if (verdict === "raise") {
    setRenderLevel(raiseRenderLevel(renderLevel));
  }
  if (verdict === "lower") {
    const nextRenderLevel = lowerRenderLevel(renderLevel);
    setRenderLevel(nextRenderLevel);
    if (nextRenderLevel === "off") {
      useMotionStore.getState().setDetectedQuality("lite");
    }
  }
}

export function RenderLoop({ isTouchDevice }: { isTouchDevice: boolean }) {
  const advance = useThree((state) => state.advance);
  const readState = useThree((state) => state.get);
  const size = useThree((state) => state.size);
  const hasPendingFrame = useRef(true);

  useEffect(() => {
    const { gl: renderer, scene, camera } = readState();
    renderer.compile(scene, camera);
  }, [readState]);

  useEffect(() => {
    hasPendingFrame.current = true;
  }, [size]);

  useEffect(() => {
    const frameMonitor = new FrameMonitor(
      isTouchDevice ? touchTargetDuration : desktopTargetDuration,
    );
    const requestFrame = () => {
      hasPendingFrame.current = true;
    };
    const unsubscribeMotion = useMotionStore.subscribe(requestFrame);
    const unsubscribeScene = useSceneStore.subscribe(requestFrame);
    let previousTimestamp: number | undefined;

    const renderFrame = (time: number) => {
      if (!hasPendingFrame.current || document.hidden) {
        previousTimestamp = undefined;
        return;
      }
      hasPendingFrame.current = false;
      const timestamp = time * 1000;
      if (previousTimestamp !== undefined) {
        applyVerdict(frameMonitor.record(timestamp - previousTimestamp));
      }
      previousTimestamp = timestamp;
      advance(timestamp);
    };

    gsap.ticker.add(renderFrame);
    return () => {
      gsap.ticker.remove(renderFrame);
      unsubscribeMotion();
      unsubscribeScene();
    };
  }, [advance, isTouchDevice]);

  return null;
}
