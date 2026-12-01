import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button, Logo, Notice, SectionHeading } from "@/components/wfb";
import { Band, CardGrid, EventTickets, FactList, InfoCard, PageIntro, SectionedShell, ButtonRow } from "@/components/site";
import { getCopy, getEvents, getMarkets, upcoming } from "@/content/cms";
import { pageMetadata } from "@/content/metadata";

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getCopy("nightMarketPage")).seo);
}

export default async function NightMarketPage() {
  const [c, markets, events] = await Promise.all([getCopy("nightMarketPage"), getMarkets(), getEvents()]);
  // The page exists only while there's a Night Market among the markets.
  const night = markets.find((m) => m.id === "night");
  if (!night) notFound();
  const dates = upcoming(events.filter((e) => e.market === "night"));
  return (
    <SectionedShell
      section="events"
      theme="dark"
      layout={c.sections}
      intro={
        <PageIntro
          eyebrow={c.eyebrow}
          title={c.title}
          lead={night.blurb}
          art={<Logo variant="night" width={360} label="Night Market, Whitefish Bay Farmers Market" />}
        >
          <FactList
            facts={[
              { icon: "calendar", label: c.whenLabel, value: night.when },
              { icon: "clock", label: c.hoursLabel, value: night.hours },
              { icon: "map-pin", label: c.whereLabel, value: night.where },
            ]}
          />
        </PageIntro>
      }
      defs={{
        dates: {
          ground: "canvas",
          render: () => (
            <Band ground="canvas">
              <SectionHeading eyebrow={c.dates.eyebrow} title={c.dates.title} lead={c.dates.lead || undefined} />
              {dates.length ? <EventTickets events={dates} /> : (
                <Notice tone="info" title={c.noDates.title}>{c.noDates.text}</Notice>
              )}
            </Band>
          ),
        },
        plans: {
          ground: "kraft",
          render: () => (
            <Band ground="kraft">
              <SectionHeading eyebrow={c.plans.eyebrow} title={c.plans.title} lead={c.plans.lead || undefined} />
              <CardGrid>
                {c.planCards.map((p) => <InfoCard key={p.title} icon={p.icon || undefined} title={p.title}>{p.text}</InfoCard>)}
              </CardGrid>
              {c.allButton.label ? (
                <ButtonRow>
                  <Button variant="outline" iconAfter="arrow-right" href={c.allButton.href}>{c.allButton.label}</Button>
                </ButtonRow>
              ) : null}
            </Band>
          ),
        },
      }}
    />
  );
}
