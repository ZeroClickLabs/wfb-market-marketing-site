// Sanity connection settings. Until NEXT_PUBLIC_SANITY_PROJECT_ID is set, the site and portal run on
// the default copy in content/defaults and content/copy, which is also what scripts/seed-sanity.ts uploads.

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-11-01";

/** True once a Sanity project is connected. */
export const sanityConfigured = /^[a-z0-9-]+$/.test(projectId);
