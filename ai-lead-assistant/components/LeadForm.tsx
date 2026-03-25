"use client";

import { useState } from "react";
import ResultCard from "./ResultCard";

type Result = {
  score?: number;
  priority?: string;
  intent?: string;
  team?: string;
  next_action?: string;
  reply?: string;
  summary?: string;
  alert?: string;
  escalation?: string;
  handled_by?: string;
};

export default function LeadForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border bg-white p-6 shadow-sm"
      >
        <h1 className="mb-6 text-2xl font-bold">Lead Intake Form</h1>

        <div className="grid gap-4 md:grid-cols-2">
          <input
            name="name"
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
            className="rounded-xl border p-3"
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="rounded-xl border p-3"
            required
          />
        </div>

        <input
          name="company"
          placeholder="Company"
          value={form.company}
          onChange={handleChange}
          className="mt-4 w-full rounded-xl border p-3"
          required
        />

        <textarea
          name="message"
          placeholder="What does the lead want?"
          value={form.message}
          onChange={handleChange}
          className="mt-4 min-h-[140px] w-full rounded-xl border p-3"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="mt-4 rounded-xl bg-black px-5 py-3 text-white disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Analyze Lead"}
        </button>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
      </form>

      <ResultCard result={result} />
    </>
  );
}