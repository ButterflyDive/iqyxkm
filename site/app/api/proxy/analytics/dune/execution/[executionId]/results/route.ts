// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { NextRequest, NextResponse } from "next/server";
import { getDuneExecutionResults } from "@/lib/proxy/sources/dune";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ executionId: string }> }
) {
  const params = await context.params;
  try {
    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get("limit") || "1000", 10);
    
    const data = await getDuneExecutionResults(params.executionId, limit);
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
