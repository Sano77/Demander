import type { HubId } from "./property";

export type Arrival = {
  hub: HubId;
  ts: string;
  origin: string;
  carrier?: string;
  code?: string;
  pax: number;
  source: "scheduled" | "estimated" | "forecast";
};

export type EventCategory =
  | "concert"
  | "sport"
  | "conference"
  | "festival"
  | "protest"
  | "politics"
  | "culture"
  | "other";

export type CityEvent = {
  id: string;
  title: string;
  venue: string;
  lat?: number;
  lon?: number;
  start: string;
  end?: string;
  category: EventCategory;
  expectedAttendance: number;
  distanceKm?: number;
  source: string;
  url?: string;
};

export type Competitor = {
  id: string;
  name: string;
  channel: "booking" | "airbnb" | "direct" | "other";
  distanceKm: number;
  rating?: number;
  priceEUR: number;
  availability: "available" | "few-left" | "sold-out";
  ourGapPct?: number;
};

export type DemandDay = {
  date: string;
  arrivalsScore: number;
  eventsScore: number;
  competitorIndex: number;
  weatherScore: number;
  totalDemand: number;
  occupancyForecast: number;
  recommendedPriceEUR: number;
  confidence: number;
  drivers: string[];
};
