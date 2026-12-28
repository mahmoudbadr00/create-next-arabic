"use client";

import clsx from "clsx";

import { useI18n } from "@/context/I18nProvider";
import { customerStatusLabels } from "../constants/customerStatuses";
import type { CustomerStatus } from "../interfaces/CustomerApi";

export function CustomerStatusBadge({ status }: { status: CustomerStatus }) {
  const { t } = useI18n();
  return (
    <span
      className={clsx(
        "inline-block rounded px-2 py-0.5 text-sm",
        status === "active" ? "bg-success-soft text-success" : "bg-danger-soft text-danger",
      )}
    >
      {t(customerStatusLabels[status])}
    </span>
  );
}
