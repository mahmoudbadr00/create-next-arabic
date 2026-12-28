"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";

import { useI18n } from "@/context/I18nProvider";
import { localeNames, locales } from "@/lib/i18n/config";
import { withLocale } from "@/lib/i18n/routing";

/** The same page in each other language, named in that language. */
export default function LocaleSwitcher() {
  const { locale } = useI18n();
  const pathname = usePathname();

  return locales
    .filter((other) => other !== locale)
    .map((other) => (
      <NextLink
        key={other}
        href={withLocale(pathname, other)}
        hrefLang={other}
        lang={other}
        className="rounded-md px-3 py-2 text-muted hover:text-ink"
      >
        {localeNames[other]}
      </NextLink>
    ));
}
