import type en from "@/messages/en";
import type { locales } from "../config";

export type Locale = (typeof locales)[number];

/** Every message id: the English sentence itself. */
export type MessageKey = keyof typeof en;

export type Messages = Record<MessageKey, string>;

export type TranslateParams = Record<string, string | number>;
