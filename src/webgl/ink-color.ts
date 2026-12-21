import { Color } from "three";

export function readInkColor() {
  return new Color(
    getComputedStyle(document.documentElement).getPropertyValue("--color-ink").trim(),
  );
}
