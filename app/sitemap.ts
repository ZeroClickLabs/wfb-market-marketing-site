import type { MetadataRoute } from "next";
import { argoPath } from "@/content/defaults/argo";
import { getArgo, getEvents, getMarkets, getSite, getVendors } from "@/content/cms";

const PAGES = ["", "/visit", "/vendors", "/events", "/food-access", "/get-involved", "/get-involved/volunteer", "/get-involved/sell", "/apply", "/get-involved/sponsor", "/contact", "/privacy", "/accessibility"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [site, argo, markets, vendors, events] = await Promise.all([getSite(), getArgo(), getMarkets(), getVendors(), getEvents()]);
  return [
    ...[PAGES[0], argoPath(argo), ...PAGES.slice(1)].map((p) => ({ url: `${site.url}${p}` })),
    // Listed only while there's a Night Market among the markets.
    ...(markets.some((m) => m.id === "night") ? [{ url: `${site.url}/events/night-market` }] : []),
    ...vendors.map((v) => ({ url: `${site.url}/vendors/${v.slug}` })),
    ...events.filter((e) => !e.href).map((e) => ({ url: `${site.url}/events/${e.slug}` })),
  ];
}
