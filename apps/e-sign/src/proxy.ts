import { NextResponse } from "next/server";

/**
 * Intentionally does nothing. Do not delete.
 *
 * The website's proxy lives at the repo root (src/proxy.ts). When this app has
 * no proxy of its own, Turbopack picks up the website's one while building the
 * e-sign app and fails ("Can't resolve '@/lib/visitor-phones'"), because the
 * monorepo root is also the website. Having this file stops that. Its matcher
 * never matches, so it never runs on a request.
 */
export function proxy() {
  return NextResponse.next();
}

export const config = {
  matcher: ["/__no-proxy__"],
};
