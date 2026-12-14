// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { NextRequest, NextResponse } from "next/server";
import { getDuneExecutionStatus } from "@/lib/proxy/sources/dune";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ executionId: string }> }
) {
  const params = await context.params;
  try {
    const data = await getDuneExecutionStatus(params.executionId);
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
