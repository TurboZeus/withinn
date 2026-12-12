import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  UserX,
  Users,
  BarChart3,
  UserCheck,
  Terminal,
} from "lucide-react";
import { runEvaluationSuite } from "@/lib/eval/run-eval";
import { getEmployeeProfiles, readProjects } from "@/lib/store";
import { analyzeProjectStaffing } from "@/lib/engine/matcher";

export default function LandingPage() {
  const evalReport = runEvaluationSuite();
  const profiles = getEmployeeProfiles();
  const projects = readProjects();
  const p001 = projects.find((p) => p.id === "p001") ?? projects[0];
  const nimbusAnalysis = p001 ? analyzeProjectStaffing(p001, profiles) : null;

  return (
    <div className="space-y-10 pb-12">
      {/* Hero Section: Awwwards Editorial + skills.sh Directory Precision */}
      <section className="relative overflow-hidden rounded-3xl border border-[#e5e3dc] bg-white bg-hairline-grid p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e5e3dc] bg-[#f7f6f2] px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-zinc-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              hacknova 2026 · track 02 · human capital exchange
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#111111] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06]">
              The talent you&apos;re hiring for is{" "}
              <span className="font-serif-editorial font-normal italic text-blue-600">
                already within.
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-zinc-600">
              Job titles freeze on day one. <strong className="text-[#111111]">Within</strong>{" "}
              extracts verifiable skills from shipped projects and certificates, filters
              out overbooked staff, surfaces hidden internal talent, and quantifies{" "}
              <span className="font-mono-tech text-sm text-[#111111]">
                Train vs. Move vs. Hire
              </span>{" "}
              before you open a single contractor req.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 rounded-xl bg-[#111111] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
              >
                Launch Staffing Studio
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/talent"
                className="inline-flex items-center gap-2 rounded-xl border border-[#e5e3dc] bg-white px-5 py-3 text-sm font-semibold text-[#111111] transition hover:border-[#111111]"
              >
                Explore {profiles.length}-Person Directory
                <ArrowUpRight className="h-4 w-4 text-zinc-500" />
              </Link>
              <Link
                href="/metrics"
                className="inline-flex items-center gap-1.5 px-3 py-2 font-mono-tech text-xs font-medium text-zinc-600 hover:text-[#111111]"
              >
                Live Audit &amp; Guardrails →
              </Link>
            </div>
          </div>

          {/* Right: skills.sh-inspired Live Evidence Inspector Preview */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#111111] bg-[#111111] p-5 text-zinc-100">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <div className="flex items-center gap-2 font-mono-tech text-xs text-zinc-400">
                  <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                  within / nimbus-retail / p001
                </div>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-emerald-400">
                  LIVE ENGINE
                </span>
              </div>

              <div className="mt-4 space-y-3 font-mono-tech text-xs">
                <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">ROLE: Forecasting specialist</span>
                    <span className="text-emerald-400">92/100</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-white">
                    <span>Employee A</span>
                    <span className="rounded bg-violet-500/20 px-1.5 py-0.5 text-[10px] text-violet-300">
                      HIDDEN TALENT
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                    Title: Finance Analyst · Avail: 40% · Proof:{" "}
                    <span className="text-zinc-200">
                      &ldquo;Built cash-flow forecast in Python using ARIMA and Prophet&rdquo;
                    </span>
                  </p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">ROLE: Frontend developer</span>
                    <span className="text-emerald-400">STAFF e003</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px]">
                    <span className="text-zinc-200">
                      Employee C (Support Exec · 60% avail · React + Figma)
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 rounded bg-rose-500/15 px-2 py-1 text-[10px] text-rose-300">
                    <UserX className="h-3 w-3 shrink-0" />
                    Skipped Employee E (Frontend Dev · 0% avail)
                  </div>
                </div>

                {nimbusAnalysis && (
                  <div className="flex items-center justify-between border-t border-zinc-800 pt-3 text-[11px]">
                    <span className="text-zinc-400">
                      Internal Fill: {nimbusAnalysis.summary.internalFillRatePercent}% · Hidden:{" "}
                      {nimbusAnalysis.summary.hiddenTalentsDiscovered}
                    </span>
                    <span className="font-semibold text-emerald-400">
                      Est. Saved ₹
                      {(nimbusAnalysis.summary.estimatedSavingsInr / 100000).toFixed(2)}L
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Measured Proof Strip (Real eval output, tabular monospace) */}
      <section className="grid gap-px overflow-hidden rounded-2xl border border-[#e5e3dc] bg-[#e5e3dc] sm:grid-cols-2 lg:grid-cols-5">
        <div className="bg-white p-5">
          <div className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500">
            Extraction F1
          </div>
          <div className="mt-1 font-mono-tech text-3xl font-bold text-[#111111]">
            {evalReport.extractionF1}%
          </div>
          <div className="mt-1 text-xs text-zinc-500">
            {evalReport.extractionPrecision}% P · {evalReport.extractionRecall}% R ({evalReport.cvCount} CVs)
          </div>
        </div>
        <div className="bg-white p-5">
          <div className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500">
            Top-3 Match Quality
          </div>
          <div className="mt-1 font-mono-tech text-3xl font-bold text-emerald-600">
            {evalReport.top3MatchAgreement}%
          </div>
          <div className="mt-1 text-xs text-zinc-500">
            Across {evalReport.benchmarkProjectCount} benchmark roles
          </div>
        </div>
        <div className="bg-white p-5">
          <div className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500">
            Hidden Talent Rate
          </div>
          <div className="mt-1 font-mono-tech text-3xl font-bold text-violet-600">
            {evalReport.hiddenTalentRate}%
          </div>
          <div className="mt-1 text-xs text-zinc-500">
            Not implied by job title
          </div>
        </div>
        <div className="bg-white p-5">
          <div className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500">
            Internal Fill Rate
          </div>
          <div className="mt-1 font-mono-tech text-3xl font-bold text-blue-600">
            {evalReport.internalFillRate}%
          </div>
          <div className="mt-1 text-xs text-zinc-500">
            Ready now + move/train across {projects.length} projects
          </div>
        </div>
        <div className="bg-white p-5">
          <div className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500">
            Workforce Mapped
          </div>
          <div className="mt-1 font-mono-tech text-3xl font-bold text-[#111111]">
            {profiles.length}
          </div>
          <div className="mt-1 text-xs text-zinc-500">
            100% synthetic · zero surveillance
          </div>
        </div>
      </section>

      {/* Editorial Bento Grid: 4 Personas + Core Differentiators */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-wider text-zinc-500">
              architecture &amp; personas
            </span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#111111]">
              Built for all four stakeholders—not just an HR search box.
            </h2>
          </div>
          <Link
            href="/studio"
            className="font-mono-tech text-xs font-semibold text-blue-600 hover:underline"
          >
            Try live workflow →
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-12">
          {/* Bento 1 (7 cols) */}
          <Link
            href="/studio"
            className="group rounded-2xl border border-[#e5e3dc] bg-white p-6 transition hover:border-[#111111] md:col-span-7"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-blue-50 px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-blue-700">
                01 · PROJECT LEAD
              </span>
              <ArrowUpRight className="h-4 w-4 text-zinc-400 transition group-hover:text-[#111111]" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-[#111111]">
              Plain-Language Brief → Whole-Squad Builder
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Paste a project brief in English. Within extracts roles, normalizes aliases
              (<code className="font-mono-tech text-xs bg-zinc-100 px-1 rounded">ReactJS → React</code>),
              prevents double-booking across roles, and surfaces exact evidence excerpts for
              human approval.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 font-mono-tech text-[11px] text-zinc-600">
              <span className="rounded border border-[#e5e3dc] px-2 py-1">Nimbus Demo (p001)</span>
              <span className="rounded border border-[#e5e3dc] px-2 py-1">0% Avail Guard</span>
              <span className="rounded border border-[#e5e3dc] px-2 py-1">Human Approve</span>
            </div>
          </Link>

          {/* Bento 2 (5 cols) */}
          <Link
            href="/talent"
            className="group rounded-2xl border border-[#e5e3dc] bg-white p-6 transition hover:border-[#111111] md:col-span-5"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-emerald-50 px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-emerald-700">
                02 · HR / L&amp;D
              </span>
              <Users className="h-4 w-4 text-zinc-400 transition group-hover:text-[#111111]" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-[#111111]">
              Evidence Beats Self-Report Claims
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Every skill links to a verifiable source. Shipped projects weight{" "}
              <span className="font-mono-tech font-semibold text-[#111111]">1.0x</span>,
              certifications{" "}
              <span className="font-mono-tech font-semibold text-[#111111]">0.85x</span>,
              and bare self-reports{" "}
              <span className="font-mono-tech font-semibold text-[#111111]">0.45x</span>.
            </p>
          </Link>

          {/* Bento 3 (5 cols) */}
          <Link
            href="/gaps"
            className="group rounded-2xl border border-[#e5e3dc] bg-white p-6 transition hover:border-[#111111] md:col-span-5"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-amber-50 px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-amber-800">
                03 · LEADERSHIP
              </span>
              <BarChart3 className="h-4 w-4 text-zinc-400 transition group-hover:text-[#111111]" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-[#111111]">
              Train vs. Move vs. Hire Numbers
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Compare every skill gap side-by-side with time and ₹ savings:{" "}
              <span className="font-mono-tech text-xs text-[#111111]">
                Move ~1w · Train ~2w · Hire ~6w
              </span>
              . One avoided contractor (~₹3.5L) pays for 19 months of Within.
            </p>
          </Link>

          {/* Bento 4 (7 cols) */}
          <Link
            href="/my-passport"
            className="group rounded-2xl border border-[#e5e3dc] bg-white p-6 transition hover:border-[#111111] md:col-span-7"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-violet-50 px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-violet-700">
                04 · EMPLOYEE AGENCY &amp; GUARDRAILS
              </span>
              <UserCheck className="h-4 w-4 text-zinc-400 transition group-hover:text-[#111111]" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-[#111111]">
              Skill Passport: Zero Surveillance, Full Control
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Employees inspect what projects earned them credit, dispute inaccurate
              inferences, update availability, and express interest in open projects.
              Protected attributes (gender, age, religion, caste) are stripped at intake.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs text-zinc-600">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> Protected attributes blocked
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> No Slack/DM monitoring
              </span>
              <span className="inline-flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-violet-600" /> Opt-in internal mobility
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Bottom CTA Bar */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#111111] bg-[#111111] px-6 py-5 text-white">
        <div>
          <div className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-400">
            nimbus retail demo ready · ₹250–₹400 / employee / month
          </div>
          <div className="mt-1 text-lg font-bold">
            See all 6 Nimbus Retail demo steps run live in one click.
          </div>
        </div>
        <Link
          href="/studio"
          className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#111111] transition hover:bg-blue-500 hover:text-white"
        >
          Open Staffing Studio <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
