import { runEvaluationSuite } from "@/lib/eval/run-eval";
import { getEmployeeProfiles, readProjects } from "@/lib/store";
import { analyzeProjectStaffing } from "@/lib/engine/matcher";
import { LandingShowcase } from "@/components/LandingShowcase";

export default function LandingPage() {
  const evalReport = runEvaluationSuite();
  const profiles = getEmployeeProfiles();
  const projects = readProjects();
  const p001 = projects.find((p) => p.id === "p001") ?? projects[0];
  const nimbusAnalysis = p001 ? analyzeProjectStaffing(p001, profiles) : null;

  const estimatedSavingsLakhs = nimbusAnalysis
    ? (nimbusAnalysis.summary.estimatedSavingsInr / 100000).toFixed(2)
    : "13.55";

  return (
    <LandingShowcase
      extractionF1={evalReport.extractionF1}
      top3MatchAgreement={evalReport.top3MatchAgreement}
      hiddenTalentRate={evalReport.hiddenTalentRate}
      internalFillRate={evalReport.internalFillRate}
      employeeCount={profiles.length}
      estimatedSavingsLakhs={estimatedSavingsLakhs}
    />
  );
}
