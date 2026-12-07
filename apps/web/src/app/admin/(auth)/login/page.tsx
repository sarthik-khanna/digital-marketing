import { LockKeyholeIcon } from "lucide-react";
import type { Metadata } from "next";
import { AuthCard } from "@/components/admin/auth-card";
import { LoginForm } from "@/components/admin/auth-forms";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <AuthCard
      icon={LockKeyholeIcon}
      title="Welcome *back*"
      description="Sign in to the admin to see enquiries, invoices and agreements."
    >
      <LoginForm />
    </AuthCard>
  );
}
