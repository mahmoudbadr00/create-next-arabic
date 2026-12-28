import { hasLocale, splitLocale, withLocale } from "@/lib/i18n/routing";

describe("splitLocale", () => {
  it.each([
    ["/en/customers/5", { locale: "en", path: "/customers/5" }],
    ["/ar", { locale: "ar", path: "/" }],
    ["/ar/", { locale: "ar", path: "/" }],
    ["/en/customers/", { locale: "en", path: "/customers" }],
    ["/articles", { locale: expect.any(String), path: "/articles" }],
  ])("splits %s", (pathname, expected) => {
    expect(splitLocale(pathname)).toEqual(expected);
  });
});

describe("withLocale", () => {
  it.each([
    ["/", "/en"],
    ["/customers", "/en/customers"],
    ["customers", "/en/customers"],
    ["/ar/customers", "/en/customers"],
    ["/customers?page=2#top", "/en/customers?page=2#top"],
    ["https://example.com", "https://example.com"],
    ["//cdn.example.com", "//cdn.example.com"],
    ["mailto:a@example.com", "mailto:a@example.com"],
    ["tel:+20100", "tel:+20100"],
    ["#content", "#content"],
  ])("turns %s into %s", (path, expected) => {
    expect(withLocale(path, "en")).toBe(expected);
  });
});

describe("hasLocale", () => {
  it("needs the whole segment", () => {
    expect(hasLocale("/ar/x")).toBe(true);
    expect(hasLocale("/articles")).toBe(false);
  });
});
