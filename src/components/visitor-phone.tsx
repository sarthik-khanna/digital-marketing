import type { ReactNode } from "react";
import type { Phone } from "@/lib/site";
import { primaryPhones } from "@/lib/visitor-phones";

/**
 * Where there is room for one number: renders `children` for each audience's
 * number (India for visitors from India, Australia for everyone else), and CSS
 * shows only the visitor's one. See src/lib/visitor-phones.ts.
 */
export function VisitorPhone({ children }: { children: (phone: Phone) => ReactNode }) {
  return primaryPhones().map(({ phone, audience }) => (
    <span key={phone.code} data-audience={audience} className="contents">
      {children(phone)}
    </span>
  ));
}
