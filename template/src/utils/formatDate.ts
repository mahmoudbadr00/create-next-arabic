import type { Locale } from "@/lib/i18n/interfaces/I18n";

/** Gregorian calendar and Latin digits in both languages. Fixed to UTC so the server and browser agree. */
const formats: Record<Locale, Intl.DateTimeFormat> = {
  ar: new Intl.DateTimeFormat("ar-EG-u-ca-gregory-nu-latn", { dateStyle: "long", timeZone: "UTC" }),
  en: new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }),
};

export function formatDate(iso: string, locale: Locale): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "—" : formats[locale].format(date);
}
