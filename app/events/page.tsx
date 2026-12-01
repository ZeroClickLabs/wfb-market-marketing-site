import type { Metadata } from "next";
import { Button, MarketSchedule, Notice, SectionHeading } from "@/components/wfb";
import { Band, CardGrid, EventTickets, MarketCard, PageIntro, ScrollTable, SectionedShell } from "@/components/site";
import { ArgoPromo } from "@/components/argo/ArgoPromo";
import { getArgo, getCopy, getMarkets, getScheduleRows, getUpcoming } from "@/content/cms";
import { promoShowing } from "@/content/defaults/argo";
import { pageMetadata } from "@/content/metadata";

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getCopy("eventsPage")).seo);
}

export default async function EventsPage() {
  const [c, argo, coming, markets, scheduleRows] = await Promise.all([getCopy("eventsPage"), getArgo(), getUpcoming(), getMarkets(), getScheduleRows()]);
  const promo = promoShowing(argo);
  const others = coming.filter((e) => !(promo && e.slug === argo.slug));
  return (
    <SectionedShell
      section="events"
      layout={c.sections}
      intro={<PageIntro eyebrow={c.intro.eyebrow} title={c.intro.title} lead={c.intro.lead || undefined} />}
      defs={{
        next: {
          ground: "canvas",
          render: () => (
            <Band ground="canvas" id="coming-up">
              <SectionHeading eyebrow={c.next.eyebrow} title={c.next.title} lead={c.next.lead || undefined} />
              <ArgoPromo />
              {others.length ? <EventTickets events={others} rainOrShine={c.eventPage.rainOrShine} /> : null}
              {!promo && !others.length ? (
                <Notice tone="info" title={c.noDates.title} action={c.noDates.button.label ? <Button variant="outline" size="sm" href={c.noDates.button.href}>{c.noDates.button.label}</Button> : undefined}>
                  {c.noDates.text}
                </Notice>
              ) : null}
            </Band>
          ),
        },
        markets: {
          ground: "deep",
          render: () => (
            <Band ground="deep">
              <SectionHeading eyebrow={c.markets.eyebrow} title={c.markets.title} lead={c.markets.lead || undefined} />
              <CardGrid min={250}>
                {markets.map((m) => <MarketCard key={m.id} market={m} copy={c.marketCard} />)}
              </CardGrid>
            </Band>
          ),
        },
        board: {
          ground: "kraft",
          render: () => (
            <Band ground="kraft">
              <SectionHeading eyebrow={c.board.eyebrow} title={c.board.title} lead={c.board.lead || undefined} />
              <ScrollTable label={c.board.caption}>
                <MarketSchedule rows={scheduleRows} caption={c.board.caption} />
              </ScrollTable>
            </Band>
          ),
        },
      }}
    />
  );
}
