import { NextRequest, NextResponse } from "next/server";
import { readProjects, writeProjects } from "@/lib/store";
import { parseProjectBrief } from "@/lib/engine/extractor";
import { ProjectRole } from "@/lib/types";

export async function GET() {
  return NextResponse.json({ projects: readProjects() });
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as {
    name?: string;
    company?: string;
    description: string;
    duration_weeks?: number;
    roles?: ProjectRole[];
    save?: boolean;
  };

  if (!body.description?.trim()) {
    return NextResponse.json(
      { error: "Project description is required." },
      { status: 400 }
    );
  }

  const parsed = parseProjectBrief(
    body.description,
    body.name?.trim() || "New Internal Project",
    body.company?.trim() || "Nimbus Retail",
    Number(body.duration_weeks ?? 12)
  );

  if (body.roles && body.roles.length > 0) {
    parsed.roles = body.roles;
  }

  if (body.save) {
    const all = readProjects();
    all.push(parsed);
    writeProjects(all);
  }

  return NextResponse.json({ project: parsed }, { status: 201 });
}
