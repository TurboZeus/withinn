import { EmployeeProfile, GapAction, Project } from "@/lib/types";
import { getAdjacentEdgesTo, normalizeSkillName } from "@/lib/engine/taxonomy";

export interface CompanySkillGapRow {
  skill: string;
  demandRolesCount: number;
  requiredAllocationSum: number;
  verifiedSupplyCount: number;
  availableSupplyCount: number;
  selfReportOnlyCount: number;
  adjacentCandidates: {
    employeeId: string;
    name: string;
    title: string;
    viaSkill: string;
    weeksToLearn: number;
    learningPath: string;
  }[];
  recommendedAction: GapAction | "covered";
  rationale: string;
}

export function computeCompanySkillGaps(
  projects: Project[],
  profiles: EmployeeProfile[]
): CompanySkillGapRow[] {
  const demandMap = new Map<string, { roles: number; allocSum: number }>();

  for (const project of projects) {
    for (const role of project.roles) {
      for (const rawSkill of role.skills) {
        const skill = normalizeSkillName(rawSkill);
        const curr = demandMap.get(skill) ?? { roles: 0, allocSum: 0 };
        curr.roles += 1;
        curr.allocSum += role.allocation_percent;
        demandMap.set(skill, curr);
      }
    }
  }

  const rows: CompanySkillGapRow[] = [];

  for (const [skill, demand] of demandMap.entries()) {
    let verifiedSupplyCount = 0;
    let availableSupplyCount = 0;
    let selfReportOnlyCount = 0;

    for (const p of profiles) {
      const matches = p.skills.filter(
        (s) => !s.disputedByEmployee && s.skill.toLowerCase() === skill.toLowerCase()
      );
      if (matches.length === 0) continue;

      const hasVerified = matches.some((m) => m.sourceType !== "self_report");
      if (hasVerified) {
        verifiedSupplyCount += 1;
        if (p.availability_percent > 0) {
          availableSupplyCount += 1;
        }
      } else {
        selfReportOnlyCount += 1;
      }
    }

    const edges = getAdjacentEdgesTo(skill);
    const adjacentCandidates: CompanySkillGapRow["adjacentCandidates"] = [];
    for (const p of profiles) {
      if (p.availability_percent <= 0) continue;
      const alreadyHas = p.skills.some(
        (s) => !s.disputedByEmployee && s.skill.toLowerCase() === skill.toLowerCase()
      );
      if (alreadyHas) continue;

      for (const edge of edges) {
        const hasFrom = p.skills.some(
          (s) =>
            !s.disputedByEmployee &&
            s.skill.toLowerCase() === edge.from.toLowerCase() &&
            s.sourceType !== "self_report"
        );
        if (hasFrom) {
          adjacentCandidates.push({
            employeeId: p.id,
            name: p.name,
            title: p.title,
            viaSkill: edge.from,
            weeksToLearn: edge.weeksToLearn,
            learningPath: edge.learningPath,
          });
          break;
        }
      }
    }

    let recommendedAction: CompanySkillGapRow["recommendedAction"] = "covered";
    let rationale = `${availableSupplyCount} verified available employee(s) cover ${demand.roles} planned role(s).`;

    if (availableSupplyCount === 0 && verifiedSupplyCount > 0) {
      recommendedAction = "move_reallocate";
      rationale = `${verifiedSupplyCount} employee(s) have verified ${skill}, but 0% free availability — reallocate workload before hiring.`;
    } else if (availableSupplyCount < demand.roles && adjacentCandidates.length > 0) {
      recommendedAction = "train_upskill";
      rationale = `${availableSupplyCount} ready vs ${demand.roles} needed, but ${adjacentCandidates.length} employee(s) have adjacent skills (${adjacentCandidates[0].viaSkill}) and can upskill in ${adjacentCandidates[0].weeksToLearn}w.`;
    } else if (availableSupplyCount < demand.roles) {
      recommendedAction = "hire_external";
      rationale = `Demand (${demand.roles} roles) exceeds available internal supply (${availableSupplyCount}) with no adjacent bench.`;
    }

    rows.push({
      skill,
      demandRolesCount: demand.roles,
      requiredAllocationSum: demand.allocSum,
      verifiedSupplyCount,
      availableSupplyCount,
      selfReportOnlyCount,
      adjacentCandidates,
      recommendedAction,
      rationale,
    });
  }

  return rows.sort((a, b) => {
    const order = { hire_external: 0, move_reallocate: 1, train_upskill: 2, covered: 3 };
    return order[a.recommendedAction] - order[b.recommendedAction] || b.demandRolesCount - a.demandRolesCount;
  });
}
