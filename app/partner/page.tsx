import { redirect } from "next/navigation";
import { requirePartner } from "@/lib/auth";
import { Button } from "@/components/wfb";
import { CardGrid } from "@/components/site/Blocks";
import { PortalFrame } from "@/components/portal/PortalShell";
import { EmptyState, PageHeader } from "@/components/portal/ui";
import { listMarketsByIds } from "@/lib/portal/data";
import { getCopy } from "@/content/cms";
import { fill } from "@/sanity/fields";

export default async function PartnerHome() {
  const P = await getCopy("portalCopy");
  const { user, marketIds } = await requirePartner();
  const markets = await listMarketsByIds(marketIds);
  if (markets.length === 1) redirect(`/partner/${markets[0].id}`);
  return (
    <PortalFrame user={user}>
      <PageHeader eyebrow={fill(P.greeting, { first: user.fullName?.split(" ")[0] ?? P.greetingFallback })} title={P.partner.home.title} lead={P.partner.home.lead} />
      {markets.length ? (
        <CardGrid min={280}>
          {markets.map((m) => (
            <article key={m.id} className="flex flex-col gap-4 rounded-lg border-3 border-ink bg-paper p-5">
              <h2 className="m-0 font-display text-[30px] leading-[32px] font-normal uppercase tracking-[.02em]">{m.name}</h2>
              <div className="mt-auto">
                <Button href={`/partner/${m.id}`} variant="primary" size="sm" iconAfter="arrow-right">Open</Button>
              </div>
            </article>
          ))}
        </CardGrid>
      ) : (
        <EmptyState title={P.partner.home.empty.title}>{P.partner.home.empty.text}</EmptyState>
      )}
    </PortalFrame>
  );
}
