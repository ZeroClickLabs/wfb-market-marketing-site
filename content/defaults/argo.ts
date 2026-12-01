import type { IconName } from "@/components/wfb";
import { F, list, sections } from "@/sanity/fields";
import { inWindow } from "../format";

// Christmas at The Argo: the default copy for Sanity's "Christmas at The Argo" document. Everything on
// the landing page and the home feature comes from it; the page adapts without a redesign.
//
// status: "confirmed" shows as-is, "planned" shows with a "Planned" label, "hidden" is held off the site.
// PLACEHOLDER: the venue address, and each "planned" item until the organisers confirm it.

export type ArgoStatus = "confirmed" | "planned" | "hidden";

export interface ArgoProgramItem {
  id: string;
  title: string;
  text: string;
  icon: IconName;
  time?: string;
  status: ArgoStatus;
}

export interface ArgoMaker {
  name: string;
  /** What they sell, in one line. */
  what: string;
  from?: string;
  image?: string;
  imageAlt?: string;
  logo?: string;
  href?: string;
  /** YYYY-MM-DD they were announced; shows "Newly announced" for two weeks. */
  announced?: string;
}

export interface ArgoMerchant {
  name: string;
  what: string;
  href?: string;
}

export interface ArgoSponsor {
  name: string;
  logo?: string;
  href?: string;
}

const program = list<ArgoProgramItem>({ id: "", title: "", text: F.text, icon: "", time: "", status: "" }, [
  { id: "shop", title: "Shop local", icon: "basket", status: "confirmed",
    text: "A small, hand-picked group of local makers, shops and small businesses, with gifts, seasonal goods, treats and more." },
  { id: "santa", title: "Meet Santa", icon: "clock", status: "planned", time: "About 2–4 pm",
    text: "Santa and Mrs. Claus are planning to visit The Argo for family visits and photos." },
  { id: "cookies", title: "Decorate Christmas cookies", icon: "leaf", status: "planned",
    text: "A staffed cookie-decorating table for children, free for families." },
  { id: "treats", title: "Holiday treats & drinks", icon: "sun", status: "planned",
    text: "We're lining up cocoa, coffee and seasonal food with local partners." },
  { id: "village", title: "Explore Whitefish Bay", icon: "map-pin", status: "confirmed",
    text: "Make an afternoon of it: visit the shops, restaurants and businesses throughout the village." },
]);

export const argoDefaults = {
  /** The event page's sections, in order. The hero always shows. */
  sections: sections({ story: "Our story", program: "What's happening", makers: "Makers", village: "The village", visit: "Plan your visit", updates: "Updates (hidden after the event)", sponsors: "Sponsors (hidden until there are some)" }),
  slug: "christmas-at-the-argo",
  title: "Christmas at The Argo",
  date: "2026-12-13",
  start: "13:00",
  end: "18:00",
  /** While false, the page says details are still being finalized. */
  detailsFinal: false,
  venue: {
    name: "The Argo",
    /** PLACEHOLDER: the street address, once confirmed. */
    address: "",
    town: "Whitefish Bay, Wisconsin",
    mapsQuery: "The Argo, Whitefish Bay, WI",
  },
  admission: "Free admission",
  subhead: "A festive afternoon of local shopping, holiday activities, Santa, and Christmas magic in the heart of Whitefish Bay.",
  story: [
    "Join us at The Argo for an afternoon celebrating Christmas, community, and the small businesses that make our area special.",
    "Shop a curated collection of local makers and merchants, enjoy festive activities with the family, visit Santa, and make a day of it in Whitefish Bay.",
  ],
  storyMarks: ["Local", "Curated", "Family-friendly", "Free to attend"],
  program,
  /** Set to true once every maker is announced: the "More makers to come" card goes and the intro says it's the full line-up. */
  makersComplete: false,
  /** Add makers as they're announced. The reveal grid appears as soon as there's one. */
  makers: list<ArgoMaker>({ name: "", what: "", from: "", image: F.image, imageAlt: "", logo: F.image, href: "", announced: F.date }),
  /** Village shops and restaurants taking part. */
  merchants: list<ArgoMerchant>({ name: "", what: "", href: "" }),
  /** Sponsor and BID logos. The section stays hidden while this is empty. */
  sponsors: list<ArgoSponsor>({ name: "", logo: F.image, href: "" }),
  updates: {
    line: "We'll be announcing participating vendors, activities, Santa details, and more as December approaches.",
  },
  promo: {
    /** Switch off to take the feature off the home and Events pages straight away. */
    show: true,
    /** The home page feature shows from this date through the event day. */
    from: "2026-09-01",
    line: "",
  },
  copy: {
    logoAlt: "Christmas at The Argo, presented by Whitefish Bay Farmers Market Corp.",
    /** {when}, {venue} and {admission} are filled in. */
    seoDescription: "{when} at {venue}, Whitefish Bay. {admission}. Local makers, Santa, cookie decorating and holiday magic.",
    socialImageAlt: "Christmas at The Argo, presented by Whitefish Bay Farmers Market Corp. Sunday, December 13, free admission.",
    hero: {
      primaryButton: "See what’s happening",
      updatesButton: "Get event updates",
      calendarLink: "Add to calendar",
      approximateNote: "Times are approximate while plans are finalized.",
      /** {time} is filled in. */
      untilLabel: "until {time}",
      /** {day} is filled in. */
      countingDown: "Counting down to {day}",
    },
    story: { kicker: "Coming soon", title: "A holiday market for Whitefish Bay" },
    program: {
      kicker: "What to expect",
      title: "What's happening",
      lead: "Some plans are still being finalized. Anything marked “Planned” isn't confirmed yet.",
      plannedLabel: "Planned",
    },
    makers: {
      kicker: "Meet the makers",
      title: "A small, hand-picked line-up",
      lead: "We're keeping it small and local: a handful of makers and merchants, chosen with care.",
      leadComplete: "Meet everyone who'll be at The Argo on December 13.",
      moreTitle: "More makers to come",
      moreText: "We’ll add each one here as they’re confirmed.",
      updatesLink: "Get event updates",
      newLabel: "Newly announced",
      emptyTitle: "The line-up is coming together",
      emptyText: "We’re inviting local makers, merchants and small businesses to The Argo, and we’ll introduce each of them here as they’re confirmed.",
      followButton: "Follow along",
    },
    village: {
      kicker: "Make a day of it",
      title: "Explore Whitefish Bay",
      lead: "After the market, stay for the afternoon: the village's shops, restaurants and businesses are just down the street.",
    },
    visit: {
      kicker: "Plan your visit",
      title: "See you at The Argo",
      dateLabel: "Date",
      timeLabel: "Time",
      whereLabel: "Where",
      admissionLabel: "Admission",
      /** {admission} is filled in. */
      admissionValue: "{admission} · indoors",
      notFinalNote: "Times and activities are still being finalized. We’ll post updates here.",
      directionsButton: "Get directions",
      calendarButton: "Add to calendar",
    },
    updates: {
      kicker: "Stay in the loop",
      title: "Don’t miss Christmas at The Argo",
      instagramButton: "Follow on Instagram",
      formTitle: "Event updates sign-up",
      formHint: "You'll get the Market Letter, with Christmas at The Argo news as it's announced.",
      formSubmit: "Get event updates",
    },
    sponsorsKicker: "With thanks to",
    promo: { kicker: "Free admission", button: "Explore the holiday market" },
    past: {
      /** {date} is filled in. */
      title: "Christmas at The Argo was on {date}. Thank you!",
      text: "Thank you to every maker, volunteer and neighbour who came. Next up: the Summer Market in 2027.",
      button: "See what’s next",
    },
  },
};

export type Argo = typeof argoDefaults;

export const argoPath = (argo: Pick<Argo, "slug">) => `/${argo.slug}`;

/** Whether the home and Events pages feature the event today: switched on, and within its dates. */
export const promoShowing = (argo: Pick<Argo, "promo" | "date">) => argo.promo.show !== false && inWindow(argo.promo.from, argo.date);

export function visibleProgram(argo: Argo) {
  return argo.program.filter((p) => p.status !== "hidden");
}
