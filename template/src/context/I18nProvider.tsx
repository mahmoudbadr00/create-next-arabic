"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";

import { localeDirection } from "@/lib/i18n/config";
import type { Locale, Messages } from "@/lib/i18n/interfaces/I18n";
import { withLocale } from "@/lib/i18n/routing";
import { translate } from "@/lib/i18n/translate";
import type { I18nContextValue } from "./interfaces/Context";

const I18nContext = createContext<I18nContextValue | null>(null);

export default function I18nProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  messages: Messages;
  children: ReactNode;
}) {
  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      dir: localeDirection(locale),
      t: (key, params) => translate(messages, key, params),
      href: (path) => withLocale(path, locale),
    }),
    [locale, messages],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside <I18nProvider>");
  return context;
}
