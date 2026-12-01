import { defineArrayMember } from "sanity";

/** Paragraphs, two heading levels, lists, bold, italic and links (site paths like /visit, or full URLs). */
export const richTextMember = defineArrayMember({
  type: "block",
  styles: [
    { title: "Paragraph", value: "normal" },
    { title: "Heading", value: "h2" },
    { title: "Subheading", value: "h3" },
  ],
  lists: [
    { title: "Bullets", value: "bullet" },
    { title: "Numbers", value: "number" },
  ],
  marks: {
    decorators: [
      { title: "Bold", value: "strong" },
      { title: "Italic", value: "em" },
    ],
    annotations: [
      {
        name: "link",
        type: "object",
        title: "Link",
        fields: [
          {
            name: "href",
            type: "string",
            title: "Link to",
            description: "A page on this site (/visit), a full address (https://…), or mailto:{email} for the Market's email.",
            validation: (r) => r.required(),
          },
        ],
      },
    ],
  },
});
