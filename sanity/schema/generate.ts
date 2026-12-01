import { defineArrayMember, defineField, type FieldDefinition } from "sanity";
import { F, isSectionList, itemTemplate, type SectionItem } from "../fields";
import { isRichText } from "@/lib/pt";
import { richTextMember } from "./richText";
import { optionsFor } from "./options";

// Builds Studio fields from a default-copy object, so the copy in code and the editing form never drift.

export interface GenerateHints {
  /** Dropdown values by field path, e.g. "program[].status". Overrides the by-name lists in options.ts. */
  options?: Record<string, string[]>;
  /** Help text under a field, by path. */
  help?: Record<string, string>;
  /** Field titles, by path, where the key doesn't read well. */
  titles?: Record<string, string>;
}

const ACRONYMS: Record<string, string> = { seo: "SEO", cta: "CTA", snap: "SNAP", faq: "FAQ", faqs: "FAQs", url: "URL", href: "Link", id: "ID", ics: "ICS" };

export function humanize(key: string) {
  const words = key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[_-]/g, " ").toLowerCase().split(" ");
  const out = words.map((w) => ACRONYMS[w] ?? w).join(" ");
  return out.charAt(0).toUpperCase() + out.slice(1);
}

function firstStringKeys(t: Record<string, unknown>) {
  return Object.entries(t).filter(([, v]) => typeof v === "string" && v !== F.image).map(([k]) => k);
}

function field(name: string, value: unknown, path: string, hints: GenerateHints, depth: number): FieldDefinition {
  const title = hints.titles?.[path] ?? humanize(name);
  const description = hints.help?.[path];
  const base = { name, title, description };
  const list = hints.options?.[path] ?? optionsFor(name);

  if (typeof value === "string") {
    if (value === F.image) return defineField({ ...base, type: "image", options: { hotspot: true } });
    if (value === F.rich) return defineField({ ...base, type: "array", of: [richTextMember] });
    if (value === F.date || /^\d{4}-\d{2}-\d{2}$/.test(value)) return defineField({ ...base, type: "date" });
    if (list) return defineField({ ...base, type: "string", options: { list: list.map((v) => ({ title: v, value: v })) } });
    if (value === F.text || value.length > 70 || value.includes("\n")) return defineField({ ...base, type: "text", rows: 3 });
    return defineField({ ...base, type: "string" });
  }
  if (typeof value === "number") return defineField({ ...base, type: "number" });
  if (typeof value === "boolean") return defineField({ ...base, type: "boolean" });

  if (isSectionList(value)) return sectionsField(base, value);

  if (Array.isArray(value)) {
    if (isRichText(value)) return defineField({ ...base, type: "array", of: [richTextMember] });
    if (Array.isArray(value[0])) {
      return defineField({
        ...base,
        type: "array",
        of: [defineArrayMember({
          type: "object",
          name: "row",
          title: "Row",
          fields: [defineField({ name: "cells", title: "Cells", type: "array", of: [{ type: "string" }] })],
          preview: { select: { cells: "cells" }, prepare: ({ cells }: { cells?: string[] }) => ({ title: (cells ?? []).join(" · ") }) },
        })],
      });
    }
    const t = itemTemplate(value);
    if (!t) {
      // With a known list of values, Sanity shows checkboxes.
      return defineField({ ...base, type: "array", of: [{ type: "string" }], ...(list ? { options: { list: list.map((v) => ({ title: v, value: v })) } } : {}) });
    }
    const [titleKey, subtitleKey] = firstStringKeys(t);
    const imageKey = Object.entries(t).find(([, v]) => v === F.image)?.[0];
    return defineField({
      ...base,
      type: "array",
      of: [defineArrayMember({
        type: "object",
        name: `${name}Item`,
        title: humanize(name).replace(/s$/, ""),
        fields: Object.entries(t).map(([k, v]) => field(k, v, `${path}[].${k}`, hints, depth + 1)),
        preview: { select: { title: titleKey ?? "_key", subtitle: subtitleKey ?? "_key", ...(imageKey ? { media: imageKey } : {}) } },
      })],
    });
  }

  if (value && typeof value === "object") {
    return defineField({
      ...base,
      type: "object",
      options: { collapsible: true, collapsed: depth > 0 },
      fields: Object.entries(value).map(([k, v]) => field(k, v, path ? `${path}.${k}` : k, hints, depth + 1)),
    });
  }
  return defineField({ ...base, type: "string" });
}

/** A page's sections: drag to reorder, open one to show or hide it. Sections come from code, so none can be added or removed. */
function sectionsField(base: { name: string; title: string; description?: string }, items: SectionItem[]): FieldDefinition {
  const labels = Object.fromEntries(items.map((s) => [s.key, s.label]));
  return defineField({
    ...base,
    description: base.description ?? "Drag to change the order. Open a section to hide or show it.",
    type: "array",
    options: { sortable: true, disableActions: ["add", "addBefore", "addAfter", "remove", "duplicate", "copy"] },
    of: [defineArrayMember({
      type: "object",
      name: `${base.name}Section`,
      title: "Section",
      fields: [
        defineField({ name: "show", title: "Show on the page", type: "boolean", initialValue: true }),
        defineField({ name: "key", title: "Section", type: "string", readOnly: true, hidden: true }),
      ],
      preview: {
        select: { key: "key", show: "show" },
        prepare: ({ key, show }: { key?: string; show?: boolean }) => ({
          title: (key && labels[key]) || key || "Section",
          subtitle: show === false ? "Hidden" : "Shown",
        }),
      },
    })],
    validation: (rule) => rule.custom((value: Array<{ key?: string }> | undefined) => {
      const missing = items.filter((s) => !value?.some((v) => v.key === s.key)).map((s) => s.label);
      return missing.length ? `Missing: ${missing.join(", ")}. They'll show in their usual place.` : true;
    }).warning(),
  });
}

/** Studio fields for every key of a default-copy object. */
export function fieldsFrom(defaults: Record<string, unknown>, hints: GenerateHints = {}): FieldDefinition[] {
  return Object.entries(defaults).map(([k, v]) => field(k, v, k, hints, 0));
}
