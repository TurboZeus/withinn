import { NextResponse } from "next/server";
import { getEmployeeProfiles, readProjects } from "@/lib/store";
import { computeCompanySkillGaps } from "@/lib/engine/advisor";
import { GUARDRAIL_POLICIES } from "@/lib/engine/guardrails";
import { runEvaluationSuite } from "@/lib/eval/run-eval";

export async function GET() {
  const profiles = getEmployeeProfiles();
  const projects = readProjects();
  const gaps = computeCompanySkillGaps(projects, profiles);
  const evalReport = runEvaluationSuite();

  return NextResponse.json({
    evalReport,
    gaps,
    guardrails: GUARDRAIL_POLICIES,
    transparency: [
      {
        part: "Skill extraction & normalization",
        status: "Real",
        notes: "Deterministic NLP + canonical alias map running live in TypeScript (no mock scores).",
      },
      {
        part: "Evidence-weighted matching & team allocator",
        status: "Real",
        notes: "Weights project/cert evidence > self-reports, checks remaining availability, detects hidden talent.",
      },
      {
        part: "Evaluation benchmark (Precision/Recall/Fill Rate)",
        status: "Real",
        notes: "Measured dynamically against labeled CVs and benchmark roles in data/eval/.",
      },
      {
        part: "HRMS / Jira / GitHub live sync",
        status: "Mocked",
        notes: "Preloaded with HackNova synthetic JSON; manual CV/project intake works live in-app.",
      },
    ],
  });
}
