import type { Metadata } from "next";
import { Button, SectionHeading } from "@/components/wfb";
import { Band, CardGrid, DataTable, Edge, InfoCard, PageIntro, SiteShell, Steps } from "@/components/site";
import { getCopy } from "@/content/cms";
import { pageMetadata } from "@/content/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getCopy("sellPage")).seo);
}

export default async function SellPage() {
  const c = await getCopy("sellPage");
  return (
    <SiteShell section="get-involved">
      <PageIntro
        eyebrow={c.intro.eyebrow}
        title={c.intro.title}
        lead={c.intro.lead || undefined}
        actions={c.intro.button.label ? <Button variant="accent" iconAfter="arrow-right" href={c.intro.button.href}>{c.intro.button.label}</Button> : undefined}
      />
      <Edge from="kraft" to="canvas" />
      <Band ground="canvas">
        <SectionHeading eyebrow={c.rules.eyebrow} title={c.rules.title} lead={c.rules.lead || undefined} />
        <CardGrid>
          {c.ruleCards.map((r) => <InfoCard key={r.title} icon={r.icon || undefined} title={r.title}>{r.text}</InfoCard>)}
        </CardGrid>
      </Band>
      <Edge from="canvas" to="kraft" />
      <Band ground="kraft">
        <SectionHeading eyebrow={c.fees.eyebrow} title={c.fees.title} lead={c.fees.lead || undefined} />
        <DataTable caption={c.feeTable.caption} columns={c.feeTable.columns} rows={c.feeTable.rows} />
      </Band>
      <Edge from="kraft" to="deep" />
      <Band ground="deep">
        <SectionHeading eyebrow={c.howTo.eyebrow} title={c.howTo.title} lead={c.howTo.lead || undefined} />
        <Steps steps={c.steps} />
      </Band>
      <Edge from="deep" to="kraft" />
      <Band ground="kraft" id="apply">
        <SectionHeading eyebrow={c.apply.eyebrow} title={c.apply.title} lead={c.apply.lead || undefined} />
        {c.apply.button.label ? (
          <div className="flex justify-center">
            <Button variant="accent" iconAfter="arrow-right" href={c.apply.button.href}>{c.apply.button.label}</Button>
          </div>
        ) : null}
      </Band>
    </SiteShell>
  );
}
