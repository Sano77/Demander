# Demander

AI-driven dynamic pricing & demand forecasting dashboard for **Vysoka Apartments**, Vysoká 20, Bratislava.

## What it does

Predicts demand for short-term accommodation in Bratislava Old Town by combining:

- **Arrivals** into the city: BTS airport, AS Nivy bus terminal, Hlavná stanica, Petržalka stanica (pax volumes, weighted by hub).
- **Mass events** that pull crowds: concerts, sport, festivals, conferences, protests, political summits, cultural events.
- **Competitor pricing & availability** for hotels/apartments within ~1 km (Booking, Airbnb).
- Day-of-week and seasonality factors.

The pricing engine (`src/lib/pricing.ts`) blends these into a daily demand index, projects an occupancy curve for the 6 units, and produces a recommended nightly rate within configurable bounds.

## Run

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Architecture

```
src/
  lib/property.ts     – Vysoka Apartments config (rooms, base/min/max, hubs)
  lib/types.ts        – Arrival / Event / Competitor / DemandDay
  lib/pricing.ts      – Demand scoring + AI price recommendation
  lib/sources.ts      – Adapter layer (real APIs with mock fallback)
  lib/seed.ts         – Deterministic mock generators
  app/api/*           – /arrivals, /events, /competitors, /forecast
  app/page.tsx        – Server-rendered dashboard
  components/*        – KPIs, chart, tables, panels, autopilot controls
```

## Plugging in real data

All adapters in `src/lib/sources.ts` fall back to deterministic mock data
when env vars are missing. To go live, set any subset of:

| Source                  | Env var                | Notes                                                   |
| ----------------------- | ---------------------- | ------------------------------------------------------- |
| BTS flight schedules    | `AVIATIONSTACK_KEY`    | AviationStack / FlightAware / OpenSky API               |
| Bus/train arrivals      | `GTFS_URL`             | FlixBus GTFS feed; ZSSK scrape via cp.sk                |
| Events                  | `TICKETMASTER_API_KEY` | Already wired; PredictHQ recommended for spike forecast |
| Competitor rates        | `APIFY_TOKEN`          | Apify Booking + Airbnb actor                            |
| Weather                 | (none)                 | Open-Meteo                                              |

## AI autopilot

The right-side card lets the operator:

1. Toggle auto-apply (push rates to channels).
2. Cap max increase / decrease vs base price.
3. See driver attribution per night (events, arrivals, weekend, season).

Single-night changes >25% require human approval until 30 days of A/B data is collected.

## Roadmap

- [ ] Channel-manager integration (Booking, Airbnb, Smoobu/Hospitable).
- [ ] Pace pickup data — how bookings are filling vs same-day-last-year.
- [ ] Per-unit pricing (different bedrooms).
- [ ] LLM driver explainer ("why this price tonight?").
- [ ] A/B framework for price elasticity calibration.
- [ ] Slack/email alerts on demand spikes >2σ.
