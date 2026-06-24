import { NextResponse } from "next/server";
import { fetchArrivals } from "@/lib/sources";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const days = Number(url.searchParams.get("days") ?? 14);
  const data = await fetchArrivals(days);
  return NextResponse.json({ data });
}
