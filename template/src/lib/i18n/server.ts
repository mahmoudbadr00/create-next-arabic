import ar from "@/messages/ar";
import en from "@/messages/en";
import type { Translate } from "@/types/i18n";
import type { Locale, Messages } from "./interfaces/I18n";
import { translate } from "./translate";

/**
 * Both catalogues at once, so keep this out of client components: the layout
 * hands the browser only the language it needs.
 */
const catalogue: Record<Locale, Messages> = { ar, en };

/**
 * --------------------------------------------------
 *  Functions
 * --------------------------------------------------
 */

export function getMessages(locale: Locale): Messages {
  return catalogue[locale];
}

/** `t` for server components, metadata and route handlers. */
export function getTranslate(locale: Locale): Translate {
  return (key, params) => translate(catalogue[locale], key, params);
}
