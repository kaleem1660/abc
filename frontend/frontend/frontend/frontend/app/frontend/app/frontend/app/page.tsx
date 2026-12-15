
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  FileSearch,
  ShieldCheck,
  TrendingUp
} from "lucide-react";

const modules = [
  {
    name: "Market Intelligence",
    description: "PSX market overview, indices and stock discovery.",
    icon: Activity,
    href: "/market"
  },
  {
    name: "Company Intelligence",
    description: "Company profiles and financial statements.",
    icon: BriefcaseBusiness,
    href: "/companies"
  },
  {
    name: "Document Intelligence",
    description: "Upload and analyse annual reports.",
    icon: FileSearch,
    href: "/documents"
  },
  {
    name: "Fundamental Research",
    description: "Financial ratios and performance analysis.",
    icon: BarChart3,
    href: "/research"
  },
  {
    name: "AI Financial Analyst",
    description: "Evidence-based investment research assistant.",
    icon: BrainCircuit,
    href: "/analyst"
  },
  {
    name: "Portfolio Intelligence",
    description: "Holdings, performance and simulated transactions.",
    icon: ChartNoAxesCombined,
    href: "/portfolio"
  },
  {
    name: "Risk Command",
    description: "Portfolio exposure and risk monitoring.",
    icon: ShieldCheck,
    href: "/risk"
  },
  {
    name: "Decision Centre",
    description: "Investment proposals and approval workflow.",
    icon: TrendingUp,
    href: "/approvals"
  }
];

export default function Home() {
  return (
    <main className="min-h-screen p-5 md:p-8">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <p className="text-xs font-bold tracking-[0.3em] text-emerald-400">
            EQUITY INTELLIGENCE X
          </p>
          <h1 className="mt-2 text-2xl font-bold md:text-3xl">
            Investment Intelligence Terminal
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Pakistan Stock Exchange | Research. Analyse. Decide.
          </p>
        </div>

        <div className="flex gap-3">
          <Link
            href="/login"
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:border-emerald-400"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-emerald-400 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-emerald-300"
          >
            Create account
          </Link>
        </div>
      </header>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="panel p-5">
          <p className="text-sm text-slate-400">Platform</p>
          <h2 className="mt-2 text-xl font-semibold">PSX Intelligence</h2>
          <p className="mt-2 text-xs text-slate-500">
            Market data connection will be integrated in the next development phase.
          </p>
        </div>

        <div className="panel p-5">
          <p className="text-sm text-slate-400">Research Engine</p>
          <h2 className="mt-2 text-xl font-semibold">Financial Analysis</h2>
          <p className="mt-2 text-xs text-slate-500">
            Fundamental, technical and valuation tools.
          </p>
        </div>

        <div className="panel p-5">
          <p className="text-sm text-slate-400">Governance</p>
          <h2 className="mt-2 text-xl font-semibold">Human Approval</h2>
          <p className="mt-2 text-xs text-slate-500">
            Investment decisions remain subject to human authorization.
          </p>
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Intelligence Modules</h2>
            <p className="mt-1 text-sm text-slate-400">
              Access the platform's core research capabilities.
            </p>
          </div>
          <span className="rounded-full border border-emerald-500/30 px-3 py-1 text-xs text-emerald-400">
            Development build
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {modules.map((module) => {
            const Icon = module.icon;

            return (
              <Link
                key={module.name}
                href={module.href}
                className="panel group p-5 transition hover:-translate-y-1 hover:border-emerald-400/60"
              >
                <div className="flex items-center justify-between">
                  <Icon className="text-emerald-400" size={25} />
                  <ArrowUpRight
                    size={18}
                    className="text-slate-500 group-hover:text-emerald-400"
                  />
                </div>
                <h3 className="mt-5 font-semibold">{module.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {module.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <footer className="mt-12 border-t border-slate-800 pt-5 text-xs text-slate-500">
        EQUITY INTELLIGENCE X · Academic MVP · Market data and analysis features
        are subject to integration and verification.
      </footer>
    </main>
  );
}
