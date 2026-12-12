import { NextRequest, NextResponse } from "next/server";
import { appendApproval, readApprovals } from "@/lib/store";
import { HumanApprovalRecord } from "@/lib/types";

export async function GET() {
  return NextResponse.json({ approvals: readApprovals() });
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as Omit<HumanApprovalRecord, "id" | "timestamp">;

  const record: HumanApprovalRecord = {
    id: `apr-${Date.now()}`,
    projectId: body.projectId,
    roleName: body.roleName,
    employeeId: body.employeeId,
    employeeName: body.employeeName,
    decision: body.decision,
    approvedBy: body.approvedBy || "Project Lead (Nimbus Retail)",
    note: body.note,
    timestamp: new Date().toISOString(),
  };

  const approvals = appendApproval(record);
  return NextResponse.json({ record, approvals });
}
