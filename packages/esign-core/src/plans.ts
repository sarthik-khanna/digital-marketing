/**
 * The two plans offered at /e-sign/plans. Prices are for the whole term, in
 * Australian dollars. The 12-month plan includes everything in the 3-month
 * plan, plus more.
 *
 * An agreement keeps a copy of its plan from the moment the client chose it,
 * so editing this file never changes an agreement that is already on record.
 * TODO(client): confirm the exact deliverables in each list.
 */
export type PlanId = "3-months" | "12-months";

export type Plan = {
  id: PlanId;
  name: string;
  /** Length of the agreement once signed. */
  durationDays: number;
  /** Human form of the duration, e.g. "3 months (90 days)". */
  durationLabel: string;
  /** Price for the whole term, in cents of `currency`. */
  priceCents: number;
  /** ISO 4217 code. */
  currency: string;
  description: string;
  /** The SEO and digital marketing services included. Printed in the agreement as Schedule A. */
  services: string[];
  popular?: boolean;
};

export const plans: readonly Plan[] = [
  {
    id: "3-months",
    name: "3 Months",
    durationDays: 90,
    durationLabel: "3 months (90 days)",
    priceCents: 39_900,
    currency: "AUD",
    description: "Fix the foundations and start ranking for your most important searches.",
    services: [
      "Technical SEO audit and fixes",
      "Keyword research and tracking for up to 20 searches",
      "On-page optimisation of your key pages",
      "Google Business Profile optimisation",
      "Monthly performance report",
    ],
  },
  {
    id: "12-months",
    name: "12 Months",
    durationDays: 365,
    durationLabel: "12 months (365 days)",
    priceCents: 79_900,
    currency: "AUD",
    description: "A full year of SEO and paid campaigns, run and reported every month.",
    services: [
      "Everything in the 3 Months plan, for a full year",
      "Keyword tracking for up to 50 searches",
      "New and refreshed pages from a monthly content plan",
      "Link building and digital PR outreach",
      "Google Ads or Meta Ads campaign management (ad spend billed separately)",
      "Conversion tracking set-up",
      "Quarterly strategy review with a dedicated account manager",
    ],
    popular: true,
  },
];

export function getPlan(id: string): Plan | undefined {
  return plans.find((plan) => plan.id === id);
}
