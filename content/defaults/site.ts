import { list } from "@/sanity/fields";
import type { IconName } from "@/components/wfb/Icon";

export type SectionKey = "visit" | "vendors" | "events" | "food-access" | "get-involved";

// Site settings: the default copy for Sanity's "Site settings" document. Editors change it in the Studio;
// this is what the site falls back to before Sanity is connected, and what the seed script uploads.
//
// The Market hasn't opened yet: the first event is Christmas at The Argo (Dec 13, 2026) and
// the Summer Market opens in summer 2027. When it opens, update status, announcement,
// headerCta and footerVisit.
// PLACEHOLDER: the URL, email, mailing address and social links are samples.
// Get the real ones from the Market before launch.
export const siteDefaults = {
  name: "Whitefish Bay Farmers Market",
  legalName: "Whitefish Bay Farmers Market Corp",
  url: "https://wfbmarkets.org",
  opening: "Summer 2027",
  /** Shows the green "open" dot in the utility bar. */
  inSeason: false,
  status: "Opening summer 2027 · Christmas at The Argo, Sunday, Dec 13",
  /** After this date the utility bar shows statusAfter instead. */
  statusUntil: "2026-12-13",
  statusAfter: "Opening summer 2027 · Saturdays by the lake",
  email: "hello@wfbmarkets.org",
  mailingAddress: ["Whitefish Bay Farmers Market Corp", "PO Box 000", "Whitefish Bay, WI 53217"],
  marketAddress: "Whitefish Bay, WI",
  social: { instagram: "#", facebook: "#" },
  announcement: {
    show: true,
    label: "Sunday, December 13",
    text: "Christmas at The Argo. Free admission.",
    href: "/christmas-at-the-argo",
    linkText: "Learn more",
    /** The bar hides itself after this date. */
    until: "2026-12-13",
  },
  seo: {
    defaultTitle: "Whitefish Bay Farmers Market · Saturdays by the lake",
    titleTemplate: "%s · Whitefish Bay Farmers Market",
    description: "A farmers market by the lake in Whitefish Bay, opening summer 2027. Coming soon: Christmas at The Argo, Sunday, December 13.",
  },
  nav: list<{ key: SectionKey; label: string; href: string }>({ key: "", label: "", href: "" }, [
    { key: "visit", label: "Visit", href: "/visit" },
    { key: "vendors", label: "Vendors", href: "/vendors" },
    { key: "events", label: "Events", href: "/events" },
    { key: "food-access", label: "Food access", href: "/food-access" },
    { key: "get-involved", label: "Get involved", href: "/get-involved" },
  ]),
  /** "Get directions" in season, "Join the list" off-season (guidelines/20). */
  headerCta: { label: "Join the list", href: "#newsletter", icon: "mail" as IconName },
  utilityLinks: list<{ label: string; href: string; icon: IconName }>({ label: "", href: "", icon: "" }, [
    { label: "Food access", href: "/food-access", icon: "card" },
    { label: "Upcoming events", href: "/events", icon: "calendar" },
  ]),
  footerVisit: ["The Summer Market", "Coming summer 2027", "Whitefish Bay, Wisconsin"],
  footerExplore: list<{ label: string; href: string }>({ label: "", href: "" }, [
    { label: "Christmas at The Argo", href: "/christmas-at-the-argo" },
    { label: "Events & markets", href: "/events" },
    { label: "Food access & SNAP", href: "/food-access" },
    { label: "Volunteer", href: "/get-involved/volunteer" },
    { label: "Sponsor the Market", href: "/get-involved/sponsor" },
  ]),
  footer: {
    visitHeading: "Visit",
    script: "See you by the lake",
    exploreHeading: "Explore",
    helloHeading: "Say hello",
    contactLabel: "Contact us",
    applyLabel: "Apply to sell",
    applyHref: "/get-involved/sell",
    /** {year} is filled in. */
    legal: "© {year} Whitefish Bay Farmers Market Corp · a non-profit organization",
    privacyLabel: "Privacy",
    accessibilityLabel: "Accessibility",
  },
  newsletter: {
    title: "The Market Letter",
    text: "What's in season, who's at the market and what's coming up — the first Friday of every month.",
  },
  /** Vendor categories. The keys are stored with vendor records, so only the labels should change. */
  categories: list<{ key: string; label: string }>({ key: "", label: "" }, [
    { key: "produce", label: "Produce" },
    { key: "meat", label: "Meat & eggs" },
    { key: "dairy", label: "Dairy & cheese" },
    { key: "bakery", label: "Bakery" },
    { key: "prepared", label: "Prepared food" },
    { key: "flowers", label: "Flowers" },
    { key: "crafts", label: "Crafts" },
    { key: "other", label: "Other" },
  ]),
  /** Online forms send nothing until a provider is connected. */
  formsEnabled: false,
  forms: {
    notSentTitle: "Online forms aren't switched on yet, so nothing was sent.",
    /** {email} is filled in. */
    notSentText: "Thank you for filling it in. Please send the same details to {email} and a volunteer will reply within a week.",
    emailInstead: "Email us instead",
  },
  sponsorsEmpty: "We\u2019re a brand-new non-profit, and our first sponsors will be thanked right here.",
};

export type SiteSettings = typeof siteDefaults;
