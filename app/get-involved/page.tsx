import type { Metadata } from "next";
import { Button, CircleTile, SectionHeading } from "@/components/wfb";
import { Band, Edge, PageIntro, SiteShell, SponsorList, TileGrid } from "@/components/site";
import { getCopy, getSite } from "@/content/cms";
import { pageMetadata } from "@/content/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getCopy("getInvolvedPage")).seo);
}

export default async function GetInvolvedPage() {
  const [c, sponsors, site] = await Promise.all([getCopy("getInvolvedPage"), getCopy("sponsors"), getSite()]);
  return (
    <SiteShell section="get-involved">
      <PageIntro eyebrow={c.intro.eyebrow} title={c.intro.title} lead={c.intro.lead || undefined} />
      <Edge from="kraft" to="deep" />
      <Band ground="deep">
        <SectionHeading eyebrow={c.ways.eyebrow} title={c.ways.title} lead={c.ways.lead || undefined} />
        <TileGrid>
          {c.wayTiles.map((t) => <CircleTile key={t.label} label={t.label} illustration={t.illustration} tone={t.tone} note={t.note} href={t.href || undefined} />)}
        </TileGrid>
      </Band>
      <Edge from="deep" to="kraft" />
      <Band ground="kraft">
        <SectionHeading eyebrow={c.sponsors.eyebrow} title={c.sponsors.title} lead={c.sponsors.lead || undefined} />
        <SponsorList
          tiers={sponsors.tiers}
          emptyText={site.sponsorsEmpty}
          emptyAction={c.sponsors.emptyButton.label ? <Button variant="outline" iconAfter="arrow-right" href={c.sponsors.emptyButton.href}>{c.sponsors.emptyButton.label}</Button> : undefined}
        />
      </Band>
    </SiteShell>
  );
}
