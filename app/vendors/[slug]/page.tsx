import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge, Button, Icon, Illustration, SectionHeading, Tag, VendorCard } from "@/components/wfb";
import { cx } from "@/components/wfb/utils";
import { Band, CardGrid, Edge, InfoCard, LeafList, SiteShell, PageIntro, Split, Subhead, BodyText, ButtonRow } from "@/components/site";
import { vendorCardProps } from "@/content/vendor-card";
import { getCategoryLabels, getCopy, getMarkets, getVendor, getVendors } from "@/content/cms";
import { fill } from "@/sanity/fields";

export async function generateStaticParams() {
  return (await getVendors()).map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps<"/vendors/[slug]">): Promise<Metadata> {
  const v = await getVendor((await params).slug);
  return v ? { title: v.name, description: v.description } : {};
}

export default async function VendorPage({ params }: PageProps<"/vendors/[slug]">) {
  const { slug } = await params;
  const [vendor, vendors, markets, labels, page] = await Promise.all([getVendor(slug), getVendors(), getMarkets(), getCategoryLabels(), getCopy("vendorsPage")]);
  if (!vendor) notFound();
  const c = page.vendorPage;

  const related = vendors.filter((v) => v.slug !== vendor.slug && v.categories.some((c) => vendor.categories.includes(c))).slice(0, 4);
  const more = related.length >= 2 ? related : vendors.filter((v) => v.slug !== vendor.slug).slice(0, 4);
  const attends = markets.filter((m) => vendor.markets.includes(m.id));

  return (
    <SiteShell section="vendors">
      <PageIntro
        eyebrow={vendor.stall ? fill(c.stallEyebrow, { stall: vendor.stall }) : c.eyebrow}
        title={vendor.name}
        lead={vendor.about}
        art={
          <div className="w-[min(440px,100%)] overflow-hidden rounded-lg border-3 border-ink shadow-print [&_.wfb-illo]:w-[46%] [&_.wfb-vendor-art]:border-b-0">
            {vendor.image ? (
              // eslint-disable-next-line @next/next/no-img-element -- a vendor photo from the Sanity CDN, already sized
              <img src={vendor.image} alt="" className="block aspect-[4/3] w-full object-cover" />
            ) : (
              <div className={cx("wfb-vendor-art", `wfb-vendor-art-${vendor.categories[0]}`)}>
                <Illustration name={vendor.illustration} />
              </div>
            )}
          </div>
        }
      >
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {vendor.categories.map((k) => <Tag key={k} category={k}>{labels[k]}</Tag>)}
          {vendor.snap ? <Badge tone="success" icon="card">{c.snapBadge}</Badge> : null}
        </div>
        <div className="wfb-meta mt-4">
          {vendor.from ? <span><Icon name="map-pin" size={16} />{fill(c.from, { from: vendor.from })}</span> : null}
          {vendor.stall ? <span><Icon name="tent" size={16} />{fill(c.stallMeta, { stall: vendor.stall })}</span> : null}
        </div>
      </PageIntro>

      <Edge from="kraft" to="canvas" />
      <Band ground="canvas">
        <Split>
          <div>
            <Subhead>{c.productsHeading}</Subhead>
            <LeafList items={vendor.products} />
            {c.productsNote ? <div className="mt-5"><BodyText>{c.productsNote}</BodyText></div> : null}
          </div>
          <div>
            <Subhead>{c.marketsHeading}</Subhead>
            <CardGrid min={220}>
              {attends.map((m) => (
                <InfoCard key={m.id} icon="calendar" title={m.name} meta={<><span><Icon name="clock" size={16} />{m.hours}</span><span><Icon name="map-pin" size={16} />{m.where}</span></>}>
                  {m.when}
                </InfoCard>
              ))}
            </CardGrid>
          </div>
        </Split>
      </Band>

      <Edge from="canvas" to="kraft" />
      <Band ground="kraft">
        <SectionHeading eyebrow={c.moreEyebrow} title={more === related && vendor.categories[0] !== "other" ? fill(c.moreSameCategory, { category: labels[vendor.categories[0]]?.toLowerCase() }) : c.moreTitle} />
        <div className="wfb-grid">
          {more.map((v) => <VendorCard key={v.slug} {...vendorCardProps(v)} />)}
        </div>
        <ButtonRow>
          <Button variant="outline" iconAfter="arrow-right" href={c.allButton.href}>{c.allButton.label}</Button>
        </ButtonRow>
      </Band>
    </SiteShell>
  );
}
