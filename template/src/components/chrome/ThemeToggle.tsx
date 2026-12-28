"use client";

import { Moon, Sun } from "lucide-react";

import { useI18n } from "@/context/I18nProvider";
import { useTheme } from "@/context/ThemeProvider";

export default function ThemeToggle() {
  const { t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      aria-label={isDark ? t("Switch to light mode") : t("Switch to dark mode")}
      className="grid size-10 place-items-center rounded-md text-muted hover:text-ink"
      onClick={toggleTheme}
    >
      {isDark ? <Sun size={20} aria-hidden /> : <Moon size={20} aria-hidden />}
    </button>
  );
}
