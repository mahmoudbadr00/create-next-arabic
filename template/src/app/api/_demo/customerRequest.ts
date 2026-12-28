import { ValidationError } from "yup";

import type { CustomerDto, CustomerPayload } from "@/features/customers/interfaces/CustomerApi";
import type { CustomerFormValues } from "@/features/customers/interfaces/CustomerView";
import { toCustomerPayload } from "@/features/customers/utils/customerMappers";
import { customerSchema } from "@/features/customers/validations/customerSchema";
import { defaultLocale, isLocale } from "@/lib/i18n/config";
import { getTranslate } from "@/lib/i18n/server";
import type { Translate } from "@/types/i18n";

type FieldErrors = Record<string, string[]>;

const columns: Record<string, string> = { name: "full_name" };

/**
 * --------------------------------------------------
 *  Functions
 * --------------------------------------------------
 */

export function requestTranslate(request: Request): Translate {
  const language = request.headers.get("accept-language")?.slice(0, 2);
  return getTranslate(isLocale(language) ? language : defaultLocale);
}

const text = (value: unknown): string => (typeof value === "string" ? value : "");

/** Validates a body with the very schema the form uses: a client can skip the form. */
export async function readCustomer(
  request: Request,
  existing: readonly CustomerDto[],
  t: Translate,
): Promise<{ payload: CustomerPayload } | { errors: FieldErrors }> {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const values = {
    name: text(body?.full_name),
    phone: text(body?.phone),
    email: text(body?.email),
    status: text(body?.status),
  };

  try {
    customerSchema(t).validateSync(values, { abortEarly: false });
  } catch (error) {
    if (!(error instanceof ValidationError)) throw error;
    const errors: FieldErrors = {};
    for (const { path = "", message } of error.inner) (errors[columns[path] ?? path] ??= []).push(message);
    return { errors };
  }

  const payload = toCustomerPayload(values as CustomerFormValues);
  if (existing.some((customer) => customer.phone === payload.phone)) {
    return { errors: { phone: [t("This phone number belongs to another customer.")] } };
  }
  return { payload };
}
