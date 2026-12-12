import {
  AdjacentMatch,
  CandidateMatch,
  CandidateRecommendation,
  EmployeeProfile,
  Project,
  ProjectRole,
  ProjectStaffingAnalysis,
  RoleAssignmentPlan,
  SkillEvidence,
} from "@/lib/types";
import {
  getAdjacentEdgesTo,
  getSkillDefinition,
  levelToNumber,
  normalizeSkillName,
  numberToLevel,
} from "@/lib/engine/taxonomy";

const CONTRACTOR_BENCHMARK_INR_PER_ROLE = 350000; // ~12 weeks external contractor benchmark

function bestEvidenceForSkill(profile: EmployeeProfile, canonicalSkill: string): SkillEvidence[] {
  return profile.skills
    .filter(
      (s) =>
        !s.disputedByEmployee &&
        s.skill.toLowerCase() === canonicalSkill.toLowerCase()
    )
    .sort((a, b) => b.sourceWeight - a.sourceWeight || b.level - a.level);
}

function titleImpliesSkill(title: string, skills: string[]): boolean {
  const lowerTitle = title.toLowerCase();
  for (const s of skills) {
    const canonical = normalizeSkillName(s);
    if (lowerTitle.includes(canonical.toLowerCase())) return true;
    const def = getSkillDefinition(canonical);
    if (def && def.titleKeywords.some((kw) => lowerTitle.includes(kw))) {
      return true;
    }
  }
  return false;
}

export function scoreCandidateForRole(
  profile: EmployeeProfile,
  role: ProjectRole,
  remainingAvailabilityOverride?: number
): CandidateMatch {
  const avail =
    remainingAvailabilityOverride !== undefined
      ? remainingAvailabilityOverride
      : profile.availability_percent;
  const reqAlloc = role.allocation_percent;
  const reqLevelNum = levelToNumber(role.level);
  const reqSkills = role.skills.map(normalizeSkillName);

  const matchedSkills: CandidateMatch["matchedSkills"] = [];
  const missingSkills: string[] = [];
  const adjacentMatches: AdjacentMatch[] = [];
  const explanation: string[] = [];

  let directPoints = 0;
  let adjacentPoints = 0;
  let evidenceWeightSum = 0;
  let evidenceCount = 0;

  for (const skill of reqSkills) {
    const evidences = bestEvidenceForSkill(profile, skill);
    if (evidences.length > 0) {
      const top = evidences[0];
      const levelFit = Math.min(1, top.level / reqLevelNum);
      // Project evidence gets higher value than self-report only
      const weightedFit = levelFit * (0.55 + 0.45 * top.sourceWeight);
      directPoints += weightedFit;
      evidenceWeightSum += top.sourceWeight;
      evidenceCount += 1;

      matchedSkills.push({
        skill,
        requiredLevel: role.level,
        candidateLevel: numberToLevel(top.level),
        evidence: evidences,
      });

      explanation.push(
        `Matched ${skill} (${numberToLevel(top.level)}) via ${top.sourceType.replace("_", " ")}: "${top.excerpt}"`
      );
    } else {
      missingSkills.push(skill);
      // Check adjacent skills
      const edges = getAdjacentEdgesTo(skill);
      let bestAdj: AdjacentMatch | null = null;
      for (const edge of edges) {
        const adjEvidences = bestEvidenceForSkill(profile, edge.from);
        if (adjEvidences.length > 0) {
          if (!bestAdj || edge.weight > bestAdj.transferability) {
            bestAdj = {
              requiredSkill: skill,
              viaSkill: edge.from,
              transferability: edge.weight,
              estimatedWeeksToLearn: edge.weeksToLearn,
              learningResource: edge.learningPath,
            };
          }
        }
      }
      if (bestAdj) {
        adjacentMatches.push(bestAdj);
        adjacentPoints += bestAdj.transferability * 0.5;
        explanation.push(
          `Adjacent fit for ${skill} via ${bestAdj.viaSkill} (~${bestAdj.estimatedWeeksToLearn}w upskill)`
        );
      }
    }
  }

  const totalReq = Math.max(1, reqSkills.length);
  const skillScore = Math.round(
    Math.min(100, ((directPoints + adjacentPoints) / totalReq) * 100)
  );
  const evidenceScore =
    evidenceCount > 0 ? Math.round((evidenceWeightSum / evidenceCount) * 100) : 0;

  let availabilityScore = 0;
  if (avail >= reqAlloc) {
    availabilityScore = 100;
  } else if (avail > 0) {
    availabilityScore = Math.round((avail / reqAlloc) * 100);
  }

  // Hidden talent: matched at least 1 required skill with verified non-self-report evidence,
  // and their job title does not suggest those skills.
  const hasNonSelfEvidence = matchedSkills.some((m) =>
    m.evidence.some((e) => e.sourceType !== "self_report")
  );
  const isHiddenTalent =
    matchedSkills.length > 0 &&
    hasNonSelfEvidence &&
    !titleImpliesSkill(profile.title, reqSkills);

  const hiddenTalentReason = isHiddenTalent
    ? `Title "${profile.title}" hides verified ${matchedSkills
        .map((m) => m.skill)
        .join(" & ")} experience from past project/cert records.`
    : undefined;

  let recommendation: CandidateRecommendation;
  if (avail <= 0) {
    recommendation = "unavailable";
    explanation.push(`0% availability (fully booked on existing work).`);
  } else if (directPoints / totalReq >= 0.55 && avail >= reqAlloc) {
    recommendation = "staff_now";
    explanation.push(`Ready now: ${avail}% available for ${reqAlloc}% allocation.`);
  } else if (directPoints / totalReq >= 0.45 && avail < reqAlloc) {
    recommendation = "move_reallocate";
    explanation.push(
      `Capacity gap: has ${avail}% vs ${reqAlloc}% needed — recommend reallocating ${reqAlloc - avail}% current workload.`
    );
  } else {
    recommendation = "train_upskill";
    if (missingSkills.length > 0) {
      explanation.push(`Missing: ${missingSkills.join(", ")}.`);
    }
  }

  // Weighted total score: unavailable candidates are heavily penalized so ready talent rises to top
  const rawComposite =
    skillScore * 0.55 + evidenceScore * 0.2 + availabilityScore * 0.25;
  const totalScore =
    avail <= 0 ? Math.round(rawComposite * 0.35) : Math.round(rawComposite);

  return {
    employeeId: profile.id,
    name: profile.name,
    title: profile.title,
    department: profile.department,
    location: profile.location,
    availabilityPercent: avail,
    requiredAllocationPercent: reqAlloc,
    roleName: role.role,
    totalScore,
    skillScore,
    evidenceScore,
    availabilityScore,
    isHiddenTalent,
    hiddenTalentReason,
    recommendation,
    explanation,
    matchedSkills,
    missingSkills,
    adjacentMatches,
  };
}

/**
 * Staff an entire project team greedily while respecting remaining availability limits
 * so no single employee is double-booked past their free capacity.
 */
export function analyzeProjectStaffing(
  project: Project,
  profiles: EmployeeProfile[]
): ProjectStaffingAnalysis {
  const remainingAvail = new Map<string, number>();
  for (const p of profiles) {
    remainingAvail.set(p.id, p.availability_percent);
  }

  const rolePlans: RoleAssignmentPlan[] = [];
  let filledInternally = 0;
  let partialOrTrainable = 0;
  let externalHiresNeeded = 0;
  const hiddenTalentIds = new Set<string>();

  for (const role of project.roles) {
    const allScored = profiles
      .map((p) => scoreCandidateForRole(p, role, remainingAvail.get(p.id)))
      .filter((m) => m.matchedSkills.length > 0 || m.adjacentMatches.length > 0)
      .sort((a, b) => b.totalScore - a.totalScore);

    const availableMatches = allScored.filter((m) => m.availabilityPercent > 0);
    const unavailableMatches = allScored.filter((m) => m.availabilityPercent <= 0);
    const best = availableMatches[0];

    if (best && best.recommendation === "staff_now") {
      // Reserve capacity so subsequent roles don't double-book this person
      remainingAvail.set(
        best.employeeId,
        Math.max(0, (remainingAvail.get(best.employeeId) ?? 0) - role.allocation_percent)
      );
      filledInternally += 1;
      if (best.isHiddenTalent) hiddenTalentIds.add(best.employeeId);

      const extraNote =
        best.missingSkills.length > 0 && best.adjacentMatches.length > 0
          ? {
              action: "train_upskill" as const,
              headline: `Staff ${best.name} + ${best.adjacentMatches[0].estimatedWeeksToLearn}-week micro-upskill on ${best.missingSkills.join(", ")}`,
              estimatedWeeks: best.adjacentMatches[0].estimatedWeeksToLearn,
              estimatedCostInr: 15000,
              contractorBenchmarkInr: CONTRACTOR_BENCHMARK_INR_PER_ROLE,
              details: best.adjacentMatches[0].learningResource,
              learningPath: best.adjacentMatches.map((a) => a.learningResource),
            }
          : undefined;

      rolePlans.push({
        role,
        status: "filled_internal",
        selectedCandidate: best,
        topCandidates: availableMatches.slice(0, 4),
        unavailableMatches,
        gapAction: extraNote,
      });
    } else if (best && best.recommendation === "move_reallocate") {
      partialOrTrainable += 1;
      if (best.isHiddenTalent) hiddenTalentIds.add(best.employeeId);
      const shortfall = role.allocation_percent - best.availabilityPercent;
      rolePlans.push({
        role,
        status: "partial_move",
        selectedCandidate: best,
        topCandidates: availableMatches.slice(0, 4),
        unavailableMatches,
        gapAction: {
          action: "move_reallocate",
          headline: `Move / Reallocate ${shortfall}% of ${best.name}'s current load (has ${best.availabilityPercent}%, needs ${role.allocation_percent}%)`,
          estimatedWeeks: 1,
          estimatedCostInr: 25000,
          contractorBenchmarkInr: CONTRACTOR_BENCHMARK_INR_PER_ROLE,
          details: `${best.name} (${best.title}) already matches ${best.matchedSkills
            .map((m) => m.skill)
            .join(", ")}. Backfilling ${shortfall}% of routine BAU frees them in ~1 week vs. 6+ weeks external hiring.`,
        },
      });
    } else if (best && best.adjacentMatches.length > 0 && best.availabilityPercent >= role.allocation_percent) {
      partialOrTrainable += 1;
      if (best.isHiddenTalent) hiddenTalentIds.add(best.employeeId);
      const maxWeeks = Math.max(...best.adjacentMatches.map((a) => a.estimatedWeeksToLearn));
      rolePlans.push({
        role,
        status: "upskill_candidate",
        selectedCandidate: best,
        topCandidates: availableMatches.slice(0, 4),
        unavailableMatches,
        gapAction: {
          action: "train_upskill",
          headline: `Train ${best.name} via adjacent skills (${maxWeeks} weeks)`,
          estimatedWeeks: maxWeeks,
          estimatedCostInr: 20000,
          contractorBenchmarkInr: CONTRACTOR_BENCHMARK_INR_PER_ROLE,
          details: `Strong adjacent foundation (${best.adjacentMatches
            .map((a) => `${a.viaSkill} → ${a.requiredSkill}`)
            .join("; ")}).`,
          learningPath: best.adjacentMatches.map((a) => a.learningResource),
        },
      });
    } else {
      externalHiresNeeded += 1;
      rolePlans.push({
        role,
        status: "external_hire_needed",
        topCandidates: availableMatches.slice(0, 4),
        unavailableMatches,
        gapAction: {
          action: "hire_external",
          headline: `External contractor / hire required for ${role.role}`,
          estimatedWeeks: 6,
          estimatedCostInr: CONTRACTOR_BENCHMARK_INR_PER_ROLE,
          contractorBenchmarkInr: CONTRACTOR_BENCHMARK_INR_PER_ROLE,
          details: `No available internal candidate meets ${role.skills.join(", ")} at ${role.allocation_percent}% allocation.`,
        },
      });
    }
  }

  const totalRoles = Math.max(1, project.roles.length);
  const internalFillRatePercent = Math.round(
    ((filledInternally + partialOrTrainable) / totalRoles) * 100
  );
  const estimatedSavingsInr = rolePlans.reduce((acc, rp) => {
    if (rp.status === "filled_internal") {
      return acc + (CONTRACTOR_BENCHMARK_INR_PER_ROLE - (rp.gapAction?.estimatedCostInr ?? 0));
    }
    if (rp.status === "partial_move" || rp.status === "upskill_candidate") {
      return acc + (CONTRACTOR_BENCHMARK_INR_PER_ROLE - (rp.gapAction?.estimatedCostInr ?? 25000));
    }
    return acc;
  }, 0);

  return {
    project,
    rolePlans,
    summary: {
      totalRoles: project.roles.length,
      filledInternally,
      partialOrTrainable,
      externalHiresNeeded,
      hiddenTalentsDiscovered: hiddenTalentIds.size,
      estimatedSavingsInr,
      internalFillRatePercent,
    },
  };
}
