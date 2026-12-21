const interactionEvents = ["scroll", "wheel", "touchstart", "pointerdown", "keydown"] as const;
const idleFallbackDelay = 200;

let hasInteracted = false;

export function waitForInteraction(signal: AbortSignal) {
  return new Promise<void>((resolve) => {
    if (hasInteracted) {
      resolve();
      return;
    }
    const handleInteraction = () => {
      hasInteracted = true;
      resolve();
    };
    for (const eventName of interactionEvents) {
      window.addEventListener(eventName, handleInteraction, { once: true, passive: true, signal });
    }
  });
}

export function waitForIdle() {
  return new Promise<void>((resolve) => {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(() => resolve());
      return;
    }
    setTimeout(resolve, idleFallbackDelay);
  });
}
