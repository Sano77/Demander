export const PROPERTY = {
  name: "Vysoka Apartments",
  address: "Vysoká 20, 811 06 Bratislava, Slovakia",
  lat: 48.1497,
  lon: 17.1080,
  units: 6,
  basePriceEUR: 89,
  minPriceEUR: 55,
  maxPriceEUR: 240,
  currency: "EUR",
} as const;

export const ARRIVAL_HUBS = [
  { id: "bts", name: "BTS Letisko M. R. Štefánika", kind: "airport", weight: 1.0, distanceKm: 9 },
  { id: "nivy", name: "AS Nivy", kind: "bus", weight: 0.7, distanceKm: 2 },
  { id: "hlavna", name: "Hlavná stanica", kind: "train", weight: 0.6, distanceKm: 2 },
  { id: "petrzalka", name: "Petržalka stanica", kind: "train", weight: 0.35, distanceKm: 5 },
] as const;

export type HubId = (typeof ARRIVAL_HUBS)[number]["id"];
