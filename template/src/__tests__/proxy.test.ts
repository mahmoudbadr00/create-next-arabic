/** @jest-environment node */
import { NextRequest } from "next/server";

import { defaultLocale } from "@/lib/i18n/config";
import { config, proxy } from "@/proxy";

const locationOf = (path: string) =>
  proxy(new NextRequest(`https://example.com${path}`)).headers.get("location");

describe("proxy", () => {
  it("leaves a path that names a locale alone", () => {
    expect(locationOf("/en/customers")).toBeNull();
    expect(locationOf("/ar")).toBeNull();
  });

  it("sends any other path to the default locale, with its query", () => {
    expect(locationOf("/")).toBe(`https://example.com/${defaultLocale}`);
    expect(locationOf("/customers?page=2")).toBe(`https://example.com/${defaultLocale}/customers?page=2`);
    expect(locationOf("/articles")).toBe(`https://example.com/${defaultLocale}/articles`);
  });

  it("does not run for the API, Next's files or static files", () => {
    const matcher = new RegExp(`^${config.matcher[0]}$`);
    expect(["/", "/customers", "/apiary"].every((path) => matcher.test(path))).toBe(true);
    expect(["/api", "/api/customers", "/_next/static/x", "/logo.svg"].some((path) => matcher.test(path))).toBe(false);
  });
});
