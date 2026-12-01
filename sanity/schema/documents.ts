import { defineArrayMember, defineField, defineType } from "sanity";
import { CATEGORY_KEYS, ILLUSTRATIONS, MARKET_IDS, NOTICE_TONES } from "./options";

// The collections: many of each, unlike the one-off pages. Their shapes match content/types.ts.

const choices = (values: string[]) => values.map((v) => ({ title: v, value: v }));

export const market = defineType({
  name: "market",
  title: "Market",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "marketId", title: "Kind", type: "string", description: "Which of the four markets this is. Sets its logo and colours.", options: { list: choices(MARKET_IDS) }, validation: (r) => r.required() }),
    defineField({ name: "status", title: "Status", type: "string", options: { list: choices(["planned", "confirmed"]), layout: "radio" }, initialValue: "planned", description: "Planned shows a 'Planned' badge until dates and a place are confirmed." }),
    defineField({ name: "when", title: "When", type: "string", description: "Like “Saturdays from June 2027”." }),
    defineField({ name: "hours", title: "Hours", type: "string" }),
    defineField({ name: "where", title: "Where", type: "string" }),
    defineField({ name: "note", title: "Note", type: "string" }),
    defineField({ name: "blurb", title: "Blurb", type: "text", rows: 3 }),
    defineField({ name: "href", title: "Link", type: "string", description: "The page its card links to, like /visit." }),
    defineField({ name: "order", title: "Order", type: "number", description: "Lower numbers come first." }),
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "when" } },
});

export const event = defineType({
  name: "event",
  title: "Event",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Address", type: "slug", options: { source: "title" }, description: "The page is /events/<this>.", validation: (r) => r.required() }),
    defineField({ name: "date", title: "Date", type: "date", validation: (r) => r.required() }),
    defineField({ name: "market", title: "Market", type: "string", options: { list: choices(MARKET_IDS) }, validation: (r) => r.required() }),
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string", description: "Replaces the market name above the title on the ticket." }),
    defineField({ name: "start", title: "Starts", type: "string", description: "24-hour time, like 08:00.", validation: (r) => r.required().regex(/^\d{2}:\d{2}$/, { name: "HH:MM" }) }),
    defineField({ name: "end", title: "Ends", type: "string", description: "24-hour time, like 13:00.", validation: (r) => r.required().regex(/^\d{2}:\d{2}$/, { name: "HH:MM" }) }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "address", title: "Address", type: "string", description: "Used for directions." }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    defineField({ name: "whatsOn", title: "What's on", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "rainOrShine", title: "Rain or shine", type: "boolean" }),
    defineField({ name: "href", title: "Own page", type: "string", description: "A dedicated landing page used instead of /events/<address>, like /christmas-at-the-argo." }),
    defineField({
      name: "status",
      title: "Notice",
      type: "object",
      description: "Anything unusual about the day. Leave the title empty for none.",
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: "tone", title: "Tone", type: "string", options: { list: choices(NOTICE_TONES) } }),
        defineField({ name: "title", title: "Title", type: "string" }),
        defineField({ name: "text", title: "Text", type: "text", rows: 2 }),
      ],
    }),
  ],
  orderings: [{ title: "Date", name: "date", by: [{ field: "date", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "date" } },
});

export const vendor = defineType({
  name: "vendor",
  title: "Vendor",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Address", type: "slug", options: { source: "name" }, description: "The page is /vendors/<this>.", validation: (r) => r.required() }),
    defineField({ name: "categories", title: "Categories", type: "array", of: [defineArrayMember({ type: "string" })], options: { list: choices(CATEGORY_KEYS) } }),
    defineField({ name: "illustration", title: "Illustration", type: "string", options: { list: choices(ILLUSTRATIONS) }, description: "Shown on the card." }),
    defineField({ name: "image", title: "Photo", type: "image", options: { hotspot: true } }),
    defineField({ name: "description", title: "One line", type: "string", description: "One sentence naming real products." }),
    defineField({ name: "about", title: "About", type: "text", rows: 4, description: "A short paragraph for their own page." }),
    defineField({ name: "products", title: "Products", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "from", title: "From", type: "string", description: "Their town." }),
    defineField({ name: "stall", title: "Stall number", type: "number" }),
    defineField({ name: "snap", title: "Takes SNAP/EBT", type: "boolean" }),
    defineField({ name: "markets", title: "Markets", type: "array", of: [{ type: "string" }], options: { list: choices(MARKET_IDS) } }),
    defineField({ name: "email", title: "Public email", type: "string", description: "Shown on the website. Leave empty unless the vendor wants shoppers to email them.", validation: (r) => r.email() }),
    defineField({ name: "phone", title: "Public phone", type: "string", description: "Shown on the website. The phone in the portal is private and isn't copied here." }),
    defineField({ name: "website", title: "Website", type: "url", description: "Copied from the portal. The site links here when it's set, otherwise to Instagram." }),
    defineField({ name: "instagram", title: "Instagram handle", type: "string", description: "Without the @, like lakeviewacres. Copied from the portal." }),
    defineField({ name: "supabaseId", title: "Portal record", type: "string", readOnly: true, description: "Set when the profile was published from the vendor portal." }),
  ],
  preview: { select: { title: "name", subtitle: "from", media: "image" } },
});

export const guide = defineType({
  name: "guide",
  title: "Vendor guide",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "marketKind", title: "Shown for", type: "string", options: { list: [{ title: "Every market", value: "" }, ...choices(MARKET_IDS)] }, description: "Which markets' date pages show it in the vendor portal." }),
    defineField({ name: "body", title: "Guide", type: "text", rows: 16, description: "Markdown: **bold**, - bullets, ## headings, [links](https://…)." }),
    defineField({ name: "sort", title: "Order", type: "number" }),
    defineField({ name: "published", title: "Show in the portal", type: "boolean", initialValue: true }),
  ],
  preview: { select: { title: "title", subtitle: "marketKind" } },
});

export const documentTypes = [market, event, vendor, guide];
