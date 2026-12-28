"use client";

import Link from "@/components/i18n/Link";
import EmptyState from "@/components/ui/EmptyState";
import { useI18n } from "@/context/I18nProvider";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <EmptyState
      title={t("Page not found")}
      description={t("The page may have moved, or the link may be wrong.")}
      action={
        <Link href="/" className="font-medium text-brand underline underline-offset-4">
          {t("Back to home")}
        </Link>
      }
    />
  );
}
