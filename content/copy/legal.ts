import { pt } from "@/lib/pt";

// Default copy for the privacy and accessibility pages. {email} and {legalName} are filled in.
// PLACEHOLDER: board to review before launch, and update once a newsletter and form provider are chosen.

export const privacyPage = {
  seo: { title: "Privacy", description: "What the Whitefish Bay Farmers Market collects, why, and how to ask us to delete it." },
  eyebrow: "Plainly put",
  title: "Privacy",
  lead: "We collect as little as we can, we never sell it, and we'll delete it if you ask.",
  body: pt(`
## What we collect
- **The Market Letter:** your email address, so we can send the newsletter on the first Friday of each month.
- **Forms:** what you type into the volunteer, vendor, sponsor and contact forms, so we can reply.
- **This website:** we use [Google Analytics](https://policies.google.com/privacy) to count visits and see which pages people find useful. It sets cookies and records things like the pages you view, roughly where you are (to the city) and the kind of device you use. We’ve turned off its advertising features, and if your browser sends a Global Privacy Control signal, we don’t load it at all. Fonts are served from our own site, not from a third party.
## What we do with it
Volunteers on the Market’s board read it to answer you and run the market. We don’t sell or share it. The Market Letter is sent with [beehiiv](https://www.beehiiv.com/privacy), which stores subscribers’ email addresses for us and only uses them to deliver the newsletter.
## SNAP/EBT at the market
When we start accepting EBT in 2027, the card reader at the info tent will handle the payment. We won’t write down names or card numbers, and we’ll only keep totals so we can report how much Market Match was spent.
## Your choices
Every Market Letter has an unsubscribe link. To see or delete anything we hold about you, email [{email}](mailto:{email}).
`),
  updatedNote: "{legalName} · Last updated September 2026.",
};

export const accessibilityPage = {
  seo: { title: "Accessibility", description: "How the Whitefish Bay Farmers Market makes its website and its market days work for everyone." },
  eyebrow: "For everyone",
  title: "Accessibility",
  lead: "The Market serves everyone in the village. This is what we do to make the site and the market work for you, and how to tell us when they don't.",
  body: pt(`
## This website
We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. In practice, that means:
- Text has a contrast of at least 4.5:1 against its background, in both the light theme and the Night Market theme.
- Everything works with a keyboard, and the focus ring is always visible.
- Buttons and links are at least 44 pixels tall so they’re easy to tap.
- Every form field has a visible label, and error messages say how to fix the problem.
- Status is always written in words, never shown by colour alone.
- Nothing moves if you’ve asked your device to reduce motion.
- Decorative illustrations are hidden from screen readers; dates and times are always written out in text.
## At our markets
When the Summer Market opens in 2027, we plan to have:
- Accessible parking at the entrance, and a smooth, level path between the stalls.
- Seating near the music, and an accessible restroom by the parking lot.
- SNAP/EBT at the info tent, with no questions asked. See [food access](/food-access).
- Christmas at The Argo is indoors; contact us before the day with any access needs and we’ll help.
- Volunteers at the info tent can fetch things from a stall for you.
## Tell us what isn’t working
If something on this site or at the market gets in your way, email [{email}](mailto:{email}) or find us at the info tent. We’ll reply within a week and tell you what we’ll do about it.
`),
  updatedNote: "Last reviewed September 2026.",
};
