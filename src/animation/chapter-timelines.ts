import type { Quality } from "@/store/motion-store";

type Gsap = typeof import("gsap").gsap;
type ScrollTriggerInstance = InstanceType<typeof import("gsap/ScrollTrigger").ScrollTrigger>;

const pinLength = "+=150%";

function select(element: HTMLElement, selector: string) {
  return [...element.querySelectorAll<HTMLElement | SVGElement>(selector)];
}

function story(element: HTMLElement, part: string) {
  return select(element, `[data-story="${part}"]`);
}

function addEntry(gsap: Gsap, timeline: gsap.core.Timeline, element: HTMLElement) {
  return timeline
    .from(story(element, "kicker"), { opacity: 0, x: -40, duration: 0.3, ease: "power3.out" }, 0)
    .from(
      story(element, "letter"),
      {
        opacity: 0,
        yPercent: 110,
        rotation: 8,
        stagger: 0.06,
        duration: 0.5,
        ease: "power3.out",
      },
      0.1,
    )
    .from(
      select(element, "[data-piece]"),
      {
        opacity: 0,
        scale: 0.4,
        rotation: -10,
        transformOrigin: "50% 50%",
        stagger: 0.08,
        duration: 0.5,
        ease: "back.out(1.7)",
      },
      0.2,
    );
}

export function pinnedChapter(gsap: Gsap, element: HTMLElement): ScrollTriggerInstance | undefined {
  addEntry(
    gsap,
    gsap.timeline({
      scrollTrigger: { trigger: element, start: "top 85%", end: "top 15%", scrub: true },
    }),
    element,
  );

  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: element,
      start: "top top",
      end: pinLength,
      pin: true,
      pinSpacing: true,
      scrub: true,
    },
  });
  timeline
    .fromTo(select(element, '[data-layer="back"]'), { y: 40 }, { y: -40, duration: 1 }, 0)
    .fromTo(select(element, '[data-layer="front"]'), { y: 90 }, { y: -90, duration: 1 }, 0)
    .fromTo(
      select(element, '[data-layer="middle"]'),
      { scale: 0.96, transformOrigin: "50% 50%" },
      { scale: 1.04, duration: 1 },
      0,
    )
    .from(
      story(element, "caption"),
      { opacity: 0, y: 24, scale: 0.9, stagger: 0.12, duration: 0.1, ease: "power2.out" },
      0.15,
    )
    .to(
      [...story(element, "text"), ...story(element, "scene")],
      { opacity: 0, y: -40, duration: 0.12 },
      0.88,
    );
  for (const drifting of select(element, "[data-drift-x]")) {
    timeline.fromTo(drifting, { x: 0 }, { x: Number(drifting.dataset.driftX), duration: 1 }, 0);
  }
  return timeline.scrollTrigger;
}

export function revealedChapter(gsap: Gsap, element: HTMLElement, quality: Quality) {
  if (quality === "reduced") {
    gsap.from([...story(element, "text"), ...story(element, "scene")], {
      opacity: 0,
      duration: 0.2,
      scrollTrigger: { trigger: element, start: "top 85%", once: true },
    });
    return;
  }
  addEntry(
    gsap,
    gsap.timeline({ scrollTrigger: { trigger: element, start: "top 75%", once: true } }),
    element,
  ).from(
    story(element, "caption"),
    { opacity: 0, y: 12, stagger: 0.1, duration: 0.3, ease: "power2.out" },
    0.3,
  );
}
