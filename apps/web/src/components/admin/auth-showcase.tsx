import {
  ClipboardCheckIcon,
  FileSignatureIcon,
  InboxIcon,
  NewspaperIcon,
  PhoneCallIcon,
  ReceiptIcon,
  ShieldCheckIcon,
} from "lucide-react";

/** What the admin holds: the same sections, names and icons as the sidebar. */
const areas = [
  { name: "Enquiries", icon: InboxIcon },
  { name: "Call-backs", icon: PhoneCallIcon },
  { name: "Audit requests", icon: ClipboardCheckIcon },
  { name: "Invoices", icon: ReceiptIcon },
  { name: "E-sign agreements", icon: FileSignatureIcon },
  { name: "Blog", icon: NewspaperIcon },
] as const;

/**
 * Navy brand panel beside the admin sign-in forms (large screens only).
 * Decorative glows and grid are CSS; nothing here is interactive.
 */
export function AuthShowcase() {
  return (
    <aside className="relative hidden overflow-hidden bg-ink text-ink-foreground lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-32 size-[28rem] rounded-full bg-primary/40 blur-3xl" />
        <div className="absolute -right-24 -bottom-32 size-80 rounded-full bg-highlight/20 blur-3xl" />
        <div className="bg-grid absolute inset-0 [--grid-color:oklch(1_0_0/6%)]" />
      </div>

      <p className="relative inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-ink-foreground/80">
        <span className="size-1.5 rounded-full bg-highlight" />
        Admin workspace
      </p>

      <div className="relative max-w-md">
        {/* A paragraph, not a heading: the form's <h1> is the page's main heading. */}
        <p className="font-heading text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-balance xl:text-5xl">
          Every lead, invoice and{" "}
          <em className="font-accent font-normal tracking-normal text-highlight">agreement</em> in one place.
        </p>
        <p className="mt-5 text-base leading-relaxed text-ink-foreground/70">
          Follow up on new enquiries, send invoices and track signed agreements from a single dashboard.
        </p>

        <ul className="mt-10 grid grid-cols-2 gap-3">
          {areas.map(({ name, icon: Icon }) => (
            <li
              key={name}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-sm text-ink-foreground/90"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/25 text-ink-foreground">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              {name}
            </li>
          ))}
        </ul>
      </div>

      <p className="relative flex items-center gap-2 text-sm text-ink-foreground/60">
        <ShieldCheckIcon className="size-4 text-highlight" aria-hidden="true" />
        Private area for the team. Sign-ins last 7 days on this device.
      </p>
    </aside>
  );
}
