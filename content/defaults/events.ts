import { argoDefaults, argoPath } from "./argo";
import type { MarketEvent } from "../types";

// The default events. In Sanity each dated event is an "Event" document; the seed script uploads these.
// The Market hasn't opened yet, so the first is Christmas at The Argo.

export const eventDefaults: MarketEvent[] = [
  {
    slug: argoDefaults.slug,
    date: argoDefaults.date,
    market: "winter",
    eyebrow: "Holiday market",
    title: argoDefaults.title,
    start: argoDefaults.start,
    end: argoDefaults.end,
    location: argoDefaults.venue.name,
    address: argoDefaults.venue.address || argoDefaults.venue.mapsQuery,
    description: argoDefaults.subhead,
    whatsOn: argoDefaults.program.filter((p) => p.status === "confirmed").map((p) => p.title),
    href: argoPath(argoDefaults),
  },
];
