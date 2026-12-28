import type { MessageKey, TranslateParams } from "@/lib/i18n/interfaces/I18n";

/** The translate function, for code that takes it as an argument, such as a validation schema. */
export type Translate = (key: MessageKey, params?: TranslateParams) => string;
