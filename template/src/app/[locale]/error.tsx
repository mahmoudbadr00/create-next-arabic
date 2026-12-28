"use client";

import { Button } from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { useI18n } from "@/context/I18nProvider";

/** Catches a crash inside any page. The error's own text stays in the logs. */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { t } = useI18n();
  return (
    <div role="alert">
      <EmptyState
        title={t("Something went wrong. Please try again.")}
        action={<Button onClick={reset}>{t("Try again")}</Button>}
      />
    </div>
  );
}
