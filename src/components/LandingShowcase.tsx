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
import { SkillConstellationCanvas } from "@/components/SkillConstellationCanvas";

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
  const [activeChapter, setActiveChapter] = useState<1 | 2 | 3>(1);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const launchRef = useRef<HTMLDivElement | null>(null);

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
      const y = window.scrollY;
      setShowFloatingJump(y > 220);

      const stageTop = stageRef.current?.offsetTop ?? 500;
      const launchTop = launchRef.current?.offsetTop ?? 1100;
      if (y + window.innerHeight * 0.45 >= launchTop) {
        setActiveChapter(3);
      } else if (y + window.innerHeight * 0.45 >= stageTop) {
        setActiveChapter(2);
      } else {
        setActiveChapter(1);
      }
    };
    onScroll();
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
    <div className="relative pb-20 text-white">
      {/* Full-bleed dark spatial backdrop (Singularity-inspired, no planets/asteroids) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[#06070a]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(124,58,237,0.12),transparent_50%)]" />
      </div>

      {/* Real-time 3D interactive skill-network constellation */}
      <SkillConstellationCanvas />

      {/* Minimal Singularity-style Chapter HUD on right edge (desktop) */}
      <aside
        aria-label="Chapters"
        className="fixed right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-3 font-mono-tech text-[10px] tracking-widest xl:flex"
      >
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`flex items-center gap-2 transition ${
            activeChapter === 1 ? "text-white" : "text-zinc-600 hover:text-zinc-300"
          }`}
        >
          <span>01 SURFACE</span>
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              activeChapter === 1 ? "bg-blue-400 scale-125" : "bg-zinc-700"
            }`}
          />
        </button>
        <button
          type="button"
          onClick={handleDiscoverExample}
          className={`flex items-center gap-2 transition ${
            activeChapter === 2 ? "text-white" : "text-zinc-600 hover:text-zinc-300"
          }`}
        >
          <span>02 DISCOVERY</span>
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              activeChapter === 2 ? "bg-emerald-400 scale-125" : "bg-zinc-700"
            }`}
          />
        </button>
        <button
          type="button"
          onClick={() =>
            launchRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
          }
          className={`flex items-center gap-2 transition ${
            activeChapter === 3 ? "text-white" : "text-zinc-600 hover:text-zinc-300"
          }`}
        >
          <span>03 LAUNCH</span>
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              activeChapter === 3 ? "bg-violet-400 scale-125" : "bg-zinc-700"
            }`}
          />
        </button>
      </aside>

      {/* CHAPTER 01: Big Spatial Editorial Opening */}
      <section className="relative z-10 flex min-h-[82vh] flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="max-w-4xl text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[4.6rem] lg:leading-[1.03]">
          The talent you&apos;re hiring for is{" "}
          <span className="font-serif-editorial font-normal italic text-blue-400">
            already{" "}
          </span>
          <span className="font-serif-editorial font-normal italic text-blue-300 underline decoration-blue-400/70 decoration-2 underline-offset-8">
            withinn.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          <strong className="font-semibold text-white">Withinn</strong> reads
          verifiable project proof—not stale job titles—to uncover hidden
          internal talent before you spend weeks hiring outside.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/studio"
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#111111] transition hover:bg-blue-500 hover:text-white"
          >
            Open Staffing Studio
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={handleDiscoverExample}
            className="group inline-flex items-center gap-2 rounded-full border border-zinc-700/80 bg-zinc-900/60 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-zinc-400 hover:bg-zinc-900 active:scale-[0.98]"
          >
            Discover Example
            <ArrowDown className="h-4 w-4 text-zinc-400 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-white" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleDiscoverExample}
          className="mt-16 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-zinc-500 transition hover:text-zinc-200"
        >
          <span>Scroll to enter the skill graph</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </button>
      </section>

      {/* CHAPTER 02: Single Big Scroll-Revealed Live Discovery Palette (Example Case) */}
      <section
        id="live-canvas"
        ref={stageRef}
        className={`relative z-10 mt-10 transition-all duration-700 ease-out ${
          revealed
            ? "translate-y-0 opacity-100 scale-100"
            : "translate-y-12 opacity-0 scale-[0.97]"
        }`}
      >
        <div
          className={`overflow-hidden rounded-3xl border bg-[#0d1017]/90 text-white backdrop-blur-xl transition-all duration-500 ${
            highlightCanvas
              ? "border-blue-400 ring-4 ring-blue-500/25"
              : "border-zinc-800"
          }`}
        >
          {/* Palette Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/90 px-6 py-4 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="font-mono-tech text-xs text-zinc-300">
                example · nimbus retail ({employeeCount} synthetic profiles)
              </span>
            </div>

            {/* Interactive Mode Toggle */}
            <div className="inline-flex rounded-full border border-zinc-700 bg-zinc-900/90 p-1 font-mono-tech text-xs">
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
                    ? "bg-emerald-400 text-[#06070a] font-semibold"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                With Withinn Engine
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
                  <span className="rounded-md border border-zinc-700 bg-zinc-800/80 px-2 py-1 text-zinc-200">
                    Time-series forecasting
                  </span>
                  <span className="rounded-md border border-zinc-700 bg-zinc-800/80 px-2 py-1 text-zinc-200">
                    React
                  </span>
                  <span className="rounded-md border border-zinc-700 bg-zinc-800/80 px-2 py-1 text-zinc-200">
                    ETL · Airflow
                  </span>
                  <span className="rounded-md border border-zinc-700 bg-zinc-800/80 px-2 py-1 text-zinc-200">
                    Inventory planning
                  </span>
                </div>
              </div>

              {/* Center Connector Graphic */}
              <div className="hidden lg:flex lg:col-span-1 flex-col items-center justify-center">
                <svg
                  viewBox="0 0 60 180"
                  className="h-44 w-full"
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
                        Without Withinn · Traditional HR Title Search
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

      {/* CHAPTER 03: Clean Single Launch Action + Built at HackNova Footer */}
      <section
        ref={launchRef}
        className="relative z-10 mt-14 flex flex-col items-center text-center space-y-6"
      >
        <div className="inline-flex items-center gap-2 text-xs text-zinc-400">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          Zero surveillance · Protected attributes filtered · Human approves every assignment
        </div>

        <Link
          href="/studio"
          className="group inline-flex items-baseline gap-2.5 rounded-full bg-white px-9 py-4 text-[#111111] transition hover:bg-blue-500 hover:text-white"
        >
          <span className="font-serif-editorial text-lg font-normal italic text-zinc-500 transition group-hover:text-blue-100">
            Launch
          </span>
          <span className="font-serif-editorial text-2xl font-normal italic tracking-wide">
            Withinn Studio
          </span>
          <ArrowRight className="ml-0.5 h-4 w-4 self-center transition-transform group-hover:translate-x-0.5" />
        </Link>

        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-widest text-zinc-400 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Built at HackNova 2026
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
          className="group inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-white px-4 py-2.5 text-xs font-semibold text-[#111111] shadow-xl transition hover:-translate-y-0.5 hover:border-blue-500 hover:bg-blue-500 hover:text-white"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span>Jump to Main</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </div>
  );
}
