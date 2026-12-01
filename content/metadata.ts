import type { Metadata } from "next";

/** A page's title and description from its SEO fields; blank fields fall back to the site defaults. */
export function pageMetadata(seo: { title?: string; description?: string }, extra: Metadata = {}): Metadata {
  return {
    ...(seo.title ? { title: seo.title } : {}),
    ...(seo.description ? { description: seo.description } : {}),
    ...extra,
  };
}
