import { Header } from "@/components/Header";
import { KpiBar } from "@/components/KpiBar";
import { DemandChart } from "@/components/DemandChart";
import { PriceTable } from "@/components/PriceTable";
import { ArrivalsPanel } from "@/components/ArrivalsPanel";
import { EventsPanel } from "@/components/EventsPanel";
import { CompetitorPanel } from "@/components/CompetitorPanel";
import { AiOverride } from "@/components/AiOverride";
import { fetchArrivals, fetchCompetitors, fetchEvents } from "@/lib/sources";
import { forecast } from "@/lib/pricing";

export const dynamic = "force-dynamic";

export default async function Page() {
  const [arrivals, events, competitors] = await Promise.all([
    fetchArrivals(14),
    fetchEvents(30),
    fetchCompetitors(),
  ]);
  const fc = forecast({ arrivals, events, competitors, daysAhead: 14 });
  const tonight = fc[0]?.recommendedPriceEUR ?? 0;

  return (
    <main className="max-w-[1500px] mx-auto px-6 py-8">
      <Header />
      <KpiBar forecast={fc} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <div className="lg:col-span-2 space-y-4">
          <DemandChart data={fc} />
          <PriceTable data={fc} />
        </div>
        <div className="space-y-4">
          <AiOverride />
          <EventsPanel events={events} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ArrivalsPanel arrivals={arrivals} />
        <CompetitorPanel competitors={competitors} ourPrice={tonight} />
      </div>

      <footer className="text-xs text-white/40 mt-8 text-center">
        Demander v0.1 · data sources: BTS schedules, AS Nivy, ZSSK, Ticketmaster, Booking, Airbnb · all values shown are forecasts.
      </footer>
    </main>
  );
}
