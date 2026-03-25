"use client";

import { useSession, signIn } from "next-auth/react";
import LeadForm from "@/components/LeadForm";

export default function DashboardPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <main className="mx-auto max-w-5xl px-6 py-16">
        <p>Loading...</p>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-16">
        <div className="rounded-2xl border bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold">Protected Dashboard</h1>
          <p className="mt-2 text-gray-600">
            You must sign in before testing the lead automation flow.
          </p>
          <button
            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
            className="mt-4 rounded-xl bg-black px-5 py-3 text-white"
          >
            Sign in
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="mb-6 rounded-2xl border bg-white p-5 shadow-sm">
        <p className="text-sm text-gray-600">Logged in as</p>
        <p className="font-semibold">{session.user?.email}</p>
      </div>

      <LeadForm />
    </main>
  );
}