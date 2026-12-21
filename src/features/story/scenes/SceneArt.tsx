import type { ReactNode } from "react";
import type { SceneName } from "@/lib/content/schemas";

type SceneArtProperties = {
  name: SceneName;
  label: string;
  children: ReactNode;
};

export function hatchFill(name: SceneName) {
  return `url(#hatch-${name})`;
}

export function SceneArt({ name, label, children }: SceneArtProperties) {
  return (
    <svg
      viewBox="0 0 800 600"
      role="img"
      aria-label={label}
      className="h-auto max-h-[30svh] w-full overflow-visible text-ink lg:max-h-none"
      fill="none"
      stroke="currentColor"
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <pattern
          id={`hatch-${name}`}
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="12" strokeWidth="3" />
        </pattern>
      </defs>
      {children}
    </svg>
  );
}
