import type { Metadata } from "next";
import { SectionHeading } from "@/components/wfb";
import { Band, CardGrid, InfoCard, PageIntro, StubForm, SectionedShell } from "@/components/site";
import { getCopy, getSite } from "@/content/cms";
import { pageMetadata } from "@/content/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getCopy("contactPage")).seo);
}

export default async function ContactPage() {
  const [c, site] = await Promise.all([getCopy("contactPage"), getSite()]);
  return (
    <SectionedShell
      layout={c.sections}
      intro={
        <PageIntro eyebrow={c.intro.eyebrow} title={c.intro.title} lead={c.intro.lead || undefined} />
      }
      defs={{
        ways: {
          ground: "canvas",
          render: () => (
            <Band ground="canvas">
              <h2 className="sr-only">{c.waysHeading}</h2>
              <CardGrid min={240}>
                <InfoCard icon="mail" title={c.email.title} action={<a className="wfb-btn wfb-btn-link" href={`mailto:${site.email}`}>{site.email}</a>}>{c.email.text}</InfoCard>
                <InfoCard icon="tent" title={c.inPerson.title}>{c.inPerson.text}</InfoCard>
                <InfoCard icon="map-pin" title={c.post.title}>{site.mailingAddress.map((l) => <span key={l} className="block">{l}</span>)}</InfoCard>
                <InfoCard icon="instagram" title={c.instagram.title} action={<a className="wfb-btn wfb-btn-link" href={site.social.instagram}>{c.instagram.linkLabel}</a>}>{c.instagram.text}</InfoCard>
              </CardGrid>
            </Band>
          ),
        },
        message: {
          ground: "kraft",
          render: () => (
            <Band ground="kraft" id="message">
              <SectionHeading eyebrow={c.message.eyebrow} title={c.message.title} lead={c.message.lead || undefined} />
              <StubForm title={c.message.formTitle} fields={c.fields} submitLabel={c.message.submitLabel} emailSubject={c.message.emailSubject} email={site.email} notice={site.forms} />
            </Band>
          ),
        },
      }}
    />
  );
}
