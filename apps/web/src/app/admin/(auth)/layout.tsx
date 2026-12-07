import { ArrowLeftIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AuthShowcase } from "@/components/admin/auth-showcase";
import { site } from "@/lib/site";

/**
 * Sign-in, forgot-password and reset pages: a navy brand panel on large
 * screens and the form on the lavender canvas. No sidebar.
 */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main id="main" className="grid min-h-svh flex-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <AuthShowcase />

      <div className="relative isolate flex flex-col px-5 py-6 sm:px-10 sm:py-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="bg-grid absolute inset-0" />
          <div className="absolute top-1/3 left-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-tint-sky/50 blur-3xl" />
        </div>

        <div className="flex items-center justify-between gap-4">
          <Link href="/admin" aria-label={`${site.name} admin`} className="flex items-center gap-3">
            <Image
              src={site.logo.src}
              alt=""
              width={site.logo.width}
              height={site.logo.height}
              className="h-9 w-auto"
              priority
            />
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">Admin</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
          >
            <ArrowLeftIcon className="size-4" aria-hidden="true" />
            Back to website
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center py-10">{children}</div>
      </div>
    </main>
  );
}
