import Image from "next/image";
import { ArrowLeftIcon } from "lucide-react";
import { provider } from "@tdm/esign-core/agreement";
import logo from "@/assets/tdm-logo.png";
import { BackgroundBeams } from "@/components/ui/background-beams";

const steps = ["Create account", "Choose plan", "Review and sign"] as const;

// Links to the website are plain <a>: it is a different zone (app).

/**
 * Sign in, sign up, forgot and reset password: a full-height split with the
 * navy brand panel (Aceternity Background Beams) and the form on white.
 */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main id="main" className="grid min-h-svh flex-1 lg:grid-cols-2">
      <BrandPanel />
      <div className="flex flex-col bg-card px-6 py-8 sm:px-12">
        <div className="flex flex-1 items-center justify-center py-6">
          <div className="w-full max-w-sm">{children}</div>
        </div>
        <footer className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
          <span>{provider.name}</span>
          {provider.email && (
            <>
              <span aria-hidden="true">·</span>
              <a href={`mailto:${provider.email}`} className="hover:text-foreground">
                {provider.email}
              </a>
            </>
          )}
        </footer>
      </div>
    </main>
  );
}

function BrandPanel() {
  return (
    <aside className="relative isolate flex min-h-64 flex-col overflow-hidden bg-ink p-6 text-ink-foreground sm:p-10 lg:min-h-svh">
      <BackgroundBeams className="-z-10" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_45%,oklch(0.505_0.265_263.4/22%),transparent_70%)]" />

      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- the website, another zone */}
      <a
        href="/"
        className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-ink-foreground/80 backdrop-blur transition-colors hover:bg-white/10 hover:text-ink-foreground"
      >
        <ArrowLeftIcon className="size-3.5" aria-hidden="true" />
        Back to website
      </a>

      <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
        <div className="flex items-center gap-4 sm:gap-5">
          <Image src={logo} alt={provider.name} className="h-12 w-auto brightness-0 invert sm:h-16" priority />
          <span aria-hidden="true" className="h-10 w-px bg-white/20 sm:h-12" />
          <span className="font-heading text-4xl tracking-[-0.03em] sm:text-6xl">
            E-<em className="font-accent font-normal tracking-normal text-highlight">Sign</em>
          </span>
        </div>
        <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-foreground/65 sm:text-base">
          Choose your plan and sign your service agreement online.
        </p>
      </div>

      <ol aria-label="How it works" className="hidden flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-ink-foreground/60 sm:flex">
        {steps.map((label, i) => (
          <li key={label} className="flex items-center gap-3">
            <span className="flex items-center gap-2">
              <span className="flex size-5 items-center justify-center rounded-full border border-white/15 text-[0.65rem] font-semibold text-ink-foreground/80">
                {i + 1}
              </span>
              {label}
            </span>
            {i < steps.length - 1 && <span aria-hidden="true" className="h-px w-6 bg-white/15" />}
          </li>
        ))}
      </ol>
    </aside>
  );
}
