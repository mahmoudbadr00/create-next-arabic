"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";

import LocaleSwitcher from "@/components/chrome/LocaleSwitcher";
import ThemeToggle from "@/components/chrome/ThemeToggle";
import { navigation } from "@/components/constants/navigation";
import Link from "@/components/i18n/Link";
import { useI18n } from "@/context/I18nProvider";
import { splitLocale } from "@/lib/i18n/routing";

export default function AppShell({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const { path } = splitLocale(usePathname());

  const isActive = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-10 focus:bg-surface focus:px-3 focus:py-2"
      >
        {t("Skip to content")}
      </a>
      <header className="border-b border-outline bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 px-4 py-3">
          <Link href="/" className="text-lg font-bold">
            {t("My app")}
          </Link>
          <nav aria-label={t("Main navigation")} className="flex gap-6">
            {navigation.map(({ href, labelKey }) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href) ? "page" : undefined}
                className={clsx("py-1", isActive(href) ? "font-medium text-brand" : "text-muted hover:text-ink")}
              >
                {t(labelKey)}
              </Link>
            ))}
          </nav>
          <div className="ms-auto flex items-center gap-2">
            <LocaleSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main id="content" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-8 outline-none">
        {children}
      </main>
    </>
  );
}
