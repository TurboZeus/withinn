import fs from "node:fs";
import path from "node:path";
import {
  BenchmarkProjectCase,
  EvalMetricsReport,
  LabeledCVCase,
  Project,
  RawEmployee,
} from "@/lib/types";
import { buildEmployeeProfile, extractSkillsFromText } from "@/lib/engine/extractor";
import { analyzeProjectStaffing, scoreCandidateForRole } from "@/lib/engine/matcher";

export function runEvaluationSuite(): EvalMetricsReport {
  const dataDir = path.join(process.cwd(), "data");
  const cvs = JSON.parse(
    fs.readFileSync(path.join(dataDir, "eval/labeled-cvs.json"), "utf-8")
  ) as LabeledCVCase[];
  const benchmarks = JSON.parse(
    fs.readFileSync(path.join(dataDir, "eval/benchmark-projects.json"), "utf-8")
  ) as BenchmarkProjectCase[];
  const rawEmployees = JSON.parse(
    fs.readFileSync(path.join(dataDir, "employees.json"), "utf-8")
  ) as RawEmployee[];
  const projects = JSON.parse(
    fs.readFileSync(path.join(dataDir, "projects.json"), "utf-8")
  ) as Project[];

  const profiles = rawEmployees.map(buildEmployeeProfile);

  // 1. CV Extraction Precision & Recall
  let totalTP = 0;
  let totalPred = 0;
  let totalExp = 0;
  const perCvDetails: EvalMetricsReport["perCvDetails"] = [];

  for (const cv of cvs) {
    const { evidence } = extractSkillsFromText(cv.text, "project", 3);
    const predicted = Array.from(new Set(evidence.map((e) => e.skill)));
    const expectedSet = new Set(cv.expectedSkills);
    const tp = predicted.filter((s) => expectedSet.has(s)).length;

    totalTP += tp;
    totalPred += predicted.length;
    totalExp += cv.expectedSkills.length;

    const precision = predicted.length > 0 ? tp / predicted.length : 0;
    const recall = cv.expectedSkills.length > 0 ? tp / cv.expectedSkills.length : 0;
    perCvDetails.push({
      id: cv.id,
      expected: cv.expectedSkills,
      predicted,
      precision: Number((precision * 100).toFixed(1)),
      recall: Number((recall * 100).toFixed(1)),
    });
  }

  const extractionPrecision = totalPred > 0 ? Number(((totalTP / totalPred) * 100).toFixed(1)) : 0;
  const extractionRecall = totalExp > 0 ? Number(((totalTP / totalExp) * 100).toFixed(1)) : 0;
  const extractionF1 =
    extractionPrecision + extractionRecall > 0
      ? Number(
          (
            (2 * extractionPrecision * extractionRecall) /
            (extractionPrecision + extractionRecall)
          ).toFixed(1)
        )
      : 0;

  // 2. Benchmark Top-3 Match Quality
  let hits = 0;
  let expectedChecks = 0;
  for (const bm of benchmarks) {
    const ranked = profiles
      .map((p) => scoreCandidateForRole(p, bm.role))
      .filter((m) => m.availabilityPercent > 0 && (m.matchedSkills.length > 0 || m.adjacentMatches.length > 0))
      .sort((a, b) => b.totalScore - a.totalScore)
      .slice(0, 3)
      .map((m) => m.employeeId);

    for (const expId of bm.expectedTop3Ids) {
      expectedChecks += 1;
      if (ranked.includes(expId)) hits += 1;
    }
  }
  const top3MatchAgreement =
    expectedChecks > 0 ? Number(((hits / expectedChecks) * 100).toFixed(1)) : 0;

  // 3. Internal Fill Rate & Hidden Talent Rate across active projects
  let totalRoles = 0;
  let internalOrMove = 0;
  let recommendedCount = 0;
  let hiddenCount = 0;

  for (const proj of projects) {
    const analysis = analyzeProjectStaffing(proj, profiles);
    totalRoles += analysis.summary.totalRoles;
    internalOrMove += analysis.summary.filledInternally + analysis.summary.partialOrTrainable;
    for (const rp of analysis.rolePlans) {
      if (rp.selectedCandidate) {
        recommendedCount += 1;
        if (rp.selectedCandidate.isHiddenTalent) hiddenCount += 1;
      }
    }
  }

  const internalFillRate =
    totalRoles > 0 ? Number(((internalOrMove / totalRoles) * 100).toFixed(1)) : 0;
  const hiddenTalentRate =
    recommendedCount > 0 ? Number(((hiddenCount / recommendedCount) * 100).toFixed(1)) : 0;

  return {
    measuredAt: new Date().toISOString(),
    cvCount: cvs.length,
    extractionPrecision,
    extractionRecall,
    extractionF1,
    benchmarkProjectCount: benchmarks.length,
    top3MatchAgreement,
    hiddenTalentRate,
    internalFillRate,
    perCvDetails,
  };
}

if (require.main === module) {
  const report = runEvaluationSuite();
  console.log("=== Human Capital Exchange Evaluation Report ===");
  console.log(`CVs evaluated: ${report.cvCount}`);
  console.log(`Extraction Precision: ${report.extractionPrecision}%`);
  console.log(`Extraction Recall:    ${report.extractionRecall}%`);
  console.log(`Extraction F1:        ${report.extractionF1}%`);
  console.log(`Top-3 Match Quality:  ${report.top3MatchAgreement}% (${report.benchmarkProjectCount} roles)`);
  console.log(`Internal Fill Rate:   ${report.internalFillRate}%`);
  console.log(`Hidden Talent Rate:   ${report.hiddenTalentRate}%`);
}
