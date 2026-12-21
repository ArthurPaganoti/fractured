import { type Theme, themes, useThemeStore } from "@/store/theme-store";

export const themeStorageKey = "fractured-theme";

const darkQuery = "(prefers-color-scheme: dark)";

export const themeScript = `try{var theme=localStorage.getItem("${themeStorageKey}");if(theme==="light"||theme==="dark"){document.documentElement.dataset.theme=theme}}catch(error){}`;

function isTheme(value: unknown): value is Theme {
  return themes.includes(value as Theme);
}

function systemTheme(): Theme {
  return window.matchMedia(darkQuery).matches ? "dark" : "light";
}

function storedTheme() {
  const theme = window.localStorage.getItem(themeStorageKey);
  return isTheme(theme) ? theme : undefined;
}

export class ThemeManager {
  detect() {
    const theme = storedTheme() ?? systemTheme();
    useThemeStore.getState().setTheme(theme);
    return theme;
  }

  choose(theme: Theme) {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(themeStorageKey, theme);
    useThemeStore.getState().setTheme(theme);
  }

  followSystem() {
    const mediaQuery = window.matchMedia(darkQuery);
    const update = () => {
      if (!storedTheme()) {
        useThemeStore.getState().setTheme(systemTheme());
      }
    };
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }
}

export const themeManager = new ThemeManager();
