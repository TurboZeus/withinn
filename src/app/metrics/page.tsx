"use client";

import { useEffect, useState } from "react";
import { ShieldCheck, Gauge, CheckCircle2, Info } from "lucide-react";
import { EvalMetricsReport } from "@/lib/types";

interface MetricsPayload {
  evalReport: EvalMetricsReport;
  guardrails: { id: string; title: string; description: string }[];
  transparency: { part: string; status: string; notes: string }[];
}

export default function MetricsAndGuardrailsPage() {
  const [data, setData] = useState<MetricsPayload | null>(null);

  useEffect(() => {
    fetch("/api/metrics")
      .then((r) => r.json())
      .then((d) => setData(d));
  }, []);

  if (!data) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-[#0d1017]/90 p-8 text-sm text-zinc-400 backdrop-blur-xl">
        Running live evaluation suite...
      </div>
    );
  }

  const { evalReport, guardrails, transparency } = data;

  return (
    <div className="space-y-6 text-zinc-100">
      <div>
        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-400">
          live benchmark &amp; responsible ai
        </span>
        <h1 className="text-2xl font-extrabold tracking-tight text-white">
          Measured Metrics, Guardrails &amp; System Transparency
        </h1>
        <p className="text-sm text-zinc-400">
          Computed live from{" "}
          <code className="rounded border border-zinc-700 bg-zinc-900 px-1 font-mono-tech text-xs text-zinc-200">
            data/eval/
          </code>{" "}
          without hardcoded numbers, alongside responsible-data guardrails and an honest Real vs. Mocked breakdown.
        </p>
      </div>

      {/* Measured Metrics Cards */}
      <section className="grid gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 sm:grid-cols-2 lg:grid-cols-5">
        <div className="bg-[#0d1017]/95 p-4">
          <div className="flex items-center gap-1.5 font-mono-tech text-[11px] uppercase text-zinc-400">
            <Gauge className="h-3.5 w-3.5 text-blue-400" />
            Extraction Precision
          </div>
          <div className="mt-1 font-mono-tech text-2xl font-bold text-blue-400">
            {evalReport.extractionPrecision}%
          </div>
          <div className="text-xs text-zinc-500">{evalReport.cvCount} labeled CVs</div>
        </div>
        <div className="bg-[#0d1017]/95 p-4">
          <div className="font-mono-tech text-[11px] uppercase text-zinc-400">
            Extraction Recall
          </div>
          <div className="mt-1 font-mono-tech text-2xl font-bold text-blue-400">
            {evalReport.extractionRecall}%
          </div>
          <div className="text-xs text-zinc-500">F1: {evalReport.extractionF1}%</div>
        </div>
        <div className="bg-[#0d1017]/95 p-4">
          <div className="font-mono-tech text-[11px] uppercase text-zinc-400">
            Top-3 Match Agreement
          </div>
          <div className="mt-1 font-mono-tech text-2xl font-bold text-emerald-400">
            {evalReport.top3MatchAgreement}%
          </div>
          <div className="text-xs text-zinc-500">
            {evalReport.benchmarkProjectCount} benchmark roles
          </div>
        </div>
        <div className="bg-[#0d1017]/95 p-4">
          <div className="font-mono-tech text-[11px] uppercase text-zinc-400">
            Internal Fill Rate
          </div>
          <div className="mt-1 font-mono-tech text-2xl font-bold text-white">
            {evalReport.internalFillRate}%
          </div>
          <div className="text-xs text-zinc-500">Ready + move/train roles</div>
        </div>
        <div className="bg-violet-950/30 p-4">
          <div className="font-mono-tech text-[11px] uppercase text-violet-300">
            Hidden Talent Rate
          </div>
          <div className="mt-1 font-mono-tech text-2xl font-bold text-violet-400">
            {evalReport.hiddenTalentRate}%
          </div>
          <div className="text-xs text-violet-300/80">Not implied by job title</div>
        </div>
      </section>

      {/* Guardrail Policies */}
      <section className="space-y-4 rounded-2xl border border-zinc-800 bg-[#0d1017]/90 p-6 backdrop-blur-xl">
        <h2 className="flex items-center gap-2 text-base font-bold text-white">
          <ShieldCheck className="h-5 w-5 text-emerald-400" />
          Responsible Use of People Data (Track 2 Constraints)
        </h2>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {guardrails.map((g) => (
            <div
              key={g.id}
              className="space-y-1 rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 text-xs"
            >
              <div className="flex items-center gap-1.5 font-bold text-white">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                {g.title}
              </div>
              <p className="leading-relaxed text-zinc-400">{g.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Real vs Mocked Table */}
      <section className="space-y-3 rounded-2xl border border-zinc-800 bg-[#0d1017]/90 p-6 backdrop-blur-xl">
        <h2 className="flex items-center gap-2 text-base font-bold text-white">
          <Info className="h-5 w-5 text-blue-400" />
          What Is Real vs. Mocked (Judge Transparency)
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-zinc-800 text-xs">
            <thead className="bg-zinc-900/80 text-left font-mono-tech font-semibold uppercase text-zinc-400">
              <tr>
                <th className="px-4 py-2.5">Component</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80">
              {transparency.map((row) => (
                <tr key={row.part}>
                  <td className="px-4 py-2.5 font-semibold text-white">{row.part}</td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`rounded-full border px-2 py-0.5 font-mono-tech font-semibold ${
                        row.status === "Real"
                          ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                          : "border-amber-500/40 bg-amber-500/15 text-amber-300"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-zinc-400">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Per-CV Breakdown */}
      <section className="space-y-3 rounded-2xl border border-zinc-800 bg-[#0d1017]/90 p-6 backdrop-blur-xl">
        <h2 className="text-base font-bold text-white">
          Per-CV Extraction Audit ({evalReport.cvCount} Synthetic CVs)
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-zinc-800 text-xs">
            <thead className="bg-zinc-900/80 text-left font-mono-tech font-semibold uppercase text-zinc-400">
              <tr>
                <th className="px-3 py-2">CV</th>
                <th className="px-3 py-2">Expected Skills</th>
                <th className="px-3 py-2">Extracted Skills</th>
                <th className="px-3 py-2">Precision</th>
                <th className="px-3 py-2">Recall</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80">
              {evalReport.perCvDetails.map((cv) => (
                <tr key={cv.id}>
                  <td className="px-3 py-2 font-mono-tech font-semibold text-zinc-200">
                    {cv.id}
                  </td>
                  <td className="px-3 py-2 text-zinc-400">{cv.expected.join(", ")}</td>
                  <td className="px-3 py-2 text-zinc-200">{cv.predicted.join(", ")}</td>
                  <td className="px-3 py-2 font-mono-tech font-semibold text-blue-400">
                    {cv.precision}%
                  </td>
                  <td className="px-3 py-2 font-mono-tech font-semibold text-emerald-400">
                    {cv.recall}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
