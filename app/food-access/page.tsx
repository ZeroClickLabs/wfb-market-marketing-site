import type { Metadata } from "next";
import { Badge, SectionHeading } from "@/components/wfb";
import { Band, CardGrid, Faq, InfoCard, PageIntro, Steps, SectionedShell } from "@/components/site";
import { RichText } from "@/components/site/RichText";
import { getCopy, getSite } from "@/content/cms";
import { pageMetadata } from "@/content/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getCopy("foodAccessPage")).seo);
}

export default async function FoodAccessPage() {
  const [c, site] = await Promise.all([getCopy("foodAccessPage"), getSite()]);
  return (
    <SectionedShell
      section="food-access"
      layout={c.sections}
      intro={
        <PageIntro eyebrow={c.intro.eyebrow} title={c.intro.title} lead={c.intro.lead || undefined}>
          {c.intro.badge ? <div className="wfb-row mt-[20px] justify-center"><Badge tone="info" icon="calendar">{c.intro.badge}</Badge></div> : null}
        </PageIntro>
      }
      defs={{
        steps: {
          ground: "sage",
          render: () => (
            <Band ground="sage">
              <SectionHeading eyebrow={c.steps.eyebrow} title={c.steps.title} lead={c.steps.lead || undefined} />
              <Steps steps={c.stepList} />
            </Band>
          ),
        },
        benefits: {
          ground: "deep",
          render: () => (
            <Band ground="deep">
              <SectionHeading eyebrow={c.benefits.eyebrow} title={c.benefits.title} lead={c.benefits.lead || undefined} />
              <CardGrid>
                {c.benefitCards.map((b) => <InfoCard key={b.title} icon={b.icon || undefined} title={b.title}>{b.text}</InfoCard>)}
              </CardGrid>
            </Band>
          ),
        },
        faq: {
          ground: "canvas",
          render: () => (
            <Band ground="canvas">
              <SectionHeading eyebrow={c.faq.eyebrow} title={c.faq.title} lead={c.faq.lead || undefined} />
              <Faq items={c.faqs.map((f) => ({ q: f.q, a: <RichText value={f.a} vars={{ email: site.email }} /> }))} />
            </Band>
          ),
        },
      }}
    />
  );
}
