"use client";

import { signIn } from "next-auth/react";

export default function SignInPage() {
  return (
    <main className="mx-auto flex min-h-[80vh] max-w-5xl items-center justify-center px-6">
      <div className="w-full max-w-md rounded-3xl border bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold">Sign in</h1>
        <p className="mt-2 text-gray-600">
          Use Google authentication to access the dashboard.
        </p>

        <button
          onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
          className="mt-6 w-full rounded-xl bg-black px-5 py-3 text-white"
        >
          Continue with Google
        </button>
      </div>
    </main>
  );
}