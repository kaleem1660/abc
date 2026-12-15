
"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const supabase = createClient();

      const { error: resetError } =
        await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });

      if (resetError) throw resetError;

      setMessage(
        "If an account exists for this email, a password reset link will be sent."
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to process request."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-5">
      <div className="panel w-full max-w-md p-8">
        <Link href="/login" className="text-sm text-emerald-400">
          ← Back to login
        </Link>

        <h1 className="mt-8 text-3xl font-bold">Reset Password</h1>

        <p className="mt-3 text-sm text-slate-400">
          Enter your registered email address to receive a secure reset link.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Registered email address"
            className="w-full rounded-lg border border-slate-700 bg-slate-900 p-3 outline-none focus:border-emerald-400"
          />

          {error && <p className="text-sm text-red-400">{error}</p>}

          {message && (
            <p className="rounded-lg bg-emerald-500/10 p-3 text-sm text-emerald-400">
              {message}
            </p>
          )}

          <button
            disabled={loading}
            className="w-full rounded-lg bg-emerald-400 p-3 font-bold text-slate-950 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>
      </div>
    </main>
  );
}
