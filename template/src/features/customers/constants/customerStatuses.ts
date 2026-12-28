import type { MessageKey } from "@/lib/i18n/interfaces/I18n";

export const customerStatuses = ["active", "blocked"] as const;

/** An explicit map: a key built from a value would escape the type check. */
export const customerStatusLabels: Record<(typeof customerStatuses)[number], MessageKey> = {
  active: "Active",
  blocked: "Blocked",
};
