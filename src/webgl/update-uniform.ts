import type { ShaderMaterial } from "three";

export function updateUniform(material: ShaderMaterial, name: string, value: unknown) {
  const uniform = material.uniforms[name];
  if (uniform) {
    uniform.value = value;
  }
}
