import { requireAdmin } from "@/lib/auth";
import { Button } from "@/components/wfb";
import { SmartLink } from "@/components/wfb/utils";
import { ADMIN_NAV, PortalFrame } from "@/components/portal/PortalShell";
import { EmptyState, Flash, PageHeader, Panel } from "@/components/portal/ui";
import { excerpt } from "@/components/portal/Markdown";
import { listAllMarkets, listGuides } from "@/lib/portal/data";
import { getCmsGuides, getCopy } from "@/content/cms";

export const metadata = { title: "Guides" };

// Studio "intent" links open a document (or a new one) wherever it sits in the Studio's menu.
const STUDIO_NEW_GUIDE = "/studio/intent/create/template=guide;type=guide/";
const studioEdit = (id: string) => `/studio/intent/edit/id=${encodeURIComponent(id)};type=guide/`;
const KIND_NAMES: Record<string, string> = { summer: "Summer markets", night: "Night markets", popup: "Pop-up markets", winter: "Winter markets" };

type Group = { key: string; name: string; guides: { id: string; title: string; body: string; href: string }[] };

function GuideGroups({ groups, emptyTitle }: { groups: Group[]; emptyTitle: string }) {
  return (
    <div className="grid max-w-[900px] gap-5">
      {groups.map((g) => (
        <Panel key={g.key} title={g.name}>
          {g.guides.length ? (
            <ul className="m-0 grid list-none gap-2 p-0">
              {g.guides.map((x) => (
                <li key={x.id}>
                  <SmartLink href={x.href} className="block rounded-md border-2 border-ink bg-canvas px-4 py-3 text-ink no-underline hover:bg-kraft">
                    <span className="block font-sans text-[17px] font-extrabold">{x.title}</span>
                    <span className="block font-sans text-[14px] leading-[20px] text-ink-muted">{excerpt(x.body, 140)}</span>
                  </SmartLink>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title={emptyTitle} />
          )}
        </Panel>
      ))}
    </div>
  );
}

export default async function GuidesPage({ searchParams }: PageProps<"/admin/guides">) {
  const user = await requireAdmin();
  const [c, cms, sp] = await Promise.all([getCopy("portalCopy").then((p) => p.admin.guides), getCmsGuides(), searchParams]);

  // With Sanity connected, guides are written in the Studio alongside the rest of the site's words.
  if (cms) {
    const groups: Group[] = ["", "summer", "night", "popup", "winter"]
      .map((kind) => ({
        key: kind || "all",
        name: kind ? KIND_NAMES[kind] : c.everyMarket,
        guides: cms.filter((g) => g.marketKind === kind).map((g) => ({ ...g, href: studioEdit(g.id) })),
      }))
      .filter((g) => g.key === "all" || g.guides.length);
    return (
      <PortalFrame user={user} nav={ADMIN_NAV} current="/admin/guides">
        <PageHeader eyebrow={c.eyebrow} title={c.title} lead={c.lead}>
          <Button href={STUDIO_NEW_GUIDE} variant="accent" icon="tent">{c.newButton}</Button>
        </PageHeader>
        <p className="mt-0 mb-5 max-w-(--prose-max) font-sans text-[16px] leading-[25px] text-ink-muted">{c.studioNote}</p>
        <GuideGroups groups={groups} emptyTitle={c.empty.title} />
      </PortalFrame>
    );
  }

  const [guides, markets] = await Promise.all([listGuides(), listAllMarkets()]);
  const groups: Group[] = [{ id: null as string | null, name: c.everyMarket }, ...markets.map((m) => ({ id: m.id as string | null, name: m.name }))].map((g) => ({
    key: g.id ?? "all",
    name: g.name,
    guides: guides.filter((x) => x.marketId === g.id).map((x) => ({ ...x, href: `/admin/guides/${x.id}` })),
  }));
  return (
    <PortalFrame user={user} nav={ADMIN_NAV} current="/admin/guides">
      <PageHeader eyebrow={c.eyebrow} title={c.title} lead={c.lead}>
        <Button href="/admin/guides/new" variant="accent" icon="tent">{c.newButton}</Button>
      </PageHeader>
      <Flash done={sp.done} />
      <GuideGroups groups={groups} emptyTitle={c.empty.title} />
    </PortalFrame>
  );
}
