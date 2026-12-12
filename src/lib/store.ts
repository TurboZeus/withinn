import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  EmployeeProfile,
  HumanApprovalRecord,
  Project,
  RawEmployee,
} from "@/lib/types";
import { buildEmployeeProfile } from "@/lib/engine/extractor";
import seedEmployees from "../../data/employees.json";
import seedProjects from "../../data/projects.json";

const LOCAL_DATA_DIR = path.join(process.cwd(), "data");
const TMP_DATA_DIR = path.join(os.tmpdir(), "talentlens-data");

interface MemoryStore {
  employees?: RawEmployee[];
  projects?: Project[];
  approvals?: HumanApprovalRecord[];
}

const globalStore = globalThis as typeof globalThis & {
  __talentlensMemory?: MemoryStore;
};

function getMemory(): MemoryStore {
  if (!globalStore.__talentlensMemory) {
    globalStore.__talentlensMemory = {};
  }
  return globalStore.__talentlensMemory;
}

function activeDataDir(): string {
  return process.env.VERCEL === "1" ? TMP_DATA_DIR : LOCAL_DATA_DIR;
}

function readJsonWithFallback<T>(filename: string, seed: T): T {
  const dir = activeDataDir();
  const target = path.join(dir, filename);
  if (fs.existsSync(target)) {
    try {
      return JSON.parse(fs.readFileSync(target, "utf-8")) as T;
    } catch {
      // Fallback to bundled seed
    }
  }
  return structuredClone(seed);
}

function writeJsonSafe<T>(filename: string, payload: T): void {
  const dirs = process.env.VERCEL === "1" ? [TMP_DATA_DIR] : [LOCAL_DATA_DIR, TMP_DATA_DIR];
  for (const dir of dirs) {
    try {
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, filename), JSON.stringify(payload, null, 2), "utf-8");
      return;
    } catch {
      // Try next writable location
    }
  }
}

export function readRawEmployees(): RawEmployee[] {
  const mem = getMemory();
  if (!mem.employees) {
    mem.employees = readJsonWithFallback<RawEmployee[]>(
      "employees.json",
      seedEmployees as RawEmployee[]
    );
  }
  return mem.employees;
}

export function writeRawEmployees(employees: RawEmployee[]): void {
  const mem = getMemory();
  mem.employees = employees;
  writeJsonSafe("employees.json", employees);
}

export function getEmployeeProfiles(): EmployeeProfile[] {
  return readRawEmployees().map(buildEmployeeProfile);
}

export function readProjects(): Project[] {
  const mem = getMemory();
  if (!mem.projects) {
    mem.projects = readJsonWithFallback<Project[]>(
      "projects.json",
      seedProjects as Project[]
    );
  }
  return mem.projects;
}

export function writeProjects(projects: Project[]): void {
  const mem = getMemory();
  mem.projects = projects;
  writeJsonSafe("projects.json", projects);
}

export function readApprovals(): HumanApprovalRecord[] {
  const mem = getMemory();
  if (!mem.approvals) {
    mem.approvals = readJsonWithFallback<HumanApprovalRecord[]>("approvals.json", []);
  }
  return mem.approvals;
}

export function appendApproval(record: HumanApprovalRecord): HumanApprovalRecord[] {
  const existing = readApprovals();
  const filtered = existing.filter(
    (r) => !(r.projectId === record.projectId && r.roleName === record.roleName)
  );
  const next = [record, ...filtered];
  const mem = getMemory();
  mem.approvals = next;
  writeJsonSafe("approvals.json", next);
  return next;
}

export function resetDemoStore(): void {
  const employees = structuredClone(seedEmployees as RawEmployee[]);
  const projects = structuredClone(seedProjects as Project[]);
  const mem = getMemory();
  mem.employees = employees;
  mem.projects = projects;
  mem.approvals = [];
  writeJsonSafe("employees.json", employees);
  writeJsonSafe("projects.json", projects);
  writeJsonSafe("approvals.json", []);
}
