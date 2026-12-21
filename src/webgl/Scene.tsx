"use client";

import { Canvas } from "@react-three/fiber";
import { useState } from "react";
import { useSceneStore } from "@/store/scene-store";
import { InkDissolve } from "@/webgl/effects/InkDissolve";
import { PaperGrain } from "@/webgl/effects/PaperGrain";
import { pixelRatioFor } from "@/webgl/render-level";
import { RenderLoop } from "@/webgl/RenderLoop";

export function Scene() {
  const renderLevel = useSceneStore((state) => state.renderLevel);
  const [isTouchDevice] = useState(() => window.matchMedia("(pointer: coarse)").matches);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <Canvas
        frameloop="never"
        dpr={pixelRatioFor(renderLevel, window.devicePixelRatio, isTouchDevice)}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        flat
        linear
      >
        <PaperGrain />
        <InkDissolve />
        <RenderLoop isTouchDevice={isTouchDevice} />
      </Canvas>
    </div>
  );
}
