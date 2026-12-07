"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { MIN_PASSWORD_LENGTH } from "@tdm/esign-core/validation";
import { signIn, signUp, type AuthState } from "@/app/actions";
import { AuthHeading } from "@/components/auth-heading";
import { Field, FormMessage, SubmitButton, formLinkClass } from "@/components/form-parts";

type Mode = "sign-in" | "sign-up";

const initialState: AuthState = { status: "idle", message: "", errors: {}, values: {} };

/**
 * The two ways in: sign in (existing clients) or sign up (new clients).
 * One form shows at a time; the link under it switches, and focus moves to the new heading.
 */
export function AuthPanel() {
  const [mode, setMode] = useState<Mode>("sign-in");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const switched = useRef(false);

  useEffect(() => {
    if (switched.current) headingRef.current?.focus();
  }, [mode]);

  const switchTo = (next: Mode) => {
    switched.current = true;
    setMode(next);
  };

  return (
    <div key={mode} className="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 motion-safe:duration-300">
      {mode === "sign-in" ? (
        <SignInForm headingRef={headingRef} onSwitch={() => switchTo("sign-up")} />
      ) : (
        <SignUpForm headingRef={headingRef} onSwitch={() => switchTo("sign-in")} />
      )}
    </div>
  );
}

interface FormProps {
  headingRef: React.Ref<HTMLHeadingElement>;
  onSwitch: () => void;
}

function SwitchPrompt({ question, action, onClick }: { question: string; action: string; onClick: () => void }) {
  return (
    <p className="mt-6 text-center text-sm text-muted-foreground">
      {question}{" "}
      <button type="button" onClick={onClick} className={`${formLinkClass} font-semibold`}>
        {action}
      </button>
    </p>
  );
}

function SignInForm({ headingRef, onSwitch }: FormProps) {
  const [state, action, pending] = useActionState(signIn, initialState);
  return (
    <>
      <AuthHeading ref={headingRef} title="Sign in" description="Welcome back! Sign in to choose a plan or see your agreements." />
      <form action={action} className="space-y-5" aria-busy={pending}>
        <Field
          id="signin-identifier"
          name="identifier"
          label="Email or username"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          required
          defaultValue={state.values.identifier}
          placeholder="you@company.com"
        />
        <Field
          id="signin-password"
          name="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          required
          placeholder="Your password"
          aside={
            <Link href="/forgot-password" className={`${formLinkClass} text-xs`}>
              Forgot password?
            </Link>
          }
        />
        <FormMessage message={state.message} />
        <SubmitButton pending={pending}>{pending ? "Signing in…" : "Sign in"}</SubmitButton>
      </form>
      <SwitchPrompt question="Don't have an account?" action="Sign up" onClick={onSwitch} />
    </>
  );
}

function SignUpForm({ headingRef, onSwitch }: FormProps) {
  const [state, action, pending] = useActionState(signUp, initialState);
  const { errors, values } = state;
  return (
    <>
      <AuthHeading
        ref={headingRef}
        title="Create an account"
        description="Your signed agreement is emailed to the address you give here."
      />
      <form action={action} className="space-y-4" aria-busy={pending} noValidate>
        <Field id="signup-name" name="name" label="Full name" autoComplete="name" required maxLength={100} defaultValue={values.name} error={errors.name} />
        <Field
          id="signup-username"
          name="username"
          label="Username"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          required
          maxLength={30}
          defaultValue={values.username}
          error={errors.username}
          hint="3-30 characters, no spaces."
        />
        <Field
          id="signup-email"
          name="email"
          label="Email address"
          type="email"
          autoComplete="email"
          required
          defaultValue={values.email}
          error={errors.email}
          placeholder="you@company.com"
        />
        <Field
          id="signup-password"
          name="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          required
          minLength={MIN_PASSWORD_LENGTH}
          error={errors.password}
          hint={`At least ${MIN_PASSWORD_LENGTH} characters.`}
        />
        <Field
          id="signup-confirm"
          name="confirm"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          required
          error={errors.confirm}
        />
        <FormMessage message={state.message} />
        <SubmitButton pending={pending}>{pending ? "Creating account…" : "Create account"}</SubmitButton>
      </form>
      <SwitchPrompt question="Already have an account?" action="Sign in" onClick={onSwitch} />
    </>
  );
}
