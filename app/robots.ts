import type { MetadataRoute } from "next";
import { getSite } from "@/content/cms";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const site = await getSite();
  // The vendor portal, partner area, admin, Studio and login are private.
  return { rules: { userAgent: "*", allow: "/", disallow: ["/portal", "/admin", "/partner", "/studio", "/login", "/auth"] }, sitemap: `${site.url}/sitemap.xml` };
}
