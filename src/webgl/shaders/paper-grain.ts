import { noiseFunctions } from "@/webgl/shaders/noise";

export const paperGrainFragmentShader = `
uniform vec3 inkColor;
uniform float pixelRatio;
uniform float scrollProgress;

varying vec2 surfacePosition;

${noiseFunctions}

void main() {
  vec2 pixel = floor(gl_FragCoord.xy / pixelRatio);
  float grain = hash(pixel + floor(scrollProgress * 240.0));
  vec2 fiberPoint = vec2(surfacePosition.x * 6.0, surfacePosition.y * 90.0 + scrollProgress * 12.0);
  float fibers = smoothstep(0.62, 0.9, fractalNoise(fiberPoint));
  float stain = smoothstep(0.55, 0.85, fractalNoise(surfacePosition * 3.0 + scrollProgress));
  float alpha = grain * 0.05 + fibers * 0.035 + stain * 0.03;
  gl_FragColor = vec4(inkColor, alpha);
}
`;
