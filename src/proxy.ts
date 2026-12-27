import { NextResponse, type NextRequest } from "next/server";
import { isLocale, localeHref, negotiate } from "@/i18n/config";

/** Sends addresses without a language prefix to the visitor's language. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isLocale(pathname.split("/")[1])) return NextResponse.next();
  const lang = negotiate(request.cookies.get("lang")?.value, request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = localeHref(lang, pathname);
  const response = NextResponse.redirect(url);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = { matcher: ["/((?!api|_next|.*\\..*).*)"] };
