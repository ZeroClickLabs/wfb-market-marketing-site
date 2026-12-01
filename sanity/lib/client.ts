import { createClient, type SanityClient } from "next-sanity";
import { apiVersion, dataset, projectId, sanityConfigured } from "../env";

/**
 * Reads published content. A read token is only needed if the dataset is private.
 * Not the API CDN: Next already caches every answer (sanity/lib/fetch.ts), and the CDN can hand back
 * the previous version for a minute after a publish, which Next would then keep for a day.
 */
export const client: SanityClient | null = sanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
      perspective: "published",
      token: process.env.SANITY_API_READ_TOKEN || undefined,
    })
  : null;

/** Writes (the seed script and the admin "Publish profile" button). Server only. */
export function writeClient(): SanityClient | null {
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!sanityConfigured || !token) return null;
  return createClient({ projectId, dataset, apiVersion, useCdn: false, token, perspective: "raw" });
}
