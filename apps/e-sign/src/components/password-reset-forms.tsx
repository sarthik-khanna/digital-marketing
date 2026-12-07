"use client";

import Link from "next/link";
import { useActionState } from "react";
import { MailCheckIcon } from "lucide-react";
import { MIN_PASSWORD_LENGTH } from "@tdm/esign-core/validation";
import {
  requestPasswordReset,
  resetPassword,
  type ResetPasswordState,
  type ResetRequestState,
} from "@/app/actions";
import { Field, FormMessage, Notice, SubmitButton } from "@/components/form-parts";

const requestInitial: ResetRequestState = { status: "idle", message: "", values: {} };
const resetInitial: ResetPasswordState = { status: "idle", message: "", errors: {} };

function BackToSignIn() {
  return (
    <p className="text-center text-sm text-muted-foreground">
      Remembered it?{" "}
      <Link href="/" className="font-medium text-primary hover:underline">
        Back to sign in
      </Link>
    </p>
  );
}

/** Step 1: the client gives their email or username; a link goes to the registered email. */
export function ForgotPasswordForm() {
  const [state, action, pending] = useActionState(requestPasswordReset, requestInitial);

  if (state.status === "sent") {
    return (
      <div className="space-y-5">
        <Notice tone="ok">
          <span className="flex gap-3">
            <MailCheckIcon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            <span>{state.message}</span>
          </span>
        </Notice>
        <BackToSignIn />
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5" aria-busy={pending}>
      <Field
        id="forgot-identifier"
        name="identifier"
        label="Email or username"
        autoComplete="username"
        autoCapitalize="none"
        spellCheck={false}
        required
        defaultValue={state.values.identifier}
        hint="The link is sent to the email address on your account."
      />
      <FormMessage message={state.message} />
      <SubmitButton pending={pending}>{pending ? "Sending…" : "Email me a reset link"}</SubmitButton>
      <BackToSignIn />
    </form>
  );
}

/** Step 2, from the emailed link: choose the new password. */
export function ResetPasswordForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState(resetPassword, resetInitial);
  return (
    <form action={action} className="space-y-5" aria-busy={pending} noValidate>
      <input type="hidden" name="token" value={token} />
      <Field
        id="reset-password"
        name="password"
        label="New password"
        type="password"
        autoComplete="new-password"
        required
        minLength={MIN_PASSWORD_LENGTH}
        error={state.errors.password}
        hint={`At least ${MIN_PASSWORD_LENGTH} characters.`}
      />
      <Field
        id="reset-confirm"
        name="confirm"
        label="Confirm new password"
        type="password"
        autoComplete="new-password"
        required
        error={state.errors.confirm}
      />
      <FormMessage message={state.message} />
      {state.message && (
        <p className="text-sm">
          <Link href="/forgot-password" className="font-medium text-primary hover:underline">
            Request a new link
          </Link>
        </p>
      )}
      <SubmitButton pending={pending}>{pending ? "Saving…" : "Set new password"}</SubmitButton>
    </form>
  );
}
