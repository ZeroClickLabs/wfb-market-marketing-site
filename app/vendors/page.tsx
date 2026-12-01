import type { Metadata } from "next";
import { Suspense } from "react";
import { Button, CircleTile, SectionHeading, VendorCard } from "@/components/wfb";
import { Band, PageIntro, SectionedShell, VendorDirectory, type DirectoryVendor, TileGrid, VendorContacts } from "@/components/site";
import { MakersSection } from "@/components/argo/parts";
import { ARGO_ROOT } from "@/components/argo/styles";
import { getCopy, getVendors } from "@/content/cms";
import { vendorCardProps } from "@/content/vendor-card";
import { pageMetadata } from "@/content/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getCopy("vendorsPage")).seo);
}

export default async function VendorsPage() {
  const [c, home, vendors] = await Promise.all([getCopy("vendorsPage"), getCopy("homePage"), getVendors()]);
  const directory: DirectoryVendor[] = vendors.map((v) => ({
    card: vendorCardProps(v),
    categories: v.categories,
    acceptsSnap: !!v.snap,
    searchText: [v.name, v.description, ...v.products].join(" "),
  }));
  return (
    <SectionedShell
      section="vendors"
      layout={c.sections}
      intro={
        <PageIntro
          eyebrow={c.intro.eyebrow}
          title={c.intro.title}
          lead={c.intro.lead || undefined}
          actions={c.intro.button.label ? <Button variant="accent" iconAfter="arrow-right" href={c.intro.button.href}>{c.intro.button.label}</Button> : undefined}
        />
      }
      defs={{
        // The Argo's makers, in the event's own look.
        argoMakers: { ground: "argo", render: () => <div className={ARGO_ROOT}><MakersSection /></div> },
        directory: {
          ground: "canvas",
          render: () => directory.length ? (
            <Band ground="canvas">
              <SectionHeading eyebrow={c.directory.eyebrow} title={c.directory.title} lead={c.directory.lead || undefined} />
              <Suspense fallback={<div className="wfb-grid">{directory.map((v) => <VendorCard key={v.card.name} {...v.card} />)}</div>}>
                <VendorDirectory vendors={directory} />
              </Suspense>
            </Band>
          ) : (
            <Band ground="canvas">
              <SectionHeading eyebrow={c.empty.eyebrow} title={c.empty.title} lead={c.empty.lead || undefined} />
              <TileGrid compact>
                {home.whatYoullFind.map((t) => <CircleTile key={t.label} label={t.label} illustration={t.illustration} tone={t.tone} note={t.note} />)}
              </TileGrid>
            </Band>
          ),
        },
        // Everyone on the directory again, with how to reach them. Hidden while there are no vendors.
        contacts: {
          ground: "kraft",
          when: vendors.length > 0,
          render: () => (
            <Band ground="kraft">
              <SectionHeading eyebrow={c.contacts.eyebrow} title={c.contacts.title} lead={c.contacts.lead || undefined} />
              <VendorContacts vendors={vendors} copy={c.contacts} />
            </Band>
          ),
        },
        sell: {
          ground: "kraft",
          render: () => (
            <Band ground="kraft">
              <SectionHeading eyebrow={c.sell.eyebrow} title={c.sell.title} lead={c.sell.lead || undefined} />
              {c.sell.button.label ? (
                <div className="wfb-row justify-center">
                  <Button variant="outline" iconAfter="arrow-right" href={c.sell.button.href}>{c.sell.button.label}</Button>
                </div>
              ) : null}
            </Band>
          ),
        },
      }}
    />
  );
}
