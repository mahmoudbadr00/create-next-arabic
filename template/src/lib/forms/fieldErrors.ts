import { ApiError } from "@/lib/api/client";
import type { MutationFailure } from "@/types/mutation";

/**
 * How a failed write reaches the user: a validation message goes under the
 * input it names, and everything else goes to a toast. No form renders a
 * general error block, which would repeat one or the other.
 */

/** Backend field → the form's field. */
export type FieldErrorMap = Record<string, string>;

/** The part of Formik's helpers this needs. */
export interface FieldErrorSink {
  setFieldError: (field: string, message: string) => void;
  setFieldTouched: (field: string, touched: boolean, shouldValidate: boolean) => void;
}

/**
 * --------------------------------------------------
 *  Functions
 * --------------------------------------------------
 */

export function toMutationFailure(error: unknown): MutationFailure {
  if (!(error instanceof ApiError)) return { message: null };
  // What a crashed server says is written for its developers.
  return { message: error.status < 500 ? error.detail : null, errors: error.errors };
}

export function isValidationFailure(failure: MutationFailure): boolean {
  return Object.values(failure.errors ?? {}).some((messages) => messages.length > 0);
}

/**
 * Puts each message under its input and returns those this form has no input
 * for, so the caller can still show them. `files.0` belongs to `files`.
 */
export function applyFieldErrors(failure: MutationFailure, map: FieldErrorMap, form: FieldErrorSink): string[] {
  const unmapped: string[] = [];
  const byField = new Map<string, string[]>();

  for (const [key, messages] of Object.entries(failure.errors ?? {})) {
    const field = map[key] ?? map[key.split(".")[0] ?? ""];
    if (field) byField.set(field, [...(byField.get(field) ?? []), ...messages]);
    else unmapped.push(...messages);
  }

  for (const [field, messages] of byField) {
    // An untouched field hides its error.
    form.setFieldTouched(field, true, false);
    form.setFieldError(field, messages.join(" "));
  }
  return unmapped;
}
