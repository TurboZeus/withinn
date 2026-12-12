import { NextResponse } from "next/server";
import { resetDemoStore } from "@/lib/store";

export async function POST() {
  resetDemoStore();
  return NextResponse.json({ ok: true });
}
