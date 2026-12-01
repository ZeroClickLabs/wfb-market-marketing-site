import type { Metadata } from "next";
import { Button, CircleTile, Hero, SectionHeading } from "@/components/wfb";
import { ButtonRow, EventTickets, SectionedShell, TileGrid } from "@/components/site";
import { ArgoPromo } from "@/components/argo/ArgoPromo";
import { getArgo, getCopy, getSite, getUpcoming } from "@/content/cms";
import { promoShowing } from "@/content/defaults/argo";
import { fill } from "@/sanity/fields";
import { pageMetadata } from "@/content/metadata";

// Recheck once a day so past events and the holiday feature drop off on their own.
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getCopy("homePage")).seo);
}

export default async function Home() {
  const [c, site, coming, argo] = await Promise.all([getCopy("homePage"), getSite(), getUpcoming(), getArgo()]);
  return (
    <SectionedShell
      opening="hero"
      layout={c.sections}
      intro={
        <Hero
          script={fill(c.hero.script, { opening: site.opening.toLowerCase() })}
          title={c.hero.title}
          sub={c.hero.sub}
          actions={c.hero.button.label ? [
            <Button key="a" variant="outline" size="lg" iconAfter="arrow-right" href={c.hero.button.href}>{c.hero.button.label}</Button>,
          ] : []}
        />
      }
      defs={{
        // Sits at the top of the kraft band, straight above "What you'll find" when that follows.
        argoPromo: {
          ground: "kraft",
          when: promoShowing(argo),
          render: () => (
            <section className="wfb-section wfb-section-kraft wfb-grain pt-10 pb-0 max-desktop:pt-7">
              <div className="wfb-container"><ArgoPromo /></div>
            </section>
          ),
        },
        find: {
          ground: "kraft",
          render: () => (
            <section className="wfb-section wfb-section-kraft wfb-grain pt-10 max-desktop:pt-7">
              <div className="wfb-container">
                <SectionHeading eyebrow={c.find.eyebrow} title={c.find.title} lead={c.find.lead || undefined} />
                <TileGrid compact>
                  {c.whatYoullFind.map((t) => <CircleTile key={t.label} label={t.label} illustration={t.illustration} tone={t.tone} note={t.note} />)}
                </TileGrid>
                {c.find.button.label ? (
                  <ButtonRow>
                    <Button variant="outline" iconAfter="arrow-right" href={c.find.button.href}>{c.find.button.label}</Button>
                  </ButtonRow>
                ) : null}
              </div>
            </section>
          ),
        },
        explore: {
          ground: "deep",
          render: () => (
            <section className="wfb-section wfb-section-deep wfb-on-deep pt-7">
              <div className="wfb-container">
                <SectionHeading eyebrow={c.explore.eyebrow} title={c.explore.title} lead={c.explore.lead || undefined} />
                <TileGrid>
                  {c.exploreTiles.map((t) => <CircleTile key={t.label} label={t.label} illustration={t.illustration} tone={t.tone} note={t.note} href={t.href || undefined} />)}
                </TileGrid>
              </div>
            </section>
          ),
        },
        events: {
          ground: "canvas",
          render: () => (
            <section className="wfb-section wfb-grain pt-7">
              <div className="wfb-container">
                <SectionHeading eyebrow={c.events.eyebrow} title={c.events.title} lead={c.events.lead || undefined} />
                {coming.length ? <EventTickets events={coming.slice(0, 4)} /> : null}
                {c.events.button.label ? (
                  <ButtonRow>
                    <Button variant="outline" iconAfter="arrow-right" href={c.events.button.href}>{c.events.button.label}</Button>
                  </ButtonRow>
                ) : null}
              </div>
            </section>
          ),
        },
      }}
    />
  );
}
