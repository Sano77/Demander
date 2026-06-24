"use client";
import type { CityEvent } from "@/lib/types";
import { Music, Trophy, Megaphone, Landmark, PartyPopper, Mic2 } from "lucide-react";

const ICON: Record<string, React.ReactNode> = {
  concert: <Music className="size-3.5" />,
  festival: <PartyPopper className="size-3.5" />,
  sport: <Trophy className="size-3.5" />,
  conference: <Mic2 className="size-3.5" />,
  protest: <Megaphone className="size-3.5" />,
  politics: <Landmark className="size-3.5" />,
  culture: <PartyPopper className="size-3.5" />,
  other: <PartyPopper className="size-3.5" />,
};

const PILL: Record<string, string> = {
  concert: "pill-violet",
  festival: "pill-violet",
  sport: "pill-green",
  conference: "pill-blue",
  protest: "pill-red",
  politics: "pill-amber",
  culture: "pill-blue",
  other: "pill-blue",
};

export function EventsPanel({ events }: { events: CityEvent[] }) {
  return (
    <div className="card">
      <div className="card-title">Mass events – next 30 days</div>
      <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
        {events.map((e) => (
          <div key={e.id} className="flex items-start justify-between gap-3 p-2.5 rounded-lg hover:bg-white/[0.04] border border-transparent hover:border-white/5">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className={`pill ${PILL[e.category]}`}>{ICON[e.category]} {e.category}</span>
                <span className="font-medium truncate">{e.title}</span>
              </div>
              <div className="text-xs text-white/50 mt-0.5">
                {new Date(e.start).toLocaleString("sk-SK", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                {" · "}{e.venue}
                {e.distanceKm !== undefined && <> · {e.distanceKm.toFixed(1)} km</>}
              </div>
            </div>
            <div className="text-right text-xs whitespace-nowrap">
              <div className="font-semibold">{(e.expectedAttendance / 1000).toFixed(1)}k</div>
              <div className="text-white/40">{e.source}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
