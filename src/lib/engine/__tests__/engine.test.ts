import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Project, RawEmployee } from "@/lib/types";
import { buildEmployeeProfile, parseProjectBrief } from "@/lib/engine/extractor";
import { analyzeProjectStaffing } from "@/lib/engine/matcher";
import { normalizeSkillName } from "@/lib/engine/taxonomy";
import { sanitizeInputText } from "@/lib/engine/guardrails";

const employeesRaw = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "data/employees.json"), "utf-8")
) as RawEmployee[];
const projects = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "data/projects.json"), "utf-8")
) as Project[];

const profiles = employeesRaw.map(buildEmployeeProfile);

// 1. Skill normalization checks
assert.equal(normalizeSkillName("ReactJS"), "React");
assert.equal(normalizeSkillName("React.js"), "React");
assert.equal(normalizeSkillName("ARIMA"), "Time-series forecasting");
assert.equal(normalizeSkillName("PostgreSQL"), "SQL");
assert.equal(normalizeSkillName("Node.js"), "API development");
assert.equal(normalizeSkillName("Power Query"), "Data preparation");
assert.equal(normalizeSkillName("Shopify"), "E-commerce platforms");
assert.equal(normalizeSkillName("Playwright"), "Test automation");

// 2. Guardrail checks (protected attributes & surveillance blocked)
const sanitized = sanitizeInputText("Male engineer, age: 29, from Slack DM logs");
assert.ok(sanitized.flags.length >= 3);
assert.ok(!sanitized.cleanText.includes("Male"));

// 3. Nimbus Retail p001 planted edge cases
const p001 = projects.find((p) => p.id === "p001")!;
const analysis = analyzeProjectStaffing(p001, profiles);

const forecastingPlan = analysis.rolePlans.find(
  (r) => r.role.role === "Forecasting specialist"
)!;
assert.equal(forecastingPlan.selectedCandidate?.employeeId, "e001");
assert.equal(forecastingPlan.selectedCandidate?.isHiddenTalent, true);

const frontendPlan = analysis.rolePlans.find(
  (r) => r.role.role === "Frontend developer"
)!;
assert.equal(frontendPlan.selectedCandidate?.employeeId, "e003");
assert.equal(frontendPlan.selectedCandidate?.isHiddenTalent, true);
assert.ok(
  frontendPlan.unavailableMatches.some((u) => u.employeeId === "e005"),
  "e005 (0% availability) must be flagged in unavailableMatches, not staffed"
);

const retailPlan = analysis.rolePlans.find(
  (r) => r.role.role === "Retail domain expert"
)!;
assert.equal(retailPlan.selectedCandidate?.employeeId, "e004");

const dataEngPlan = analysis.rolePlans.find(
  (r) => r.role.role === "Data engineer"
)!;
assert.equal(dataEngPlan.selectedCandidate?.employeeId, "e002");
assert.equal(dataEngPlan.status, "partial_move");

// 4. Plain-language intake parser produces all 4 Nimbus roles
const parsed = parseProjectBrief(p001.description, p001.name, p001.company);
assert.equal(parsed.roles.length, 4);

// 5. Disputed skills are excluded from matching
const e001Raw = employeesRaw.find((e) => e.id === "e001")!;
const e001Disputed = buildEmployeeProfile({
  ...e001Raw,
  disputed_skills: ["Time-series forecasting"],
});
assert.ok(
  e001Disputed.skills.some(
    (s) => s.skill === "Time-series forecasting" && s.disputedByEmployee === true
  )
);

console.log("All Human Capital Exchange engine assertions passed!");
