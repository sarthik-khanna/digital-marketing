import { MailIcon } from "lucide-react";
import type { Metadata } from "next";
import { AuthCard } from "@/components/admin/auth-card";
import { ForgotPasswordForm } from "@/components/admin/auth-forms";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      icon={MailIcon}
      title="Forgot your *password*?"
      description="Enter your admin email and we'll send you a link to set a new one."
    >
      <ForgotPasswordForm />
    </AuthCard>
  );
}
