
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

const modules = [
  { name: "Market Intelligence", description: "Explore PSX market activity.", icon: "📈", href: "/market" },
  { name: "Company Intelligence", description: "Explore listed companies.", icon: "🏢", href: "/companies" },
  { name: "Document Intelligence", description: "Analyze financial documents.", icon: "📄", href: "/documents" },
  { name: "Fundamental Research", description: "Study financial performance.", icon: "📊", href: "/research" },
  { name: "AI Financial Analyst", description: "Get data-grounded insights.", icon: "🤖", href: "/analyst" },
  { name: "Portfolio Intelligence", description: "Monitor your investments.", icon: "💼", href: "/portfolio" },
  { name: "Risk Command", description: "Understand portfolio risk.", icon: "🛡️", href: "/risk" },
  { name: "Decision & Approvals", description: "Review investment decisions.", icon: "⚖️", href: "/approvals" },
];

export default function DashboardPage() {
  const router = useRouter();
  const [name, setName] = useState("Investor");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkUser() {
      const supabase = createClient();
      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        router.replace("/login");
        return;
      }

      setName(
        data.user.user_metadata?.full_name ||
        data.user.email?.split("@")[0] ||
        "Investor"
      );
      setLoading(false);
    }

    checkUser();
  }, [router]);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/login");
    router.refresh();
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center text-emerald-400">
        Loading your workspace...
      </main>
    );
  }

  return (
    <main className="min-h-screen p-5 md:p-10">
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold tracking-widest text-emerald-400">
            EQUITY INTELLIGENCE X
          </p>
          <h1 className="mt-2 text-3xl font-bold">Command Centre</h1>
          <p className="mt-2 text-sm text-slate-400">
            Welcome back, {name}.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="rounded-lg border border-slate-700 px-5 py-3 text-sm hover:border-emerald-400"
        >
          Sign Out
        </button>
      </header>

      <section className="panel mb-8 p-6">
        <p className="text-sm text-slate-400">YOUR WORKSPACE</p>
        <h2 className="mt-2 text-2xl font-bold">
          Investment Intelligence Platform
        </h2>
        <p className="mt-3 text-sm text-slate-400">
          Research, analyze and monitor Pakistan Stock Exchange investments
          from one centralized workspace.
        </p>
      </section>

      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold">Intelligence Modules</h2>
          <p className="mt-1 text-sm text-slate-400">
            Select a module to explore its workspace.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((module) => (
            <Link
              key={module.name}
              href={module.href}
              className="panel block p-5 transition hover:-translate-y-1 hover:border-emerald-400"
            >
              <span className="text-3xl">{module.icon}</span>
              <h3 className="mt-4 font-semibold">{module.name}</h3>
              <p className="mt-2 text-sm text-slate-400">
                {module.description}
              </p>
              <p className="mt-5 text-xs font-semibold text-emerald-400">
                OPEN MODULE →
              </p>
            </Link>
          ))}
        </div>
      </section>

      <footer className="mt-12 border-t border-slate-800 pt-5 text-xs text-slate-500">
        EQUITY INTELLIGENCE X · Investment decisions require human review.
      </footer>
    </main>
  );
}
