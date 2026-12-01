import { cache } from "react";
import { instagramHandle, websiteUrl } from "@/lib/apply/schema";
import { sanityFetch } from "@/sanity/lib/fetch";
import { applyDoc } from "@/sanity/lib/merge";
import { imageUrl } from "@/sanity/lib/image";
import { sanityConfigured } from "@/sanity/env";
import { todayISO } from "./format";
import { SINGLETONS, type CopyOf, type SingletonId } from "./registry";
import { marketDefaults } from "./defaults/markets";
import { eventDefaults } from "./defaults/events";
import { vendorDefaults } from "./defaults/vendors";
import type { Market, MarketEvent, Vendor } from "./types";
import type { Category, IllustrationName, MarketId } from "@/components/wfb";

// Everything the site and portal read from Sanity, cached and tagged (see sanity/lib/fetch.ts).
// Each getter answers with the default copy while Sanity isn't connected or hasn't been seeded,
// so the site never renders empty.

/** One singleton (a page, Site settings, Christmas at The Argo…), in its default copy's shape. */
export const getCopy = cache(async <K extends SingletonId>(id: K): Promise<CopyOf<K>> => {
  const doc = await sanityFetch<Record<string, unknown>>({ query: `*[_id == $id][0]`, params: { id }, tags: [id] });
  return applyDoc(SINGLETONS[id].defaults as CopyOf<K> & object, doc);
});

export const getSite = () => getCopy("siteSettings");
export const getArgo = () => getCopy("argoEvent");

/**
 * A collection of documents. Until Site settings exists the content hasn't been seeded, so the
 * defaults stand in; after that an empty collection really is empty.
 */
async function collection<T>(type: string, projection: string, defaults: T[], order = "_createdAt asc"): Promise<T[]> {
  const res = await sanityFetch<{ seeded: boolean; items: T[] }>({
    query: `{ "seeded": defined(*[_id == "siteSettings"][0]._id), "items": *[_type == $type && !(_id in path("drafts.**"))] | order(${order}) ${projection} }`,
    params: { type },
    tags: [type, "siteSettings"],
  });
  return res?.seeded ? res.items : defaults;
}

// ---- Markets ------------------------------------------------------------------------------------

type MarketDoc = Omit<Market, "id"> & { id: string };

export const getMarkets = cache(async (): Promise<Market[]> => {
  const docs = await collection<MarketDoc>("market", `{ "id": marketId, name, when, hours, where, note, blurb, href, status }`, marketDefaults, "order asc, _createdAt asc");
  return docs.map((m) => ({ ...m, id: m.id as MarketId, note: m.note ?? "", status: m.status === "confirmed" ? "confirmed" : "planned" }));
});

export async function getScheduleRows() {
  return (await getMarkets()).map((m) => ({ market: m.name, market_id: m.id, when: m.when, hours: m.hours, where: m.where, note: m.note }));
}

// ---- Events -------------------------------------------------------------------------------------

type EventDoc = Omit<MarketEvent, "status" | "market"> & { market: string; status?: { tone?: string; title?: string; text?: string } };

export const getEvents = cache(async (): Promise<MarketEvent[]> => {
  const docs = await collection<EventDoc>(
    "event",
    `{ "slug": slug.current, date, market, title, start, end, location, address, description, "whatsOn": coalesce(whatsOn, []), rainOrShine, href, eyebrow, status }`,
    eventDefaults,
    "date asc",
  );
  return docs
    .filter((e) => e.slug && e.date)
    .map((e) => ({
      ...e,
      market: e.market as MarketId,
      href: e.href || undefined,
      eyebrow: e.eyebrow || undefined,
      status: e.status?.title ? { tone: (e.status.tone as "info" | "warning" | "danger") || "info", title: e.status.title, text: e.status.text ?? "" } : undefined,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
});

export function upcoming(items: MarketEvent[], today = todayISO()) {
  return items.filter((e) => e.date >= today);
}

export async function getUpcoming() {
  return upcoming(await getEvents());
}

export async function getEvent(slug: string) {
  return (await getEvents()).find((e) => e.slug === slug);
}

export { eventHref } from "./format";

// ---- Vendors ------------------------------------------------------------------------------------

type VendorDoc = Omit<Vendor, "image"> & { image?: Parameters<typeof imageUrl>[0] };

export const getVendors = cache(async (): Promise<Vendor[]> => {
  const docs = await collection<VendorDoc>(
    "vendor",
    `{ "slug": slug.current, supabaseId, name, "categories": coalesce(categories, []), illustration, description, about, "products": coalesce(products, []), from, stall, snap, "markets": coalesce(markets, []), image, email, phone, website, instagram }`,
    vendorDefaults as VendorDoc[],
    "name asc",
  );
  return docs
    .filter((v) => v.slug && v.name)
    .map((v) => ({
      ...v,
      categories: (v.categories?.length ? v.categories : ["other"]) as Category[],
      illustration: (v.illustration || "tomato") as IllustrationName,
      description: v.description ?? "",
      about: v.about ?? "",
      from: v.from ?? "",
      image: typeof v.image === "string" ? v.image : imageUrl(v.image, 900),
      email: v.email?.trim() || undefined,
      phone: v.phone?.trim() || undefined,
      website: v.website ? websiteUrl(v.website) : undefined,
      instagram: v.instagram ? instagramHandle(v.instagram) || undefined : undefined,
    }));
});

export async function getVendor(slug: string) {
  return (await getVendors()).find((v) => v.slug === slug);
}

// ---- Categories ---------------------------------------------------------------------------------

/** Category labels by key, from Site settings. */
export async function getCategoryLabels(): Promise<Record<Category, string>> {
  const site = await getSite();
  return Object.fromEntries(site.categories.map((c) => [c.key, c.label])) as Record<Category, string>;
}

// ---- Guides (vendor portal) ---------------------------------------------------------------------

export interface CmsGuide {
  id: string;
  title: string;
  body: string;
  /** Which kind of market it's for; empty means every market. */
  marketKind: string;
}

/** The portal's guides from Sanity, or null when Sanity isn't connected (the portal then uses Supabase's). */
export async function getCmsGuides(): Promise<CmsGuide[] | null> {
  if (!sanityConfigured) return null;
  const res = await sanityFetch<{ seeded: boolean; items: CmsGuide[] }>({
    query: `{ "seeded": defined(*[_id == "siteSettings"][0]._id), "items": *[_type == "guide" && published != false && !(_id in path("drafts.**"))] | order(sort asc, _createdAt asc) { "id": _id, title, "body": coalesce(body, ""), "marketKind": coalesce(marketKind, "") } }`,
    tags: ["guide", "siteSettings"],
  });
  return res?.seeded ? res.items : null;
}
