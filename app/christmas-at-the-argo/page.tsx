import type { Metadata } from "next";
import { Fragment, type ReactNode } from "react";
import { Button, Notice } from "@/components/wfb";
import { SiteShell } from "@/components/site";
import { cx } from "@/components/wfb/utils";
import { ArgoHero } from "@/components/argo/ArgoHero";
import { ARGO_ROOT } from "@/components/argo/styles";
import { MakersSection, ProgramSection, SponsorsSection, StorySection, StripeEdge, UpdatesSection, VillageSection, VisitSection, type ArgoGround } from "@/components/argo/parts";
import { argoPath, type Argo } from "@/content/defaults/argo";
import type { SiteSettings } from "@/content/defaults/site";
import { getArgo, getSite } from "@/content/cms";
import { formatDate, formatTimeRange, isPast, toMarketISO } from "@/content/format";
import { fill } from "@/sanity/fields";

// Recheck daily so the page switches to its thank-you state after the event.
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const [argo, site] = await Promise.all([getArgo(), getSite()]);
  const when = `${formatDate(argo.date)} · ${formatTimeRange(argo.start, argo.end)}`;
  const title = `${argo.title} · ${formatDate(argo.date)}`;
  return {
    title: { absolute: title },
    description: fill(argo.copy.seoDescription, { when, venue: argo.venue.name, admission: argo.admission }),
    alternates: { canonical: argoPath(argo) },
    openGraph: { title, description: argo.subhead, url: argoPath(argo), siteName: site.name, type: "website" },
    twitter: { card: "summary_large_image", title, description: argo.subhead },
  };
}

/** schema.org Event, so search engines and social tools pick up the date, place and price. */
function EventJsonLd({ argo, site }: { argo: Argo; site: SiteSettings }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: argo.title,
    description: argo.subhead,
    startDate: toMarketISO(argo.date, argo.start),
    endDate: toMarketISO(argo.date, argo.end),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    isAccessibleForFree: true,
    location: {
      "@type": "Place",
      name: argo.venue.name,
      address: { "@type": "PostalAddress", streetAddress: argo.venue.address || undefined, addressLocality: "Whitefish Bay", addressRegion: "WI", addressCountry: "US" },
    },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock", url: `${site.url}${argoPath(argo)}` },
    organizer: { "@type": "Organization", name: site.legalName, url: site.url },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const FOOTER_GROUND: Record<ArgoGround, string> = {
  cream: "[&_.wfb-footer>.wfb-edge-wrap]:bg-argo-cream!",
  green: "[&_.wfb-footer>.wfb-edge-wrap]:bg-argo-green!",
  red: "[&_.wfb-footer>.wfb-edge-wrap]:bg-argo-red!",
};

export default async function ArgoPage() {
  const [argo, site] = await Promise.all([getArgo(), getSite()]);
  const past = isPast(argo.date);
  const c = argo.copy.past;
  const notice = past ? (
    <Notice tone="info" title={fill(c.title, { date: formatDate(argo.date, { year: true }) })} action={<Button variant="outline" size="sm" href="/events">{c.button}</Button>}>
      {c.text}
    </Notice>
  ) : undefined;

  // The event page's sections, in the editor's order. The holiday stripe sits between them, except
  // above the sponsors, which close the page.
  const defs: Record<string, { ground: ArgoGround; when?: boolean; node: ReactNode }> = {
    story: { ground: "cream", node: <StorySection /> },
    program: { ground: "green", node: <ProgramSection /> },
    makers: { ground: "cream", node: <MakersSection /> },
    village: { ground: "red", node: <VillageSection /> },
    visit: { ground: "cream", node: <VisitSection /> },
    updates: { ground: "green", when: !past, node: <UpdatesSection /> },
    sponsors: { ground: "cream", when: argo.sponsors.length > 0, node: <SponsorsSection /> },
  };
  const shown = argo.sections.filter((s) => s.show && defs[s.key] && defs[s.key].when !== false);
  const last = shown.length ? defs[shown[shown.length - 1].key].ground : "red";

  return (
    <SiteShell
      section="events"
      newsletter={false}
      notice={notice}
      // The Market footer's wave sits on whichever holiday ground ends the page.
      className={cx("[&_.wfb-footer>.wfb-edge-wrap]:bg-none!", FOOTER_GROUND[last])}
    >
      <EventJsonLd argo={argo} site={site} />
      <div className={ARGO_ROOT}>
        <ArgoHero argo={argo} past={past} />
        {shown.map((s, i) => (
          <Fragment key={s.key}>
            {i && s.key !== "sponsors" ? <StripeEdge /> : null}
            {defs[s.key].node}
          </Fragment>
        ))}
      </div>
    </SiteShell>
  );
}
