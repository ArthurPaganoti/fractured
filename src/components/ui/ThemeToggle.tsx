"use client";

import { useEffect } from "react";
import { joinClassNames } from "@/lib/join-class-names";
import { useThemeStore } from "@/store/theme-store";
import { themeManager } from "@/theme/theme-manager";

type ThemeToggleProperties = {
  className?: string;
};

const rayAngles = [0, 45, 90, 135, 180, 225, 270, 315];

export function ThemeToggle({ className }: ThemeToggleProperties) {
  const theme = useThemeStore((state) => state.theme);
  const isDark = theme === "dark";

  useEffect(() => {
    themeManager.detect();
    return themeManager.followSystem();
  }, []);

  return (
    <button
      type="button"
      aria-label="Tema escuro"
      aria-pressed={isDark}
      disabled={!theme}
      onClick={() => themeManager.choose(isDark ? "light" : "dark")}
      className={joinClassNames(
        "group flex size-11 min-h-11 min-w-11 items-center justify-center border-3 border-ink bg-paper shadow-caption transition-colors hover:text-crimson focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-crimson disabled:opacity-60 motion-reduce:transition-none",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
        <mask id="theme-toggle-moon">
          <rect width="24" height="24" fill="white" />
          <circle
            cx="30"
            cy="-2"
            r="7"
            fill="black"
            className="transition-transform duration-500 group-aria-pressed:-translate-x-[13px] group-aria-pressed:translate-y-[9px] motion-reduce:transition-none"
          />
        </mask>
        <circle
          cx="12"
          cy="12"
          r="5"
          fill="currentColor"
          mask="url(#theme-toggle-moon)"
          className="origin-center transition-transform duration-500 group-aria-pressed:scale-[1.5] motion-reduce:transition-none"
        />
        <g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="origin-center transition-[opacity,scale,rotate] duration-500 group-aria-pressed:scale-50 group-aria-pressed:rotate-90 group-aria-pressed:opacity-0 motion-reduce:transition-none"
        >
          {rayAngles.map((angle) => (
            <line key={angle} x1="12" y1="2" x2="12" y2="4" transform={`rotate(${angle} 12 12)`} />
          ))}
        </g>
      </svg>
    </button>
  );
}
