import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";
import { requireAdmin } from "@/lib/auth";
import { sanityConfigured } from "@/sanity/env";

// The Sanity Studio, where the Market edits the site's words, events, vendors and portal copy.
// Only portal admins reach it; Sanity's own login then decides who can edit.

export { metadata, viewport } from "next-sanity/studio";

export default async function StudioPage() {
  await requireAdmin("/studio");
  if (!sanityConfigured) {
    return (
      <main className="wfb mx-auto max-w-[640px] p-8 font-sans">
        <h1 className="font-display text-[44px] uppercase">Studio not connected</h1>
        <p>Set NEXT_PUBLIC_SANITY_PROJECT_ID (see docs/sanity-setup.md), then reload this page.</p>
      </main>
    );
  }
  return <NextStudio config={config} />;
}
