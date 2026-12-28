import type { MessageKey } from "@/lib/i18n/interfaces/I18n";

export interface NavigationItem {
  href: string;
  labelKey: MessageKey;
}

/** The links in the header. */
export const navigation: readonly NavigationItem[] = [
  { href: "/", labelKey: "Home" },
  { href: "/customers", labelKey: "Customers" },
];
