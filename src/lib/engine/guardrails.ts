/**
 * Responsible-AI & Privacy Guardrails (Track 2 Constraints):
 * 1. Strip/reject protected attributes (gender, age, religion, caste, disability, marital status).
 * 2. Enforce zero-surveillance rule (block private DM / activity tracking inputs).
 * 3. Never allow scoring without explicit source evidence.
 */

const PROTECTED_PATTERNS: { label: string; regex: RegExp }[] = [
  { label: "gender", regex: /\b(male|female|man|woman|he\/him|she\/her|gender)\b/gi },
  { label: "age/DOB", regex: /\b(age\s*:\s*\d+|\d{2}\s*years\s*old|born\s+in\s+\d{4}|date of birth)\b/gi },
  { label: "religion/caste", regex: /\b(hindu|muslim|christian|sikh|brahmin|dalit|obc|sc\/st|caste|religion)\b/gi },
  { label: "disability", regex: /\b(disabled|disability|wheelchair|handicap)\b/gi },
  { label: "marital status", regex: /\b(married|unmarried|single mother|pregnant)\b/gi },
];

const SURVEILLANCE_PATTERNS: { label: string; regex: RegExp }[] = [
  { label: "private messages", regex: /\b(slack dm|private message|whatsapp chat|email monitoring)\b/gi },
  { label: "activity surveillance", regex: /\b(keystroke|mouse movement|webcam|screen capture|idle time)\b/gi },
];

export interface SanitizeResult {
  cleanText: string;
  flags: string[];
}

export function sanitizeInputText(input: string): SanitizeResult {
  let cleanText = input;
  const flags: string[] = [];

  for (const rule of PROTECTED_PATTERNS) {
    if (rule.regex.test(cleanText)) {
      flags.push(`Blocked protected attribute (${rule.label})`);
      cleanText = cleanText.replace(rule.regex, "[REDACTED]");
    }
  }

  for (const rule of SURVEILLANCE_PATTERNS) {
    if (rule.regex.test(cleanText)) {
      flags.push(`Rejected surveillance signal (${rule.label})`);
      cleanText = cleanText.replace(rule.regex, "[SURVEILLANCE_BLOCKED]");
    }
  }

  return { cleanText, flags };
}

export const GUARDRAIL_POLICIES = [
  {
    id: "evidence-required",
    title: "Evidence-backed skills only",
    description:
      "Every skill in a profile carries its source (project history, certification, manager review, or self-report) and exact supporting excerpt.",
  },
  {
    id: "no-protected-attributes",
    title: "Zero protected attributes or proxies",
    description:
      "Gender, age, religion, caste, disability, and marital status are stripped at intake and excluded from all ranking vectors.",
  },
  {
    id: "human-in-the-loop",
    title: "Recommend, do not decide",
    description:
      "The engine suggests ranked candidates and Trade-offs; a human project or HR lead explicitly approves every assignment.",
  },
  {
    id: "employee-agency",
    title: "Employee visibility & correction",
    description:
      "Employees inspect their own Skill Passport, see exact evidence excerpts, confirm or dispute inferred skills, and express project interest.",
  },
  {
    id: "no-surveillance",
    title: "Zero workplace surveillance",
    description:
      "No private DMs, keystrokes, screen time, or activity monitoring are ever ingested.",
  },
];
