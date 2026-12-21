import type { Quality } from "@/store/motion-store";

type Gsap = typeof import("gsap").gsap;

type PresetSettings = {
  distance: number;
  rotation: number;
  duration: number;
};

const presetSettings: Record<Quality, PresetSettings> = {
  full: { distance: 48, rotation: -1.5, duration: 0.7 },
  lite: { distance: 16, rotation: 0, duration: 0.4 },
  reduced: { distance: 0, rotation: 0, duration: 0.2 },
};

const scrollStart = "top bottom";

export function revealText(gsap: Gsap, element: Element, quality: Quality) {
  const settings = presetSettings[quality];
  return gsap.from(element, {
    opacity: 0,
    y: settings.distance / 2,
    duration: settings.duration,
    ease: "power3.out",
    scrollTrigger: { trigger: element, start: scrollStart, once: true },
  });
}

export function panelIn(gsap: Gsap, element: Element, quality: Quality) {
  const settings = presetSettings[quality];
  return gsap.from(element, {
    opacity: 0,
    y: settings.distance,
    rotation: settings.rotation,
    duration: settings.duration,
    ease: "power3.out",
    scrollTrigger: { trigger: element, start: scrollStart, once: true },
  });
}

export const presets = {
  text: revealText,
  panel: panelIn,
} as const;

export type PresetName = keyof typeof presets;

export function isPresetName(value: string | undefined): value is PresetName {
  return value !== undefined && value in presets;
}
