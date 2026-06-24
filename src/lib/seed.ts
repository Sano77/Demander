import { addDays, formatISO, startOfDay } from "date-fns";
import type { Arrival, CityEvent, Competitor } from "./types";
import { ARRIVAL_HUBS } from "./property";

// Deterministic pseudo-random so the dashboard is stable across renders.
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const BTS_ORIGINS = [
  ["London LTN", "Ryanair", "FR"],
  ["London STN", "Ryanair", "FR"],
  ["Dublin", "Ryanair", "FR"],
  ["Brussels CRL", "Ryanair", "FR"],
  ["Milan BGY", "Ryanair", "FR"],
  ["Rome CIA", "Ryanair", "FR"],
  ["Paris BVA", "Ryanair", "FR"],
  ["Manchester", "Ryanair", "FR"],
  ["Edinburgh", "Ryanair", "FR"],
  ["Tel Aviv", "Wizz Air", "W6"],
  ["Skopje", "Wizz Air", "W6"],
  ["Sofia", "Wizz Air", "W6"],
  ["Larnaca", "Wizz Air", "W6"],
  ["Istanbul SAW", "Pegasus", "PC"],
];

const NIVY_ORIGINS = [
  ["Wien (Flixbus)", "FlixBus"],
  ["Praha (Regiojet)", "RegioJet"],
  ["Budapest (Flixbus)", "FlixBus"],
  ["Brno (Regiojet)", "RegioJet"],
  ["Košice (Slovak Lines)", "Slovak Lines"],
  ["München (Flixbus)", "FlixBus"],
  ["Berlin (Flixbus)", "FlixBus"],
  ["Krakow (Flixbus)", "FlixBus"],
];

const HLAVNA_ORIGINS = [
  ["EC Praha", "ZSSK", "EC279"],
  ["RJ Praha", "RegioJet", "RJ1003"],
  ["EX Košice", "ZSSK", "EX608"],
  ["REX Žilina", "ZSSK", "REX1812"],
  ["EN Kyiv", "ZSSK", "EN40406"],
];

const PETRZALKA_ORIGINS = [
  ["S60 Wien Hbf", "ZSSK/ÖBB", "S60"],
  ["REX Wien", "ÖBB", "REX7"],
  ["Os Kittsee", "ZSSK", "Os2107"],
];

export function generateArrivals(daysAhead = 14, startSeed = 42): Arrival[] {
  const rnd = mulberry32(startSeed);
  const out: Arrival[] = [];
  const today = startOfDay(new Date());

  for (let d = 0; d < daysAhead; d++) {
    const day = addDays(today, d);
    const weekday = day.getDay();
    const isWeekend = weekday === 5 || weekday === 6 || weekday === 0;
    const peakMul = isWeekend ? 1.25 : 1.0;

    // BTS - 18-32 flights/day, avg ~150 pax
    const flights = Math.round((18 + rnd() * 14) * peakMul);
    for (let i = 0; i < flights; i++) {
      const o = BTS_ORIGINS[Math.floor(rnd() * BTS_ORIGINS.length)];
      const hour = 5 + Math.floor(rnd() * 19);
      const ts = new Date(day);
      ts.setHours(hour, Math.floor(rnd() * 60));
      out.push({
        hub: "bts",
        ts: formatISO(ts),
        origin: o[0],
        carrier: o[1],
        code: `${o[2]}${1000 + Math.floor(rnd() * 8999)}`,
        pax: 110 + Math.floor(rnd() * 80),
        source: d === 0 ? "scheduled" : d < 3 ? "estimated" : "forecast",
      });
    }

    // Nivy - 40-70 buses/day
    const buses = Math.round((40 + rnd() * 30) * peakMul);
    for (let i = 0; i < buses; i++) {
      const o = NIVY_ORIGINS[Math.floor(rnd() * NIVY_ORIGINS.length)];
      const hour = 4 + Math.floor(rnd() * 20);
      const ts = new Date(day);
      ts.setHours(hour, Math.floor(rnd() * 60));
      out.push({
        hub: "nivy",
        ts: formatISO(ts),
        origin: o[0],
        carrier: o[1],
        pax: 30 + Math.floor(rnd() * 35),
        source: d === 0 ? "scheduled" : "forecast",
      });
    }

    // Hlavná - 30-50 trains
    const trains = Math.round((30 + rnd() * 20) * peakMul);
    for (let i = 0; i < trains; i++) {
      const o = HLAVNA_ORIGINS[Math.floor(rnd() * HLAVNA_ORIGINS.length)];
      const hour = 5 + Math.floor(rnd() * 18);
      const ts = new Date(day);
      ts.setHours(hour, Math.floor(rnd() * 60));
      out.push({
        hub: "hlavna",
        ts: formatISO(ts),
        origin: o[0],
        carrier: o[1],
        code: o[2],
        pax: 80 + Math.floor(rnd() * 220),
        source: d === 0 ? "scheduled" : "forecast",
      });
    }

    // Petržalka - 20-35
    const ptrains = Math.round((20 + rnd() * 15) * peakMul);
    for (let i = 0; i < ptrains; i++) {
      const o = PETRZALKA_ORIGINS[Math.floor(rnd() * PETRZALKA_ORIGINS.length)];
      const hour = 5 + Math.floor(rnd() * 18);
      const ts = new Date(day);
      ts.setHours(hour, Math.floor(rnd() * 60));
      out.push({
        hub: "petrzalka",
        ts: formatISO(ts),
        origin: o[0],
        carrier: o[1],
        code: o[2],
        pax: 40 + Math.floor(rnd() * 90),
        source: d === 0 ? "scheduled" : "forecast",
      });
    }
  }
  return out;
}

const SEED_EVENTS: Omit<CityEvent, "id" | "start" | "end">[] = [
  { title: "Slovan Bratislava vs Sparta Praha", venue: "Tehelné Pole", category: "sport", expectedAttendance: 22000, distanceKm: 3, source: "manual", lat: 48.1611, lon: 17.1369 },
  { title: "Imagine Dragons – Mercury Tour", venue: "Tipos Aréna", category: "concert", expectedAttendance: 10000, distanceKm: 2.5, source: "ticketmaster", lat: 48.1611, lon: 17.1369 },
  { title: "Bratislava Marathon", venue: "Staré Mesto", category: "sport", expectedAttendance: 14000, distanceKm: 0.5, source: "manual", lat: 48.1486, lon: 17.1077 },
  { title: "EU Council Informal Summit", venue: "Reduta", category: "politics", expectedAttendance: 4000, distanceKm: 0.6, source: "manual" },
  { title: "Pohoda in the City", venue: "Tyršovo nábrežie", category: "festival", expectedAttendance: 18000, distanceKm: 1.2, source: "festival" },
  { title: "STU Career Days", venue: "STU FEI", category: "conference", expectedAttendance: 3500, distanceKm: 2, source: "manual" },
  { title: "Protest – platy v školstve", venue: "Námestie SNP", category: "protest", expectedAttendance: 8000, distanceKm: 0.4, source: "news" },
  { title: "Bratislavské mestské dni", venue: "Hviezdoslavovo nám.", category: "culture", expectedAttendance: 25000, distanceKm: 0.3, source: "manual" },
  { title: "Devín Slovan Handball Cup", venue: "Ondrej Nepela Arena", category: "sport", expectedAttendance: 6000, distanceKm: 3.1, source: "manual" },
  { title: "AI Slovakia Conference", venue: "Refinery Gallery", category: "conference", expectedAttendance: 1500, distanceKm: 4, source: "manual" },
];

export function generateEvents(daysAhead = 30, seed = 7): CityEvent[] {
  const rnd = mulberry32(seed);
  const today = startOfDay(new Date());
  return SEED_EVENTS.map((e, i) => {
    const offset = Math.floor(rnd() * daysAhead);
    const start = addDays(today, offset);
    start.setHours(18 + Math.floor(rnd() * 4));
    const end = new Date(start);
    end.setHours(start.getHours() + 3);
    return {
      ...e,
      id: `evt-${i}-${offset}`,
      start: formatISO(start),
      end: formatISO(end),
    };
  }).sort((a, b) => a.start.localeCompare(b.start));
}

export function generateCompetitors(): Competitor[] {
  const items: Competitor[] = [
    { id: "c1", name: "Marrol's Boutique Hotel", channel: "booking", distanceKm: 0.4, rating: 9.3, priceEUR: 178, availability: "few-left" },
    { id: "c2", name: "Aplend City Hotel Michalska", channel: "booking", distanceKm: 0.2, rating: 9.0, priceEUR: 124, availability: "available" },
    { id: "c3", name: "Apartments Old Town Centre", channel: "airbnb", distanceKm: 0.3, rating: 4.85, priceEUR: 95, availability: "available" },
    { id: "c4", name: "Loft on Panská", channel: "airbnb", distanceKm: 0.5, rating: 4.92, priceEUR: 110, availability: "few-left" },
    { id: "c5", name: "Hotel Devín", channel: "booking", distanceKm: 0.6, rating: 8.6, priceEUR: 134, availability: "available" },
    { id: "c6", name: "Studio Vysoká", channel: "airbnb", distanceKm: 0.05, rating: 4.78, priceEUR: 82, availability: "available" },
    { id: "c7", name: "Roset Boutique Hotel", channel: "booking", distanceKm: 0.7, rating: 9.4, priceEUR: 195, availability: "sold-out" },
    { id: "c8", name: "Apartments Obchodná", channel: "airbnb", distanceKm: 0.3, rating: 4.7, priceEUR: 78, availability: "available" },
  ];
  return items;
}

ARRIVAL_HUBS; // ref to keep import in TS server during build
