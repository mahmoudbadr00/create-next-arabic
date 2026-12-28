"use client";

import { Pencil, Trash2 } from "lucide-react";

import { useI18n } from "@/context/I18nProvider";
import type { MessageKey } from "@/lib/i18n/interfaces/I18n";
import { formatDate } from "@/utils/formatDate";
import type { CustomerView } from "../interfaces/CustomerView";
import { CustomerStatusBadge } from "./CustomerStatusBadge";

const columns: readonly MessageKey[] = ["Customer name", "Phone", "Email", "Status", "Added on", "Actions"];

interface CustomersTableProps {
  rows: readonly CustomerView[];
  onEdit: (customer: CustomerView) => void;
  onDelete: (customer: CustomerView) => void;
}

export default function CustomersTable({ rows, onEdit, onDelete }: CustomersTableProps) {
  const { t, locale } = useI18n();
  return (
    // Positioned, so the visually hidden caption is clipped here and not by the page.
    <div className="relative overflow-x-auto">
      <table className="w-full text-start">
        <caption className="sr-only">{t("Customers")}</caption>
        <thead>
          <tr className="border-y border-outline text-muted">
            {columns.map((key) => (
              <th key={key} scope="col" className="whitespace-nowrap px-4 py-3 text-start font-medium">
                {t(key)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((customer) => (
            <tr key={customer.id} className="border-b border-outline last:border-0">
              <td className="px-4 py-3 font-medium">{customer.name}</td>
              <td className="px-4 py-3">
                <bdi dir="ltr">{customer.phone}</bdi>
              </td>
              <td className="px-4 py-3">
                <bdi dir="ltr">{customer.email || "—"}</bdi>
              </td>
              <td className="px-4 py-3">
                <CustomerStatusBadge status={customer.status} />
              </td>
              <td className="whitespace-nowrap px-4 py-3">{formatDate(customer.createdAt, locale)}</td>
              <td className="px-4 py-1">
                <div className="flex">
                  <button
                    type="button"
                    aria-label={t("Edit {{name}}", { name: customer.name })}
                    className="grid size-10 place-items-center rounded-md text-muted hover:text-ink"
                    onClick={() => onEdit(customer)}
                  >
                    <Pencil size={18} aria-hidden />
                  </button>
                  <button
                    type="button"
                    aria-label={t("Delete {{name}}", { name: customer.name })}
                    className="grid size-10 place-items-center rounded-md text-muted hover:text-danger"
                    onClick={() => onDelete(customer)}
                  >
                    <Trash2 size={18} aria-hidden />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
