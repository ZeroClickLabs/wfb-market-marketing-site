import type { Metadata } from "next";
import { Badge, Button, MarketSchedule, SectionHeading } from "@/components/wfb";
import { Band, EventTickets, FactList, Faq, PageIntro, ScrollTable, SectionedShell } from "@/components/site";
import { RichText } from "@/components/site/RichText";
import { getCopy, getScheduleRows, getSite, getUpcoming } from "@/content/cms";
import { pageMetadata } from "@/content/metadata";

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getCopy("visitPage")).seo);
}

export default async function VisitPage() {
  const [c, site, coming, scheduleRows] = await Promise.all([getCopy("visitPage"), getSite(), getUpcoming(), getScheduleRows()]);
  return (
    <SectionedShell
      section="visit"
      layout={c.sections}
      intro={
        <PageIntro
          eyebrow={c.intro.eyebrow}
          title={c.intro.title}
          lead={c.intro.lead || undefined}
          actions={c.intro.button.label ? <Button variant="accent" size="lg" iconAfter="arrow-right" href={c.intro.button.href}>{c.intro.button.label}</Button> : undefined}
        />
      }
      defs={{
        comingSoon: {
          ground: "canvas",
          when: coming.length > 0,
          render: () => (
            <Band ground="canvas">
              <SectionHeading eyebrow={c.comingSoon.eyebrow} title={c.comingSoon.title} lead={c.comingSoon.lead || undefined} />
              <EventTickets events={coming} />
            </Band>
          ),
        },
        summer: {
          ground: "kraft",
          render: () => (
            <Band ground="kraft">
              <SectionHeading eyebrow={c.summer.eyebrow} title={c.summer.title} lead={c.summer.lead || undefined} />
              {c.summer.badge ? <div className="wfb-row mb-5 justify-center"><Badge tone="info" icon="calendar">{c.summer.badge}</Badge></div> : null}
              <FactList facts={c.summerFacts} />
            </Band>
          ),
        },
        schedule: {
          ground: "canvas",
          render: () => (
            <Band ground="canvas">
              <SectionHeading eyebrow={c.schedule.eyebrow} title={c.schedule.title} lead={c.schedule.lead || undefined} />
              <ScrollTable label={c.schedule.caption}>
                <MarketSchedule rows={scheduleRows} caption={c.schedule.caption} />
              </ScrollTable>
            </Band>
          ),
        },
        faq: {
          ground: "kraft",
          render: () => (
            <Band ground="kraft">
              <SectionHeading eyebrow={c.faq.eyebrow} title={c.faq.title} lead={c.faq.lead || undefined} />
              <Faq items={c.faqs.map((f) => ({ q: f.q, a: <RichText value={f.a} vars={{ email: site.email }} /> }))} />
            </Band>
          ),
        },
      }}
    />
  );
}
