import type { Metadata } from "next";
import { Band, Edge, PageIntro, Prose, SiteShell, UpdatedNote } from "@/components/site";
import { RichText } from "@/components/site/RichText";
import { getCopy, getSite } from "@/content/cms";
import { pageMetadata } from "@/content/metadata";
import { fill } from "@/sanity/fields";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getCopy("accessibilityPage")).seo);
}

export default async function AccessibilityPage() {
  const [c, site] = await Promise.all([getCopy("accessibilityPage"), getSite()]);
  const vars = { email: site.email, legalName: site.legalName };
  return (
    <SiteShell>
      <PageIntro eyebrow={c.eyebrow} title={c.title} lead={c.lead || undefined} />
      <Edge from="kraft" to="canvas" />
      <Band ground="canvas">
        <Prose>
          <RichText value={c.body} vars={vars} />
          {c.updatedNote ? <UpdatedNote>{fill(c.updatedNote, vars)}</UpdatedNote> : null}
        </Prose>
      </Band>
    </SiteShell>
  );
}
