import { Fragment, type ReactNode } from "react";
import { NewsletterBand, SectionEdge } from "@/components/wfb";
import { StripeEdge } from "@/components/argo/parts";
import { getSite } from "@/content/cms";
import type { SectionItem } from "@/sanity/fields";
import { Edge, SiteShell, type Ground, type SiteShellProps } from "./Layout";

// Pages whose sections editors can reorder and hide in the Studio (each page's "Sections" list).
// A page describes each section once (its ground and how to draw it); this draws them in the editor's
// order and puts the right divider between neighbours, so any order still follows the brand's rules:
// a lake wave between grounds, the holiday stripe around Christmas at The Argo, nothing between two
// bands of the same ground (the second one's top padding is dropped; see globals.css).

/** "argo" is the holiday look, "news" the newsletter band (ruled, so it needs no wave). */
export type SectionGround = Ground | "argo" | "news";

export interface SectionDef {
  ground: SectionGround;
  /** False when there's nothing to show (no upcoming events, no sponsors…), whatever the editor chose. */
  when?: boolean;
  /** What comes before it on the page, for sections that join their neighbour differently. */
  render: (ctx: { prev: string | null }) => ReactNode;
}

function divider(from: SectionGround, to: SectionGround, key: string): ReactNode {
  if (from === to) return <div key={key} data-section-join hidden />;
  if (from === "news" || to === "news") return null;
  if (from === "argo" || to === "argo") return <StripeEdge key={key} />;
  return <Edge key={key} from={from} to={to} />;
}

const FOOTER_ABOVE = { kraft: "kraft", deep: "deep", canvas: "canvas", sage: "sage", news: "sage", argo: "kraft" } as const;

export interface SectionedShellProps extends Omit<SiteShellProps, "children" | "newsletter" | "footerAbove"> {
  /** The page's opening: its PageIntro (on kraft), or the home page's Hero. */
  intro: ReactNode;
  /** "hero" adds the awning under the home page's Hero, on the first section's ground. */
  opening?: "intro" | "hero";
  /** The editor's order and visibility (the page's `sections` from Sanity). */
  layout: SectionItem[];
  defs: Record<string, SectionDef>;
}

/** SiteShell for a page built from sections. Every such page also has the newsletter as a section. */
export async function SectionedShell({ intro, opening = "intro", layout, defs, ...shell }: SectionedShellProps) {
  const site = await getSite();
  const all: Record<string, SectionDef> = {
    newsletter: { ground: "news", render: () => <NewsletterBand title={site.newsletter.title} text={site.newsletter.text} /> },
    ...defs,
  };
  const shown = layout.filter((s) => s.show && all[s.key] && all[s.key].when !== false);

  const first = shown[0] ? all[shown[0].key].ground : "kraft";
  const plain = (g: SectionGround): g is Ground => g !== "argo" && g !== "news";
  let prev: SectionGround = "kraft";
  const nodes: ReactNode[] = [];
  if (opening === "hero") {
    prev = plain(first) ? first : "kraft";
    nodes.push(<SectionEdge key="awning" kind="awning" tone="heirloom" ground={prev} />);
  }
  for (const [i, s] of shown.entries()) {
    const def = all[s.key];
    // The first section keeps its own top padding below the page's opening.
    nodes.push(i === 0 && prev === def.ground ? null : divider(prev, def.ground, `edge-${s.key}`));
    nodes.push(<Fragment key={s.key}>{def.render({ prev: i ? shown[i - 1].key : null })}</Fragment>);
    prev = def.ground;
  }
  // The holiday look doesn't run into the footer's wave on its own.
  if (prev === "argo") nodes.push(<StripeEdge key="edge-end" />);

  return (
    <SiteShell {...shell} newsletter={false} footerAbove={FOOTER_ABOVE[prev]}>
      {intro}
      {nodes}
    </SiteShell>
  );
}
