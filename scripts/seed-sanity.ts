// Uploads the site's default copy to Sanity: every page and setting, Christmas at The Argo, the markets
// and events, and the vendor guides from the portal's database.
//
//   npm run sanity:seed            add whatever's missing; never changes what editors have written
//   npm run sanity:seed -- --dry   show what would be written, without writing
//
// Needs NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN (an Editor token) in .env.local.
// The guides also need NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY; without them they're skipped.
//
// Safe to run again: documents that exist only get fields they don't have yet (new fields added in
// code), so it's also how a new field's default copy reaches Sanity.

import { createClient, type SanityClient } from "@sanity/client";
import { createClient as createSupabase } from "@supabase/supabase-js";
import { SINGLETONS } from "@/content/registry";
import { marketDefaults } from "@/content/defaults/markets";
import { eventDefaults } from "@/content/defaults/events";
import { toSanity } from "@/sanity/lib/merge";
import { apiVersion, dataset, projectId, sanityConfigured } from "@/sanity/env";

const dry = process.argv.includes("--dry");

type Doc = { _id: string; _type: string } & Record<string, unknown>;

async function upsert(client: SanityClient | null, doc: Doc) {
  if (!client) {
    console.log(`  would write ${doc._id}`);
    return;
  }
  const { _id, _type, ...fields } = doc;
  const existing = await client.getDocument(_id);
  if (!existing) {
    await client.create(doc);
    console.log(`  created ${_id}`);
    return;
  }
  const missing = Object.fromEntries(Object.entries(fields).filter(([k, v]) => v !== undefined && existing[k] === undefined));
  if (Object.keys(missing).length) {
    await client.patch(_id).setIfMissing(missing).commit();
    console.log(`  ${_id}: added ${Object.keys(missing).join(", ")}`);
  } else {
    console.log(`  ${_id}: up to date (type ${_type})`);
  }
}

async function guidesFromSupabase(): Promise<Doc[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    console.log("  Supabase isn't configured here, so no guides were copied.");
    return [];
  }
  const db = createSupabase(url, key, { auth: { persistSession: false } });
  const [{ data: guides, error }, { data: markets }] = await Promise.all([
    db.from("guides").select("id, title, body, market_id, sort, published"),
    db.from("markets").select("id, kind"),
  ]);
  if (error) throw error;
  const kind = new Map((markets ?? []).map((m) => [m.id as string, m.kind as string]));
  return (guides ?? []).map((g) => ({
    _id: `guide-${g.id}`,
    _type: "guide",
    title: g.title,
    body: g.body,
    marketKind: g.market_id ? kind.get(g.market_id) ?? "" : "",
    sort: g.sort ?? 0,
    published: g.published ?? true,
  }));
}

async function main() {
  if (!sanityConfigured) throw new Error("Set NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local first (see docs/sanity-setup.md).");
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!dry && !token) throw new Error("Set SANITY_API_WRITE_TOKEN in .env.local (an Editor token from sanity.io/manage → API → Tokens).");
  const client = dry ? null : createClient({ projectId, dataset, apiVersion, token, useCdn: false });
  console.log(`${dry ? "Dry run for" : "Seeding"} ${projectId}/${dataset}`);

  console.log("Markets");
  for (const [i, m] of marketDefaults.entries()) {
    await upsert(client, { _id: `market-${m.id}`, _type: "market", marketId: m.id, name: m.name, when: m.when, hours: m.hours, where: m.where, note: m.note || undefined, blurb: m.blurb, href: m.href, status: m.status, order: i });
  }

  console.log("Events");
  for (const e of eventDefaults) {
    await upsert(client, {
      _id: `event-${e.slug}`,
      _type: "event",
      title: e.title,
      slug: { _type: "slug", current: e.slug },
      date: e.date,
      market: e.market,
      eyebrow: e.eyebrow,
      start: e.start,
      end: e.end,
      location: e.location,
      address: e.address,
      description: e.description,
      whatsOn: e.whatsOn,
      rainOrShine: e.rainOrShine ?? false,
      href: e.href,
    });
  }

  console.log("Vendor guides");
  for (const g of await guidesFromSupabase()) await upsert(client, g);

  // Site settings goes last: its existence tells the site the content has been seeded, so until then
  // the site keeps using the defaults rather than showing half-empty collections.
  console.log("Pages and settings");
  const ids = Object.keys(SINGLETONS).sort((a, b) => (a === "siteSettings" ? 1 : b === "siteSettings" ? -1 : 0));
  for (const id of ids) {
    const body = toSanity(SINGLETONS[id as keyof typeof SINGLETONS].defaults) as Record<string, unknown>;
    await upsert(client, { ...body, _id: id, _type: id });
  }
  console.log(dry ? "Nothing was written." : "Done. Open /studio to edit.");
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
