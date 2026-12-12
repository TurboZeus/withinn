"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Compass,
  Sparkles,
  Lock,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { EmployeeProfile, Project } from "@/lib/types";
import { scoreCandidateForRole } from "@/lib/engine/matcher";

export default function EmployeeExplorePage() {
  const [employees, setEmployees] = useState<EmployeeProfile[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedId, setSelectedId] = useState("e001");
  const [statusMsg, setStatusMsg] = useState("");

  async function refresh() {
    const [eRes, pRes] = await Promise.all([
      fetch("/api/employees").then((r) => r.json()),
      fetch("/api/projects").then((r) => r.json()),
    ]);
    const empList: EmployeeProfile[] = eRes.employees ?? [];
    setEmployees(empList);
    setProjects(pRes.projects ?? []);
    const active = empList.find((e) => e.id === selectedId) ?? empList[0];
    if (active) {
      setSelectedId(active.id);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  const currentEmployee = useMemo(
    () => employees.find((e) => e.id === selectedId),
    [employees, selectedId]
  );

  async function patchEmployee(payload: Record<string, unknown>, message: string) {
    await fetch("/api/employees", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ employeeId: selectedId, ...payload }),
    });
    setStatusMsg(message);
    await refresh();
  }

  const matchingOpportunities = useMemo(() => {
    if (!currentEmployee) return [];
    const results: {
      project: Project;
      roleName: string;
      allocationPercent: number;
      score: number;
      isHidden: boolean;
      matched: string[];
      adjacent: string[];
    }[] = [];

    for (const proj of projects) {
      for (const role of proj.roles) {
        const scored = scoreCandidateForRole(currentEmployee, role);
        if (scored.matchedSkills.length > 0 || scored.adjacentMatches.length > 0) {
          results.push({
            project: proj,
            roleName: role.role,
            allocationPercent: role.allocation_percent,
            score: scored.totalScore,
            isHidden: scored.isHiddenTalent,
            matched: scored.matchedSkills.map((m) => m.skill),
            adjacent: scored.adjacentMatches.map(
              (a) => `${a.requiredSkill} (via ${a.viaSkill}, ~${a.estimatedWeeksToLearn}w)`
            ),
          });
        }
      }
    }
    return results.sort((a, b) => b.score - a.score);
  }, [currentEmployee, projects]);

  return (
    <div className="space-y-6 text-zinc-100">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-400">
            employee explore · opt-in mobility
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            Explore Internal Projects &amp; Growth Roles
          </h1>
          <p className="text-sm text-zinc-400">
            Employee-only view: discover open projects matched to your real project proof, express interest, and dispute inaccurate inferred skills. (Record updates are managed by HR in Directory.)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono-tech text-[11px] uppercase text-zinc-400">
            Employee View:
          </span>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm font-medium text-white focus:border-blue-500 focus:outline-none"
          >
            {employees.map((e) => (
              <option key={e.id} value={e.id}>
                {e.name} — {e.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Employee-Only / Under Development Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200 backdrop-blur-xl">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
        <div>
          <span className="font-bold text-amber-100">
            Employee-Side Only (Under Development):
          </span>{" "}
          This Explore tab exists strictly on the employee portal—Project Leads and HR do{" "}
          <strong>not</strong> see or access this view in production. It is included here to preview the employee experience while the dedicated employee app is under development.
        </div>
      </div>

      {statusMsg && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-xs font-medium text-emerald-300">
          {statusMsg}
        </div>
      )}

      {currentEmployee && (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Primary (2 cols): Employee Explore — Open Projects Matching You */}
          <div className="space-y-4 lg:col-span-2">
            <div className="rounded-2xl border border-zinc-800 bg-[#0d1017]/90 p-5 backdrop-blur-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-500/40 bg-blue-500/15 text-blue-300">
                    <Compass className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white">
                      Open Roles Recommended for {currentEmployee.name}
                    </h2>
                    <p className="text-xs text-zinc-400">
                      {currentEmployee.title} · {currentEmployee.availability_percent}% current availability
                    </p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-300">
                  <Lock className="h-3.5 w-3.5 text-emerald-400" />
                  Zero surveillance · Opt-in only
                </div>
              </div>

              {matchingOpportunities.length === 0 ? (
                <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 text-center text-sm text-zinc-400">
                  No active open roles match your current skill profile yet.
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {matchingOpportunities.map((opp, i) => {
                    const interested =
                      currentEmployee.expressed_interest_project_ids?.includes(
                        opp.project.id
                      );
                    return (
                      <div
                        key={`${opp.project.id}-${opp.roleName}-${i}`}
                        className="flex flex-col justify-between space-y-3 rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 text-xs"
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-sm font-bold text-white">
                                {opp.roleName}
                              </div>
                              <div className="text-zinc-400">
                                {opp.project.name} · {opp.allocationPercent}% alloc
                              </div>
                            </div>
                            <span className="font-mono-tech text-sm font-bold text-blue-400">
                              {opp.score}/100
                            </span>
                          </div>

                          {opp.isHidden && (
                            <div className="inline-flex items-center gap-1 rounded border border-violet-500/40 bg-violet-500/20 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-violet-200">
                              <Sparkles className="h-3 w-3" /> Discovered from your past work
                            </div>
                          )}

                          <p className="leading-relaxed text-zinc-400">
                            {opp.project.description}
                          </p>

                          <div className="space-y-1 pt-1">
                            {opp.matched.length > 0 && (
                              <div className="text-emerald-300">
                                <span className="font-semibold">Matched:</span>{" "}
                                {opp.matched.join(", ")}
                              </div>
                            )}
                            {opp.adjacent.length > 0 && (
                              <div className="text-sky-300">
                                <span className="font-semibold">Adjacent growth:</span>{" "}
                                {opp.adjacent.join("; ")}
                              </div>
                            )}
                          </div>
                        </div>

                        <button
                          onClick={() =>
                            patchEmployee(
                              { expressInterestProjectId: opp.project.id },
                              interested
                                ? `Withdrew interest from ${opp.project.name}.`
                                : `Expressed interest in ${opp.project.name}!`
                            )
                          }
                          className={`w-full rounded-lg py-2 font-semibold transition ${
                            interested
                              ? "bg-emerald-500 text-[#06070a]"
                              : "border border-blue-500/40 bg-blue-500/15 text-blue-300 hover:bg-blue-500 hover:text-white"
                          }`}
                        >
                          {interested ? "Interest Expressed ✓" : "Express Interest"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right (1 col): Employee Visibility & Dispute Only */}
          <div className="h-fit space-y-3 rounded-2xl border border-zinc-800 bg-[#0d1017]/90 p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Your Inferred Skills
              </h3>
              <span className="font-mono-tech text-[10px] text-zinc-400">
                READ + DISPUTE
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              See exact evidence behind your matches. Dispute any skill that feels inaccurate to exclude it from staffing.
            </p>

            <div className="space-y-2">
              {currentEmployee.skills.map((s, idx) => (
                <div
                  key={`${s.skill}-${idx}`}
                  className={`rounded-xl border p-3 text-xs ${
                    s.disputedByEmployee
                      ? "border-rose-500/40 bg-rose-500/10 opacity-75"
                      : "border-zinc-800 bg-zinc-900/70"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-bold ${
                        s.disputedByEmployee
                          ? "line-through text-rose-300"
                          : "text-white"
                      }`}
                    >
                      {s.skill}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono-tech text-[10px] text-zinc-300">
                        {s.sourceType.replace("_", " ")}
                      </span>
                      <button
                        onClick={() =>
                          patchEmployee(
                            { toggleDisputeSkill: s.skill },
                            s.disputedByEmployee
                              ? `Restored ${s.skill} to your active profile.`
                              : `Disputed ${s.skill} — excluded from matching.`
                          )
                        }
                        className={`rounded px-1.5 py-0.5 text-[10px] font-semibold transition ${
                          s.disputedByEmployee
                            ? "bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                            : "bg-rose-500/20 text-rose-300 hover:bg-rose-500/30"
                        }`}
                      >
                        {s.disputedByEmployee ? "Restore" : "Dispute"}
                      </button>
                    </div>
                  </div>
                  <p className="mt-1 text-zinc-400">{s.excerpt}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 text-[11px] text-zinc-400">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              Project leads only see recommendations—never private messages or activity logs.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
