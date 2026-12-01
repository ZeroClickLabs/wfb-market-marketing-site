import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { SmartLink } from "@/components/wfb/utils";
import { fill } from "@/sanity/fields";
import type { RichText as RichTextValue } from "@/lib/pt";

type Vars = Record<string, string | number | undefined>;

function withVars(value: RichTextValue, vars: Vars): RichTextValue {
  return value.map((b) => ({
    ...b,
    markDefs: (b.markDefs ?? []).map((d) => ({ ...d, href: fill(d.href ?? "", vars) })),
    children: (b.children ?? []).map((c) => ({ ...c, text: fill(c.text ?? "", vars) })),
  }));
}

const components: PortableTextComponents = {
  marks: {
    link: ({ value, children }) => <SmartLink href={value?.href ?? "#"}>{children}</SmartLink>,
  },
};

/**
 * Rich text from Sanity (or the default copy), rendered as plain HTML elements so the surrounding
 * Prose / Faq styles apply. {tokens} such as {email} are filled from `vars`.
 */
export function RichText({ value, vars = {} }: { value: RichTextValue | null | undefined; vars?: Vars }) {
  if (!value?.length) return null;
  return <PortableText value={withVars(value, vars)} components={components} />;
}
