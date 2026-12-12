import { NextRequest, NextResponse } from "next/server";
import {
  getEmployeeProfiles,
  readRawEmployees,
  writeRawEmployees,
} from "@/lib/store";
import { buildEmployeeProfile } from "@/lib/engine/extractor";
import { sanitizeInputText } from "@/lib/engine/guardrails";
import { RawEmployee } from "@/lib/types";

export async function GET() {
  const profiles = getEmployeeProfiles();
  return NextResponse.json({ employees: profiles });
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as {
    name: string;
    title: string;
    department: string;
    location: string;
    years_at_company?: number;
    availability_percent?: number;
    self_reported_skills?: string[];
    project_history?: string[];
    certifications?: string[];
    raw_cv_text?: string;
  };

  if (!body.name || !body.title) {
    return NextResponse.json(
      { error: "Name and job title are required." },
      { status: 400 }
    );
  }

  const rawList = readRawEmployees();
  const nextId = `e${String(rawList.length + 1).padStart(3, "0")}`;

  const projectLines = [...(body.project_history ?? [])];
  if (body.raw_cv_text?.trim()) {
    const { cleanText } = sanitizeInputText(body.raw_cv_text);
    const sentences = cleanText
      .split(/\n+|(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 6);
    projectLines.push(...sentences);
  }

  const newEmp: RawEmployee = {
    id: nextId,
    name: body.name.trim(),
    title: body.title.trim(),
    department: body.department?.trim() || "Operations",
    location: body.location?.trim() || "Bhopal",
    years_at_company: Number(body.years_at_company ?? 2),
    availability_percent: Math.max(0, Math.min(100, Number(body.availability_percent ?? 50))),
    self_reported_skills: body.self_reported_skills ?? [],
    project_history: projectLines,
    certifications: body.certifications ?? [],
  };

  rawList.push(newEmp);
  writeRawEmployees(rawList);

  const profile = buildEmployeeProfile(newEmp);
  return NextResponse.json({ employee: profile }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const body = (await req.json()) as {
    employeeId: string;
    availability_percent?: number;
    addProjectEvidence?: string;
    addManagerReview?: string;
    addSelfSkill?: string;
    expressInterestProjectId?: string;
    toggleDisputeSkill?: string;
  };

  const rawList = readRawEmployees();
  const idx = rawList.findIndex((e) => e.id === body.employeeId);
  if (idx === -1) {
    return NextResponse.json({ error: "Employee not found." }, { status: 404 });
  }

  const emp = { ...rawList[idx] };
  if (typeof body.availability_percent === "number") {
    emp.availability_percent = Math.max(0, Math.min(100, body.availability_percent));
  }
  if (body.addProjectEvidence?.trim()) {
    const { cleanText } = sanitizeInputText(body.addProjectEvidence.trim());
    emp.project_history = [...emp.project_history, cleanText];
  }
  if (body.addManagerReview?.trim()) {
    const { cleanText } = sanitizeInputText(body.addManagerReview.trim());
    emp.manager_reviews = [...(emp.manager_reviews ?? []), cleanText];
  }
  if (body.addSelfSkill?.trim()) {
    const { cleanText } = sanitizeInputText(body.addSelfSkill.trim());
    if (!emp.self_reported_skills.includes(cleanText)) {
      emp.self_reported_skills = [...emp.self_reported_skills, cleanText];
    }
  }
  if (body.expressInterestProjectId) {
    const curr = new Set(emp.expressed_interest_project_ids ?? []);
    if (curr.has(body.expressInterestProjectId)) {
      curr.delete(body.expressInterestProjectId);
    } else {
      curr.add(body.expressInterestProjectId);
    }
    emp.expressed_interest_project_ids = Array.from(curr);
  }
  if (body.toggleDisputeSkill?.trim()) {
    const target = body.toggleDisputeSkill.trim();
    const curr = new Set(emp.disputed_skills ?? []);
    if (curr.has(target)) {
      curr.delete(target);
    } else {
      curr.add(target);
    }
    emp.disputed_skills = Array.from(curr);
  }

  rawList[idx] = emp;
  writeRawEmployees(rawList);

  return NextResponse.json({ employee: buildEmployeeProfile(emp) });
}
