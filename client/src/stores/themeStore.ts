import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ThemeMode } from "../types/api";

type ThemeState = {
  theme: ThemeMode;
  resolvedTheme: "dark" | "light";
  setTheme: (theme: ThemeMode) => void;
};

function resolveTheme(theme: ThemeMode) {
  if (theme === "system") {
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  return theme;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "dark",
      resolvedTheme: "dark",
      setTheme(theme) {
        const resolvedTheme = resolveTheme(theme);
        document.documentElement.dataset.theme = resolvedTheme;
        set({ theme, resolvedTheme });
      },
    }),
    { name: "pw2-theme" },
  ),
);
