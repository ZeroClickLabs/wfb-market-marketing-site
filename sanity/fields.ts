// Helpers for writing default copy that doubles as a Sanity schema.
//
// Every editable singleton (site settings, each page, the portal copy, the email wording) is written
// once, as a plain object of its default copy. sanity/schema/generate.ts turns that object into the
// Studio fields, scripts/seed-sanity.ts uploads it, and sanity/lib/merge.ts falls back to it when
// Sanity isn't connected. Pure TypeScript: no Sanity imports, so pages can use it freely.

/** Field kinds the generator can't infer from a default value. Used inside item templates. */
export const F = {
  /** A Sanity image. Read back as a CDN URL string. */
  image: "\u0000image",
  /** A YYYY-MM-DD date (also inferred from any value that looks like one). */
  date: "\u0000date",
  /** Multi-line plain text. */
  text: "\u0000text",
  /** A short single-line string. */
  string: "\u0000string",
  /** Rich text (Portable Text). */
  rich: "\u0000rich",
} as const;

export const SENTINELS = new Set<string>(Object.values(F));

/** The template for a list's items, kept off the array so it never renders. */
export const ITEM = Symbol.for("wfb.item");

/**
 * A list whose items have a known shape, even while it's empty.
 * `template` names every field an item can have; blank strings are optional text.
 */
export function list<T>(template: { [K in keyof T]-?: unknown }, items: T[] = []): T[] {
  Object.defineProperty(items, ITEM, { value: template, enumerable: false });
  return items;
}

export function itemTemplate(arr: unknown[]): Record<string, unknown> | undefined {
  const t = (arr as unknown as Record<symbol, unknown>)[ITEM] ?? arr[0];
  return t && typeof t === "object" && !Array.isArray(t) ? (t as Record<string, unknown>) : undefined;
}

/** Fill {tokens} in editable copy: fill("Stall {stall}", { stall: 12 }) → "Stall 12". */
export function fill(text: string, vars: Record<string, string | number | undefined | null>): string {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k] ?? "") : m));
}

// ---- Page sections ------------------------------------------------------------------------------

/** Marks a page's section list, so the Studio shows it as drag-to-reorder toggles. */
export const SECTIONS = Symbol.for("wfb.sections");

/** One section of a page. The key ties it to the code that draws it; the label is what editors see. */
export type SectionItem = { key: string; label: string; show: boolean };

/** A page's sections in their default order, all shown. Editors reorder and hide them in the Studio. */
export function sections(items: Record<string, string>): SectionItem[] {
  const out = list<SectionItem>({ key: "", label: "", show: true }, Object.entries(items).map(([key, label]) => ({ key, label, show: true })));
  Object.defineProperty(out, SECTIONS, { value: true, enumerable: false });
  return out;
}

export function isSectionList(value: unknown): value is SectionItem[] {
  return Array.isArray(value) && (value as unknown as Record<symbol, unknown>)[SECTIONS] === true;
}

/**
 * The editor's order and visibility laid over the sections in code. Sections the editor's list doesn't
 * mention (added in code since) are slotted in after the section that precedes them in code, shown.
 */
export function resolveSections(defaults: SectionItem[], stored: unknown): SectionItem[] {
  if (!Array.isArray(stored)) return defaults;
  const byKey = new Map(defaults.map((d) => [d.key, d]));
  const out: SectionItem[] = [];
  for (const s of stored as Array<{ key?: unknown; show?: unknown }>) {
    const d = typeof s?.key === "string" ? byKey.get(s.key) : undefined;
    if (!d || out.some((o) => o.key === d.key)) continue;
    out.push({ ...d, show: s.show !== false });
  }
  defaults.forEach((d, i) => {
    if (out.some((o) => o.key === d.key)) return;
    const before = defaults.slice(0, i).reverse().find((p) => out.some((o) => o.key === p.key));
    out.splice(before ? out.findIndex((o) => o.key === before.key) + 1 : 0, 0, d);
  });
  return out;
}
