/**
 * Data source adapters.
 *
 * Each adapter falls back to deterministic mock data when credentials are
 * missing. Replace these implementations once API keys are available — the
 * public function signatures are what the dashboard consumes.
 *
 *   BTS arrivals:    https://www.bts.aero (no public API) -> consider
 *                    AviationStack / FlightAware / OpenSky for scheduled flights.
 *                    env: AVIATIONSTACK_KEY
 *   Nivy / trains:   ZSSK + Slovak Lines have no open API; scrape cp.sk or
 *                    use FlixBus GTFS feed. env: GTFS_URL
 *   Events:          Ticketmaster Discovery API (TM_KEY),
 *                    PredictHQ (PHQ_TOKEN) — best aggregator for demand,
 *                    Goout.sk and Bratislava.sk for local.
 *   Competitors:     Booking.com Affiliate / Rapid API "hotels-com" /
 *                    Airbnb scraping via Apify actor. env: APIFY_TOKEN
 *   Weather:         Open-Meteo (no key needed).
 */
import { generateArrivals, generateCompetitors, generateEvents } from "./seed";
import type { Arrival, CityEvent, Competitor } from "./types";

export async function fetchArrivals(daysAhead = 14): Promise<Arrival[]> {
  // TODO: real BTS + ZSSK + FlixBus integration.
  return generateArrivals(daysAhead);
}

export async function fetchEvents(daysAhead = 30): Promise<CityEvent[]> {
  const tmKey = process.env.TICKETMASTER_API_KEY;
  if (tmKey) {
    try {
      const url = new URL("https://app.ticketmaster.com/discovery/v2/events.json");
      url.searchParams.set("apikey", tmKey);
      url.searchParams.set("city", "Bratislava");
      url.searchParams.set("size", "50");
      const r = await fetch(url.toString(), { next: { revalidate: 3600 } });
      if (r.ok) {
        const j = await r.json();
        const items: CityEvent[] = (j._embedded?.events ?? []).map((e: any, i: number) => ({
          id: e.id ?? `tm-${i}`,
          title: e.name,
          venue: e._embedded?.venues?.[0]?.name ?? "Bratislava",
          start: e.dates?.start?.dateTime ?? e.dates?.start?.localDate,
          category: mapTmCategory(e.classifications?.[0]?.segment?.name),
          expectedAttendance: 5000,
          distanceKm: 2,
          source: "ticketmaster",
          url: e.url,
        }));
        if (items.length) return items;
      }
    } catch { /* fall through to mock */ }
  }
  return generateEvents(daysAhead);
}

function mapTmCategory(name?: string): CityEvent["category"] {
  switch ((name || "").toLowerCase()) {
    case "music": return "concert";
    case "sports": return "sport";
    case "arts & theatre": return "culture";
    case "miscellaneous": return "other";
    default: return "other";
  }
}

export async function fetchCompetitors(): Promise<Competitor[]> {
  // TODO: wire Booking affiliate API + Apify Airbnb actor.
  return generateCompetitors();
}
