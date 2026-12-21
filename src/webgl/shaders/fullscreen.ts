export const fullscreenVertexShader = `
varying vec2 surfacePosition;

void main() {
  surfacePosition = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;
