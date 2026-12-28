"use client";

import { useState } from "react";
import clsx from "clsx";

import { Button } from "@/components/ui/Button";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import EmptyState from "@/components/ui/EmptyState";
import Pagination from "@/components/ui/Pagination";
import { useI18n } from "@/context/I18nProvider";
import { useCustomers } from "../hooks/useCustomers";
import type { CustomerView } from "../interfaces/CustomerView";
import CustomerFormModal from "./CustomerFormModal";
import CustomersTable from "./CustomersTable";
import CustomersToolbar from "./CustomersToolbar";

type OpenDialog = { type: "create" } | { type: "edit" | "delete"; customer: CustomerView };

/** Lists customers: search, filter, pages, and dialogs to add, edit and delete. */
export default function CustomersScreen() {
  const { t } = useI18n();

  /**
   * --------------------------------------------------
   *  Reducers
   * --------------------------------------------------
   */
  const { rows, page, lastPage, query, loading, error, setQuery, retry, create, update, remove } = useCustomers();

  /**
   * --------------------------------------------------
   *  Variables
   * --------------------------------------------------
   */
  const [dialog, setDialog] = useState<OpenDialog | null>(null);
  const isLoading = loading === "idle" || loading === "pending";
  const isNarrowed = query.search !== "" || query.status !== "";
  const closeDialog = () => setDialog(null);

  /**
   * --------------------------------------------------
   *  Render
   * --------------------------------------------------
   */
  const renderList = () => {
    if (loading === "failed") {
      return (
        <div role="alert">
          <EmptyState
            title={error ?? t("Something went wrong. Please try again.")}
            action={<Button onClick={retry}>{t("Try again")}</Button>}
          />
        </div>
      );
    }
    if (rows.length === 0) {
      if (isLoading) return <EmptyState title={t("Loading…")} />;
      return <EmptyState title={isNarrowed ? t("No customers match.") : t("No customers yet.")} />;
    }
    return (
      <>
        <CustomersTable
          rows={rows}
          onEdit={(customer) => setDialog({ type: "edit", customer })}
          onDelete={(customer) => setDialog({ type: "delete", customer })}
        />
        <Pagination page={page} lastPage={lastPage} onChange={(next) => setQuery({ page: next })} />
      </>
    );
  };

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">{t("Customers")}</h1>
        <Button onClick={() => setDialog({ type: "create" })}>{t("Add customer")}</Button>
      </div>

      <section className="rounded-xl border border-outline bg-surface">
        <CustomersToolbar query={query} onChange={setQuery} />
        <div aria-busy={isLoading} className={clsx(isLoading && rows.length > 0 && "opacity-60")}>
          {renderList()}
        </div>
      </section>

      {dialog?.type === "create" && <CustomerFormModal onSubmit={create} onClose={closeDialog} />}
      {dialog?.type === "edit" && (
        <CustomerFormModal
          customer={dialog.customer}
          onSubmit={(values) => update(dialog.customer.id, values)}
          onClose={closeDialog}
        />
      )}
      {dialog?.type === "delete" && (
        <ConfirmDialog
          title={t("Delete")}
          question={t("Delete {{name}}? This cannot be undone.", { name: dialog.customer.name })}
          confirmLabel={t("Delete")}
          onConfirm={async () => (await remove(dialog.customer.id)) === null}
          onClose={closeDialog}
        />
      )}
    </>
  );
}
