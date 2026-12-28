import { formatDate } from "@/utils/formatDate";
import { normalizeSearch } from "@/utils/normalizeSearch";
import { toLatinDigits } from "@/utils/toLatinDigits";

describe("toLatinDigits", () => {
  it("reads Arabic and Persian digits", () => {
    expect(toLatinDigits("٠١٢٣٤٥٦٧٨٩ ۰۱۲۳۴۵۶۷۸۹")).toBe("0123456789 0123456789");
  });
});

describe("normalizeSearch", () => {
  it.each([
    ["أحمد", "احمد"],
    ["فاطمة", "فاطمه"],
    ["مُصطفى", "مصطفي"],
    ["٢٠٢٤", "2024"],
  ])("treats %s and %s as one", (a, b) => {
    expect(normalizeSearch(a)).toBe(normalizeSearch(b));
  });
});

describe("formatDate", () => {
  it("uses the Gregorian calendar and Latin digits in both languages", () => {
    expect(formatDate("2026-03-09T23:30:00Z", "en")).toContain("2026");
    expect(formatDate("2026-03-09T23:30:00Z", "ar")).toMatch(/2026/);
    expect(formatDate("nonsense", "ar")).toBe("—");
  });
});
