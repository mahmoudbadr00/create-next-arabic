"use client";

import { useState } from "react";

import { useI18n } from "@/context/I18nProvider";
import { Button } from "./Button";
import Modal from "./Modal";

interface ConfirmDialogProps {
  title: string;
  question: string;
  confirmLabel: string;
  /** Resolves to true when the dialog may close. */
  onConfirm: () => Promise<boolean>;
  onClose: () => void;
}

export default function ConfirmDialog({ title, question, confirmLabel, onConfirm, onClose }: ConfirmDialogProps) {
  const { t } = useI18n();
  const [busy, setBusy] = useState(false);

  const confirm = async () => {
    setBusy(true);
    const done = await onConfirm();
    setBusy(false);
    if (done) onClose();
  };

  return (
    <Modal title={title} busy={busy} onClose={onClose}>
      <p>{question}</p>
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="secondary" disabled={busy} onClick={onClose}>
          {t("Cancel")}
        </Button>
        <Button variant="danger" loading={busy} onClick={() => void confirm()}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
