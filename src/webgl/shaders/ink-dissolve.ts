import { noiseFunctions } from "@/webgl/shaders/noise";

export const inkDissolveFragmentShader = `
uniform vec3 inkColor;
uniform float dissolveProgress;
uniform vec2 resolution;

varying vec2 surfacePosition;

${noiseFunctions}

void main() {
  vec2 point = surfacePosition * vec2(resolution.x / resolution.y, 1.0) * 4.0;
  float noise = fractalNoise(point);
  float threshold = dissolveProgress * 1.2 - 0.1;
  float coverage = 1.0 - smoothstep(threshold - 0.04, threshold, noise);
  float alpha = coverage * step(0.001, dissolveProgress);
  gl_FragColor = vec4(inkColor, alpha);
}
`;
