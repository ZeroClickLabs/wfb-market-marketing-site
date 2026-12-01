import type { IconName, IllustrationName, Tone } from "@/components/wfb";
import type { FieldSpec } from "@/components/site/StubForm";
import { F, list, sections } from "@/sanity/fields";

// Default copy for Get involved, Sell, Sponsor, Volunteer and Contact. One Sanity document per page.
// PLACEHOLDER: jobs, rules, fees and tiers are working plans. Confirm with the board.

const heading = (eyebrow: string, title: string, lead = "") => ({ eyebrow, title, lead });
const button = (label: string, href: string) => ({ label, href });

type Card = { icon: IconName; title: string; text: string };
const cards = (items: Card[]) => list<Card>({ icon: "", title: "", text: F.text }, items);
type Job = Card & { time: string };
const jobs = (items: Job[]) => list<Job>({ icon: "", title: "", time: "", text: F.text }, items);
const table = (columns: string[], rows: string[][]) => ({ caption: "", columns, rows });

/** Form fields. kind is text, email, tel, textarea, select, checkboxes or agree; options are for select and checkboxes. */
const fields = (items: FieldSpec[]) =>
  list<FieldSpec>({ kind: "", name: "", label: "", hint: "", placeholder: "", required: false, requiredMessage: "", autoComplete: "", options: [] as string[] } as never, items);

export const sponsorTiersDefaults = {
  /** Add sponsors as they sign on; empty tiers are hidden. Shown on Get involved and Sponsor. */
  tiers: list<{ name: string; sponsors: Array<{ name: string; logo?: string; href?: string }> }>(
    { name: "", sponsors: list({ name: "", logo: F.image, href: "" }) },
    [
      { name: "Awning sponsors", sponsors: [] },
      { name: "Stall sponsors", sponsors: [] },
      { name: "Neighbours", sponsors: [] },
    ],
  ),
};

type Tile = { label: string; illustration: IllustrationName; tone: Tone; note: string; href: string };

export const getInvolvedPage = {
  /** The page's sections, in order. Editors reorder and hide them; the page opening always shows. */
  sections: sections({ ways: "Ways to get involved", sponsors: "Sponsors", newsletter: "Newsletter sign-up" }),
  seo: {
    title: "Get involved",
    description: "Volunteer on a Saturday, sell at the market or sponsor it. The Whitefish Bay Farmers Market is run by neighbours.",
  },
  intro: heading("Run by neighbours", "Get involved", "The Market is a brand-new, volunteer-run non-profit. Christmas at The Argo is coming this December, and the Summer Market opens in 2027. Here's how to be part of it from the start."),
  ways: heading("Pick a way in", "Lend a hand"),
  wayTiles: list<Tile>({ label: "", illustration: "", tone: "", note: "", href: "" }, [
    { label: "Volunteer", illustration: "sunflower", tone: "bay-tint", note: "Help run Christmas at The Argo, then the Summer Market.", href: "/get-involved/volunteer" },
    { label: "Sell with us", illustration: "bread", tone: "heirloom-tint", note: "Applications for 2027 are open.", href: "/get-involved/sell" },
    { label: "Sponsor", illustration: "apple", tone: "corn", note: "Help launch Christmas at The Argo and our first season.", href: "/get-involved/sponsor" },
  ]),
  sponsors: { ...heading("Thanks to our neighbours", "Our sponsors"), emptyButton: button("Become a sponsor", "/get-involved/sponsor") },
};

export const sellPage = {
  /** The page's sections, in order. Editors reorder and hide them; the page opening always shows. */
  sections: sections({ rules: "Who can sell", fees: "Fees", howTo: "How to apply", apply: "Apply", newsletter: "Newsletter sign-up" }),
  seo: {
    title: "Sell with us",
    description: "Applications for the 2027 season are open. We welcome growers and makers from within 100 miles of Whitefish Bay.",
  },
  intro: {
    ...heading("Grow it, bake it, make it", "Sell with us", "Applications for the 2027 season are open. We welcome growers, bakers and makers from within 100 miles of the lake."),
    button: button("Apply now", "/apply"),
  },
  rules: heading("The ground rules", "Who sells here"),
  ruleCards: cards([
    { icon: "leaf", title: "Grow it, raise it or make it", text: "We're a producer-only market. Everything on your table comes from your farm or your kitchen." },
    { icon: "map-pin", title: "Within 100 miles", text: "Farms and studios within 100 miles of Whitefish Bay, with a few exceptions for things that don't grow here." },
    { icon: "card", title: "Take tokens", text: "Every vendor accepts market tokens, which is how SNAP/EBT and Market Match reach your stall." },
    { icon: "tent", title: "Bring your own stall", text: "A 10 × 10 tent with weights, a table and a sign. We supply the stall card so the aisles match." },
  ]),
  fees: heading("What it costs", "Stall fees"),
  feeTable: {
    ...table(["Market", "Stall fee", "Season option", "Notes"], [
      ["Summer Market", "$35 per Saturday", "$450 for the season", "Corner stalls $10 more"],
      ["Night Market", "$40 per night", "—", "Includes power for food trucks"],
      ["Pop-Up Markets", "$25 per market", "—", "Priority for season vendors"],
      ["Winter Market", "$25 per market", "$110 for the season", "Tables supplied indoors"],
    ]),
    caption: "Stall fees by market",
  },
  howTo: heading("From form to stall", "How to apply"),
  steps: list<{ title: string; text: string }>({ title: "", text: F.text }, [
    { title: "Apply online", text: "It takes about five minutes. Add photos of your products or stall, or your Instagram or website." },
    { title: "Meet the committee", text: "A volunteer visits your farm or kitchen to say hello and see your work." },
    { title: "Set up in June", text: "We'll confirm stalls in the spring. On opening day, we'll walk you to your spot." },
  ]),
  apply: {
    ...heading("Tell us about you", "Apply to sell", "Five short steps: about you, your business, your work, your stall, and a final check. It takes about five minutes."),
    button: button("Start your application", "/apply"),
  },
};

const argoJobs: Job[] = [
  { icon: "tent", title: "Setup & teardown", time: "Sunday, Dec 13 · morning or evening", text: "Help turn The Argo into a holiday market, then help pack it away." },
  { icon: "info", title: "Greeters", time: "Sunday, Dec 13 · 1–6 pm shifts", text: "Welcome people at the door, hand out maps and point the way to Santa." },
  { icon: "leaf", title: "Cookie table", time: "Sunday, Dec 13 · afternoon", text: "Help children decorate Christmas cookies. Aprons provided." },
  { icon: "clock", title: "Santa's line", time: "Sunday, Dec 13 · about 2–4 pm", text: "Keep the line moving and help families with photos." },
];
const summerJobs: Job[] = [
  { icon: "tent", title: "Setup crew", time: "Saturday mornings from June 2027", text: "Put up the info tent, the signs and the awnings before the vendors arrive." },
  { icon: "info", title: "Info tent", time: "Saturday market hours", text: "Answer questions, hand out maps and point people to the sweet corn." },
  { icon: "card", title: "Market Match table", time: "Saturday market hours", text: "Swipe EBT cards and hand out tokens. We'll train you first." },
  { icon: "leaf", title: "Kids' corner", time: "Saturday mornings", text: "Run the seed-planting table and the colouring station." },
];

export const volunteerPage = {
  /** The page's sections, in order. Editors reorder and hide them; the page opening always shows. */
  sections: sections({ argo: "Christmas at The Argo volunteers", summer: "Summer Market volunteers", signUp: "Sign-up form", newsletter: "Newsletter sign-up" }),
  seo: {
    title: "Volunteer",
    description: "Help run Christmas at The Argo on December 13, and the Summer Market from 2027.",
  },
  intro: heading("Two hours helps", "Volunteer", "We're a brand-new, volunteer-run market. Help us put on Christmas at The Argo this December, and the Summer Market from 2027. No experience needed."),
  argo: { ...heading("Sunday, December 13", "Christmas at The Argo", "Christmas at The Argo needs a warm welcome. These jobs are planned; we'll confirm shift times in November."), badge: "Planned" },
  argoJobs: jobs(argoJobs),
  summer: heading("From June 2027", "At the Summer Market"),
  summerJobs: jobs(summerJobs),
  signUp: { ...heading("Count me in", "Sign up", "Tell us what you'd like to do and we'll send the schedule."), formTitle: "Volunteer sign-up", submitLabel: "Sign me up", emailSubject: "Volunteering at the market" },
  /** The "What would you like to do?" checkboxes list every job above, so they're not repeated here. */
  fields: fields([
    { kind: "text", name: "name", label: "Your name", required: true, autoComplete: "name" },
    { kind: "email", name: "email", label: "Email", required: true, autoComplete: "email", requiredMessage: "Enter your email address." },
    { kind: "tel", name: "phone", label: "Phone (optional)", hint: "Only for day-of changes, like weather.", autoComplete: "tel" },
    { kind: "checkboxes", name: "jobs", label: "What would you like to do?", hint: "Pick as many as you like.", required: true, requiredMessage: "Choose at least one job.", options: [] },
    { kind: "textarea", name: "notes", label: "Anything else we should know? (optional)", hint: "Accessibility needs, dates you're away, or a friend you'd like to be paired with." },
  ]),
  /** {job} is filled in. */
  argoJobOption: "{job} (Christmas at The Argo)",
  summerJobOption: "{job} (Summer Market)",
};

export const sponsorPage = {
  /** The page's sections, in order. Editors reorder and hide them; the page opening always shows. */
  sections: sections({ reasons: "Why sponsor", levels: "Sponsorship levels", sponsors: "Our sponsors", enquire: "Enquiry form", newsletter: "Newsletter sign-up" }),
  seo: {
    title: "Sponsor the Market",
    description: "Sponsor Christmas at The Argo or the 2027 season. The Whitefish Bay Farmers Market Corp is a new non-profit organization.",
  },
  intro: heading("Keep it growing", "Sponsor the Market", "Whitefish Bay Farmers Market Corp is a brand-new non-profit. Our first sponsors will help launch Christmas at The Argo this December and the Summer Market in 2027."),
  reasons: heading("Where it goes", "Why sponsor"),
  reasonCards: cards([
    { icon: "calendar", title: "Christmas at The Argo", text: "Help bring Christmas at The Argo to life on Sunday, December 13: Santa, the cookie table and the lights." },
    { icon: "basket", title: "Fresh food for everyone", text: "Sponsorship will fund Market Match, which stretches SNAP/EBT dollars for fruit and vegetables." },
    { icon: "music", title: "Music by the lake", text: "Help us put live music at every Saturday market from summer 2027." },
  ]),
  levels: heading("For the 2027 season", "Sponsor levels", "Working levels for our first full season. Sponsoring Christmas at The Argo? Tell us below and we'll talk it through."),
  levelTable: {
    ...table(["Level", "Gift", "What it includes"], [
      ["Awning", "$2,500", "Banner at every market, a Night Market stage mention, and your logo on the sponsor board"],
      ["Stall", "$1,000", "Your logo on the sponsor board and this site, and a thank-you in the Market Letter"],
      ["Neighbour", "$250", "Your name on the sponsor board and this site"],
    ]),
    caption: "Sponsor levels",
  },
  sponsors: { ...heading("Thanks to our neighbours", "Our sponsors"), emptyButton: button("Become a sponsor", "#enquire") },
  enquire: { ...heading("Let's talk", "Become a sponsor"), formTitle: "Sponsor enquiry", submitLabel: "Send enquiry", emailSubject: "Sponsoring the market" },
  fields: fields([
    { kind: "text", name: "organisation", label: "Business or organisation", required: true, autoComplete: "organization" },
    { kind: "text", name: "name", label: "Your name", required: true, autoComplete: "name" },
    { kind: "email", name: "email", label: "Email", required: true, autoComplete: "email", requiredMessage: "Enter your email address." },
    { kind: "select", name: "level", label: "What would you like to sponsor?", options: ["Christmas at The Argo", "The 2027 season: Awning", "The 2027 season: Stall", "The 2027 season: Neighbour", "Not sure yet"] },
    { kind: "textarea", name: "message", label: "Anything you'd like to tell us? (optional)" },
  ]),
};

export const contactPage = {
  /** The page's sections, in order. Editors reorder and hide them; the page opening always shows. */
  sections: sections({ ways: "Ways to reach us", message: "Message form", newsletter: "Newsletter sign-up" }),
  seo: {
    title: "Contact",
    description: "Email the Whitefish Bay Farmers Market, write to us, or find the volunteers at the info tent on market day.",
  },
  intro: heading("Say hello", "Contact us", "We're volunteers, so we answer within a week. At Christmas at The Argo, find us at the welcome table by the door."),
  waysHeading: "Ways to reach us",
  email: { title: "Email", text: "For anything at all." },
  inPerson: { title: "In person", text: "At Christmas at The Argo on December 13, and at the info tent every Saturday from summer 2027." },
  post: { title: "Post" },
  instagram: { title: "Instagram", text: "Maker announcements for Christmas at The Argo, and news as we get ready for 2027.", linkLabel: "Follow the Market" },
  message: { ...heading("Drop us a line", "Send a message"), formTitle: "Contact form", submitLabel: "Send message", emailSubject: "A note for the market" },
  fields: fields([
    { kind: "text", name: "name", label: "Your name", required: true, autoComplete: "name" },
    { kind: "email", name: "email", label: "Email", required: true, autoComplete: "email", requiredMessage: "Enter your email address." },
    { kind: "select", name: "topic", label: "What's it about?", required: true, options: ["Christmas at The Argo", "Visiting the market", "Food access & SNAP/EBT", "Selling at the market", "Volunteering", "Sponsorship", "Press", "Something else"] },
    { kind: "textarea", name: "message", label: "Your message", required: true },
  ]),
};
