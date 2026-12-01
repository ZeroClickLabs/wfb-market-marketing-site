import type { Metadata } from "next";
import { Button, Illustration, SectionHeading } from "@/components/wfb";
import { Band, SiteShell } from "@/components/site";
import { getCopy } from "@/content/cms";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getCopy("notFoundPage")).seoTitle || "Page not found" };
}

export default async function NotFound() {
  const c = await getCopy("notFoundPage");
  return (
    <SiteShell>
      <Band ground="kraft" intro className="text-center">
        <Illustration name="carrots" className="mb-5 w-[200px] -rotate-8" />
        <SectionHeading as="h1" eyebrow={c.eyebrow} title={c.title} lead={c.lead || undefined} />
        <div className="wfb-row mt-5 justify-center">
          {c.primary.label ? <Button variant="accent" href={c.primary.href}>{c.primary.label}</Button> : null}
          {c.secondary.label ? <Button variant="outline" href={c.secondary.href}>{c.secondary.label}</Button> : null}
        </div>
      </Band>
    </SiteShell>
  );
}
