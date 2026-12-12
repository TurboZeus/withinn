"use client";

import { useEffect, useState } from "react";
import {
  ArrowRightLeft,
  GraduationCap,
  BriefcaseBusiness,
  CheckCircle2,
  IndianRupee,
} from "lucide-react";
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
    <div className="space-y-6 text-zinc-100">
      <div>
        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-400">
          leadership &amp; workforce planning
        </span>
        <h1 className="text-2xl font-extrabold tracking-tight text-white">
          Org Skill Gaps &amp; Train / Move / Hire Advisor
        </h1>
        <p className="text-sm text-zinc-400">
          Compares skills required across all planned projects against verified internal supply, surfacing adjacent upskilling paths and hiring cost avoided.
        </p>
      </div>

      {/* ROI & Business Model Calculator */}
      <section className="rounded-2xl border border-zinc-800 bg-[#0d1017]/90 p-6 backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-white">
              <IndianRupee className="h-4 w-4 text-emerald-400" />
              Hire-vs-Train-vs-Move Savings Simulator
            </h2>
            <p className="text-xs text-zinc-400">
              Adjust planned external contractor roles avoided by internal talent discovery.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-right">
            <div className="font-mono-tech text-[11px] uppercase text-emerald-300">
              Estimated Net Savings
            </div>
            <div className="font-mono-tech text-2xl font-bold text-emerald-400">
              ₹{(netSavings / 100000).toFixed(2)} Lakhs
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <label className="text-xs font-semibold text-zinc-300">
            External Hires / Contractors Avoided:{" "}
            <span className="font-mono-tech text-blue-400">{rolesAvoided}</span>
            <input
              type="range"
              min={1}
              max={10}
              value={rolesAvoided}
              onChange={(e) => setRolesAvoided(Number(e.target.value))}
              className="mt-2 w-full accent-blue-500"
            />
          </label>
          <label className="text-xs font-semibold text-zinc-300">
            External Contractor Cost / Project (₹):{" "}
            <span className="font-mono-tech text-blue-400">
              ₹{contractorCost.toLocaleString("en-IN")}
            </span>
            <input
              type="range"
              min={150000}
              max={600000}
              step={25000}
              value={contractorCost}
              onChange={(e) => setContractorCost(Number(e.target.value))}
              className="mt-2 w-full accent-blue-500"
            />
          </label>
          <label className="text-xs font-semibold text-zinc-300">
            Internal Move / Micro-Upskill Cost (₹):{" "}
            <span className="font-mono-tech text-blue-400">
              ₹{upskillCost.toLocaleString("en-IN")}
            </span>
            <input
              type="range"
              min={0}
              max={80000}
              step={5000}
              value={upskillCost}
              onChange={(e) => setUpskillCost(Number(e.target.value))}
              className="mt-2 w-full accent-blue-500"
            />
          </label>
        </div>
      </section>

      {/* Gap Matrix */}
      <section className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#0d1017]/90 backdrop-blur-xl">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-zinc-800 text-sm">
            <thead className="bg-zinc-900/80 text-left font-mono-tech text-xs font-semibold uppercase tracking-wide text-zinc-400">
              <tr>
                <th className="px-4 py-3">Skill</th>
                <th className="px-4 py-3">Demand (Roles)</th>
                <th className="px-4 py-3">Verified Available</th>
                <th className="px-4 py-3">Adjacent Bench &amp; Learning Path</th>
                <th className="px-4 py-3">Recommendation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80">
              {gaps.map((g) => (
                <tr key={g.skill} className="align-top hover:bg-zinc-900/50">
                  <td className="px-4 py-3 font-bold text-white">{g.skill}</td>
                  <td className="px-4 py-3 font-mono-tech text-xs text-zinc-300">
                    {g.demandRolesCount} role(s) ({g.requiredAllocationSum}% alloc)
                  </td>
                  <td className="px-4 py-3 font-mono-tech text-xs">
                    <span className="font-semibold text-white">
                      {g.availableSupplyCount}
                    </span>{" "}
                    <span className="text-zinc-500">
                      ({g.verifiedSupplyCount} total verified)
                    </span>
                  </td>
                  <td className="max-w-md px-4 py-3 text-xs text-zinc-400">
                    <p className="text-zinc-300">{g.rationale}</p>
                    {g.adjacentCandidates.length > 0 && (
                      <div className="mt-1.5 space-y-1">
                        {g.adjacentCandidates.slice(0, 2).map((ac) => (
                          <div
                            key={ac.employeeId}
                            className="rounded border border-sky-500/30 bg-sky-500/10 px-2 py-1 text-sky-200"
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
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Covered Internally
                      </span>
                    )}
                    {g.recommendedAction === "move_reallocate" && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-300">
                        <ArrowRightLeft className="h-3.5 w-3.5" /> Move / Reallocate
                      </span>
                    )}
                    {g.recommendedAction === "train_upskill" && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/40 bg-sky-500/15 px-2.5 py-1 text-xs font-semibold text-sky-300">
                        <GraduationCap className="h-3.5 w-3.5" /> Train Adjacent
                      </span>
                    )}
                    {g.recommendedAction === "hire_external" && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/40 bg-rose-500/15 px-2.5 py-1 text-xs font-semibold text-rose-300">
                        <BriefcaseBusiness className="h-3.5 w-3.5" /> Hire External
                      </span>
                    )}
                    {g.recommendedAction !== "covered" && (
                      <div className="mt-1.5 font-mono-tech text-[11px] text-zinc-400">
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
