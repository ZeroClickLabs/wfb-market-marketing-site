import { F, isSectionList, itemTemplate, resolveSections, SENTINELS } from "../fields";
import { isRichText } from "@/lib/pt";
import { imageUrl } from "./image";

// Reads a Sanity document back into the exact shape of its default copy.
//
// While a document doesn't exist yet, the defaults are used as they are. Once it does, Sanity is the
// source of truth: a field an editor cleared stays empty rather than springing back to the default.
// Booleans and numbers keep their default when unset, since a toggle can't be "cleared".

type Kind = "image" | "date" | "rich" | "string" | "number" | "boolean" | "table" | "array" | "object";

function kindOf(template: unknown): Kind {
  if (typeof template === "string") {
    if (template === F.image) return "image";
    if (template === F.rich) return "rich";
    if (template === F.date) return "date";
    return "string";
  }
  if (typeof template === "number") return "number";
  if (typeof template === "boolean") return "boolean";
  if (Array.isArray(template)) {
    if (isRichText(template)) return "rich";
    if (Array.isArray(template[0])) return "table";
    return "array";
  }
  return "object";
}

function read(template: unknown, value: unknown, inItem: boolean): unknown {
  switch (kindOf(template)) {
    case "image":
      return typeof value === "string" ? value : imageUrl(value as Parameters<typeof imageUrl>[0]) ?? "";
    case "rich":
      return Array.isArray(value) ? value : [];
    case "string":
    case "date":
      return typeof value === "string" ? value : "";
    case "number":
      return typeof value === "number" ? value : inItem ? undefined : template;
    case "boolean":
      return typeof value === "boolean" ? value : inItem ? undefined : template;
    case "table":
      // Sanity can't nest arrays, so table rows are stored as { cells: string[] }.
      return Array.isArray(value) ? value.map((r: { cells?: unknown }) => (Array.isArray(r?.cells) ? r.cells.map(String) : [])) : [];
    case "array": {
      if (isSectionList(template)) return resolveSections(template, value);
      if (!Array.isArray(value)) return [];
      const t = itemTemplate(template as unknown[]);
      if (!t) return value.filter((v) => typeof v === "string" || typeof v === "number");
      return value.map((item) => readObject(t, item, true));
    }
    case "object":
      return readObject(template as Record<string, unknown>, value, inItem);
  }
}

function readObject(template: Record<string, unknown>, value: unknown, inItem: boolean) {
  const v = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const [k, t] of Object.entries(template)) out[k] = read(t, v[k], inItem);
  return out;
}

/** The Sanity document laid over its defaults, in the defaults' shape. */
export function applyDoc<T extends object>(defaults: T, doc: unknown): T {
  if (!doc || typeof doc !== "object") return defaults;
  return readObject(defaults as Record<string, unknown>, doc, false) as T;
}

/** For seeding: the defaults as a Sanity document body (keys on list items, tables as rows of cells, no sentinels). */
export function toSanity(value: unknown): unknown {
  if (typeof value === "string") return SENTINELS.has(value) ? undefined : value;
  if (Array.isArray(value)) {
    if (isRichText(value)) return value;
    // Sections are stored by key only; the labels stay in code.
    if (isSectionList(value)) return value.map((s) => ({ _key: s.key, key: s.key, show: s.show }));
    return value.map((item, i) => {
      if (Array.isArray(item)) return { _key: `r${i}`, _type: "row", cells: item.map(String) };
      if (item && typeof item === "object") return { _key: `i${i}`, ...(toSanity(item) as object) };
      return item;
    });
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      const s = toSanity(v);
      if (s !== undefined && s !== "") out[k] = s;
    }
    return out;
  }
  return value;
}
