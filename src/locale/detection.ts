import Negotiator from "negotiator";
import { i18n } from "./i18n-config";
import { NextResponse } from "next/server";
import { match as matchLocale } from "@formatjs/intl-localematcher";

import type { NextRequest } from "next/server";

export function getLocale(request: NextRequest): string | undefined {
  const lang = request.cookies.get("lang");
  if (lang) return lang.value;

  // Negotiator expects plain object so we need to transform headers
  const negotiatorHeaders: Record<string, string> = {};
  for (const [key, value] of request.headers.entries())
    negotiatorHeaders[key] = value;

  // @ts-expect-error   locales are readonly
  const locales: string[] = i18n.locales;

  // Use negotiator and intl-localematcher to get best locale
  const languages = new Negotiator({ headers: negotiatorHeaders }).languages(
    locales
  );

  return matchLocale(languages, locales, i18n.defaultLocale);
}

export function detectAndRedirect(
  request: NextRequest
): NextResponse | undefined {
  const searchParams = request.nextUrl.searchParams.toString();
  const pathname = searchParams
    ? `${request.nextUrl.pathname}?${searchParams}`
    : request.nextUrl.pathname;

  // // `/_next/` and `/api/` are ignored by the watcher, but we need to ignore files in `public` manually.
  // // If you have one
  // if (
  //   [
  //     '/manifest.json',
  //     '/favicon.ico',
  //     // Your other files in `public`
  //   ].includes(pathname)
  // )
  //   return

  // Check if there is any supported locale in the pathname
  const pathnameIsMissingLocale = i18n.locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  );

  // Redirect if there is no locale
  if (pathnameIsMissingLocale) {
    const locale = getLocale(request);

    // e.g. incoming request is /products
    // The new URL is now /en-US/products
    const res = NextResponse.redirect(
      new URL(
        `/${locale}${pathname.startsWith("/") ? "" : "/"}${pathname}`,
        request.url
      )
    );
    res.cookies.set("lang", `${locale}`);
    return res;
  }
}
