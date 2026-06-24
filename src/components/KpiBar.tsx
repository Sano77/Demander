"use client";
import type { DemandDay } from "@/lib/types";
import { TrendingUp, BedDouble, Euro, Activity } from "lucide-react";

export function KpiBar({ forecast }: { forecast: DemandDay[] }) {
  const next7 = forecast.slice(0, 7);
  const avgOcc = next7.reduce((s, d) => s + d.occupancyForecast, 0) / Math.max(1, next7.length);
  const avgPrice = next7.reduce((s, d) => s + d.recommendedPriceEUR, 0) / Math.max(1, next7.length);
  const revPar = avgOcc * avgPrice;
  const peak = next7.reduce((m, d) => (d.totalDemand > m.totalDemand ? d : m), next7[0]);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <Card icon={<BedDouble className="size-4" />} label="Avg occupancy (7d)" value={`${Math.round(avgOcc * 100)}%`} accent="pill-green" />
      <Card icon={<Euro className="size-4" />} label="Avg recommended ADR" value={`€${avgPrice.toFixed(0)}`} accent="pill-blue" />
      <Card icon={<TrendingUp className="size-4" />} label="Forecast RevPAR" value={`€${revPar.toFixed(0)}`} accent="pill-violet" />
      <Card icon={<Activity className="size-4" />} label="Peak demand day" value={peak ? peak.date.slice(5) : "—"} accent="pill-amber" />
    </div>
  );
}

function Card({ icon, label, value, accent }: { icon: React.ReactNode; label: string; value: string; accent: string }) {
  return (
    <div className="card">
      <div className="card-title">
        <span className={`pill ${accent}`}>{icon}</span>
        {label}
      </div>
      <div className="kpi">{value}</div>
    </div>
  );
}
