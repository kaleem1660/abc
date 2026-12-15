
"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [accountType, setAccountType] = useState("individual");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setError("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/login`,
          data: {
            full_name: name,
            account_type: accountType
          }
        }
      });

      if (error) throw error;

      setMessage(
        "Account registration submitted! Check your email for verification."
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-5">
      <div className="panel w-full max-w-lg p-8">
        <Link href="/" className="text-sm text-emerald-400">
          ← EQUITY INTELLIGENCE X
        </Link>

        <h1 className="mt-7 text-3xl font-bold">Create Account</h1>
        <p className="mt-2 text-sm text-slate-400">
          Start your investment intelligence journey.
        </p>

        <form onSubmit={handleRegister} className="mt-7 space-y-4">
          <div>
            <label className="mb-2 block text-sm">Full Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-slate-700 bg-slate-900 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Email</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-slate-700 bg-slate-900 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Account Type</label>
            <select
              value={accountType}
              onChange={(e) => setAccountType(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 p-3"
            >
              <option value="individual">Individual Investor</option>
              <option value="institution">Institution / Organization</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm">Password</label>
            <input
              required
              minLength={8}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              className="w-full rounded-lg border border-slate-700 bg-slate-900 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Confirm Password</label>
            <input
              required
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
              className="w-full rounded-lg border border-slate-700 bg-slate-900 p-3"
            />
          </div>

          {error && (
            <p className="text-sm text-red-400">{error}</p>
          )}

          {message && (
            <p className="text-sm text-emerald-400">{message}</p>
          )}

          <button
            disabled={loading}
            className="w-full rounded-lg bg-emerald-400 p-3 font-bold text-slate-950"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link href="/login" className="text-emerald-400">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}
