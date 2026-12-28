import { toLatinDigits } from "./toLatinDigits";

/** Folds spellings a reader treats as one: "أحمد" and "احمد", "فاطمة" and "فاطمه". */
export function normalizeSearch(text: string): string {
  return toLatinDigits(text)
    .replace(/[\u064b-\u065f\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .trim()
    .toLowerCase();
}
