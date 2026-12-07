import { ArrowRightIcon, CircleAlertIcon, LoaderCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { cn } from "@/lib/utils";

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  /** Right-aligned on the label row, e.g. a "Forgot password?" link. */
  aside?: React.ReactNode;
} & React.ComponentProps<typeof Input>;

/** Labelled input with its hint or error wired up for screen readers. Password fields get a show/hide button. */
export function Field({ id, label, error, hint, aside, className, type, ...input }: FieldProps) {
  const describedBy = [hint && !error ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
  const control = {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
    className: cn(
      "h-11 rounded-lg border-transparent bg-muted px-3.5 text-[0.95rem] transition-[background-color,border-color,box-shadow] placeholder:text-muted-foreground/70 hover:border-input focus-visible:border-ring focus-visible:bg-card md:text-sm",
      className,
    ),
  };
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <Label htmlFor={id} className="text-[0.8rem] font-semibold">
          {label}
        </Label>
        {aside}
      </div>
      {type === "password" ? <PasswordInput {...control} {...input} /> : <Input type={type} {...control} {...input} />}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      <FieldError id={`${id}-error`} error={error} />
    </div>
  );
}

export function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} className="mt-1.5 text-xs text-destructive">
      {error}
    </p>
  );
}

export function FormMessage({ message, tone = "error" }: { message: string; tone?: "error" | "info" }) {
  if (!message) return null;
  if (tone === "info") {
    return (
      <p role="status" className="text-sm text-muted-foreground">
        {message}
      </p>
    );
  }
  return (
    <p
      role="alert"
      className="flex items-start gap-2.5 rounded-lg border border-destructive/20 bg-destructive/5 px-3.5 py-3 text-sm text-destructive"
    >
      <CircleAlertIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

interface SubmitButtonProps {
  pending: boolean;
  children: React.ReactNode;
  className?: string;
  /** Trailing arrow when idle (a spinner shows while pending either way). */
  withArrow?: boolean;
}

export function SubmitButton({ pending, children, className, withArrow = true }: SubmitButtonProps) {
  return (
    <Button
      type="submit"
      disabled={pending}
      className={cn(
        "group h-11 w-full gap-2 rounded-lg text-sm font-semibold shadow-[0_10px_30px_-8px_var(--color-primary)] transition-[box-shadow,transform] hover:shadow-[0_14px_36px_-8px_var(--color-primary)] active:translate-y-px",
        className,
      )}
    >
      {children}
      {pending ? (
        <LoaderCircleIcon className="size-4 motion-safe:animate-spin" aria-hidden="true" />
      ) : (
        withArrow && <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      )}
    </Button>
  );
}

/** Text link inside forms: blue, underlined on hover, with a visible focus ring. */
export const formLinkClass =
  "rounded-sm font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50";

/** A tinted notice. `error` is announced as an alert. */
export function Notice({ tone, children }: { tone: "ok" | "error" | "info"; children: React.ReactNode }) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "rounded-2xl border px-4 py-3 text-sm",
        tone === "error" && "border-destructive/30 bg-destructive/5 text-destructive",
        tone === "ok" && "border-primary/20 bg-primary/5",
        tone === "info" && "border-border bg-card",
      )}
    >
      {children}
    </div>
  );
}
