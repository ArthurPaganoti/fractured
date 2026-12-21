import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useThemeStore } from "@/store/theme-store";
import { ThemeManager, themeStorageKey } from "@/theme/theme-manager";

function mockSystemTheme(prefersDark: boolean) {
  const listeners = new Set<() => void>();
  const mediaQuery = {
    matches: prefersDark,
    addEventListener: (eventName: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (eventName: string, listener: () => void) => listeners.delete(listener),
  };
  vi.stubGlobal("matchMedia", () => mediaQuery);
  return {
    change(nextPrefersDark: boolean) {
      mediaQuery.matches = nextPrefersDark;
      for (const listener of listeners) {
        listener();
      }
    },
  };
}

describe("ThemeManager", () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
    useThemeStore.setState({ theme: undefined });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("follows the system theme when nothing was chosen", () => {
    mockSystemTheme(true);
    expect(new ThemeManager().detect()).toBe("dark");
    expect(useThemeStore.getState().theme).toBe("dark");
  });

  it("prefers the theme the visitor chose", () => {
    mockSystemTheme(true);
    window.localStorage.setItem(themeStorageKey, "light");
    expect(new ThemeManager().detect()).toBe("light");
  });

  it("applies and saves a chosen theme", () => {
    mockSystemTheme(false);
    new ThemeManager().choose("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(window.localStorage.getItem(themeStorageKey)).toBe("dark");
    expect(useThemeStore.getState().theme).toBe("dark");
  });

  it("tracks system changes only until the visitor chooses", () => {
    const system = mockSystemTheme(false);
    const themeManager = new ThemeManager();
    const stopFollowing = themeManager.followSystem();

    system.change(true);
    expect(useThemeStore.getState().theme).toBe("dark");

    themeManager.choose("light");
    system.change(true);
    expect(useThemeStore.getState().theme).toBe("light");
    stopFollowing();
  });
});
