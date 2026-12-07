import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { isResetTokenValid } from "@tdm/esign-core/store";
import { isResetToken } from "@tdm/esign-core/validation";
import { hashToken } from "@tdm/shared/password";
import { AuthHeading } from "@/components/auth-heading";
import { Notice } from "@/components/form-parts";
import { ResetPasswordForm } from "@/components/password-reset-forms";

export const metadata: Metadata = { title: "Set a new password" };

/** /e-sign/reset-password?token=…: the page the emailed link opens. */
export default function ResetPasswordPage({ searchParams }: PageProps<"/reset-password">) {
  return (
    <>
      <AuthHeading title="Set a new password" description="Choose a new password for your e-sign account." />
      <Suspense fallback={<div role="status" aria-label="Checking your link" className="h-56 animate-pulse rounded-lg bg-muted" />}>
        <Reset searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Reset({ searchParams }: Pick<PageProps<"/reset-password">, "searchParams">) {
  const { token } = await searchParams;
  // Checked up front, so an old link says so before the client types a new password.
  if (!isResetToken(token) || !(await isResetTokenValid(hashToken(token)))) {
    return (
      <div className="space-y-5">
        <Notice tone="error">This link has expired or was already used. Reset links work once, for 30 minutes.</Notice>
        <Link
          href="/forgot-password"
          className="flex h-11 w-full items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_-8px_var(--color-primary)] hover:bg-primary/85"
        >
          Request a new link
        </Link>
      </div>
    );
  }
  return <ResetPasswordForm token={token} />;
}
