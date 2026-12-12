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

export default function StaffingStudioPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectName, setProjectName] = useState("Demand forecasting dashboard");
  const [description, setDescription] = useState(NIMBUS_PRESET);
  const [analysis, setAnalysis] = useState<ProjectStaffingAnalysis | null>(null);
  const [approvals, setApprovals] = useState<HumanApprovalRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [expandedRole, setExpandedRole] = useState<string | null>(null);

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
        approvedBy: "Project Lead (Nimbus Retail)",
      }),
    });
    const data = await res.json();
    setApprovals(data.approvals ?? []);
  }

  function getApprovalForRole(roleName: string) {
    return approvals.find((a) => a.roleName === roleName);
  }

  return (
    <div className="space-y-6">
      {/* Intake Hero */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
              <Sparkles className="h-3.5 w-3.5" />
              Live Demo Scenario · Nimbus Retail (60-person company)
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
              Project Staffing &amp; Hidden Talent Studio
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Describe a project in plain language. TalentLens extracts required
              skills, uncovers hidden internal talent backed by project evidence,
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
                  p001 ? { projectId: p001.id } : { name: "Demand forecasting dashboard", description: NIMBUS_PRESET }
                );
              }}
              className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
            >
              1-Click: Nimbus Forecasting (p001)
            </button>
            <button
              onClick={() => {
                setProjectName("Loyalty programme relaunch");
                setDescription(LOYALTY_PRESET);
                const p002 = projects.find((p) => p.id === "p002");
                runAnalysis(
                  p002 ? { projectId: p002.id } : { name: "Loyalty programme relaunch", description: LOYALTY_PRESET }
                );
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Load: Loyalty Relaunch (p002)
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
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700"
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
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              title="Restore starter demo data and clear approvals"
            >
              Reset Demo
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-4">
          <div className="md:col-span-1">
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Project Name
            </label>
            <input
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div className="md:col-span-3">
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Plain-Language Project Brief
            </label>
            <div className="mt-1 flex flex-col gap-2 sm:flex-row">
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                placeholder="Describe what you need to build..."
              />
              <button
                onClick={() => runAnalysis({ name: projectName, description })}
                disabled={loading}
                className="shrink-0 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
              >
                {loading ? "Analyzing..." : "Extract & Match"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {analysis && (
        <>
          {/* Summary KPI Strip */}
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Internal Fill Potential</p>
              <p className="mt-1 text-2xl font-bold text-indigo-600">
                {analysis.summary.internalFillRatePercent}%
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                {analysis.summary.filledInternally} ready now ·{" "}
                {analysis.summary.partialOrTrainable} move/train
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Hidden Talent Found</p>
              <p className="mt-1 text-2xl font-bold text-emerald-600">
                {analysis.summary.hiddenTalentsDiscovered}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Outside job-title keywords
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Ready Internal Roles</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {analysis.summary.filledInternally} / {analysis.summary.totalRoles}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">Meets skill + capacity</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-medium text-slate-500">External Hires Needed</p>
              <p className="mt-1 text-2xl font-bold text-amber-600">
                {analysis.summary.externalHiresNeeded}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Down from 2 planned contractors
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 shadow-sm">
              <p className="text-xs font-medium text-emerald-800">Est. Contractor Savings</p>
              <p className="mt-1 text-2xl font-bold text-emerald-700">
                ₹{(analysis.summary.estimatedSavingsInr / 100000).toFixed(2)}L
              </p>
              <p className="mt-0.5 text-xs text-emerald-700">
                vs. ₹3.5L/role external benchmark
              </p>
            </div>
          </section>

          {/* Role-by-role cards */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                Extracted Roles &amp; Explainable Recommendations
              </h2>
              <span className="text-xs text-slate-500">
                Human-in-the-loop: system recommends, lead approves every assignment
              </span>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {analysis.rolePlans.map((plan) => {
                const candidate = plan.selectedCandidate;
                const approval = getApprovalForRole(plan.role.role);
                const isExpanded = expandedRole === plan.role.role;

                return (
                  <div
                    key={plan.role.role}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div>
                      {/* Role Header */}
                      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-base font-bold text-slate-900">
                              {plan.role.role}
                            </h3>
                            <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                              {plan.role.level} · {plan.role.allocation_percent}% alloc
                            </span>
                          </div>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {plan.role.skills.map((s) => (
                              <span
                                key={s}
                                className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>

                        {plan.status === "filled_internal" && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Staff Internally
                          </span>
                        )}
                        {plan.status === "partial_move" && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
                            <ArrowRightLeft className="h-3.5 w-3.5" />
                            Move / Reallocate
                          </span>
                        )}
                        {plan.status === "upskill_candidate" && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-1 text-xs font-semibold text-sky-800">
                            <GraduationCap className="h-3.5 w-3.5" />
                            Train Adjacent
                          </span>
                        )}
                        {plan.status === "external_hire_needed" && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-1 text-xs font-semibold text-rose-800">
                            <BriefcaseBusiness className="h-3.5 w-3.5" />
                            External Hire
                          </span>
                        )}
                      </div>

                      {/* Selected Candidate */}
                      {candidate ? (
                        <div className="mt-4 space-y-3">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-bold text-slate-900">
                                  {candidate.name}
                                </span>
                                <span className="text-xs text-slate-500">
                                  ({candidate.title} · {candidate.location})
                                </span>
                                {candidate.isHiddenTalent && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-2 py-0.5 text-[11px] font-bold text-purple-800 border border-purple-200">
                                    <Sparkles className="h-3 w-3" />
                                    Hidden Talent
                                  </span>
                                )}
                              </div>
                              {candidate.hiddenTalentReason && (
                                <p className="mt-1 text-xs text-purple-700">
                                  {candidate.hiddenTalentReason}
                                </p>
                              )}
                            </div>

                            <div className="text-right">
                              <div className="text-lg font-bold text-indigo-600">
                                {candidate.totalScore}/100
                              </div>
                              <div className="text-[11px] text-slate-500">
                                Avail: {candidate.availabilityPercent}% /{" "}
                                {candidate.requiredAllocationPercent}% req
                              </div>
                            </div>
                          </div>

                          {/* Evidence Excerpts */}
                          <div className="rounded-xl bg-slate-50 p-3 text-xs space-y-1.5 border border-slate-100">
                            <div className="font-semibold text-slate-700 flex items-center gap-1.5">
                              <FileText className="h-3.5 w-3.5 text-indigo-600" />
                              Verifiable Evidence &amp; Reasoning:
                            </div>
                            {candidate.explanation.map((line, i) => (
                              <p key={i} className="text-slate-600 leading-relaxed">
                                • {line}
                              </p>
                            ))}
                          </div>

                          {/* Missing Skills */}
                          {candidate.missingSkills.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5 text-xs">
                              <span className="font-semibold text-slate-600">
                                Missing skills:
                              </span>
                              {candidate.missingSkills.map((ms) => (
                                <span
                                  key={ms}
                                  className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 font-medium text-amber-800"
                                >
                                  {ms}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Gap / Train / Move Action */}
                          {plan.gapAction && (
                            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 space-y-1.5">
                              <div className="font-semibold flex items-center gap-1.5">
                                <AlertTriangle className="h-3.5 w-3.5" />
                                {plan.gapAction.headline}
                              </div>
                              <p className="text-amber-800">{plan.gapAction.details}</p>
                              <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-medium">
                                <span className="rounded bg-white/80 px-2 py-0.5 border border-amber-200">
                                  Move: ~1w
                                </span>
                                <span className="rounded bg-white/80 px-2 py-0.5 border border-amber-200">
                                  Train: ~
                                  {candidate.adjacentMatches[0]?.estimatedWeeksToLearn ?? 2}w
                                </span>
                                <span className="rounded bg-white/80 px-2 py-0.5 border border-amber-200">
                                  Hire external: ~6w
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
                          {plan.gapAction?.details}
                        </div>
                      )}

                      {/* Flagged 0% availability matches */}
                      {plan.unavailableMatches.length > 0 && (
                        <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
                          <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                            <UserX className="h-3.5 w-3.5 text-rose-500" />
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

                    {/* Footer: Human approval + Alternates toggle */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                      {candidate ? (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleApprove(candidate, "approved")}
                            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                              approval?.decision === "approved" &&
                              approval.employeeId === candidate.employeeId
                                ? "bg-emerald-600 text-white"
                                : "bg-slate-900 text-white hover:bg-slate-800"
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
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                          >
                            <Clock className="h-3.5 w-3.5" />
                            Defer
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs font-medium text-rose-700">
                          Open External Requisition
                        </span>
                      )}

                      {plan.topCandidates.length > 1 && (
                        <button
                          onClick={() =>
                            setExpandedRole(isExpanded ? null : plan.role.role)
                          }
                          className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800"
                        >
                          {isExpanded ? (
                            <>
                              Hide alternates <ChevronUp className="h-3.5 w-3.5" />
                            </>
                          ) : (
                            <>
                              View {plan.topCandidates.length - 1} alternate(s){" "}
                              <ChevronDown className="h-3.5 w-3.5" />
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    {isExpanded && (
                      <div className="mt-3 space-y-2 border-t border-slate-100 pt-3">
                        {plan.topCandidates.slice(1).map((alt) => (
                          <div
                            key={alt.employeeId}
                            className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs"
                          >
                            <div>
                              <span className="font-semibold text-slate-800">
                                {alt.name}
                              </span>{" "}
                              <span className="text-slate-500">
                                ({alt.title} · {alt.availabilityPercent}% avail)
                              </span>
                            </div>
                            <span className="font-bold text-slate-700">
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
