import { addDays, format, startOfDay } from "date-fns";
import { ARRIVAL_HUBS, PROPERTY } from "./property";
import type { Arrival, CityEvent, Competitor, DemandDay } from "./types";

const HUB_WEIGHTS: Record<string, number> = Object.fromEntries(
  ARRIVAL_HUBS.map((h) => [h.id, h.weight]),
);

// Fraction of arrived pax that realistically search for ANY accommodation in
// Old Town. Calibrated against historical occupancy; tune in admin.
const BASE_CONVERSION = 0.012;

function eventScore(events: CityEvent[], dateKey: string): { score: number; drivers: string[] } {
  const drivers: string[] = [];
  let score = 0;
  for (const e of events) {
    if (!e.start.startsWith(dateKey)) continue;
    const distance = e.distanceKm ?? 5;
    const proximity = Math.max(0.2, 1.4 - distance / 5);
    const cat: Partial<Record<CityEvent["category"], number>> = {
      concert: 1.0, festival: 1.1, sport: 0.9, conference: 0.7,
      politics: 0.55, protest: 0.4, culture: 0.6, other: 0.4,
    };
    const w = cat[e.category] ?? 0.5;
    const s = (e.expectedAttendance / 1000) * w * proximity;
    score += s;
    if (s > 1) drivers.push(`${e.title} (${e.category}, ${Math.round(e.expectedAttendance / 1000)}k)`);
  }
  return { score, drivers };
}

function arrivalsScore(arrivals: Arrival[], dateKey: string): number {
  let total = 0;
  for (const a of arrivals) {
    if (!a.ts.startsWith(dateKey)) continue;
    total += a.pax * (HUB_WEIGHTS[a.hub] ?? 0.5);
  }
  return total * BASE_CONVERSION;
}

function competitorIndex(competitors: Competitor[]): number {
  if (!competitors.length) return 1;
  const close = competitors.filter((c) => c.distanceKm < 0.8);
  const avg = close.reduce((s, c) => s + c.priceEUR, 0) / close.length;
  // soldOutPressure - if many competitors sold out, demand is high
  const soldFrac = close.filter((c) => c.availability === "sold-out").length / close.length;
  const fewFrac = close.filter((c) => c.availability === "few-left").length / close.length;
  return (avg / PROPERTY.basePriceEUR) * (1 + soldFrac * 0.3 + fewFrac * 0.1);
}

function dayOfWeekFactor(d: Date): number {
  const w = d.getDay(); // 0 Sun ... 6 Sat
  return [0.9, 0.85, 0.88, 0.95, 1.1, 1.25, 1.15][w];
}

function seasonality(d: Date): number {
  const m = d.getMonth(); // 0-11
  return [0.85, 0.85, 0.95, 1.0, 1.1, 1.2, 1.25, 1.25, 1.15, 1.05, 0.9, 1.1][m];
}

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

export type ForecastInput = {
  arrivals: Arrival[];
  events: CityEvent[];
  competitors: Competitor[];
  daysAhead?: number;
};

export function forecast({ arrivals, events, competitors, daysAhead = 14 }: ForecastInput): DemandDay[] {
  const out: DemandDay[] = [];
  const today = startOfDay(new Date());
  const compIdx = competitorIndex(competitors);

  for (let d = 0; d < daysAhead; d++) {
    const day = addDays(today, d);
    const key = format(day, "yyyy-MM-dd");
    const arr = arrivalsScore(arrivals, key);
    const { score: ev, drivers: evDrivers } = eventScore(events, key);
    const dowF = dayOfWeekFactor(day);
    const seas = seasonality(day);
    const weather = 1.0; // wire to Open-Meteo later

    // Composite demand: arrivals (volume) + events (spike) modulated by DOW/season.
    const demandRaw = (arr * 1.0 + ev * 1.4) * dowF * seas * weather;
    const occupancyForecast = clamp(0.45 + Math.tanh(demandRaw / 20) * 0.55, 0.4, 0.99);

    // Pricing: anchor to competitor index + occupancy elasticity.
    const elasticity = 1 + (occupancyForecast - 0.7) * 1.4;
    let price = PROPERTY.basePriceEUR * compIdx * elasticity;
    // Event multiplier bumps premium nights harder.
    if (ev > 5) price *= 1.15;
    if (ev > 15) price *= 1.12;
    price = clamp(Math.round(price / 5) * 5, PROPERTY.minPriceEUR, PROPERTY.maxPriceEUR);

    const drivers: string[] = [];
    if (dowF >= 1.15) drivers.push(day.getDay() === 5 || day.getDay() === 6 ? "Weekend uplift" : "DOW uplift");
    if (seas >= 1.15) drivers.push("Peak season");
    if (compIdx > 1.1) drivers.push(`Competitor index ${compIdx.toFixed(2)}`);
    drivers.push(...evDrivers.slice(0, 3));
    if (arr > 8) drivers.push(`High arrivals (${Math.round(arr * 100) / 100} signal)`);

    out.push({
      date: key,
      arrivalsScore: Math.round(arr * 100) / 100,
      eventsScore: Math.round(ev * 100) / 100,
      competitorIndex: Math.round(compIdx * 100) / 100,
      weatherScore: weather,
      totalDemand: Math.round(demandRaw * 100) / 100,
      occupancyForecast: Math.round(occupancyForecast * 100) / 100,
      recommendedPriceEUR: price,
      confidence: clamp(0.55 + (14 - d) * 0.03, 0.4, 0.95),
      drivers,
    });
  }
  return out;
}
