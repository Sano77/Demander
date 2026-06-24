import { NextResponse } from "next/server";
import { fetchArrivals, fetchCompetitors, fetchEvents } from "@/lib/sources";
import { forecast } from "@/lib/pricing";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const days = Number(url.searchParams.get("days") ?? 14);
  const [arrivals, events, competitors] = await Promise.all([
    fetchArrivals(days),
    fetchEvents(days + 7),
    fetchCompetitors(),
  ]);
  const data = forecast({ arrivals, events, competitors, daysAhead: days });
  return NextResponse.json({ data });
}
