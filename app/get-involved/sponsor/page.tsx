import type { Metadata } from "next";
import { Button, SectionHeading } from "@/components/wfb";
import { Band, CardGrid, DataTable, InfoCard, PageIntro, SponsorList, StubForm, SectionedShell } from "@/components/site";
import { getCopy, getSite } from "@/content/cms";
import { pageMetadata } from "@/content/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getCopy("sponsorPage")).seo);
}

export default async function SponsorPage() {
  const [c, sponsors, site] = await Promise.all([getCopy("sponsorPage"), getCopy("sponsors"), getSite()]);
  return (
    <SectionedShell
      section="get-involved"
      layout={c.sections}
      intro={
        <PageIntro eyebrow={c.intro.eyebrow} title={c.intro.title} lead={c.intro.lead || undefined} />
      }
      defs={{
        reasons: {
          ground: "canvas",
          render: () => (
            <Band ground="canvas">
              <SectionHeading eyebrow={c.reasons.eyebrow} title={c.reasons.title} lead={c.reasons.lead || undefined} />
              <CardGrid>
                {c.reasonCards.map((r) => <InfoCard key={r.title} icon={r.icon || undefined} title={r.title}>{r.text}</InfoCard>)}
              </CardGrid>
            </Band>
          ),
        },
        levels: {
          ground: "kraft",
          render: () => (
            <Band ground="kraft">
              <SectionHeading eyebrow={c.levels.eyebrow} title={c.levels.title} lead={c.levels.lead || undefined} />
              <DataTable caption={c.levelTable.caption} columns={c.levelTable.columns} rows={c.levelTable.rows} />
            </Band>
          ),
        },
        sponsors: {
          ground: "canvas",
          render: () => (
            <Band ground="canvas">
              <SectionHeading eyebrow={c.sponsors.eyebrow} title={c.sponsors.title} lead={c.sponsors.lead || undefined} />
              <SponsorList
                tiers={sponsors.tiers}
                emptyText={site.sponsorsEmpty}
                emptyAction={c.sponsors.emptyButton.label ? <Button variant="outline" href={c.sponsors.emptyButton.href}>{c.sponsors.emptyButton.label}</Button> : undefined}
              />
            </Band>
          ),
        },
        enquire: {
          ground: "kraft",
          render: () => (
            <Band ground="kraft" id="enquire">
              <SectionHeading eyebrow={c.enquire.eyebrow} title={c.enquire.title} lead={c.enquire.lead || undefined} />
              <StubForm title={c.enquire.formTitle} fields={c.fields} submitLabel={c.enquire.submitLabel} emailSubject={c.enquire.emailSubject} email={site.email} notice={site.forms} />
            </Band>
          ),
        },
      }}
    />
  );
}
