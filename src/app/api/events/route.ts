import { NextResponse } from "next/server";
import { fetchEvents } from "@/lib/sources";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const days = Number(url.searchParams.get("days") ?? 30);
  const data = await fetchEvents(days);
  return NextResponse.json({ data });
}
