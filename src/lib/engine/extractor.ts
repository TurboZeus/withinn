import {
  EmployeeProfile,
  EvidenceSourceType,
  LevelLabel,
  ProficiencyLevel,
  Project,
  ProjectRole,
  RawEmployee,
  SkillEvidence,
} from "@/lib/types";
import { sanitizeInputText } from "@/lib/engine/guardrails";
import {
  SKILL_TAXONOMY,
  normalizeSkillName,
  numberToLevel,
} from "@/lib/engine/taxonomy";

const SOURCE_WEIGHTS: Record<EvidenceSourceType, number> = {
  project: 1.0,
  certification: 0.85,
  manager_review: 0.8,
  self_report: 0.45,
};

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchAliasInText(text: string, alias: string): string | null {
  const escaped = escapeRegex(alias);
  // Word boundary for short aliases like "ts" or "ml" or "py"
  const regex =
    alias.length <= 3
      ? new RegExp(`\\b${escaped}\\b`, "i")
      : new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i");
  const match = text.match(regex);
  if (!match) return null;
  return match[0].trim();
}

function inferProficiency(
  text: string,
  sourceType: EvidenceSourceType,
  yearsAtCompany: number
): ProficiencyLevel {
  const lower = text.toLowerCase();
  if (sourceType === "self_report") {
    return 1; // Unverified claims start conservatively at beginner until backed by project/cert evidence
  }
  const advancedSignals = [
    "led",
    "owned",
    "owns",
    "five years",
    "2 million",
    "built the",
    "replaced a manual",
    "architected",
    "for 12 stores",
    "certified scrum master",
  ];
  if (advancedSignals.some((s) => lower.includes(s)) || yearsAtCompany >= 6) {
    return 3;
  }
  if (sourceType === "project" || sourceType === "certification" || sourceType === "manager_review") {
    return 2;
  }
  return 1;
}

export function extractSkillsFromText(
  text: string,
  sourceType: EvidenceSourceType,
  yearsAtCompany = 2
): { evidence: SkillEvidence[]; flags: string[] } {
  const { cleanText, flags } = sanitizeInputText(text);
  const found: SkillEvidence[] = [];
  const seenSkills = new Set<string>();

  for (const def of SKILL_TAXONOMY) {
    for (const alias of [def.canonical.toLowerCase(), ...def.aliases]) {
      const matchedPhrase = matchAliasInText(cleanText, alias);
      if (matchedPhrase) {
        if (!seenSkills.has(def.canonical)) {
          seenSkills.add(def.canonical);
          const level = inferProficiency(cleanText, sourceType, yearsAtCompany);
          const weight = SOURCE_WEIGHTS[sourceType];
          found.push({
            skill: def.canonical,
            rawTerm: matchedPhrase,
            level,
            levelLabel: numberToLevel(level),
            confidence: Number(Math.min(0.98, 0.55 + weight * 0.4).toFixed(2)),
            sourceType,
            sourceWeight: weight,
            excerpt: cleanText.trim(),
            verifiedByEmployee: sourceType === "self_report",
          });
        }
        break;
      }
    }
  }

  return { evidence: found, flags };
}

/** Build a complete evidence-backed EmployeeProfile from raw HR/project inputs. */
export function buildEmployeeProfile(raw: RawEmployee): EmployeeProfile {
  const allEvidence: SkillEvidence[] = [];
  const allFlags: string[] = [];

  for (const proj of raw.project_history) {
    const { evidence, flags } = extractSkillsFromText(proj, "project", raw.years_at_company);
    allEvidence.push(...evidence);
    allFlags.push(...flags);
  }

  for (const cert of raw.certifications) {
    const { evidence, flags } = extractSkillsFromText(cert, "certification", raw.years_at_company);
    allEvidence.push(...evidence);
    allFlags.push(...flags);
  }

  for (const review of raw.manager_reviews ?? []) {
    const { evidence, flags } = extractSkillsFromText(review, "manager_review", raw.years_at_company);
    allEvidence.push(...evidence);
    allFlags.push(...flags);
  }

  for (const selfSkill of raw.self_reported_skills) {
    const canonical = normalizeSkillName(selfSkill);
    const { flags } = sanitizeInputText(selfSkill);
    allFlags.push(...flags);
    allEvidence.push({
      skill: canonical,
      rawTerm: selfSkill,
      level: 1,
      levelLabel: "beginner",
      confidence: 0.65,
      sourceType: "self_report",
      sourceWeight: SOURCE_WEIGHTS.self_report,
      excerpt: `Self-reported: "${selfSkill}"`,
      verifiedByEmployee: true,
    });
  }

  // Deduplicate by (skill + sourceType + excerpt), keeping strongest evidence
  const disputedSet = new Set(
    (raw.disputed_skills ?? []).map((s) => s.trim().toLowerCase())
  );
  const unique = new Map<string, SkillEvidence>();
  for (const item of allEvidence) {
    const key = `${item.skill}::${item.sourceType}::${item.excerpt}`;
    const prev = unique.get(key);
    if (!prev || item.sourceWeight > prev.sourceWeight) {
      unique.set(key, {
        ...item,
        disputedByEmployee: disputedSet.has(item.skill.toLowerCase()),
      });
    }
  }

  return {
    ...raw,
    skills: Array.from(unique.values()),
    guardrailFlags: Array.from(new Set(allFlags)),
  };
}

/** Extract structured ProjectRoles from a plain-language project description. */
export function parseProjectBrief(
  description: string,
  name = "Custom Project",
  company = "Nimbus Retail",
  durationWeeks = 12
): Project {
  const { cleanText } = sanitizeInputText(description);
  const lower = cleanText.toLowerCase();
  const roles: ProjectRole[] = [];

  const roleBlueprints: {
    trigger: RegExp;
    role: string;
    skills: string[];
    level: LevelLabel;
    allocation_percent: number;
  }[] = [
    {
      trigger: /\b(data pipeline|etl|pos system|airflow|kafka|data engineer|warehouse)\b/i,
      role: "Data engineer",
      skills: ["ETL", "SQL", "Airflow"],
      level: "intermediate",
      allocation_percent: 50,
    },
    {
      trigger: /\b(forecast|forecasting|time[- ]series|arima|prophet|predictive demand)\b/i,
      role: "Forecasting specialist",
      skills: ["Time-series forecasting", "Python"],
      level: "intermediate",
      allocation_percent: 40,
    },
    {
      trigger: /\b(frontend|front-end|web app|dashboard|react|ui|data visuali[sz]ation)\b/i,
      role: "Frontend developer",
      skills: ["React", "Data visualisation"],
      level: "intermediate",
      allocation_percent: 50,
    },
    {
      trigger: /\b(retail|stock planning|inventory|store|merchandising|replenishment)\b/i,
      role: "Retail domain expert",
      skills: ["Inventory planning", "Retail operations"],
      level: "advanced",
      allocation_percent: 20,
    },
    {
      trigger: /\b(a\/b test|campaign|experimentation|conversion|measurement plan)\b/i,
      role: "Campaign analyst",
      skills: ["A/B testing", "SQL"],
      level: "intermediate",
      allocation_percent: 40,
    },
    {
      trigger: /\b(ux|figma|user research|wireframe|prototype|redesign)\b/i,
      role: "UX designer",
      skills: ["Figma", "User research"],
      level: "intermediate",
      allocation_percent: 40,
    },
    {
      trigger: /\b(coordinator|scrum|agile|stakeholder|relaunch|delivery lead)\b/i,
      role: "Project coordinator",
      skills: ["Agile delivery", "Stakeholder management"],
      level: "intermediate",
      allocation_percent: 30,
    },
  ];

  for (const bp of roleBlueprints) {
    if (bp.trigger.test(lower)) {
      roles.push({
        role: bp.role,
        skills: bp.skills,
        level: bp.level,
        allocation_percent: bp.allocation_percent,
      });
    }
  }

  // Fallback for arbitrary technical briefs not matching the blueprints above
  if (roles.length === 0) {
    const { evidence } = extractSkillsFromText(cleanText, "project", 3);
    const extractedSkills = evidence.map((e) => e.skill);
    roles.push({
      role: "Core Specialist",
      skills: extractedSkills.length > 0 ? extractedSkills.slice(0, 4) : ["Python", "SQL"],
      level: "intermediate",
      allocation_percent: 40,
    });
  }

  return {
    id: `custom-${Date.now()}`,
    name,
    company,
    description: cleanText,
    duration_weeks: durationWeeks,
    roles,
  };
}
