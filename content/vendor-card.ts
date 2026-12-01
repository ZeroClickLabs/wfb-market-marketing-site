import type { VendorCardProps } from "@/components/wfb";
import type { Vendor } from "./types";

export function vendorCardProps(v: Vendor): VendorCardProps {
  return { name: v.name, categories: v.categories, illustration: v.illustration, description: v.description, stall: v.stall, from: v.from, acceptsSnap: v.snap, href: `/vendors/${v.slug}` };
}
