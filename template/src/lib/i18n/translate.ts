import type { Messages, TranslateParams } from "./interfaces/I18n";

/**
 * Looks a message up and fills its `{{slots}}`. An id is a readable English
 * sentence, so a missing translation still reads as one.
 */
export function translate(messages: Messages, key: keyof Messages, params?: TranslateParams): string {
  const message = messages[key] ?? key;
  if (!params) return message;
  return message.replace(/\{\{(\w+)\}\}/g, (slot, name: string) =>
    name in params ? String(params[name]) : slot,
  );
}
