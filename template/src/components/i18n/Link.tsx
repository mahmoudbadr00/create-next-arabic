"use client";

import type { ComponentProps } from "react";
import NextLink from "next/link";

import { useI18n } from "@/context/I18nProvider";

type LinkProps = Omit<ComponentProps<typeof NextLink>, "href"> & { href: string };

/** next/link that keeps the active locale in the URL. External links pass through. */
export default function Link({ href, ...props }: LinkProps) {
  const { href: localize } = useI18n();
  return <NextLink href={localize(href)} {...props} />;
}
