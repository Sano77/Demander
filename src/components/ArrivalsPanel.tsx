"use client";
import { ARRIVAL_HUBS, type HubId } from "@/lib/property";
import type { Arrival } from "@/lib/types";
import { Plane, Bus, TrainFront } from "lucide-react";
import { format, startOfDay, addDays } from "date-fns";

const ICONS: Record<string, React.ReactNode> = {
  airport: <Plane className="size-4" />,
  bus: <Bus className="size-4" />,
  train: <TrainFront className="size-4" />,
};

export function ArrivalsPanel({ arrivals }: { arrivals: Arrival[] }) {
  const today = startOfDay(new Date());
  const days = Array.from({ length: 7 }, (_, i) => format(addDays(today, i), "yyyy-MM-dd"));
  const byHubDay: Record<HubId, Record<string, number>> = {} as any;
  for (const hub of ARRIVAL_HUBS) byHubDay[hub.id] = Object.fromEntries(days.map((d) => [d, 0]));
  for (const a of arrivals) {
    const k = a.ts.slice(0, 10);
    if (byHubDay[a.hub]?.[k] !== undefined) byHubDay[a.hub][k] += a.pax;
  }

  return (
    <div className="card">
      <div className="card-title">Arrivals forecast · pax / day</div>
      <div className="space-y-3">
        {ARRIVAL_HUBS.map((h) => {
          const total = days.reduce((s, d) => s + byHubDay[h.id][d], 0);
          const max = Math.max(...days.map((d) => byHubDay[h.id][d]));
          return (
            <div key={h.id}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2 text-sm">
                  <span className="pill pill-blue">{ICONS[h.kind]}</span>
                  <span className="font-medium">{h.name}</span>
                  <span className="text-white/40 text-xs">weight {h.weight}</span>
                </div>
                <span className="text-xs text-white/60">{total.toLocaleString()} pax / 7d</span>
              </div>
              <div className="grid grid-cols-7 gap-1">
                {days.map((d) => {
                  const v = byHubDay[h.id][d];
                  const pct = max ? (v / max) * 100 : 0;
                  return (
                    <div key={d} className="flex flex-col items-center gap-1">
                      <div className="w-full h-14 bg-white/5 rounded relative overflow-hidden">
                        <div className="absolute bottom-0 left-0 right-0 bg-brand-500/70" style={{ height: `${pct}%` }} />
                      </div>
                      <div className="text-[10px] text-white/40">{d.slice(5)}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
