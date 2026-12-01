import type { Metadata } from "next";
import { Badge, Icon, SectionHeading } from "@/components/wfb";
import { Band, CardGrid, InfoCard, PageIntro, StubForm, type FieldSpec, SectionedShell } from "@/components/site";
import { getCopy, getSite } from "@/content/cms";
import { pageMetadata } from "@/content/metadata";
import { fill } from "@/sanity/fields";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getCopy("volunteerPage")).seo);
}

export default async function VolunteerPage() {
  const [c, site] = await Promise.all([getCopy("volunteerPage"), getSite()]);
  // The "What would you like to do?" checkboxes offer every job listed on the page.
  const jobs = [...c.argoJobs.map((j) => fill(c.argoJobOption, { job: j.title })), ...c.summerJobs.map((j) => fill(c.summerJobOption, { job: j.title }))];
  const fields = c.fields.map((f): FieldSpec => (f.kind === "checkboxes" && f.name === "jobs" ? { ...f, options: jobs } : f));
  return (
    <SectionedShell
      section="get-involved"
      layout={c.sections}
      intro={
        <PageIntro eyebrow={c.intro.eyebrow} title={c.intro.title} lead={c.intro.lead || undefined} />
      }
      defs={{
        argo: {
          ground: "canvas",
          render: () => (
            <Band ground="canvas">
              <SectionHeading eyebrow={c.argo.eyebrow} title={c.argo.title} lead={c.argo.lead || undefined} />
              {c.argo.badge ? <div className="wfb-row mb-5 justify-center"><Badge tone="info" icon="calendar">{c.argo.badge}</Badge></div> : null}
              <CardGrid>
                {c.argoJobs.map((j) => (
                  <InfoCard key={j.title} icon={j.icon || undefined} title={j.title} meta={j.time ? <span><Icon name="clock" size={16} />{j.time}</span> : undefined}>{j.text}</InfoCard>
                ))}
              </CardGrid>
            </Band>
          ),
        },
        summer: {
          ground: "deep",
          render: () => (
            <Band ground="deep">
              <SectionHeading eyebrow={c.summer.eyebrow} title={c.summer.title} lead={c.summer.lead || undefined} />
              <CardGrid>
                {c.summerJobs.map((j) => (
                  <InfoCard key={j.title} icon={j.icon || undefined} title={j.title} meta={j.time ? <span><Icon name="clock" size={16} />{j.time}</span> : undefined}>{j.text}</InfoCard>
                ))}
              </CardGrid>
            </Band>
          ),
        },
        signUp: {
          ground: "kraft",
          render: () => (
            <Band ground="kraft" id="sign-up">
              <SectionHeading eyebrow={c.signUp.eyebrow} title={c.signUp.title} lead={c.signUp.lead || undefined} />
              <StubForm title={c.signUp.formTitle} fields={fields} submitLabel={c.signUp.submitLabel} emailSubject={c.signUp.emailSubject} email={site.email} notice={site.forms} />
            </Band>
          ),
        },
      }}
    />
  );
}
