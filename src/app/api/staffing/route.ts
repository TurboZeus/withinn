import { NextRequest, NextResponse } from "next/server";
import { getEmployeeProfiles, readApprovals, readProjects } from "@/lib/store";
import { parseProjectBrief } from "@/lib/engine/extractor";
import { analyzeProjectStaffing } from "@/lib/engine/matcher";
import { Project } from "@/lib/types";

export async function POST(req: NextRequest) {
  const body = (await req.json()) as {
    projectId?: string;
    project?: Project;
    description?: string;
    name?: string;
    company?: string;
  };

  const profiles = getEmployeeProfiles();
  const projects = readProjects();

  let targetProject: Project | undefined;
  if (body.project) {
    targetProject = body.project;
  } else if (body.projectId) {
    targetProject = projects.find((p) => p.id === body.projectId);
  } else if (body.description?.trim()) {
    targetProject = parseProjectBrief(
      body.description,
      body.name || "Nimbus Retail Brief",
      body.company || "Nimbus Retail"
    );
  }

  if (!targetProject) {
    return NextResponse.json({ error: "Project not found or empty." }, { status: 404 });
  }

  const analysis = analyzeProjectStaffing(targetProject, profiles);
  const approvals = readApprovals().filter((a) => a.projectId === targetProject.id);

  return NextResponse.json({ analysis, approvals });
}
