import { noiseFunctions } from "@/webgl/shaders/noise";

export const inkDissolveFragmentShader = `
uniform vec3 inkColor;
uniform float dissolveProgress;
uniform vec2 resolution;

varying vec2 surfacePosition;

${noiseFunctions}

void main() {
  vec2 point = surfacePosition * vec2(resolution.x / resolution.y, 1.0) * 3.0;
  float noise = fractalNoise(point) * 0.85 + valueNoise(point * 24.0) * 0.15;
  float threshold = dissolveProgress * 1.3 - 0.15;
  float coverage = 1.0 - smoothstep(threshold - 0.008, threshold, noise);
  float alpha = coverage * step(0.001, dissolveProgress);
  gl_FragColor = vec4(inkColor, alpha);
}
`;
