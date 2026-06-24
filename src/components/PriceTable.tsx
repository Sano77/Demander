"use client";
import type { DemandDay } from "@/lib/types";
import { PROPERTY } from "@/lib/property";

export function PriceTable({ data }: { data: DemandDay[] }) {
  return (
    <div className="card overflow-x-auto">
      <div className="card-title">AI recommended nightly rate</div>
      <table className="data">
        <thead>
          <tr>
            <th>Date</th>
            <th>Occ.</th>
            <th>Demand</th>
            <th>Comp idx</th>
            <th>Base</th>
            <th>Recommended</th>
            <th>Δ vs base</th>
            <th>Confidence</th>
            <th>Drivers</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => {
            const delta = ((d.recommendedPriceEUR - PROPERTY.basePriceEUR) / PROPERTY.basePriceEUR) * 100;
            return (
              <tr key={d.date}>
                <td className="font-medium">{d.date}</td>
                <td>{Math.round(d.occupancyForecast * 100)}%</td>
                <td>{d.totalDemand.toFixed(1)}</td>
                <td>{d.competitorIndex.toFixed(2)}</td>
                <td className="text-white/50">€{PROPERTY.basePriceEUR}</td>
                <td className="font-semibold text-emerald-300">€{d.recommendedPriceEUR}</td>
                <td className={delta >= 0 ? "text-emerald-300" : "text-rose-300"}>{delta >= 0 ? "+" : ""}{delta.toFixed(0)}%</td>
                <td>
                  <div className="h-1.5 w-20 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-500" style={{ width: `${Math.round(d.confidence * 100)}%` }} />
                  </div>
                </td>
                <td className="text-xs text-white/60 max-w-sm">{d.drivers.slice(0, 3).join(" · ") || "—"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
