"use client";
import type { Competitor } from "@/lib/types";
import { PROPERTY } from "@/lib/property";

const AVAIL: Record<string, string> = {
  available: "pill-green",
  "few-left": "pill-amber",
  "sold-out": "pill-red",
};

export function CompetitorPanel({ competitors, ourPrice }: { competitors: Competitor[]; ourPrice: number }) {
  const sorted = [...competitors].sort((a, b) => a.distanceKm - b.distanceKm);
  return (
    <div className="card">
      <div className="card-title">Competitors – live rates within 1 km</div>
      <div className="text-xs text-white/50 mb-3">Our recommended tonight: <span className="text-emerald-300 font-semibold">€{ourPrice}</span> · base €{PROPERTY.basePriceEUR}</div>
      <table className="data">
        <thead>
          <tr><th>Property</th><th>Channel</th><th>Distance</th><th>Rating</th><th>Price</th><th>Status</th><th>Gap</th></tr>
        </thead>
        <tbody>
          {sorted.map((c) => {
            const gap = ((ourPrice - c.priceEUR) / c.priceEUR) * 100;
            return (
              <tr key={c.id}>
                <td className="font-medium">{c.name}</td>
                <td className="capitalize text-white/60">{c.channel}</td>
                <td>{c.distanceKm.toFixed(2)} km</td>
                <td>{c.rating?.toFixed(2) ?? "—"}</td>
                <td className="font-semibold">€{c.priceEUR}</td>
                <td><span className={`pill ${AVAIL[c.availability]}`}>{c.availability}</span></td>
                <td className={gap >= 0 ? "text-emerald-300" : "text-rose-300"}>{gap >= 0 ? "+" : ""}{gap.toFixed(0)}%</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
