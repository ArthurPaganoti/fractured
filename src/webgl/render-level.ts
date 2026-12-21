import { type RenderLevel, renderLevels } from "@/store/scene-store";

const pixelRatioScales: Record<RenderLevel, number> = {
  high: 1,
  medium: 0.75,
  low: 0.5,
  off: 0,
};

const desktopPixelRatioLimit = 2;
const touchPixelRatioLimit = 1.5;

export function lowerRenderLevel(renderLevel: RenderLevel): RenderLevel {
  return (
    renderLevels[Math.min(renderLevels.indexOf(renderLevel) + 1, renderLevels.length - 1)] ??
    renderLevel
  );
}

export function raiseRenderLevel(renderLevel: RenderLevel): RenderLevel {
  if (renderLevel === "off") {
    return renderLevel;
  }
  return renderLevels[Math.max(renderLevels.indexOf(renderLevel) - 1, 0)] ?? renderLevel;
}

export function pixelRatioFor(
  renderLevel: RenderLevel,
  devicePixelRatio: number,
  isTouchDevice: boolean,
) {
  const limit = isTouchDevice ? touchPixelRatioLimit : desktopPixelRatioLimit;
  return Math.min(devicePixelRatio, limit) * pixelRatioScales[renderLevel];
}
