// Shared by the editor (client), server actions and the invoice document: no server-only imports.

/** One invoice line. `rate` is in cents (hundredths) so totals never suffer float rounding. */
export type InvoiceItem = { description: string; quantity: number; rate: number };

/**
 * New invoices are billed in Australian dollars. Each invoice stores its own
 * currency: the first invoices were billed in Indian rupees and keep showing ₹.
 */
export type InvoiceCurrency = "AUD" | "INR";
export const INVOICE_CURRENCY: InvoiceCurrency = "AUD";

export type InvoiceStatus = "draft" | "sent" | "paid";

export const statusLabel: Record<InvoiceStatus, string> = {
  draft: "Draft",
  sent: "Sent",
  paid: "Paid",
};

const formatters: Record<InvoiceCurrency, Intl.NumberFormat> = {
  // en-US prints Australian dollars as "A$", so they can't be mistaken for US dollars.
  AUD: new Intl.NumberFormat("en-US", { style: "currency", currency: "AUD", minimumFractionDigits: 2 }),
  INR: new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 2 }),
};

/** 1234567 cents -> "A$12,345.67" (AUD) or "₹12,345.67" (INR). */
export function formatMoney(cents: number, currency: InvoiceCurrency = INVOICE_CURRENCY) {
  return (formatters[currency] ?? formatters[INVOICE_CURRENCY]).format(cents / 100);
}

export function lineAmount(item: InvoiceItem) {
  return Math.round(item.quantity * item.rate);
}

export function invoiceTotals(items: InvoiceItem[], taxRate: number) {
  const subtotal = items.reduce((sum, item) => sum + lineAmount(item), 0);
  const tax = Math.round((subtotal * taxRate) / 100);
  return { subtotal, tax, total: subtotal + tax };
}

/** "2026-11-08" -> "8 Nov 2026" (dates are stored as plain calendar dates). */
export function formatDay(day: string | null) {
  if (!day) return "";
  const [y, m, d] = day.split("-").map(Number);
  return new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}
