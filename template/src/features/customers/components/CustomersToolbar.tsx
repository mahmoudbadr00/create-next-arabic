"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

import { controlStyles } from "@/components/constants/controlStyles";
import { useI18n } from "@/context/I18nProvider";
import { customerStatuses, customerStatusLabels } from "../constants/customerStatuses";
import type { CustomersQuery } from "../interfaces/CustomerView";

const SEARCH_DELAY = 300;

interface CustomersToolbarProps {
  query: CustomersQuery;
  onChange: (patch: Partial<CustomersQuery>) => void;
}

export default function CustomersToolbar({ query, onChange }: CustomersToolbarProps) {
  const { t } = useI18n();
  const [search, setSearch] = useState(query.search);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const changeSearch = (value: string) => {
    setSearch(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => onChange({ search: value }), SEARCH_DELAY);
  };

  return (
    <div className="flex flex-wrap gap-3 p-4">
      <input
        type="search"
        aria-label={t("Search")}
        placeholder={t("Search by name or phone")}
        value={search}
        onChange={(event) => changeSearch(event.target.value)}
        className={clsx(controlStyles, "max-w-sm")}
      />
      <select
        aria-label={t("Status")}
        value={query.status}
        onChange={(event) => onChange({ status: event.target.value as CustomersQuery["status"] })}
        className={clsx(controlStyles, "max-w-44")}
      >
        <option value="">{t("All statuses")}</option>
        {customerStatuses.map((status) => (
          <option key={status} value={status}>
            {t(customerStatusLabels[status])}
          </option>
        ))}
      </select>
    </div>
  );
}
