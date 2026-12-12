/**
 * Brand and contact details. Change them here and the whole site updates.
 * Leave a contact field empty to hide it everywhere until it is known.
 */
export const site = {
  name: "Tech Digital Marketer",
  /** Short form for tight spaces (footer wordmark). */
  shortName: "TDM",
  tagline: "SEO, Google Ads & Meta Ads Agency",
  description:
    "Tech Digital Marketer is a digital marketing agency for growing businesses: SEO, Google Ads, performance marketing and Meta ads, measured on enquiries and sales.",
  /**
   * The live address, used for the sitemap, robots.txt, canonical URLs and
   * password reset links. Vercel serves the site on www and 308-redirects the
   * bare domain to it, so this must be the www form: canonical and sitemap URLs
   * must not redirect. Not read from an env var, so a stale value can't break SEO.
   */
  url: "https://www.techdigitalmarketer.com",
  /** Wordmark shown in the navbar. The favicon lives in src/app (icon.png, apple-icon.png, favicon.ico). */
  logo: { src: "/brand/tdm-logo.png", lightSrc: "/brand/tdm-logo-light.png", width: 238, height: 160 },
  // TODO: real address. Empty values are hidden on the site.
  email: "seo@techdigitalmarketer.com" as string,
  /**
   * Shown with their country in the footer and on the contact page, in
   * international format so they dial from any country. `code` is the
   * country's ISO code, used by `phonesByVisitorCountry`.
   */
  phones: [
    { code: "AU", country: "Australia", display: "+61 435 032 650", tel: "+61435032650" },
    { code: "IN", country: "India", display: "+91 84373 20135", tel: "+918437320135" },
    { code: "NZ", country: "New Zealand", display: "+64 22 462 8921", tel: "+64224628921" },
  ] as Phone[],
  /**
   * Which numbers a visitor sees, by the country they browse from (src/proxy.ts
   * and src/lib/visitor-phones.ts). Visitors from India see the Indian number;
   * everyone else (Australia, New Zealand, the US, the rest of the world) sees
   * `default`. The first number in a list is the one shown where there is room
   * for only one. Search engines and visitors without JavaScript see `default`.
   */
  phonesByVisitorCountry: {
    IN: ["IN"],
    default: ["AU", "NZ"],
  } as { default: string[] } & Record<string, string[]>,
  address: "" as string,
  /** The logo links home, so the menu leads with the four services. */
  nav: [
    { name: "SEO", link: "/seo" },
    { name: "PPC", link: "/ppc" },
    { name: "Performance", link: "/performance-marketing" },
    { name: "Meta Ads", link: "/meta-ads" },
    { name: "Blog", link: "/blog" },
    { name: "About", link: "/about" },
  ],
  cta: { name: "Contact us", link: "/contact" },
  // TODO: full profile URLs, e.g. https://www.linkedin.com/company/<your-page>. Empty = hidden.
  social: [] as { name: string; href: string }[],
} as const;

export type Phone = { code: string; country: string; display: string; tel: string };

/** Every indexable route, used by the sitemap. */
export const routes = [
  "/",
  "/seo",
  "/ppc",
  "/performance-marketing",
  "/meta-ads",
  "/about",
  "/contact",
  "/blog",
] as const;
