import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";

import AppShell from "@/components/layouts/AppShell";
import I18nProvider from "@/context/I18nProvider";
import ThemeProvider from "@/context/ThemeProvider";
import { isLocale, localeDirection, locales } from "@/lib/i18n/config";
import { getMessages, getTranslate } from "@/lib/i18n/server";
import { themeScript } from "@/lib/preferences/theme";
import StoreProvider from "@/store/StoreProvider";
import "../globals.css";

/** Drawn for Arabic and Latin together. Swap it here for any font with an Arabic subset. */
const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-arabic",
  display: "swap",
});

interface LocaleParams {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getTranslate(locale);
  return {
    title: { default: t("My app"), template: `%s | ${t("My app")}` },
    description: t("An Arabic-first Next.js app."),
  };
}

export default async function LocaleLayout({ children, params }: LocaleParams & { children: ReactNode }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html
      lang={locale}
      dir={localeDirection(locale)}
      className={arabicFont.variable}
      // The inline script adds data-theme before React arrives.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <StoreProvider>
          <ThemeProvider>
            <I18nProvider locale={locale} messages={getMessages(locale)}>
              <AppShell>{children}</AppShell>
              <Toaster position="bottom-center" />
            </I18nProvider>
          </ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
