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
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
        Running live evaluation suite...
      </div>
    );
  }

  const { evalReport, guardrails, transparency } = data;

  return (
    <div className="space-y-6">
      <div>
        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500">
          live benchmark &amp; responsible ai
        </span>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#111111]">
          Measured Metrics, Guardrails &amp; System Transparency
        </h1>
        <p className="text-sm text-zinc-600">
          Computed live from <code className="rounded border border-[#e5e3dc] bg-white px-1 font-mono-tech text-xs">data/eval/</code> without hardcoded numbers, alongside responsible-data guardrails and an honest Real vs. Mocked breakdown.
        </p>
      </div>

      {/* Measured Metrics Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Gauge className="h-3.5 w-3.5 text-indigo-600" />
            Extraction Precision
          </div>
          <div className="mt-1 text-2xl font-bold text-indigo-600">
            {evalReport.extractionPrecision}%
          </div>
          <div className="text-xs text-slate-500">{evalReport.cvCount} labeled CVs</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium text-slate-500">Extraction Recall</div>
          <div className="mt-1 text-2xl font-bold text-indigo-600">
            {evalReport.extractionRecall}%
          </div>
          <div className="text-xs text-slate-500">F1: {evalReport.extractionF1}%</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium text-slate-500">Top-3 Match Agreement</div>
          <div className="mt-1 text-2xl font-bold text-emerald-600">
            {evalReport.top3MatchAgreement}%
          </div>
          <div className="text-xs text-slate-500">
            {evalReport.benchmarkProjectCount} benchmark roles
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium text-slate-500">Internal Fill Rate</div>
          <div className="mt-1 text-2xl font-bold text-slate-900">
            {evalReport.internalFillRate}%
          </div>
          <div className="text-xs text-slate-500">Ready + move/train roles</div>
        </div>
        <div className="rounded-xl border border-purple-200 bg-purple-50/60 p-4 shadow-sm">
          <div className="text-xs font-medium text-purple-800">Hidden Talent Rate</div>
          <div className="mt-1 text-2xl font-bold text-purple-700">
            {evalReport.hiddenTalentRate}%
          </div>
          <div className="text-xs text-purple-700">Not implied by job title</div>
        </div>
      </section>

      {/* Guardrail Policies */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-emerald-600" />
          Responsible Use of People Data (Track 2 Constraints)
        </h2>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {guardrails.map((g) => (
            <div
              key={g.id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs space-y-1"
            >
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                {g.title}
              </div>
              <p className="text-slate-600 leading-relaxed">{g.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Real vs Mocked Table */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Info className="h-5 w-5 text-indigo-600" />
          What Is Real vs. Mocked (Judge Transparency)
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-xs">
            <thead className="bg-slate-50 text-left font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2.5">Component</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transparency.map((row) => (
                <tr key={row.part}>
                  <td className="px-4 py-2.5 font-semibold text-slate-900">{row.part}</td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`rounded-full px-2 py-0.5 font-semibold ${
                        row.status === "Real"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-slate-600">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Per-CV Breakdown */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
        <h2 className="text-base font-bold text-slate-900">
          Per-CV Extraction Audit ({evalReport.cvCount} Synthetic CVs)
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-xs">
            <thead className="bg-slate-50 text-left font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-3 py-2">CV</th>
                <th className="px-3 py-2">Expected Skills</th>
                <th className="px-3 py-2">Extracted Skills</th>
                <th className="px-3 py-2">Precision</th>
                <th className="px-3 py-2">Recall</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {evalReport.perCvDetails.map((cv) => (
                <tr key={cv.id}>
                  <td className="px-3 py-2 font-mono font-semibold text-slate-800">
                    {cv.id}
                  </td>
                  <td className="px-3 py-2 text-slate-600">{cv.expected.join(", ")}</td>
                  <td className="px-3 py-2 text-slate-900">{cv.predicted.join(", ")}</td>
                  <td className="px-3 py-2 font-semibold text-indigo-700">
                    {cv.precision}%
                  </td>
                  <td className="px-3 py-2 font-semibold text-emerald-700">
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
