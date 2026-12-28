/** "٠١٠٠" and "۰۱۰۰" → "0100". Arabic keyboards type these, and `\d` does not match them. */
export function toLatinDigits(text: string): string {
  // Both blocks carry the digit's value in the low four bits.
  return text.replace(/[\u0660-\u0669\u06f0-\u06f9]/g, (digit) => String(digit.charCodeAt(0) & 0xf));
}
