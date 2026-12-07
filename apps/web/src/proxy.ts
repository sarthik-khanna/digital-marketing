import { NextResponse, type NextRequest } from "next/server";
import { VISITOR_COUNTRY_COOKIE } from "@/lib/visitor-phones";

const COUNTRY_CODE = /^[A-Z]{2}$/;
const ONE_WEEK = 60 * 60 * 24 * 7;

/**
 * Remembers the visitor's country in a cookie so the static pages can show the
 * right phone numbers (src/lib/visitor-phones.ts). The country comes from
 * Vercel's geo lookup (`x-vercel-ip-country`). `?country=IN` overrides it, to
 * check what visitors from elsewhere see; locally (no geo header) the override
 * sticks until another one is given.
 */
export function proxy(request: NextRequest) {
  const requested = request.nextUrl.searchParams.get("country")?.toUpperCase();
  const fromHost = request.headers.get("x-vercel-ip-country")?.toUpperCase();
  const country = requested && COUNTRY_CODE.test(requested) ? requested : fromHost;

  const response = NextResponse.next();
  if (country && COUNTRY_CODE.test(country) && request.cookies.get(VISITOR_COUNTRY_COOKIE)?.value !== country) {
    response.cookies.set(VISITOR_COUNTRY_COOKIE, country, {
      path: "/",
      maxAge: ONE_WEEK,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
  }
  return response;
}

export const config = {
  // Pages only: not build assets, files (anything with a dot), the admin, invoices or the e-sign app.
  matcher: ["/((?!_next/|api/|admin|invoice|e-sign|.*\\..*).*)"],
};
