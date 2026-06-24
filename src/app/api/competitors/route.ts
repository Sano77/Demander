import { NextResponse } from "next/server";
import { fetchCompetitors } from "@/lib/sources";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await fetchCompetitors();
  return NextResponse.json({ data });
}
