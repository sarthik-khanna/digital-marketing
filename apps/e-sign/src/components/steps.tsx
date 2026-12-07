import { CheckIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = ["Create account", "Choose plan", "Review and sign"] as const;

/**
 * Where the client is in the three-step flow, as a pill bar. `current` is
 * 1-based; 4 means all done. On phones only the current step shows its label.
 */
export function Steps({ current, className }: { current: 1 | 2 | 3 | 4; className?: string }) {
  return (
    <ol
      aria-label="Progress"
      className={cn(
        "flex w-fit max-w-full items-center gap-1 rounded-full border bg-card/80 p-1.5 text-sm shadow-[0_8px_24px_-16px_oklch(0.19_0.06_264/30%)] backdrop-blur",
        className,
      )}
      data-print="hide"
    >
      {steps.map((label, i) => {
        const step = i + 1;
        const done = step < current;
        const active = step === current;
        return (
          <li key={label} className="flex items-center gap-1" aria-current={active ? "step" : undefined}>
            <span
              className={cn(
                "flex items-center gap-2 rounded-full py-1 pl-1",
                active && "bg-primary/10 pr-3 font-semibold text-primary",
                !active && "pr-1 text-muted-foreground sm:pr-3",
              )}
            >
              <span
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                  active && "bg-primary text-primary-foreground shadow-[0_4px_12px_-4px_var(--color-primary)]",
                  done && "bg-primary/15 text-primary",
                  !done && !active && "border",
                )}
              >
                {done ? <CheckIcon className="size-3.5" aria-label="Done:" /> : step}
              </span>
              <span className={cn(!active && "sr-only sm:not-sr-only")}>{label}</span>
            </span>
            {step < steps.length && (
              <span aria-hidden="true" className={cn("h-px w-4 sm:w-6", done ? "bg-primary/40" : "bg-border")} />
            )}
          </li>
        );
      })}
    </ol>
  );
}
