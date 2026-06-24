"use client";
import { Area, AreaChart, Bar, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { DemandDay } from "@/lib/types";

export function DemandChart({ data }: { data: DemandDay[] }) {
  const chart = data.map((d) => ({
    date: d.date.slice(5),
    demand: d.totalDemand,
    arrivals: d.arrivalsScore,
    events: d.eventsScore,
    price: d.recommendedPriceEUR,
    occ: Math.round(d.occupancyForecast * 100),
  }));
  return (
    <div className="card">
      <div className="card-title">14-day demand & recommended price</div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chart}>
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b6cf7" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#3b6cf7" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="date" stroke="#7a849c" fontSize={11} />
            <YAxis yAxisId="L" stroke="#7a849c" fontSize={11} />
            <YAxis yAxisId="R" orientation="right" stroke="#a98cf7" fontSize={11} />
            <Tooltip contentStyle={{ background: "#0f1525", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10 }} />
            <Area yAxisId="L" dataKey="demand" stroke="#3b6cf7" fill="url(#g1)" name="Demand" />
            <Bar yAxisId="L" dataKey="events" fill="#f59e0b" name="Events" opacity={0.7} />
            <Bar yAxisId="L" dataKey="arrivals" fill="#10b981" name="Arrivals" opacity={0.6} />
            <Line yAxisId="R" type="monotone" dataKey="price" stroke="#c4b5fd" strokeWidth={2} dot={false} name="€ Price" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
