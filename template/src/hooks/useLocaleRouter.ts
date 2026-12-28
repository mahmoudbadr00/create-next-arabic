"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";

import { useI18n } from "@/context/I18nProvider";

/** Next's router with locale-prefixed paths: the programmatic side of `<Link>`. */
export function useLocaleRouter() {
  const router = useRouter();
  const { href } = useI18n();

  return useMemo(
    () => ({
      push: (path: string) => router.push(href(path)),
      replace: (path: string, options?: { scroll?: boolean }) => router.replace(href(path), options),
      back: () => router.back(),
      refresh: () => router.refresh(),
    }),
    [router, href],
  );
}
