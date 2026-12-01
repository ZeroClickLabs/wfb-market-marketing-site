import { client } from "./client";

/** How long a cached answer lasts without a webhook. Daily, so date-driven content still rolls over on its own. */
const REVALIDATE = 86400;

/**
 * A cached GROQ query, tagged so /api/revalidate can refresh it when an editor publishes.
 * Returns null when Sanity isn't connected or doesn't answer, so callers fall back to the default copy.
 */
export async function sanityFetch<T>({ query, params = {}, tags }: { query: string; params?: Record<string, unknown>; tags: string[] }): Promise<T | null> {
  if (!client) return null;
  try {
    return await client.fetch<T>(query, params, { next: { revalidate: REVALIDATE, tags: ["sanity", ...tags] } });
  } catch (error) {
    console.error(`[sanity] query failed (${tags.join(", ")}); using the default copy.`, error);
    return null;
  }
}
