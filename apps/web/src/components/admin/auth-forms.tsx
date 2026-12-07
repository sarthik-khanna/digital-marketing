"use client";

import { ArrowRightIcon, CircleAlertIcon, CircleCheckIcon, LoaderCircleIcon, LockIcon, MailIcon, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useActionState } from "react";
import {
  login,
  requestPasswordReset,
  resetPassword,
  type FormState,
} from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";

const initialState: FormState = { status: "idle", message: "" };

const inputClass =
  "h-12 rounded-xl border-input/70 bg-muted/60 pl-11 text-[0.95rem] shadow-none transition-[background-color,border-color,box-shadow] hover:border-input focus-visible:bg-card md:text-sm";

type FieldProps = {
  id: string;
  label: string;
  icon: LucideIcon;
  /** Shown on the label row, right-aligned (e.g. a "Forgot password?" link). */
  aside?: React.ReactNode;
} & React.ComponentProps<typeof Input>;

/** Labelled input with a leading icon. Password fields get a show/hide button. */
function Field({ id, label, icon: Icon, aside, type, ...input }: FieldProps) {
  const control = { id, name: id, required: true, className: inputClass };
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <Label htmlFor={id}>{label}</Label>
        {aside}
      </div>
      <div className="relative">
        <Icon
          className="pointer-events-none absolute top-1/2 left-4 z-10 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        {type === "password" ? (
          <PasswordInput {...control} {...input} />
        ) : (
          <Input type={type} {...control} {...input} />
        )}
      </div>
    </div>
  );
}

function Status({ state }: { state: FormState }) {
  if (!state.message) return null;
  const isError = state.status === "error";
  const Icon = isError ? CircleAlertIcon : CircleCheckIcon;
  return (
    <p
      role={isError ? "alert" : "status"}
      className={
        isError
          ? "flex items-start gap-2.5 rounded-xl border border-destructive/20 bg-destructive/5 px-3.5 py-3 text-sm text-destructive"
          : "flex items-start gap-2.5 rounded-xl border border-success/25 bg-success/10 px-3.5 py-3 text-sm text-foreground"
      }
    >
      <Icon className={isError ? "mt-0.5 size-4 shrink-0" : "mt-0.5 size-4 shrink-0 text-success"} aria-hidden="true" />
      {state.message}
    </p>
  );
}

function Submit({ pending, children }: { pending: boolean; children: React.ReactNode }) {
  return (
    <Button
      type="submit"
      disabled={pending}
      className="group h-12 w-full gap-2 rounded-full text-sm font-semibold shadow-[0_12px_28px_-12px_var(--color-primary)] transition-[box-shadow,transform] hover:shadow-[0_16px_32px_-12px_var(--color-primary)] active:translate-y-px"
    >
      {children}
      {pending ? (
        <LoaderCircleIcon className="size-4 motion-safe:animate-spin" aria-hidden="true" />
      ) : (
        <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      )}
    </Button>
  );
}

const linkClass =
  "rounded-sm font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, initialState);
  return (
    <form action={action} className="space-y-5" aria-busy={pending}>
      <Field id="email" label="Email" icon={MailIcon} type="email" autoComplete="username" placeholder="you@techdigitalmarketer.com" />
      <Field
        id="password"
        label="Password"
        icon={LockIcon}
        type="password"
        autoComplete="current-password"
        placeholder="Your password"
        aside={
          <Link href="/admin/forgot-password" className={`${linkClass} text-xs`}>
            Forgot password?
          </Link>
        }
      />
      <Status state={state} />
      <Submit pending={pending}>{pending ? "Signing in…" : "Sign in"}</Submit>
    </form>
  );
}

export function ForgotPasswordForm() {
  const [state, action, pending] = useActionState(requestPasswordReset, initialState);
  return (
    <form action={action} className="space-y-5" aria-busy={pending}>
      <Field id="email" label="Admin email" icon={MailIcon} type="email" autoComplete="username" placeholder="you@techdigitalmarketer.com" />
      <Status state={state} />
      <Submit pending={pending}>{pending ? "Sending…" : "Email me a reset link"}</Submit>
      <p className="text-center text-sm text-muted-foreground">
        Remembered it?{" "}
        <Link href="/admin/login" className={linkClass}>
          Back to sign in
        </Link>
      </p>
    </form>
  );
}

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState(resetPassword, initialState);

  if (state.status === "success") {
    return (
      <div className="space-y-5">
        <Status state={state} />
        <Link
          href="/admin/login"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-[0_12px_28px_-12px_var(--color-primary)]"
        >
          Go to sign in
          <ArrowRightIcon className="size-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5" aria-busy={pending}>
      <input type="hidden" name="token" value={token} />
      <Field id="password" label="New password" icon={LockIcon} type="password" autoComplete="new-password" minLength={10} />
      <Field id="confirm" label="Confirm new password" icon={LockIcon} type="password" autoComplete="new-password" minLength={10} />
      <Status state={state} />
      <Submit pending={pending}>{pending ? "Saving…" : "Set new password"}</Submit>
    </form>
  );
}
