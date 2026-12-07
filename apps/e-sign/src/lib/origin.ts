import "server-only";
import { headers } from "next/headers";
import { BASE_PATH } from "@/lib/paths";

/** Where clients reach this app in production: the website's domain, which proxies /e-sign here. */
const LIVE_URL = "https://www.techdigitalmarketer.com";

/**
 * Absolute URL of a page in this app, for links in emails. In production
 * always the live domain (never this app's own deployment host, and never a
 * Host header a visitor could forge); in development, the address in use
 * (localhost:3000 through the website, or localhost:3001 directly).
 */
export async function absoluteUrl(path: string): Promise<string> {
  if (process.env.NODE_ENV === "production") return `${LIVE_URL}${BASE_PATH}${path}`;
  const request = await headers();
  const host = request.get("x-forwarded-host") ?? request.get("host") ?? "localhost:3001";
  return `${request.get("x-forwarded-proto") ?? "http"}://${host}${BASE_PATH}${path}`;
}
