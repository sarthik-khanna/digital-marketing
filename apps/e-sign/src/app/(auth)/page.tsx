import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthPanel } from "@/components/auth-panel";
import { getUser } from "@/lib/session";

export const metadata: Metadata = { title: "Sign in or create an account" };

/** /e-sign: sign in for existing clients, sign up for new ones. */
export default function HomePage() {
  return (
    <>
      <Suspense fallback={null}>
        <SignedInRedirect />
      </Suspense>
      <AuthPanel />
    </>
  );
}

/** Signed-in clients skip straight to the plans. */
async function SignedInRedirect() {
  if (await getUser()) redirect("/plans");
  return null;
}
