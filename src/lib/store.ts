import fs from "node:fs";
import path from "node:path";
import {
  EmployeeProfile,
  HumanApprovalRecord,
  Project,
  RawEmployee,
} from "@/lib/types";
import { buildEmployeeProfile } from "@/lib/engine/extractor";

const DATA_DIR = path.join(process.cwd(), "data");
const EMPLOYEES_PATH = path.join(DATA_DIR, "employees.json");
const PROJECTS_PATH = path.join(DATA_DIR, "projects.json");
const APPROVALS_PATH = path.join(DATA_DIR, "approvals.json");

export function readRawEmployees(): RawEmployee[] {
  const raw = fs.readFileSync(EMPLOYEES_PATH, "utf-8");
  return JSON.parse(raw) as RawEmployee[];
}

export function writeRawEmployees(employees: RawEmployee[]): void {
  fs.writeFileSync(EMPLOYEES_PATH, JSON.stringify(employees, null, 2), "utf-8");
}

export function getEmployeeProfiles(): EmployeeProfile[] {
  return readRawEmployees().map(buildEmployeeProfile);
}

export function readProjects(): Project[] {
  const raw = fs.readFileSync(PROJECTS_PATH, "utf-8");
  return JSON.parse(raw) as Project[];
}

export function writeProjects(projects: Project[]): void {
  fs.writeFileSync(PROJECTS_PATH, JSON.stringify(projects, null, 2), "utf-8");
}

export function readApprovals(): HumanApprovalRecord[] {
  if (!fs.existsSync(APPROVALS_PATH)) return [];
  const raw = fs.readFileSync(APPROVALS_PATH, "utf-8");
  return JSON.parse(raw) as HumanApprovalRecord[];
}

export function appendApproval(record: HumanApprovalRecord): HumanApprovalRecord[] {
  const existing = readApprovals();
  const filtered = existing.filter(
    (r) => !(r.projectId === record.projectId && r.roleName === record.roleName)
  );
  const next = [record, ...filtered];
  fs.writeFileSync(APPROVALS_PATH, JSON.stringify(next, null, 2), "utf-8");
  return next;
}
