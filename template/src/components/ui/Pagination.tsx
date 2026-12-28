"use client";

import { useI18n } from "@/context/I18nProvider";
import { Button } from "./Button";

interface PaginationProps {
  page: number;
  lastPage: number;
  onChange: (page: number) => void;
}

export default function Pagination({ page, lastPage, onChange }: PaginationProps) {
  const { t } = useI18n();
  if (lastPage <= 1) return null;

  return (
    <nav aria-label={t("Pagination")} className="flex items-center justify-between gap-4 p-4">
      <Button variant="secondary" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        {t("Previous")}
      </Button>
      <span className="text-muted">{t("Page {{page}} of {{lastPage}}", { page, lastPage })}</span>
      <Button variant="secondary" disabled={page >= lastPage} onClick={() => onChange(page + 1)}>
        {t("Next")}
      </Button>
    </nav>
  );
}
