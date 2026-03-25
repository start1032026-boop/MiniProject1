import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <div className="rounded-3xl border bg-white p-10 shadow-sm">
        <h1 className="text-4xl font-bold">
          AI Lead Intake & Auto-Reply Assistant
        </h1>
        <p className="mt-4 max-w-2xl text-gray-600">
          Sign in, submit a lead, and let your n8n + AI workflow classify,
          route, and generate the best response automatically.
        </p>

        <div className="mt-8 flex gap-4">
          <Link href="/signin" className="rounded-xl bg-black px-5 py-3 text-white">
            Go to Sign In
          </Link>
          <Link href="/dashboard" className="rounded-xl border px-5 py-3">
            Open Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}