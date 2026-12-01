import { writeClient } from "@/sanity/lib/client";
import type { PortalVendor } from "./types";
import { instagramHandle, websiteUrl } from "@/lib/apply/schema";

// "Approve and publish" in the admin: the vendor's profile goes to Sanity as a draft Vendor, so an
// editor can add a photo and the finishing touches before pressing Publish in the Studio. Fields an
// editor has already set (photo, illustration, stall, one-line description) are kept.

const ILLUSTRATION: Record<string, string> = { produce: "tomato", bakery: "bread", flowers: "sunflower", prepared: "bread", crafts: "sunflower", meat: "carrots", dairy: "apple", other: "carrots" };

const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80) || "vendor";
const firstSentence = (s: string) => (s.match(/^[^.!?]+[.!?]/)?.[0] ?? s).trim().slice(0, 200);

export type PublishResult = "sent" | "off" | "failed";

/** Creates or refreshes the vendor's draft in Sanity. "off" when Sanity writes aren't set up. */
export async function sendVendorDraft(v: PortalVendor): Promise<PublishResult> {
  const client = writeClient();
  if (!client) return "off";
  try {
    const id = `vendor-${v.id}`;
    const [draft, published] = await Promise.all([client.getDocument(`drafts.${id}`), client.getDocument(id)]);
    const base = (draft ?? published ?? {}) as Record<string, unknown>;
    await client.createOrReplace({
      ...base,
      _id: `drafts.${id}`,
      _type: "vendor",
      supabaseId: v.id,
      name: v.name,
      slug: base.slug ?? { _type: "slug", current: slugify(v.name) },
      categories: v.categories,
      illustration: base.illustration ?? ILLUSTRATION[v.categories[0] ?? "other"] ?? "tomato",
      description: base.description || firstSentence(v.description),
      about: v.description,
      products: v.products,
      from: v.town,
      // The vendor's links come from the portal when they've given them. Their phone there is
      // private, so public contact details are only ever added by an editor in the Studio.
      website: websiteUrl(v.website) || base.website,
      instagram: instagramHandle(v.instagram) || base.instagram,
    });
    return "sent";
  } catch (e) {
    console.error("Sending a vendor profile to Sanity failed:", e instanceof Error ? e.message : e);
    return "failed";
  }
}

/**
 * When a vendor is deleted: their Vendor in Sanity (published and any draft) goes too, so they leave the
 * public Vendors page. "off" when Sanity writes aren't set up; vendors added only in the Studio aren't touched.
 */
export async function removeVendorFromSanity(vendorId: string): Promise<PublishResult> {
  const client = writeClient();
  if (!client) return "off";
  try {
    const id = `vendor-${vendorId}`;
    await client.transaction().delete(id).delete(`drafts.${id}`).commit();
    return "sent";
  } catch (e) {
    console.error("[sanity] couldn't remove the vendor", e);
    return "failed";
  }
}
