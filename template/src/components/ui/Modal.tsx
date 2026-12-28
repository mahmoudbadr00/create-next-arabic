"use client";

import { useId, useLayoutEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

import { useI18n } from "@/context/I18nProvider";

interface ModalProps {
  title: string;
  /** Ignores Escape and the close button while a request is running. */
  busy?: boolean;
  onClose: () => void;
  children: ReactNode;
}

/** Render it to open it. The native dialog supplies the focus trap and the backdrop. */
export default function Modal({ title, busy = false, onClose, children }: ModalProps) {
  const { t } = useI18n();
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);

  // A layout effect closes the dialog while it is still in the page, which is
  // what makes the browser return focus to the button that opened it.
  useLayoutEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={id}
      className="m-auto w-[min(32rem,calc(100vw-2rem))] rounded-xl bg-surface p-6 text-ink backdrop:bg-black/50"
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
      // Browsers let a second Escape close the dialog whatever `onCancel` says.
      onClose={() => {
        if (dialog.current && !dialog.current.open) onClose();
      }}
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <h2 id={id} className="text-xl font-bold">
          {title}
        </h2>
        <button
          type="button"
          aria-label={t("Close")}
          disabled={busy}
          className="-me-2 -mt-1 grid size-9 place-items-center rounded-md text-muted hover:text-ink"
          onClick={onClose}
        >
          <X size={20} aria-hidden />
        </button>
      </div>
      {children}
    </dialog>
  );
}
