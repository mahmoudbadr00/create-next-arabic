import { NextResponse, type NextRequest } from "next/server";

import { defaultLocale } from "@/lib/i18n/config";
import { hasLocale, withLocale } from "@/lib/i18n/routing";

/**
 * Locale-first routing.
 *
 * A path that names a locale is left alone. Any other path goes to the default
 * locale, always: the URL alone decides the language, so a shared link looks
 * the same to everyone. Nothing is guessed from a cookie or `Accept-Language`.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (hasLocale(pathname)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = withLocale(pathname, defaultLocale);
  return NextResponse.redirect(url);
}

export const config = {
  // Everything except Next's internals, the API and files with an extension.
  matcher: ["/((?!_next|api(?:/|$)|.*\\.\\w+$).*)"],
};
