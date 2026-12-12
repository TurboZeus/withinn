export type ProficiencyLevel = 1 | 2 | 3; // 1 = beginner, 2 = intermediate, 3 = advanced
export type LevelLabel = "beginner" | "intermediate" | "advanced";

export type EvidenceSourceType =
  | "project"
  | "certification"
  | "manager_review"
  | "self_report";

export interface SkillEvidence {
  skill: string; // canonical skill name
  rawTerm: string; // original phrase matched
  level: ProficiencyLevel;
  levelLabel: LevelLabel;
  confidence: number; // 0..1
  sourceType: EvidenceSourceType;
  sourceWeight: number; // project=1.0, cert=0.85, manager_review=0.8, self_report=0.45
  excerpt: string; // exact supporting text
  verifiedByEmployee: boolean;
  disputedByEmployee?: boolean;
}

export interface RawEmployee {
  id: string;
  name: string;
  title: string;
  department: string;
  location: string;
  years_at_company: number;
  availability_percent: number;
  self_reported_skills: string[];
  project_history: string[];
  certifications: string[];
  manager_reviews?: string[];
  expressed_interest_project_ids?: string[];
  disputed_skills?: string[];
}

export interface EmployeeProfile extends RawEmployee {
  skills: SkillEvidence[];
  guardrailFlags: string[];
}

export interface ProjectRole {
  role: string;
  skills: string[]; // canonical skill names
  level: LevelLabel;
  allocation_percent: number;
}

export interface Project {
  id: string;
  name: string;
  company: string;
  description: string;
  duration_weeks: number;
  roles: ProjectRole[];
}

export interface AdjacentMatch {
  requiredSkill: string;
  viaSkill: string;
  transferability: number; // 0..1
  estimatedWeeksToLearn: number;
  learningResource: string;
}

export type CandidateRecommendation =
  | "staff_now"
  | "move_reallocate"
  | "train_upskill"
  | "unavailable";

export interface CandidateMatch {
  employeeId: string;
  name: string;
  title: string;
  department: string;
  location: string;
  availabilityPercent: number;
  requiredAllocationPercent: number;
  roleName: string;
  totalScore: number; // 0..100
  skillScore: number; // 0..100
  evidenceScore: number; // 0..100
  availabilityScore: number; // 0..100
  isHiddenTalent: boolean;
  hiddenTalentReason?: string;
  recommendation: CandidateRecommendation;
  explanation: string[];
  matchedSkills: {
    skill: string;
    requiredLevel: LevelLabel;
    candidateLevel: LevelLabel;
    evidence: SkillEvidence[];
  }[];
  missingSkills: string[];
  adjacentMatches: AdjacentMatch[];
}

export type GapAction = "move_reallocate" | "train_upskill" | "hire_external";

export interface RoleAssignmentPlan {
  role: ProjectRole;
  status: "filled_internal" | "partial_move" | "upskill_candidate" | "external_hire_needed";
  selectedCandidate?: CandidateMatch;
  topCandidates: CandidateMatch[];
  unavailableMatches: CandidateMatch[];
  gapAction?: {
    action: GapAction;
    headline: string;
    estimatedWeeks: number;
    estimatedCostInr: number;
    contractorBenchmarkInr: number;
    details: string;
    learningPath?: string[];
  };
}

export interface ProjectStaffingAnalysis {
  project: Project;
  rolePlans: RoleAssignmentPlan[];
  summary: {
    totalRoles: number;
    filledInternally: number;
    partialOrTrainable: number;
    externalHiresNeeded: number;
    hiddenTalentsDiscovered: number;
    estimatedSavingsInr: number;
    internalFillRatePercent: number;
  };
}

export interface HumanApprovalRecord {
  id: string;
  projectId: string;
  roleName: string;
  employeeId: string;
  employeeName: string;
  decision: "approved" | "deferred" | "rejected";
  approvedBy: string;
  note?: string;
  timestamp: string;
}

export interface LabeledCVCase {
  id: string;
  title: string;
  text: string;
  expectedSkills: string[];
}

export interface BenchmarkProjectCase {
  id: string;
  projectName: string;
  description: string;
  role: ProjectRole;
  expectedTop3Ids: string[];
  expectedHiddenTalentIds: string[];
}

export interface EvalMetricsReport {
  measuredAt: string;
  cvCount: number;
  extractionPrecision: number;
  extractionRecall: number;
  extractionF1: number;
  benchmarkProjectCount: number;
  top3MatchAgreement: number;
  hiddenTalentRate: number;
  internalFillRate: number;
  perCvDetails: {
    id: string;
    expected: string[];
    predicted: string[];
    precision: number;
    recall: number;
  }[];
}
