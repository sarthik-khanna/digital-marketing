import type { Metadata } from "next";
import { AuthHeading } from "@/components/auth-heading";
import { ForgotPasswordForm } from "@/components/password-reset-forms";

export const metadata: Metadata = { title: "Forgot your password?" };

/** /e-sign/forgot-password: asks for the account, then emails a link to set a new password. */
export default function ForgotPasswordPage() {
  return (
    <>
      <AuthHeading
        title="Forgot your password?"
        description="Enter the email or username you signed up with and we'll email you a link to set a new one."
      />
      <ForgotPasswordForm />
    </>
  );
}
