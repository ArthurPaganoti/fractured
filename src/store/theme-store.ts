import { create } from "zustand";

export const themes = ["light", "dark"] as const;

export type Theme = (typeof themes)[number];

type ThemeState = {
  theme: Theme | undefined;
  setTheme: (theme: Theme) => void;
};

export const useThemeStore = create<ThemeState>()((set) => ({
  theme: undefined,
  setTheme: (theme) => set({ theme }),
}));
