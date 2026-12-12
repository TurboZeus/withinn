"use client";

import { useEffect, useState } from "react";
import { ArrowRightLeft, GraduationCap, BriefcaseBusiness, CheckCircle2, IndianRupee } from "lucide-react";
import { CompanySkillGapRow } from "@/lib/engine/advisor";

export default function SkillGapsPage() {
  const [gaps, setGaps] = useState<CompanySkillGapRow[]>([]);
  const [rolesAvoided, setRolesAvoided] = useState(2);
  const [contractorCost, setContractorCost] = useState(350000);
  const [upskillCost, setUpskillCost] = useState(20000);

  useEffect(() => {
    fetch("/api/metrics")
      .then((r) => r.json())
      .then((d) => setGaps(d.gaps ?? []));
  }, []);

  const netSavings = rolesAvoided * (contractorCost - upskillCost);

  return (
    <div className="space-y-6">
      <div>
        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500">
          leadership &amp; workforce planning
        </span>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#111111]">
          Org Skill Gaps &amp; Train / Move / Hire Advisor
        </h1>
        <p className="text-sm text-zinc-600">
          Compares skills required across all planned projects against verified internal supply, surfacing adjacent upskilling paths and hiring cost avoided.
        </p>
      </div>

      {/* ROI & Business Model Calculator */}
      <section className="rounded-2xl border border-[#e5e3dc] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <IndianRupee className="h-4 w-4 text-emerald-600" />
              Hire-vs-Train-vs-Move Savings Simulator (Nimbus Retail)
            </h2>
            <p className="text-xs text-slate-500">
              Adjust planned external contractor roles avoided by internal talent discovery.
            </p>
          </div>
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2 text-right">
            <div className="text-xs font-medium text-emerald-700">Estimated Net Savings</div>
            <div className="text-2xl font-bold text-emerald-700">
              ₹{(netSavings / 100000).toFixed(2)} Lakhs
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <label className="text-xs font-semibold text-slate-700">
            External Hires / Contractors Avoided: <span className="text-indigo-600">{rolesAvoided}</span>
            <input
              type="range"
              min={1}
              max={10}
              value={rolesAvoided}
              onChange={(e) => setRolesAvoided(Number(e.target.value))}
              className="mt-2 w-full accent-indigo-600"
            />
          </label>
          <label className="text-xs font-semibold text-slate-700">
            External Contractor Cost / Project (₹): <span className="text-indigo-600">₹{contractorCost.toLocaleString("en-IN")}</span>
            <input
              type="range"
              min={150000}
              max={600000}
              step={25000}
              value={contractorCost}
              onChange={(e) => setContractorCost(Number(e.target.value))}
              className="mt-2 w-full accent-indigo-600"
            />
          </label>
          <label className="text-xs font-semibold text-slate-700">
            Internal Move / Micro-Upskill Cost (₹): <span className="text-indigo-600">₹{upskillCost.toLocaleString("en-IN")}</span>
            <input
              type="range"
              min={0}
              max={80000}
              step={5000}
              value={upskillCost}
              onChange={(e) => setUpskillCost(Number(e.target.value))}
              className="mt-2 w-full accent-indigo-600"
            />
          </label>
        </div>
      </section>

      {/* Gap Matrix */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Skill</th>
                <th className="px-4 py-3">Demand (Roles)</th>
                <th className="px-4 py-3">Verified Available</th>
                <th className="px-4 py-3">Adjacent Bench &amp; Learning Path</th>
                <th className="px-4 py-3">Recommendation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {gaps.map((g) => (
                <tr key={g.skill} className="align-top hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-bold text-slate-900">{g.skill}</td>
                  <td className="px-4 py-3 text-slate-700">
                    {g.demandRolesCount} role(s) ({g.requiredAllocationSum}% alloc)
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-semibold text-slate-900">{g.availableSupplyCount}</span>{" "}
                    <span className="text-xs text-slate-500">
                      ({g.verifiedSupplyCount} total verified)
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 max-w-md">
                    <p className="text-slate-700">{g.rationale}</p>
                    {g.adjacentCandidates.length > 0 && (
                      <div className="mt-1.5 space-y-1">
                        {g.adjacentCandidates.slice(0, 2).map((ac) => (
                          <div
                            key={ac.employeeId}
                            className="rounded bg-sky-50 px-2 py-1 text-sky-900"
                          >
                            <strong>{ac.name}</strong> ({ac.title}) via{" "}
                            <span className="font-semibold">{ac.viaSkill}</span> ·{" "}
                            {ac.weeksToLearn}w: {ac.learningPath}
                          </div>
                        ))}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {g.recommendedAction === "covered" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Covered Internally
                      </span>
                    )}
                    {g.recommendedAction === "move_reallocate" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
                        <ArrowRightLeft className="h-3.5 w-3.5" /> Move / Reallocate
                      </span>
                    )}
                    {g.recommendedAction === "train_upskill" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-1 text-xs font-semibold text-sky-800">
                        <GraduationCap className="h-3.5 w-3.5" /> Train Adjacent
                      </span>
                    )}
                    {g.recommendedAction === "hire_external" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-1 text-xs font-semibold text-rose-800">
                        <BriefcaseBusiness className="h-3.5 w-3.5" /> Hire External
                      </span>
                    )}
                    {g.recommendedAction !== "covered" && (
                      <div className="mt-1.5 text-[11px] text-slate-500">
                        Move ~1w · Train ~{g.adjacentCandidates[0]?.weeksToLearn ?? 3}w · Hire ~6w
                      </div>
                    )}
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
