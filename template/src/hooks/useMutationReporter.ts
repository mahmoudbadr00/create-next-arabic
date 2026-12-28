"use client";

import { useCallback } from "react";
import toast from "react-hot-toast";

import { useI18n } from "@/context/I18nProvider";
import { isValidationFailure } from "@/lib/forms/fieldErrors";
import type { MessageKey } from "@/lib/i18n/interfaces/I18n";
import type { MutationFailure } from "@/types/mutation";

interface ReportOptions {
  /** Set by forms: they show validation messages under their inputs, so no toast repeats them. */
  fieldErrors?: boolean;
}

/**
 * The one way a write reports its outcome: await the thunk, toast the result,
 * and hand a failure back to the caller. Resolves to null on success.
 */
export function useMutationReporter() {
  const { t } = useI18n();

  return useCallback(
    async (
      request: Promise<{ meta: { requestStatus: string }; payload?: unknown }>,
      successKey: MessageKey,
      { fieldErrors = false }: ReportOptions = {},
    ): Promise<MutationFailure | null> => {
      const result = await request;
      if (result.meta.requestStatus === "fulfilled") {
        toast.success(t(successKey));
        return null;
      }

      const failure = (result.payload as MutationFailure | undefined) ?? { message: null };
      const isValidation = isValidationFailure(failure);
      if (!isValidation) {
        toast.error(failure.message ?? t("Something went wrong. Please try again."));
      } else if (!fieldErrors) {
        toast.error(Object.values(failure.errors ?? {}).flat().join(" "));
      }
      return failure;
    },
    [t],
  );
}
