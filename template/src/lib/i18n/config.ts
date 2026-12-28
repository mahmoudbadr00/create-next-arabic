import type { Locale } from "./interfaces/I18n";

export const locales = ["ar", "en"] as const;

/** Where a URL without a locale leads. */
export const defaultLocale: Locale = "ar";

export const localeNames: Record<Locale, string> = {
  ar: "العربية",
  en: "English",
};

const rtlLocales: readonly Locale[] = ["ar"];

/**
 * --------------------------------------------------
 *  Functions
 * --------------------------------------------------
 */

export function isLocale(value: unknown): value is Locale {
  return (locales as readonly unknown[]).includes(value);
}

export function localeDirection(locale: Locale): "ltr" | "rtl" {
  return rtlLocales.includes(locale) ? "rtl" : "ltr";
}
