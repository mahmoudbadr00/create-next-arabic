"use client";

import { createContext, useContext, useLayoutEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";

import { readTheme, subscribeToTheme, writeTheme } from "@/lib/preferences/theme";
import type { ThemeContextValue } from "./interfaces/Context";

const ThemeContext = createContext<ThemeContextValue | null>(null);

/** The inline script sets the first `data-theme`; from then on this keeps it in step. */
export default function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribeToTheme, readTheme, () => "light" as const);

  useLayoutEffect(() => {
    // Read again: while hydrating, `theme` still holds the server's guess.
    document.documentElement.dataset.theme = readTheme();
  }, [theme]);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, toggleTheme: () => writeTheme(theme === "dark" ? "light" : "dark") }),
    [theme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside <ThemeProvider>");
  return context;
}
