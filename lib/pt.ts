// Portable Text (Sanity's rich text) written as a little Markdown, for default copy.
//
// pt(`First paragraph with a [link](/visit) and **bold**.
//
// ## A heading
// - A bullet`)

export interface PTSpan { _type: "span"; _key: string; text: string; marks: string[] }
export interface PTLink { _type: "link"; _key: string; href: string }
export interface PTBlock {
  _type: "block";
  _key: string;
  style: "normal" | "h2" | "h3";
  listItem?: "bullet" | "number";
  level?: number;
  markDefs: PTLink[];
  children: PTSpan[];
}
export type RichText = PTBlock[];

let counter = 0;
const key = () => `k${(counter++).toString(36)}`;

function inline(text: string): Pick<PTBlock, "markDefs" | "children"> {
  const markDefs: PTLink[] = [];
  const children: PTSpan[] = [];
  // [text](href) and **bold**, possibly nested as **[text](href)** or [**text**](href).
  const re = /\*\*\[([^\]]+)\]\(([^)]+)\)\*\*|\[\*\*([^\]]+)\*\*\]\(([^)]+)\)|\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > last) children.push({ _type: "span", _key: key(), text: text.slice(last, m.index), marks: [] });
    const linkText = m[1] ?? m[3] ?? m[5];
    const href = m[2] ?? m[4] ?? m[6];
    if (linkText && href) {
      const def: PTLink = { _type: "link", _key: key(), href };
      markDefs.push(def);
      children.push({ _type: "span", _key: key(), text: linkText, marks: m[5] ? [def._key] : ["strong", def._key] });
    } else {
      children.push({ _type: "span", _key: key(), text: m[7], marks: ["strong"] });
    }
    last = m.index + m[0].length;
  }
  if (last < text.length || !children.length) children.push({ _type: "span", _key: key(), text: text.slice(last), marks: [] });
  return { markDefs, children };
}

export function pt(md: string): RichText {
  const blocks: RichText = [];
  for (const raw of md.trim().split(/\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const h = /^(#{2,3})\s+(.*)$/.exec(line);
    const li = /^[-*]\s+(.*)$/.exec(line);
    const ol = /^\d+\.\s+(.*)$/.exec(line);
    if (h) blocks.push({ _type: "block", _key: key(), style: h[1].length === 2 ? "h2" : "h3", ...inline(h[2]) });
    else if (li || ol) blocks.push({ _type: "block", _key: key(), style: "normal", listItem: li ? "bullet" : "number", level: 1, ...inline((li ?? ol)![1]) });
    else blocks.push({ _type: "block", _key: key(), style: "normal", ...inline(line) });
  }
  return blocks;
}

/** The plain text of rich text, for metadata and emails. */
export function ptText(value: RichText | undefined | null): string {
  return (value ?? []).map((b) => b.children.map((c) => c.text).join("")).join("\n\n");
}

export function isRichText(value: unknown): value is RichText {
  return Array.isArray(value) && value.length > 0 && (value[0] as { _type?: string })?._type === "block";
}
