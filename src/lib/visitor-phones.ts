// Which phone numbers each visitor sees, by the country they browse from.
//
// The marketing pages are static, so every number is in the HTML. src/proxy.ts
// stores the visitor's country in a cookie; `visitorPhoneScript` (in the root
// layout's <head>, before anything paints) turns it into an "audience" on
// <html>, and `visitorPhoneCss` hides the numbers that audience shouldn't see.
// Without JavaScript or a cookie (search engines), the `default` numbers show.
// The rules themselves are `phonesByVisitorCountry` in src/lib/site.ts.
import { site, type Phone } from "@/lib/site";

export const VISITOR_COUNTRY_COOKIE = "visitor_country";

const DEFAULT = "default";
const rules = site.phonesByVisitorCountry;
/** Countries with their own numbers, e.g. ["IN"]. Everyone else is `default`. */
const countryAudiences = Object.keys(rules).filter((audience) => audience !== DEFAULT);

/** The audience for a visitor's country code ("IN" -> "IN", "AU" or unknown -> "default"). */
export function audienceFor(country: string | null | undefined): string {
  const code = country?.trim().toUpperCase() ?? "";
  return countryAudiences.includes(code) ? code : DEFAULT;
}

/** The audiences that see this number, as a `data-audience` value ("default", "IN", or "" for nobody). */
export function phoneAudience(phone: Phone): string {
  return Object.entries(rules)
    .filter(([, codes]) => codes.includes(phone.code))
    .map(([audience]) => audience)
    .join(" ");
}

/** Every number some visitor sees, in site order, with its `data-audience`. */
export function listedPhones(): { phone: Phone; audience: string }[] {
  return site.phones.map((phone) => ({ phone, audience: phoneAudience(phone) })).filter(({ audience }) => audience);
}

/**
 * Where there is room for one number: each audience's first number, with the
 * audiences it serves (India for visitors from India, Australia for everyone else).
 */
export function primaryPhones(): { phone: Phone; audience: string }[] {
  const byCode = new Map<string, string[]>();
  for (const [audience, codes] of Object.entries(rules)) {
    if (codes[0]) byCode.set(codes[0], [...(byCode.get(codes[0]) ?? []), audience]);
  }
  return site.phones
    .filter((phone) => byCode.has(phone.code))
    .map((phone) => ({ phone, audience: (byCode.get(phone.code) ?? []).join(" ") }));
}

/** Sets <html data-visitor-audience> from the cookie. Inline in <head>, so it runs before first paint. */
export const visitorPhoneScript = `(function(){try{var m=document.cookie.match(/(?:^|; )${VISITOR_COUNTRY_COOKIE}=([A-Za-z]{2})/);var c=m?m[1].toUpperCase():"";document.documentElement.setAttribute("data-visitor-audience",${JSON.stringify(countryAudiences)}.indexOf(c)>-1?c:"${DEFAULT}")}catch(e){}})();`;

/** Hides every `[data-audience]` element that isn't for the visitor's audience. No attribute yet means `default`. */
export const visitorPhoneCss = [DEFAULT, ...countryAudiences]
  .map((audience) => {
    const hide = `[data-audience]:not([data-audience~="${audience}"])`;
    const selectors =
      audience === DEFAULT
        ? [`html:not([data-visitor-audience]) ${hide}`, `html[data-visitor-audience="${DEFAULT}"] ${hide}`]
        : [`html[data-visitor-audience="${audience}"] ${hide}`];
    return `${selectors.join(",")}{display:none!important}`;
  })
  .join("");
