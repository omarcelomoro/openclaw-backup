import { NextResponse } from "next/server";
import { getMissionControlHealth } from "@/lib/mission-control-health";

export async function GET() {
  return NextResponse.json(await getMissionControlHealth());
}
