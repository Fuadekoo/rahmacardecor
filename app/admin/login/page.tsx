import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/login-form";
import { Brand } from "@/components/site/brand";
import { getAdmin } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Sign in" };

async function SkipIfSignedIn() {
  if (await getAdmin()) redirect("/admin");
  return null;
}

export default function LoginPage() {
  return (
    <main className="on-ink grid flex-1 place-items-center p-6">
      <div className="w-full max-w-sm">
        <Brand />
        <h1 className="display mt-10 text-3xl">Sign in to manage the site</h1>
        <LoginForm />
        <Suspense><SkipIfSignedIn /></Suspense>
      </div>
    </main>
  );
}
