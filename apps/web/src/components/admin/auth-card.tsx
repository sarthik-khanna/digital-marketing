import type { LucideIcon } from "lucide-react";
import { Accented } from "@/components/sections/section-heading";

interface AuthCardProps {
  /** One phrase may be wrapped in *asterisks* for the serif italic accent. */
  title: string;
  description: string;
  icon: LucideIcon;
  children: React.ReactNode;
}

/** White card holding an admin sign-in form, with an icon badge above the title. */
export function AuthCard({ title, description, icon: Icon, children }: AuthCardProps) {
  return (
    <div className="w-full max-w-[26rem] rounded-[1.75rem] border bg-card/90 p-7 shadow-[0_24px_60px_-28px_oklch(0.19_0.06_264/30%)] backdrop-blur-sm sm:p-9">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-[0_10px_24px_-10px_var(--color-primary)]">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h1 className="mt-6 text-[1.75rem] leading-tight font-semibold tracking-[-0.02em]">
        <Accented text={title} />
      </h1>
      <p className="mt-2 mb-7 text-sm leading-relaxed text-muted-foreground">{description}</p>
      {children}
    </div>
  );
}
