import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { type Mesh, type PlaneGeometry, type ShaderMaterial, Vector2 } from "three";
import { useSceneStore } from "@/store/scene-store";
import { useThemeStore } from "@/store/theme-store";
import { readDissolveColor } from "@/webgl/ink-color";
import { fullscreenVertexShader } from "@/webgl/shaders/fullscreen";
import { inkDissolveFragmentShader } from "@/webgl/shaders/ink-dissolve";
import { updateUniform } from "@/webgl/update-uniform";

export function InkDissolve() {
  const meshReference = useRef<Mesh<PlaneGeometry, ShaderMaterial>>(null);
  const uniforms = useMemo(
    () => ({
      inkColor: { value: readDissolveColor() },
      dissolveProgress: { value: 0 },
      resolution: { value: new Vector2(1, 1) },
    }),
    [],
  );
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    const material = meshReference.current?.material;
    if (material) {
      updateUniform(material, "inkColor", readDissolveColor());
    }
  }, [theme]);

  useFrame((state) => {
    const material = meshReference.current?.material;
    if (!material) {
      return;
    }
    const { effect, uniforms: sceneUniforms } = useSceneStore.getState();
    updateUniform(
      material,
      "dissolveProgress",
      effect === "inkDissolve" ? sceneUniforms.dissolveProgress : 0,
    );
    updateUniform(material, "resolution", new Vector2(state.size.width, state.size.height));
  });

  return (
    <mesh ref={meshReference} frustumCulled={false} renderOrder={1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={fullscreenVertexShader}
        fragmentShader={inkDissolveFragmentShader}
        uniforms={uniforms}
        transparent
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}
