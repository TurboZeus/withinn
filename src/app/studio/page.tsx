"use client";

import { useEffect, useState } from "react";
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  UserX,
  ArrowRightLeft,
  GraduationCap,
  BriefcaseBusiness,
  ChevronDown,
  ChevronUp,
  ThumbsUp,
  Clock,
  FileText,
  Download,
} from "lucide-react";
import {
  CandidateMatch,
  HumanApprovalRecord,
  Project,
  ProjectStaffingAnalysis,
} from "@/lib/types";

const NIMBUS_PRESET =
  "Build a dashboard that forecasts weekly demand per store and product category. Needs a data pipeline from the POS system, a forecasting model, a web frontend, and someone who knows how retail stock planning works.";

const LOYALTY_PRESET =
  "Relaunch the loyalty programme with a new tier structure, an email campaign, a UX redesign, and a measurement plan.";

function csvCell(value: string | number | boolean): string {
  const str = String(value ?? "");
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export default function StaffingStudioPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectName, setProjectName] = useState("Demand forecasting dashboard");
  const [description, setDescription] = useState(NIMBUS_PRESET);
  const [analysis, setAnalysis] = useState<ProjectStaffingAnalysis | null>(null);
  const [approvals, setApprovals] = useState<HumanApprovalRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [expandedRole, setExpandedRole] = useState<string | null>(null);
  const [exported, setExported] = useState(false);

  async function runAnalysis(payload: {
    projectId?: string;
    description?: string;
    name?: string;
  }) {
    setLoading(true);
    try {
      const res = await fetch("/api/staffing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      setAnalysis(data.analysis);
      setApprovals(data.approvals ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((d) => {
        const list: Project[] = d.projects ?? [];
        setProjects(list);
        if (list.length > 0) {
          runAnalysis({ projectId: list[0].id });
        }
      });
  }, []);

  async function handleApprove(
    candidate: CandidateMatch,
    decision: "approved" | "deferred"
  ) {
    if (!analysis) return;
    const res = await fetch("/api/approvals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        projectId: analysis.project.id,
        roleName: candidate.roleName,
        employeeId: candidate.employeeId,
        employeeName: candidate.name,
        decision,
        approvedBy: "Project Lead",
      }),
    });
    const data = await res.json();
    setApprovals(data.approvals ?? []);
  }

  function getApprovalForRole(roleName: string) {
    return approvals.find((a) => a.roleName === roleName);
  }

  function handleExportShortlist() {
    if (!analysis) return;
    const headers = [
      "Project",
      "Role",
      "Employee ID",
      "Shortlisted Name",
      "Current Title",
      "Department",
      "Location",
      "Match Score",
      "Availability %",
      "Required Allocation %",
      "Status",
      "Hidden Talent",
      "Lead Approval",
      "Evidence Summary",
    ];

    const rows = analysis.rolePlans.map((plan) => {
      const c = plan.selectedCandidate;
      const approval = getApprovalForRole(plan.role.role);
      return [
        analysis.project.name,
        plan.role.role,
        c?.employeeId ?? "EXTERNAL",
        c?.name ?? "External Hire Required",
        c?.title ?? "-",
        c?.department ?? "-",
        c?.location ?? "-",
        c ? `${c.totalScore}/100` : "-",
        c ? `${c.availabilityPercent}%` : "-",
        `${plan.role.allocation_percent}%`,
        plan.status,
        c?.isHiddenTalent ? "Yes" : "No",
        approval?.decision ?? "pending",
        c ? c.explanation.join(" | ") : plan.gapAction?.headline ?? "",
      ].map(csvCell);
    });

    const csv = [headers.map(csvCell).join(","), ...rows.map((r) => r.join(","))].join(
      "\r\n"
    );
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const slug = analysis.project.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const link = document.createElement("a");
    link.href = url;
    link.download = `${slug || "project"}-shortlist.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setExported(true);
    window.setTimeout(() => setExported(false), 2200);
  }

  return (
    <div className="space-y-6 text-zinc-100">
      {/* Intake Hero */}
      <section className="rounded-2xl border border-zinc-800 bg-[#0d1017]/90 p-6 backdrop-blur-xl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900/80 px-3 py-1 font-mono-tech text-[11px] font-semibold text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              skills intelligence · staffing studio
            </div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-white">
              Project Staffing &amp; Hidden Talent Studio
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Describe a project in plain language. Withinn extracts required
              skills, surfaces hidden internal talent backed by project evidence,
              checks real availability, and recommends Train / Move / Hire.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                setProjectName("Demand forecasting dashboard");
                setDescription(NIMBUS_PRESET);
                const p001 = projects.find((p) => p.id === "p001");
                runAnalysis(
                  p001
                    ? { projectId: p001.id }
                    : { name: "Demand forecasting dashboard", description: NIMBUS_PRESET }
                );
              }}
              className="rounded-lg border border-blue-500/40 bg-blue-500/15 px-3 py-1.5 text-xs font-semibold text-blue-300 transition hover:bg-blue-500/25"
            >
              Example: Demand Forecasting (p001)
            </button>
            <button
              onClick={() => {
                setProjectName("Loyalty programme relaunch");
                setDescription(LOYALTY_PRESET);
                const p002 = projects.find((p) => p.id === "p002");
                runAnalysis(
                  p002
                    ? { projectId: p002.id }
                    : { name: "Loyalty programme relaunch", description: LOYALTY_PRESET }
                );
              }}
              className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-300 transition hover:border-zinc-500 hover:text-white"
            >
              Example: Loyalty Relaunch (p002)
            </button>
            {projects.length > 2 && (
              <select
                aria-label="Load saved project"
                defaultValue=""
                onChange={(e) => {
                  const selected = projects.find((p) => p.id === e.target.value);
                  if (!selected) return;
                  setProjectName(selected.name);
                  setDescription(selected.description);
                  runAnalysis({ projectId: selected.id });
                }}
                className="rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs font-semibold text-zinc-200 focus:border-blue-500 focus:outline-none"
              >
                <option value="" disabled>
                  More projects ({projects.length})...
                </option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.id}: {p.name}
                  </option>
                ))}
              </select>
            )}
            <button
              onClick={async () => {
                await fetch("/api/reset", { method: "POST" });
                setProjectName("Demand forecasting dashboard");
                setDescription(NIMBUS_PRESET);
                runAnalysis({ projectId: "p001" });
              }}
              className="rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 font-mono-tech text-[11px] font-medium text-zinc-400 transition hover:border-zinc-500 hover:text-white"
              title="Restore starter demo data and clear approvals"
            >
              Reset Demo
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-4">
          <div className="md:col-span-1">
            <label className="block font-mono-tech text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
              Project Name
            </label>
            <input
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-zinc-700 bg-zinc-900/90 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div className="md:col-span-3">
            <label className="block font-mono-tech text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
              Plain-Language Project Brief
            </label>
            <div className="mt-1 flex flex-col gap-2 sm:flex-row">
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-900/90 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
                placeholder="Describe what you need to build..."
              />
              <button
                onClick={() => runAnalysis({ name: projectName, description })}
                disabled={loading}
                className="shrink-0 rounded-xl bg-white px-5 py-2 text-sm font-semibold text-[#111111] transition hover:bg-blue-500 hover:text-white disabled:opacity-50"
              >
                {loading ? "Analyzing..." : "Extract & Match"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {analysis && (
        <>
          {/* Summary KPI Hairline Strip */}
          <section className="grid gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 sm:grid-cols-2 lg:grid-cols-5">
            <div className="bg-[#0d1017]/95 p-4">
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-400">
                Internal Fill Potential
              </p>
              <p className="mt-1 font-mono-tech text-2xl font-bold text-blue-400">
                {analysis.summary.internalFillRatePercent}%
              </p>
              <p className="mt-0.5 text-xs text-zinc-400">
                {analysis.summary.filledInternally} ready ·{" "}
                {analysis.summary.partialOrTrainable} move/train
              </p>
            </div>
            <div className="bg-[#0d1017]/95 p-4">
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-400">
                Hidden Talent Found
              </p>
              <p className="mt-1 font-mono-tech text-2xl font-bold text-violet-400">
                {analysis.summary.hiddenTalentsDiscovered}
              </p>
              <p className="mt-0.5 text-xs text-zinc-400">Outside job-title keywords</p>
            </div>
            <div className="bg-[#0d1017]/95 p-4">
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-400">
                Ready Internal Roles
              </p>
              <p className="mt-1 font-mono-tech text-2xl font-bold text-white">
                {analysis.summary.filledInternally} / {analysis.summary.totalRoles}
              </p>
              <p className="mt-0.5 text-xs text-zinc-400">Meets skill + capacity</p>
            </div>
            <div className="bg-[#0d1017]/95 p-4">
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-400">
                External Hires Needed
              </p>
              <p className="mt-1 font-mono-tech text-2xl font-bold text-amber-400">
                {analysis.summary.externalHiresNeeded}
              </p>
              <p className="mt-0.5 text-xs text-zinc-400">Down from 2 planned contractors</p>
            </div>
            <div className="bg-emerald-950/40 p-4">
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-emerald-300">
                Est. Contractor Savings
              </p>
              <p className="mt-1 font-mono-tech text-2xl font-bold text-emerald-400">
                ₹{(analysis.summary.estimatedSavingsInr / 100000).toFixed(2)}L
              </p>
              <p className="mt-0.5 text-xs text-emerald-300/80">vs. ₹3.5L/role benchmark</p>
            </div>
          </section>

          {/* Role-by-role cards + 1-click Export Shortlist */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-white">
                  Extracted Roles &amp; Explainable Recommendations
                </h2>
                <span className="font-mono-tech text-xs text-zinc-400">
                  human-in-the-loop: system recommends · lead approves
                </span>
              </div>

              <button
                type="button"
                onClick={handleExportShortlist}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  exported
                    ? "bg-emerald-500 text-[#06070a]"
                    : "border border-zinc-700 bg-white text-[#111111] hover:border-blue-500 hover:bg-blue-500 hover:text-white"
                }`}
              >
                <Download className="h-3.5 w-3.5" />
                {exported ? "Shortlist Exported ✓" : "Export Shortlist (CSV)"}
              </button>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {analysis.rolePlans.map((plan) => {
                const candidate = plan.selectedCandidate;
                const approval = getApprovalForRole(plan.role.role);
                const isExpanded = expandedRole === plan.role.role;

                return (
                  <div
                    key={plan.role.role}
                    className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#0d1017]/90 p-5 backdrop-blur-xl transition hover:border-zinc-600"
                  >
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-zinc-800 pb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-base font-bold text-white">
                              {plan.role.role}
                            </h3>
                            <span className="rounded border border-zinc-700 bg-zinc-900 px-2 py-0.5 font-mono-tech text-[11px] font-medium text-zinc-300">
                              {plan.role.level} · {plan.role.allocation_percent}% alloc
                            </span>
                          </div>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {plan.role.skills.map((s) => (
                              <span
                                key={s}
                                className="rounded-md border border-zinc-700 bg-zinc-900 px-2 py-0.5 font-mono-tech text-[11px] font-medium text-zinc-200"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>

                        {plan.status === "filled_internal" && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Staff Internally
                          </span>
                        )}
                        {plan.status === "partial_move" && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-300">
                            <ArrowRightLeft className="h-3.5 w-3.5" />
                            Move / Reallocate
                          </span>
                        )}
                        {plan.status === "upskill_candidate" && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/40 bg-sky-500/15 px-2.5 py-1 text-xs font-semibold text-sky-300">
                            <GraduationCap className="h-3.5 w-3.5" />
                            Train Adjacent
                          </span>
                        )}
                        {plan.status === "external_hire_needed" && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/40 bg-rose-500/15 px-2.5 py-1 text-xs font-semibold text-rose-300">
                            <BriefcaseBusiness className="h-3.5 w-3.5" />
                            External Hire
                          </span>
                        )}
                      </div>

                      {candidate ? (
                        <div className="mt-4 space-y-3">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-bold text-white">
                                  {candidate.name}
                                </span>
                                <span className="text-xs text-zinc-400">
                                  {candidate.title} · {candidate.location}
                                </span>
                                {candidate.isHiddenTalent && (
                                  <span className="inline-flex items-center gap-1 rounded-full border border-violet-500/40 bg-violet-500/20 px-2 py-0.5 font-mono-tech text-[10px] font-bold text-violet-200">
                                    <Sparkles className="h-3 w-3" />
                                    HIDDEN TALENT
                                  </span>
                                )}
                              </div>
                              {candidate.hiddenTalentReason && (
                                <p className="mt-1 text-xs text-violet-300">
                                  {candidate.hiddenTalentReason}
                                </p>
                              )}
                            </div>

                            <div className="text-right">
                              <div className="font-mono-tech text-lg font-bold text-blue-400">
                                {candidate.totalScore}/100
                              </div>
                              <div className="font-mono-tech text-[11px] text-zinc-400">
                                avail {candidate.availabilityPercent}% /{" "}
                                {candidate.requiredAllocationPercent}% req
                              </div>
                            </div>
                          </div>

                          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-3 text-xs space-y-1.5">
                            <div className="flex items-center gap-1.5 font-semibold text-zinc-200">
                              <FileText className="h-3.5 w-3.5 text-blue-400" />
                              Verifiable Evidence &amp; Reasoning
                            </div>
                            {candidate.explanation.map((line, i) => (
                              <p key={i} className="leading-relaxed text-zinc-400">
                                • {line}
                              </p>
                            ))}
                          </div>

                          {candidate.missingSkills.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5 text-xs">
                              <span className="font-semibold text-zinc-400">
                                Missing skills:
                              </span>
                              {candidate.missingSkills.map((ms) => (
                                <span
                                  key={ms}
                                  className="rounded-md border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 font-mono-tech text-[11px] font-medium text-amber-300"
                                >
                                  {ms}
                                </span>
                              ))}
                            </div>
                          )}

                          {plan.gapAction && (
                            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200 space-y-1.5">
                              <div className="flex items-center gap-1.5 font-semibold">
                                <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                                {plan.gapAction.headline}
                              </div>
                              <p className="text-amber-200/80">{plan.gapAction.details}</p>
                              <div className="flex flex-wrap gap-1.5 pt-1 font-mono-tech text-[11px] font-medium">
                                <span className="rounded border border-amber-500/30 bg-zinc-900/80 px-2 py-0.5">
                                  Move: ~1w
                                </span>
                                <span className="rounded border border-amber-500/30 bg-zinc-900/80 px-2 py-0.5">
                                  Train: ~
                                  {candidate.adjacentMatches[0]?.estimatedWeeksToLearn ?? 2}w
                                </span>
                                <span className="rounded border border-amber-500/30 bg-zinc-900/80 px-2 py-0.5">
                                  Hire external: ~6w
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-300">
                          {plan.gapAction?.details}
                        </div>
                      )}

                      {plan.unavailableMatches.length > 0 && (
                        <div className="mt-3 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-xs text-zinc-400">
                          <span className="inline-flex items-center gap-1 font-semibold text-zinc-200">
                            <UserX className="h-3.5 w-3.5 text-rose-400" />
                            Unavailable skill match skipped:
                          </span>{" "}
                          {plan.unavailableMatches
                            .map(
                              (u) =>
                                `${u.name} (${u.title}, ${u.availabilityPercent}% avail — score ${u.totalScore})`
                            )
                            .join(", ")}
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 pt-3">
                      {candidate ? (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleApprove(candidate, "approved")}
                            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                              approval?.decision === "approved" &&
                              approval.employeeId === candidate.employeeId
                                ? "bg-emerald-500 text-[#06070a]"
                                : "bg-white text-[#111111] hover:bg-blue-500 hover:text-white"
                            }`}
                          >
                            <ThumbsUp className="h-3.5 w-3.5" />
                            {approval?.decision === "approved" &&
                            approval.employeeId === candidate.employeeId
                              ? "Approved by Lead"
                              : "Approve Assignment"}
                          </button>
                          <button
                            onClick={() => handleApprove(candidate, "deferred")}
                            className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:border-zinc-500 hover:text-white"
                          >
                            <Clock className="h-3.5 w-3.5" />
                            Defer
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs font-medium text-rose-400">
                          Open External Requisition
                        </span>
                      )}

                      {plan.topCandidates.length > 1 && (
                        <button
                          onClick={() =>
                            setExpandedRole(isExpanded ? null : plan.role.role)
                          }
                          className="inline-flex items-center gap-1 font-mono-tech text-xs font-medium text-blue-400 hover:underline"
                        >
                          {isExpanded ? (
                            <>
                              Hide alternates <ChevronUp className="h-3.5 w-3.5" />
                            </>
                          ) : (
                            <>
                              +{plan.topCandidates.length - 1} alternate(s){" "}
                              <ChevronDown className="h-3.5 w-3.5" />
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    {isExpanded && (
                      <div className="mt-3 space-y-2 border-t border-zinc-800 pt-3">
                        {plan.topCandidates.slice(1).map((alt) => (
                          <div
                            key={alt.employeeId}
                            className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-xs"
                          >
                            <div>
                              <span className="font-semibold text-white">{alt.name}</span>{" "}
                              <span className="text-zinc-400">
                                ({alt.title} · {alt.availabilityPercent}% avail)
                              </span>
                            </div>
                            <span className="font-mono-tech font-bold text-zinc-200">
                              {alt.totalScore}/100
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
