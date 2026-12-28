import type { Locale } from "@/lib/i18n/interfaces/I18n";
import type { Theme } from "@/lib/preferences/theme";
import type { Translate } from "@/types/i18n";

export interface I18nContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  t: Translate;
  /** Puts a path under the active locale. */
  href: (path: string) => string;
}

export interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}
