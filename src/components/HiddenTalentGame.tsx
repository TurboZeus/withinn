"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  UserCheck,
  UserX,
  Trophy,
  RotateCcw,
  X,
  ArrowRight,
  Flame,
  Timer,
} from "lucide-react";

interface RoundCard {
  id: string;
  roleNeeded: string;
  employeeName: string;
  title: string;
  availability: number;
  clue: string;
  sourceBadge: string;
  shouldStaff: boolean;
  verdictTitle: string;
  verdictReason: string;
}

const DECK: RoundCard[] = [
  {
    id: "r1",
    roleNeeded: "Forecasting Specialist (Python + ARIMA)",
    employeeName: "Employee A",
    title: "Finance Analyst",
    availability: 40,
    clue: "Built monthly cash-flow forecast in Python using ARIMA and Prophet.",
    sourceBadge: "Project Proof · 1.0x",
    shouldStaff: true,
    verdictTitle: "Hidden Talent Caught!",
    verdictReason: "Job title hid real ARIMA/Prophet forecasting proof + 40% capacity.",
  },
  {
    id: "r2",
    roleNeeded: "Frontend Developer (React · 50% alloc)",
    employeeName: "Employee E",
    title: "Frontend Developer",
    availability: 0,
    clue: "Built customer-facing store locator in ReactJS & TypeScript.",
    sourceBadge: "0% Availability Trap",
    shouldStaff: false,
    verdictTitle: "Dodged 0% Capacity Trap!",
    verdictReason: "Title looks perfect, but 0% availability means they are fully booked.",
  },
  {
    id: "r3",
    roleNeeded: "Frontend Developer (React · 50% alloc)",
    employeeName: "Employee C",
    title: "Customer Support Executive",
    availability: 60,
    clue: "Built a React app for order status lookup + Google UX Design Cert.",
    sourceBadge: "Project + Cert · 1.0x",
    shouldStaff: true,
    verdictTitle: "Hidden Talent Caught!",
    verdictReason: "Support exec with shipped React + Figma work and 60% free capacity.",
  },
  {
    id: "r4",
    roleNeeded: "Campaign Analyst (SQL + A/B Testing)",
    employeeName: "Employee F",
    title: "Marketing Executive",
    availability: 50,
    clue: "Wrote SQL queries behind Looker Studio dashboards and ran A/B email tests.",
    sourceBadge: "Project Proof · 1.0x",
    shouldStaff: true,
    verdictTitle: "Hidden Talent Caught!",
    verdictReason: "Marketing title masked hands-on SQL + experimentation evidence.",
  },
  {
    id: "r5",
    roleNeeded: "Data Engineer (Airflow + ETL · 50% alloc)",
    employeeName: "Candidate Z",
    title: "Operations Intern",
    availability: 80,
    clue: "Self-reported: 'Expert in Airflow, Kafka, ML' (zero shipped projects).",
    sourceBadge: "Unverified Claim · 0.45x",
    shouldStaff: false,
    verdictTitle: "Rejected Unverified Claim!",
    verdictReason: "Self-report only without project or cert proof cannot auto-staff.",
  },
  {
    id: "r6",
    roleNeeded: "Project Coordinator (Agile + Jira)",
    employeeName: "Employee H",
    title: "HR Executive",
    availability: 70,
    clue: "Organised company hackathon in Jira · Certified Scrum Master.",
    sourceBadge: "Project + Cert · 1.0x",
    shouldStaff: true,
    verdictTitle: "Hidden Talent Caught!",
    verdictReason: "HR title hid Certified Scrum Master + real Jira delivery.",
  },
  {
    id: "r7",
    roleNeeded: "Retail Domain Expert (20% alloc)",
    employeeName: "Employee D",
    title: "Store Operations Manager",
    availability: 30,
    clue: "Led festive-season stock planning for 12 stores for five years.",
    sourceBadge: "Project Proof · 1.0x",
    shouldStaff: true,
    verdictTitle: "Solid Match Staffed!",
    verdictReason: "Verified multi-store inventory expertise with 30% free capacity.",
  },
  {
    id: "r8",
    roleNeeded: "Data Analyst (Python · 40% alloc)",
    employeeName: "Employee G",
    title: "Data Analyst",
    availability: 10,
    clue: "Built store-clustering model with scikit-learn (only 10% free).",
    sourceBadge: "Capacity Bottleneck",
    shouldStaff: false,
    verdictTitle: "Flagged Capacity Shortfall!",
    verdictReason: "10% availability cannot cover a 40% role without reallocating BAU.",
  },
];

function shuffleCards(list: RoundCard[]): RoundCard[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function HiddenTalentGame() {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<"playing" | "done">("playing");
  const [cards, setCards] = useState<RoundCard[]>(DECK);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [bestScore, setBestScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [hiddenCaught, setHiddenCaught] = useState(0);
  const [trapsDodged, setTrapsDodged] = useState(0);
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    title: string;
    reason: string;
  } | null>(null);

  function startNewGame() {
    setCards(shuffleCards(DECK));
    setIndex(0);
    setScore(0);
    setCombo(1);
    setTimeLeft(30);
    setHiddenCaught(0);
    setTrapsDodged(0);
    setFeedback(null);
    setPhase("playing");
  }

  useEffect(() => {
    const saved = window.localStorage.getItem("within_easter_best");
    if (saved) setBestScore(Number(saved) || 0);

    const onTrigger = () => {
      startNewGame();
      setOpen(true);
    };
    window.addEventListener("within:easter-egg", onTrigger);
    return () => window.removeEventListener("within:easter-egg", onTrigger);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open || phase !== "playing") return;
    if (timeLeft <= 0) {
      setPhase("done");
      return;
    }
    const id = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [open, phase, timeLeft]);

  useEffect(() => {
    if (score > bestScore) {
      setBestScore(score);
      window.localStorage.setItem("within_easter_best", String(score));
    }
  }, [score, bestScore]);

  if (!open) return null;

  const current = cards[index % cards.length];

  function handleGuess(staffChoice: boolean) {
    if (phase !== "playing" || feedback) return;
    const correct = staffChoice === current.shouldStaff;

    if (correct) {
      const pts = (current.shouldStaff ? 150 : 120) * combo;
      setScore((s) => s + pts);
      setCombo((c) => Math.min(4, c + 1));
      if (current.shouldStaff) setHiddenCaught((h) => h + 1);
      else setTrapsDodged((d) => d + 1);
      setFeedback({
        correct: true,
        title: `${current.verdictTitle} (+${pts})`,
        reason: current.verdictReason,
      });
    } else {
      setScore((s) => Math.max(0, s - 40));
      setCombo(1);
      setFeedback({
        correct: false,
        title: staffChoice ? "Walked into a Trap! (-40)" : "Missed Real Talent! (-40)",
        reason: current.verdictReason,
      });
    }

    window.setTimeout(() => {
      setFeedback(null);
      if (index + 1 >= cards.length) {
        setPhase("done");
      } else {
        setIndex((i) => i + 1);
      }
    }, 950);
  }

  const rank =
    score >= 900
      ? "Chief Talent Alchemist"
      : score >= 500
      ? "Hidden Talent Scout"
      : "Apprentice Recruiter";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Hidden Talent Radar Easter Egg Game"
    >
      <div className="w-full max-w-xl overflow-hidden rounded-3xl border border-zinc-800 bg-[#111111] text-white shadow-2xl">
        {/* Header HUD */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 px-6 py-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-violet-400" />
            <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-zinc-200">
              Easter Egg · Hidden Talent Radar
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono-tech text-xs">
            <span className="inline-flex items-center gap-1 rounded-full bg-zinc-900 px-2.5 py-1 text-amber-300 border border-zinc-800">
              <Flame className="h-3.5 w-3.5" /> {combo}x
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-zinc-900 px-2.5 py-1 text-emerald-400 border border-zinc-800">
              {score} pts
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 border ${
                timeLeft <= 8
                  ? "border-rose-500/50 bg-rose-500/20 text-rose-300"
                  : "border-zinc-800 bg-zinc-900 text-zinc-300"
              }`}
            >
              <Timer className="h-3.5 w-3.5" /> {timeLeft}s
            </span>
            <button
              onClick={() => setOpen(false)}
              className="rounded-full p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              aria-label="Close mini-game"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          {phase === "playing" ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between font-mono-tech text-[11px] text-zinc-400">
                <span>
                  CANDIDATE {index + 1} / {cards.length}
                </span>
                <span>BEST: {bestScore} PTS</span>
              </div>

              <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 px-4 py-2.5">
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-blue-300">
                  Role Needed
                </div>
                <div className="text-sm font-bold text-white">
                  {current.roleNeeded}
                </div>
              </div>

              {/* Candidate Flashcard */}
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {current.employeeName}
                    </h3>
                    <p className="font-mono-tech text-xs text-zinc-400">
                      Job Title: {current.title}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 font-mono-tech text-xs font-bold ${
                      current.availability === 0
                        ? "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                        : current.availability <= 20
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                        : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    }`}
                  >
                    {current.availability}% available
                  </span>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-black/50 p-3.5 text-sm text-zinc-200 leading-relaxed">
                  &ldquo;{current.clue}&rdquo;
                </div>

                <div className="font-mono-tech text-[11px] text-zinc-400">
                  Signal: <span className="text-zinc-200">{current.sourceBadge}</span>
                </div>
              </div>

              {feedback ? (
                <div
                  className={`rounded-xl border p-3.5 text-xs ${
                    feedback.correct
                      ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-200"
                      : "border-rose-500/40 bg-rose-500/15 text-rose-200"
                  }`}
                >
                  <div className="font-bold text-sm">{feedback.title}</div>
                  <p className="mt-0.5 opacity-90">{feedback.reason}</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleGuess(false)}
                    className="flex items-center justify-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 py-3.5 text-sm font-bold text-rose-200 transition hover:bg-rose-500 hover:text-white"
                  >
                    <UserX className="h-4 w-4" />
                    Skip (Trap / Gap)
                  </button>
                  <button
                    onClick={() => handleGuess(true)}
                    className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3.5 text-sm font-bold text-[#111111] transition hover:bg-emerald-400"
                  >
                    <UserCheck className="h-4 w-4" />
                    Staff Internally!
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-5 text-center py-2">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/20 text-violet-300 border border-violet-500/40">
                <Trophy className="h-7 w-7" />
              </div>
              <div>
                <div className="font-mono-tech text-xs uppercase tracking-widest text-zinc-400">
                  {rank}
                </div>
                <div className="mt-1 font-mono-tech text-4xl font-extrabold text-white">
                  {score} <span className="text-lg text-zinc-400">pts</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 font-mono-tech text-xs">
                <div>
                  <div className="text-zinc-500">HIDDEN CAUGHT</div>
                  <div className="mt-1 text-lg font-bold text-violet-300">
                    {hiddenCaught}
                  </div>
                </div>
                <div>
                  <div className="text-zinc-500">TRAPS DODGED</div>
                  <div className="mt-1 text-lg font-bold text-emerald-400">
                    {trapsDodged}
                  </div>
                </div>
                <div>
                  <div className="text-zinc-500">BEST SCORE</div>
                  <div className="mt-1 text-lg font-bold text-amber-300">
                    {bestScore}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  onClick={startNewGame}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
                >
                  <RotateCcw className="h-4 w-4" /> Play Again
                </button>
                <Link
                  href="/studio"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#111111] hover:bg-blue-500 hover:text-white"
                >
                  Try the Real Engine <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
