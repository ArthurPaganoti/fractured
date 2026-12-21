import { Color } from "three";

function readColor(name: string) {
  return new Color(getComputedStyle(document.documentElement).getPropertyValue(name).trim());
}

export function readInkColor() {
  return readColor("--color-ink");
}

export function readDissolveColor() {
  return readColor("--color-dissolve");
}
