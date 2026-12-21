import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import type { Mesh, PlaneGeometry, ShaderMaterial } from "three";
import { useMotionStore } from "@/store/motion-store";
import { useThemeStore } from "@/store/theme-store";
import { readInkColor } from "@/webgl/ink-color";
import { fullscreenVertexShader } from "@/webgl/shaders/fullscreen";
import { paperGrainFragmentShader } from "@/webgl/shaders/paper-grain";
import { updateUniform } from "@/webgl/update-uniform";

export function PaperGrain() {
  const meshReference = useRef<Mesh<PlaneGeometry, ShaderMaterial>>(null);
  const uniforms = useMemo(
    () => ({
      inkColor: { value: readInkColor() },
      pixelRatio: { value: 1 },
      scrollProgress: { value: 0 },
    }),
    [],
  );
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    const material = meshReference.current?.material;
    if (material) {
      updateUniform(material, "inkColor", readInkColor());
    }
  }, [theme]);

  useFrame((state) => {
    const material = meshReference.current?.material;
    if (!material) {
      return;
    }
    updateUniform(material, "pixelRatio", state.viewport.dpr);
    updateUniform(material, "scrollProgress", useMotionStore.getState().progress);
  });

  return (
    <mesh ref={meshReference} frustumCulled={false} renderOrder={0}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={fullscreenVertexShader}
        fragmentShader={paperGrainFragmentShader}
        uniforms={uniforms}
        transparent
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}
