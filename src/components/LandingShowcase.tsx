"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  UserX,
  FileText,
  ShieldCheck,
} from "lucide-react";

interface LandingShowcaseProps {
  extractionF1: number;
  top3MatchAgreement: number;
  hiddenTalentRate: number;
  internalFillRate: number;
  employeeCount: number;
  estimatedSavingsLakhs: string;
}

export function LandingShowcase({
  extractionF1,
  top3MatchAgreement,
  hiddenTalentRate,
  internalFillRate,
  employeeCount,
  estimatedSavingsLakhs,
}: LandingShowcaseProps) {
  const [mode, setMode] = useState<"within" | "before">("within");
  const [revealed, setRevealed] = useState(false);
  const [highlightCanvas, setHighlightCanvas] = useState(false);
  const [showFloatingJump, setShowFloatingJump] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true);
        }
      },
      { threshold: 0.14 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingJump(window.scrollY > 220);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleDiscoverExample() {
    setRevealed(true);
    setHighlightCanvas(true);
    stageRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => setHighlightCanvas(false), 1200);
  }

  return (
    <div className="pb-16">
      {/* ACT 1: Big Awwwards Editorial Opening */}
      <section className="relative flex min-h-[78vh] flex-col items-center justify-center rounded-3xl border border-[#e5e3dc] bg-white bg-hairline-grid px-6 py-16 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#e5e3dc] bg-[#f7f6f2] px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-widest text-zinc-700">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          internal skills intelligence
        </div>

        <h1 className="mt-8 max-w-4xl text-5xl font-extrabold tracking-tight text-[#111111] sm:text-6xl lg:text-[4.5rem] lg:leading-[1.03]">
          The talent you&apos;re hiring for is{" "}
          <span className="font-serif-editorial font-normal italic text-blue-600">
            already within.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
          <strong className="font-semibold text-[#111111]">Within</strong> reads
          verifiable project proof—not stale job titles—to uncover hidden
          internal talent before you spend weeks hiring outside.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/studio"
            className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-600"
          >
            Open Staffing Studio
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={handleDiscoverExample}
            className="group inline-flex items-center gap-2 rounded-full border border-[#e5e3dc] bg-white px-6 py-3.5 text-sm font-semibold text-[#111111] transition-all duration-300 hover:border-[#111111] hover:shadow-sm active:scale-[0.98]"
          >
            Discover Example
            <ArrowDown className="h-4 w-4 text-zinc-500 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-[#111111]" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleDiscoverExample}
          className="mt-14 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-zinc-400 transition hover:text-[#111111]"
        >
          <span>Scroll to inspect live example</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </button>
      </section>

      {/* ACT 2: Single Big Scroll-Revealed Live Graphic Palette (Example Case) */}
      <section
        id="live-canvas"
        ref={stageRef}
        className={`mt-14 transition-all duration-700 ease-out ${
          revealed ? "translate-y-0 opacity-100 scale-100" : "translate-y-10 opacity-0 scale-[0.98]"
        }`}
      >
        <div
          className={`overflow-hidden rounded-3xl border bg-[#111111] text-white transition-all duration-500 ${
            highlightCanvas
              ? "border-blue-500 ring-4 ring-blue-500/20"
              : "border-[#111111]"
          }`}
        >
          {/* Palette Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 px-6 py-4 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="font-mono-tech text-xs text-zinc-300">
                example · nimbus retail ({employeeCount} synthetic profiles)
              </span>
            </div>

            {/* Interactive Mode Toggle */}
            <div className="inline-flex rounded-full border border-zinc-700 bg-zinc-900 p-1 font-mono-tech text-xs">
              <button
                onClick={() => setMode("before")}
                className={`rounded-full px-3.5 py-1 transition-all duration-300 ${
                  mode === "before"
                    ? "bg-rose-500 text-white font-semibold"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Title-Only HR Search
              </button>
              <button
                onClick={() => setMode("within")}
                className={`rounded-full px-3.5 py-1 transition-all duration-300 ${
                  mode === "within"
                    ? "bg-emerald-500 text-[#111111] font-semibold"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                With Within Engine
              </button>
            </div>
          </div>

          {/* Big Live Visual Graphic Stage */}
          <div className="p-6 sm:p-10">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              {/* Left Column: Plain-Language Intake */}
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 lg:col-span-4 space-y-4">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-400">
                  example brief · plain language
                </div>
                <p className="text-sm leading-relaxed text-zinc-200">
                  &ldquo;Build a dashboard that forecasts weekly demand per store.
                  Needs a POS data pipeline, forecasting model, web frontend, and
                  retail stock planning.&rdquo;
                </p>
                <div className="flex flex-wrap gap-1.5 font-mono-tech text-[11px]">
                  <span className="rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-zinc-200">
                    Time-series forecasting
                  </span>
                  <span className="rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-zinc-200">
                    React
                  </span>
                  <span className="rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-zinc-200">
                    ETL · Airflow
                  </span>
                  <span className="rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-zinc-200">
                    Inventory planning
                  </span>
                </div>
              </div>

              {/* Center Connector Graphic */}
              <div className="hidden lg:flex lg:col-span-1 flex-col items-center justify-center">
                <svg
                  viewBox="0 0 60 180"
                  className="h-44 w-full transition-opacity duration-500"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 90 C 28 90, 28 30, 56 30"
                    stroke={mode === "within" ? "#34d399" : "#f43f5e"}
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    className="transition-colors duration-500"
                  />
                  <path
                    d="M4 90 L 56 90"
                    stroke={mode === "within" ? "#a78bfa" : "#52525b"}
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    className="transition-colors duration-500"
                  />
                  <path
                    d="M4 90 C 28 90, 28 150, 56 150"
                    stroke={mode === "within" ? "#fbbf24" : "#f43f5e"}
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    className="transition-colors duration-500"
                  />
                </svg>
              </div>

              {/* Right Column: Live Discovery Nodes */}
              <div key={mode} className="animate-fade-slide-up lg:col-span-7 space-y-3">
                {mode === "within" ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-500/40 bg-violet-500/10 p-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-white">Employee A</span>
                          <span className="font-mono-tech text-xs text-zinc-400">
                            Title: Finance Analyst · 40% avail
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/25 px-2 py-0.5 font-mono-tech text-[10px] font-bold text-violet-200">
                            <Sparkles className="h-3 w-3" /> HIDDEN TALENT
                          </span>
                        </div>
                        <p className="flex items-center gap-1.5 text-xs text-zinc-300">
                          <FileText className="h-3.5 w-3.5 text-violet-300 shrink-0" />
                          Proof: &ldquo;Built monthly cash-flow forecast in Python using ARIMA &amp; Prophet&rdquo;
                        </p>
                      </div>
                      <div className="text-right font-mono-tech">
                        <div className="text-lg font-bold text-emerald-400">92/100</div>
                        <div className="text-[11px] text-emerald-300">Staff Forecasting</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-white">Employee C</span>
                          <span className="font-mono-tech text-xs text-zinc-400">
                            Title: Support Executive · 60% avail
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono-tech text-[10px] font-bold text-emerald-200">
                            <CheckCircle2 className="h-3 w-3" /> STAFF FRONTEND
                          </span>
                        </div>
                        <p className="text-xs text-zinc-300">
                          Proof: &ldquo;Built React order-status app + Figma redesign (Google UX Cert)&rdquo;
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/15 px-2.5 py-1 font-mono-tech text-[11px] text-rose-200">
                        <UserX className="h-3.5 w-3.5" />
                        Skipped Employee E (0% avail)
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white">Employee B</span>
                          <span className="font-mono-tech text-xs text-zinc-400">
                            Backend Engineer · 20% avail (needs 50%)
                          </span>
                        </div>
                        <p className="text-xs text-zinc-300">
                          Has Airflow + ETL + PostgreSQL → Move 30% BAU (~1w) vs. Hire (~6w)
                        </p>
                      </div>
                      <span className="font-mono-tech text-xs font-semibold text-amber-300">
                        Move ~1w · Hire ~6w
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="space-y-3">
                    <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-5 space-y-2">
                      <div className="font-mono-tech text-xs font-bold uppercase text-rose-300">
                        Without Within · Traditional HR Title Search
                      </div>
                      <ul className="space-y-2 text-sm text-zinc-300">
                        <li className="flex items-center gap-2">
                          <UserX className="h-4 w-4 text-rose-400 shrink-0" />
                          <span>
                            <strong>Missed Employee A</strong> (Finance Analyst) &amp;{" "}
                            <strong>Employee C</strong> (Support) completely.
                          </span>
                        </li>
                        <li className="flex items-center gap-2">
                          <UserX className="h-4 w-4 text-rose-400 shrink-0" />
                          <span>
                            Picked <strong>Employee E</strong> by title (&ldquo;Frontend
                            Developer&rdquo;)—even though capacity is <strong>0%</strong>.
                          </span>
                        </li>
                        <li className="flex items-center gap-2">
                          <UserX className="h-4 w-4 text-rose-400 shrink-0" />
                          <span>
                            Result: Opens <strong>2 external contractor reqs</strong> (~₹7L+
                            cost, 6+ weeks delay).
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Live Benchmark Bar inside the Big Palette */}
            <div className="mt-8 grid gap-4 border-t border-zinc-800 pt-6 font-mono-tech sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <div className="text-[11px] uppercase text-zinc-500">Extraction F1</div>
                <div className="text-2xl font-bold text-white">{extractionF1}%</div>
              </div>
              <div>
                <div className="text-[11px] uppercase text-zinc-500">Top-3 Match</div>
                <div className="text-2xl font-bold text-emerald-400">
                  {top3MatchAgreement}%
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase text-zinc-500">Hidden Talent</div>
                <div className="text-2xl font-bold text-violet-400">
                  {hiddenTalentRate}%
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase text-zinc-500">Internal Fill</div>
                <div className="text-2xl font-bold text-blue-400">
                  {internalFillRate}%
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase text-zinc-500">
                  Example Est. Saved
                </div>
                <div className="text-2xl font-bold text-emerald-400">
                  ₹{estimatedSavingsLakhs}L
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACT 3: Clean Single Launch Action + Quiet Persona Links */}
      <section className="mt-12 flex flex-col items-center text-center space-y-5">
        <div className="inline-flex items-center gap-2 text-xs text-zinc-500">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          Zero surveillance · Protected attributes filtered · Human approves every assignment
        </div>

        <Link
          href="/studio"
          className="inline-flex items-center gap-2.5 rounded-full bg-[#111111] px-8 py-4 text-base font-bold text-white transition hover:bg-blue-600"
        >
          Launch Within Studio
          <ArrowRight className="h-4 w-4" />
        </Link>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono-tech text-xs text-zinc-500">
          <Link href="/talent" className="hover:text-[#111111] hover:underline">
            01. Talent Directory ({employeeCount})
          </Link>
          <span>·</span>
          <Link href="/gaps" className="hover:text-[#111111] hover:underline">
            02. Skill Gaps &amp; ROI
          </Link>
          <span>·</span>
          <Link href="/my-passport" className="hover:text-[#111111] hover:underline">
            03. Employee Skill Passport
          </Link>
          <span>·</span>
          <Link href="/metrics" className="hover:text-[#111111] hover:underline">
            04. Benchmark &amp; Guardrails
          </Link>
        </div>
      </section>

      {/* Little Hovering Site Pop-up: Jump to Main Studio */}
      <div
        className={`fixed bottom-5 right-5 z-40 transition-all duration-300 ${
          showFloatingJump
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <Link
          href="/studio"
          className="group inline-flex items-center gap-2 rounded-full border border-[#111111] bg-[#111111] px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-600 hover:border-blue-600"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span>Jump to Main</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </div>
  );
}
