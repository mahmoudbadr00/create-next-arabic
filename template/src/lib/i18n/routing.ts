import { defaultLocale, isLocale } from "./config";
import type { Locale } from "./interfaces/I18n";

/**
 * --------------------------------------------------
 *  Functions
 * --------------------------------------------------
 */

/** Splits "/ar/customers" into its locale and the locale-free path. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const [, first, ...rest] = pathname.split("/");
  if (!isLocale(first)) return { locale: defaultLocale, path: pathname || "/" };
  return { locale: first, path: `/${rest.join("/")}`.replace(/(.)\/$/, "$1") };
}

export function hasLocale(pathname: string): boolean {
  return isLocale(pathname.split("/")[1]);
}

/** Puts a path under a locale: ("/customers", "en") → "/en/customers". External links pass through. */
export function withLocale(path: string, locale: Locale): string {
  if (/^([a-z][a-z\d+.-]*:|\/\/|#|\?)/i.test(path)) return path;

  const [, pathname = "", suffix = ""] = /^([^?#]*)(.*)$/.exec(path) ?? [];
  const { path: bare } = splitLocale(pathname.startsWith("/") ? pathname : `/${pathname}`);
  return `/${locale}${bare === "/" ? "" : bare}${suffix}`;
}
