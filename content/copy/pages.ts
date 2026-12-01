import type { IconName, IllustrationName, Tone } from "@/components/wfb";
import { F, list, sections } from "@/sanity/fields";
import { pt } from "@/lib/pt";
import type { Fact, FaqItem } from "../types";

// Default copy for the main public pages. Each object is one Sanity document ("Pages" in the Studio);
// the field names follow the page's sections from top to bottom. {tokens} are filled in by the page.
// PLACEHOLDER: the Market hasn't opened yet; dates, hours and plans are working plans.

const heading = (eyebrow: string, title: string, lead = "") => ({ eyebrow, title, lead });
const button = (label: string, href: string) => ({ label, href });

type Tile = { label: string; illustration: IllustrationName; tone: Tone; note: string; href?: string };
const tiles = (items: Tile[]) => list<Tile>({ label: "", illustration: "", tone: "", note: "", href: "" }, items);
type Card = { icon: IconName; title: string; text: string };
const cards = (items: Card[]) => list<Card>({ icon: "", title: "", text: F.text }, items);
const faqs = (items: FaqItem[]) => list<FaqItem>({ q: "", a: F.rich }, items);

export const homePage = {
  /** The page's sections, in order. Editors reorder and hide them; the page opening always shows. */
  sections: sections({ argoPromo: "Christmas at The Argo feature", find: "What you'll find", explore: "More than a market", events: "Markets & events", newsletter: "Newsletter sign-up" }),
  seo: { title: "", description: "" },
  hero: {
    /** {opening} is filled in from Site settings, in lower case. */
    script: "Coming {opening}",
    title: "Fresh from the Bay",
    sub: "Local growers, bakers and makers, live music and a lake breeze, every Saturday at Klode Park.",
    button: button("Learn more", "/christmas-at-the-argo"),
  },
  find: {
    ...heading("Coming summer 2027", "What you'll find", "Saturday mornings by the lake with growers, bakers and makers from close to home. Here's what we're planning to bring together."),
    button: button("Apply to sell in 2027", "/get-involved/sell"),
  },
  /** What the Summer Market will carry. Categories only: no vendor is named until they're confirmed. Also shown on the Vendors page. */
  whatYoullFind: tiles([
    { label: "Produce", illustration: "tomato", tone: "kale-tint", note: "Vegetables and fruit picked the day before." },
    { label: "Bakery", illustration: "bread", tone: "corn-tint", note: "Bread, pastries and treats from local ovens." },
    { label: "Orchard", illustration: "apple", tone: "heirloom-tint", note: "Apples, cider and preserves in season." },
    { label: "Flowers", illustration: "sunflower", tone: "beet-tint", note: "Market bunches and plants for the garden." },
    { label: "Sweet corn", illustration: "sweet-corn", tone: "corn-tint", note: "The taste of a Wisconsin August." },
    { label: "Roots & greens", illustration: "carrots", tone: "bay-tint", note: "Carrots, greens and whatever the season brings." },
  ]),
  explore: heading("Explore", "More than a market"),
  exploreTiles: tiles([
    { label: "Holiday market", illustration: "apple", tone: "heirloom-tint", note: "Christmas at The Argo, Sunday, December 13.", href: "/christmas-at-the-argo" },
    { label: "Food access", illustration: "carrots", tone: "kale-tint", note: "We plan to match SNAP/EBT dollars at the Summer Market.", href: "/food-access" },
    { label: "Volunteer", illustration: "sunflower", tone: "bay-tint", note: "Help run Christmas at The Argo, then the Summer Market.", href: "/get-involved/volunteer" },
    { label: "Sell with us", illustration: "bread", tone: "corn", note: "Applications for the 2027 Summer Market open in January.", href: "/get-involved/sell" },
  ]),
  events: {
    ...heading("Mark your calendar", "Markets & events", "The Summer Market opens in June 2027. We'll announce the dates here first."),
    button: button("All markets & events", "/events"),
  },
};

export const visitPage = {
  /** The page's sections, in order. Editors reorder and hide them; the page opening always shows. */
  sections: sections({ comingSoon: "Coming soon (upcoming events)", summer: "The Summer Market", schedule: "Planned for 2027 (schedule)", faq: "Questions", newsletter: "Newsletter sign-up" }),
  seo: {
    title: "Plan your visit",
    description: "The Whitefish Bay Farmers Market opens in summer 2027. Coming soon: Christmas at The Argo on Sunday, December 13, 2026.",
  },
  intro: {
    ...heading("Opening summer 2027", "Plan your visit", "The Summer Market opens in June 2027, every Saturday morning by the lake. Until then, come and meet us at Christmas at The Argo."),
    button: button("Christmas at The Argo", "/christmas-at-the-argo"),
  },
  comingSoon: heading("Come and say hello", "Coming soon"),
  summer: { ...heading("Opening 2027", "The Summer Market", "Here's what we're planning. We'll confirm the details in spring 2027."), badge: "Planned" },
  summerFacts: list<Fact>({ icon: "" as IconName, label: "", value: "" }, [
    { icon: "calendar", label: "When", value: "Saturdays from June 2027" },
    { icon: "clock", label: "Hours", value: "Mornings · to be announced" },
    { icon: "map-pin", label: "Where", value: "By the lake · location to be announced" },
    { icon: "card", label: "Paying", value: "Cards, cash and SNAP/EBT (planned)" },
  ]) as Array<Fact & { value: string }>,
  schedule: { ...heading("The year ahead", "Planned for 2027", "Four markets, one lake. None has dates yet; we'll announce each one here first."), caption: "Markets planned for 2027" },
  faq: heading("Good to know", "Questions"),
  faqs: faqs([
    { q: "When does the market open?", a: pt("The Summer Market opens in June 2027, on Saturday mornings by the lake. We’ll announce the exact date and hours in the spring.") },
    { q: "What's happening before then?", a: pt("[Christmas at The Argo](/christmas-at-the-argo): a free indoor holiday market on Sunday, December 13, 2026.") },
    { q: "Where will the Summer Market be?", a: pt("By the lake in Whitefish Bay. We’ll confirm the exact location, parking and accessibility details before we open.") },
    { q: "Will you accept SNAP/EBT?", a: pt("Yes, that’s the plan, along with Market Match to stretch those dollars further. See [food access](/food-access).") },
    { q: "How can I sell at the market?", a: pt("Applications for the 2027 Summer Market open in January. [Here’s how to apply](/get-involved/sell).") },
    { q: "How do I hear news first?", a: pt("Join the Market Letter at the bottom of any page, or email us at {email}.") },
  ]),
};

export const vendorsPage = {
  /** The page's sections, in order. Editors reorder and hide them; the page opening always shows. */
  sections: sections({ argoMakers: "Christmas at The Argo makers", directory: "Vendor directory", contacts: "Vendor contacts", sell: "Sell with us", newsletter: "Newsletter sign-up" }),
  seo: {
    title: "Meet the makers",
    description: "The local makers coming to Christmas at The Argo, and what you'll find at the Whitefish Bay Farmers Market when it opens in summer 2027.",
  },
  intro: {
    ...heading("Grown and made close to home", "Meet the makers", "Our Summer Market vendors will be announced in spring 2027. Coming soon: the local makers at Christmas at The Argo."),
    button: button("Christmas at The Argo", "/christmas-at-the-argo"),
  },
  directory: heading("Every Saturday", "Summer Market vendors"),
  /** Every published vendor with their description, contact details and a link to their website or Instagram. */
  contacts: {
    ...heading("Say hello", "Get in touch", "Ask about special orders, wholesale or where else to find them."),
    emailLabel: "Email",
    phoneLabel: "Phone",
    /** Shown when the vendor has a website. */
    websiteButton: "Visit website",
    /** Shown when they have Instagram and no website. */
    instagramButton: "Follow on Instagram",
    /** Shown when a vendor has no contact details or links. {name} is filled in. */
    noContact: "Find {name} at the market.",
  },
  /** Shown instead of the directory while there are no vendors. The tiles come from the home page. */
  empty: heading("Coming summer 2027", "What you'll find", "We'll introduce every grower, baker and maker here as they sign on."),
  sell: {
    ...heading("Grow it, bake it, make it", "Sell with us", "Applications for the 2027 Summer Market are open. We're looking for growers and makers from within 100 miles of the lake."),
    button: button("Apply to sell", "/apply"),
  },
  /** The page for each vendor. */
  vendorPage: {
    /** {stall} is filled in. */
    stallEyebrow: "Stall {stall}",
    eyebrow: "At the market",
    snapBadge: "Takes SNAP/EBT",
    /** {from} is filled in. */
    from: "From {from}",
    /** {stall} is filled in. */
    stallMeta: "Stall {stall} at the Summer Market",
    productsHeading: "What they bring",
    productsNote: "What’s on the table changes with the season. Ask at the stall what’s best this week.",
    marketsHeading: "Find them at",
    moreEyebrow: "Next stall over",
    /** {category} is filled in, in lower case. */
    moreSameCategory: "More {category}",
    moreTitle: "More vendors",
    allButton: button("All vendors", "/vendors"),
  },
};

export const eventsPage = {
  /** The page's sections, in order. Editors reorder and hide them; the page opening always shows. */
  sections: sections({ next: "Coming up", markets: "Our markets", board: "Schedule", newsletter: "Newsletter sign-up" }),
  seo: {
    title: "Markets & events",
    description: "Coming soon: Christmas at The Argo on Sunday, December 13, 2026. The Summer Market opens in 2027.",
  },
  intro: heading("Mark your calendar", "Markets & events", "Christmas at The Argo is coming this December. The Summer Market and the rest of the year's markets open in 2027."),
  next: heading("Coming up", "Next dates"),
  noDates: {
    title: "Our 2027 dates are coming.",
    text: "We’ll post the Summer Market dates in the spring. Join the Market Letter to hear first.",
    button: button("Join the list", "#newsletter"),
  },
  markets: heading("One lake, four markets", "Planned for 2027"),
  board: { ...heading("At a glance", "The season board", "Working plans for the year ahead. We'll confirm dates, hours and places before each market."), caption: "Markets planned for 2027" },
  marketCard: { plannedBadge: "Planned", datesLink: "See the dates", nightLink: "About the Night Market" },
  /** The page for each dated event. */
  eventPage: {
    /** {date} is filled in. */
    pastTitle: "This market was on {date}.",
    pastText: "Thanks to everyone who came. Here’s what’s next on the calendar.",
    pastButton: button("See what’s coming up", "/events"),
    directionsButton: "Get directions",
    calendarButton: "Add to calendar",
    dateLabel: "Date",
    timeLabel: "Time",
    whereLabel: "Where",
    weatherLabel: "Weather",
    rainOrShine: "Rain or shine",
    whatsOnHeading: "What’s on",
    payingHeading: "Paying",
    payingText: "Most stalls take cards. Buy tokens with a card or SNAP/EBT at the info tent, and we’ll match EBT up to $20 for fruit and vegetables.",
    payingLink: button("How Market Match works", "/food-access"),
    moreEyebrow: "Save the date",
    /** {market} is filled in, e.g. "More Summer Markets". */
    moreTitle: "More {market}s",
    allButton: button("All markets & events", "/events"),
  },
};

export const nightMarketPage = {
  /** The page's sections, in order. Editors reorder and hide them; the page opening always shows. */
  sections: sections({ dates: "Dates", plans: "Plans", newsletter: "Newsletter sign-up" }),
  seo: {
    title: "Night Market",
    description: "Music, food trucks and the lake at dusk. The Night Market is planned for summer evenings from 2027.",
  },
  eyebrow: "Planned for 2027",
  title: "Night Market",
  whenLabel: "When",
  hoursLabel: "Hours",
  whereLabel: "Where",
  dates: heading("Save the date", "Night Market dates"),
  noDates: {
    title: "Planned for summer 2027.",
    text: "We’ll announce Night Market dates once the Summer Market is up and running. Join the Market Letter to hear first.",
  },
  plans: heading("What we're planning", "Stay for the sunset", "Here's the idea. Details will come once dates are set."),
  planCards: cards([
    { icon: "music", title: "Live music", text: "Local bands on a stage by the street." },
    { icon: "basket", title: "Farm stands", text: "Sweet corn, peaches and flowers from the same growers as Saturday morning." },
    { icon: "tent", title: "Food trucks", text: "Dinner from local food trucks, with seating along the street." },
    { icon: "card", title: "SNAP/EBT welcome", text: "Market Match at the info tent, just like Saturday mornings." },
  ]),
  allButton: button("All markets & events", "/events"),
};

export const foodAccessPage = {
  /** The page's sections, in order. Editors reorder and hide them; the page opening always shows. */
  sections: sections({ steps: "How it works", benefits: "Benefits", faq: "Questions", newsletter: "Newsletter sign-up" }),
  seo: {
    title: "Food access",
    description: "When the Whitefish Bay Farmers Market opens in 2027, we plan to accept SNAP/EBT and match those dollars for fruit and vegetables.",
  },
  intro: { ...heading("Everyone eats", "Food access", "When the Summer Market opens in 2027, we plan to accept SNAP/EBT at every stall and to match those dollars for fruit and vegetables through Market Match."), badge: "Planned for 2027" },
  steps: heading("Three steps", "How Market Match will work"),
  stepList: list<{ title: string; text: string }>({ title: "", text: F.text }, [
    { title: "Visit the info tent", text: "It'll be by the entrance. Just say you'd like to use EBT." },
    { title: "Swipe your card", text: "Choose how much to take off your card. You'll get tokens for that amount, plus a match for fruit and vegetables." },
    { title: "Shop the stalls", text: "Spend tokens at any stall, and keep any you don't use for next time." },
  ]),
  benefits: heading("More ways to shop", "Other benefits we're planning for"),
  benefitCards: cards([
    { icon: "card", title: "WIC fruit & veg", text: "We plan to accept the WIC Cash Value Benefit at the info tent." },
    { icon: "basket", title: "Senior vouchers", text: "We plan to welcome farmers’ market vouchers for older neighbours at every produce stall." },
    { icon: "leaf", title: "Grow your own", text: "SNAP covers seeds and vegetable plants, and we plan to have them at spring markets." },
  ]),
  faq: heading("Good to know", "Questions"),
  faqs: faqs([
    { q: "Will I need to sign up or show anything?", a: pt("No. The plan is simple: bring your EBT card to the info tent, say how much you’d like, and we’ll swipe it like any other card. You’ll never have to explain why you’re using EBT.") },
    { q: "What will I be able to buy?", a: pt("Anything SNAP covers: fruit and vegetables, meat, eggs, dairy, bread, honey, and seeds and plants that grow food. Market Match is planned for fruit and vegetables.") },
    { q: "When does it start?", a: pt("When the Summer Market opens in June 2027. We’ll confirm the details, including how much we can match, before then.") },
  ]),
};

export const notFoundPage = {
  seoTitle: "Page not found",
  eyebrow: "Oh, carrots",
  title: "This stall's empty",
  lead: "The page you're after has packed up, or it was never here. Try the front of the market.",
  primary: button("Go home", "/"),
  secondary: button("Meet the vendors", "/vendors"),
};
