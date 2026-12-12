"use client";

import { useEffect, useMemo, useState } from "react";
import { UserCheck, Plus, Sparkles, HeartHandshake, Lock } from "lucide-react";
import { EmployeeProfile, Project } from "@/lib/types";
import { scoreCandidateForRole } from "@/lib/engine/matcher";

export default function MyPassportPage() {
  const [employees, setEmployees] = useState<EmployeeProfile[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedId, setSelectedId] = useState("e001");
  const [availabilityDraft, setAvailabilityDraft] = useState(40);
  const [newEvidence, setNewEvidence] = useState("");
  const [newSelfSkill, setNewSelfSkill] = useState("");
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
      setAvailabilityDraft(active.availability_percent);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  const currentEmployee = useMemo(
    () => employees.find((e) => e.id === selectedId),
    [employees, selectedId]
  );

  useEffect(() => {
    if (currentEmployee) {
      setAvailabilityDraft(currentEmployee.availability_percent);
    }
  }, [currentEmployee]);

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
      score: number;
      isHidden: boolean;
      matched: string[];
    }[] = [];

    for (const proj of projects) {
      for (const role of proj.roles) {
        const scored = scoreCandidateForRole(currentEmployee, role);
        if (scored.matchedSkills.length > 0 || scored.adjacentMatches.length > 0) {
          results.push({
            project: proj,
            roleName: role.role,
            score: scored.totalScore,
            isHidden: scored.isHiddenTalent,
            matched: scored.matchedSkills.map((m) => m.skill),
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
            employee agency · zero surveillance
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            My Skill Passport &amp; Opportunity Radar
          </h1>
          <p className="text-sm text-zinc-400">
            See what evidence gave you credit, dispute inaccurate inferences, update availability, add work proof, and opt into matching internal projects.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-zinc-400">Preview as:</span>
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

      {statusMsg && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-xs font-medium text-emerald-300">
          {statusMsg}
        </div>
      )}

      {currentEmployee && (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left: Profile & Controls */}
          <div className="space-y-4 lg:col-span-2">
            <div className="space-y-4 rounded-2xl border border-zinc-800 bg-[#0d1017]/90 p-5 backdrop-blur-xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-500/40 bg-blue-500/15 text-blue-300">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">
                      {currentEmployee.name}
                    </h2>
                    <p className="text-xs text-zinc-400">
                      {currentEmployee.title} · {currentEmployee.department} ·{" "}
                      {currentEmployee.years_at_company} yrs
                    </p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-300">
                  <Lock className="h-3.5 w-3.5 text-emerald-400" />
                  Zero surveillance · You control updates
                </div>
              </div>

              {/* Availability Slider */}
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-zinc-300">
                  <span>Current Availability for New Projects</span>
                  <span className="font-mono-tech text-blue-400">{availabilityDraft}%</span>
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={10}
                    value={availabilityDraft}
                    onChange={(e) => setAvailabilityDraft(Number(e.target.value))}
                    className="w-full accent-blue-500"
                  />
                  <button
                    onClick={() =>
                      patchEmployee(
                        { availability_percent: availabilityDraft },
                        `Updated availability to ${availabilityDraft}%.`
                      )
                    }
                    className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#111111] transition hover:bg-blue-500 hover:text-white"
                  >
                    Save
                  </button>
                </div>
              </div>

              {/* Evidence List */}
              <div className="space-y-2">
                <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Your Verified &amp; Self-Reported Skills
                </h3>
                <div className="grid gap-2 sm:grid-cols-2">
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
                          <span className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono-tech text-[10px] font-semibold text-zinc-300">
                            {s.sourceType.replace("_", " ")}
                          </span>
                          <button
                            onClick={() =>
                              patchEmployee(
                                { toggleDisputeSkill: s.skill },
                                s.disputedByEmployee
                                  ? `Restored ${s.skill} to your active profile.`
                                  : `Flagged ${s.skill} as inaccurate — excluded from matching.`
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
              </div>

              {/* Add Project Evidence / Self Skill */}
              <div className="grid gap-3 border-t border-zinc-800 pt-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-300">
                    Add Recent Project Proof (auto-extracts skills)
                  </label>
                  <div className="flex gap-2">
                    <input
                      value={newEvidence}
                      onChange={(e) => setNewEvidence(e.target.value)}
                      placeholder="e.g. Built KPI dashboard in React..."
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
                    />
                    <button
                      onClick={() => {
                        if (!newEvidence.trim()) return;
                        const text = newEvidence;
                        setNewEvidence("");
                        patchEmployee(
                          { addProjectEvidence: text },
                          "Added project evidence and extracted skills."
                        );
                      }}
                      className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-300">
                    Add Self-Reported Skill
                  </label>
                  <div className="flex gap-2">
                    <input
                      value={newSelfSkill}
                      onChange={(e) => setNewSelfSkill(e.target.value)}
                      placeholder="e.g. Figma, Python..."
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
                    />
                    <button
                      onClick={() => {
                        if (!newSelfSkill.trim()) return;
                        const skill = newSelfSkill;
                        setNewSelfSkill("");
                        patchEmployee(
                          { addSelfSkill: skill },
                          `Added self-reported skill: ${skill}.`
                        );
                      }}
                      className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-zinc-700"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Open Projects Matching Me */}
          <div className="h-fit space-y-3 rounded-2xl border border-zinc-800 bg-[#0d1017]/90 p-5 backdrop-blur-xl">
            <h3 className="flex items-center gap-2 text-base font-bold text-white">
              <HeartHandshake className="h-4 w-4 text-blue-400" />
              Projects Fitting Your Skills
            </h3>
            <p className="text-xs text-zinc-400">
              Open internal roles where your verified project experience applies.
            </p>
            <div className="space-y-3">
              {matchingOpportunities.map((opp, i) => {
                const interested =
                  currentEmployee.expressed_interest_project_ids?.includes(
                    opp.project.id
                  );
                return (
                  <div
                    key={`${opp.project.id}-${opp.roleName}-${i}`}
                    className="space-y-2 rounded-xl border border-zinc-800 bg-zinc-900/70 p-3 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-bold text-white">{opp.roleName}</div>
                        <div className="text-zinc-400">{opp.project.name}</div>
                      </div>
                      <span className="font-mono-tech font-bold text-blue-400">
                        {opp.score}/100
                      </span>
                    </div>
                    {opp.isHidden && (
                      <div className="inline-flex items-center gap-1 rounded border border-violet-500/40 bg-violet-500/20 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-violet-200">
                        <Sparkles className="h-3 w-3" /> Discovered from project history
                      </div>
                    )}
                    <div className="text-zinc-400">
                      Matched: {opp.matched.join(", ") || "Adjacent fit"}
                    </div>
                    <button
                      onClick={() =>
                        patchEmployee(
                          { expressInterestProjectId: opp.project.id },
                          interested
                            ? "Withdrew project interest."
                            : `Expressed interest in ${opp.project.name}!`
                        )
                      }
                      className={`w-full rounded-lg py-1.5 font-semibold transition ${
                        interested
                          ? "bg-emerald-500 text-[#06070a]"
                          : "border border-blue-500/40 bg-blue-500/15 text-blue-300 hover:bg-blue-500/25"
                      }`}
                    >
                      {interested ? "Interest Expressed ✓" : "Express Interest"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
