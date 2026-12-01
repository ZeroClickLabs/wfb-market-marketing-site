import { siteDefaults } from "./defaults/site";
import { argoDefaults } from "./defaults/argo";
import { homePage, visitPage, vendorsPage, eventsPage, nightMarketPage, foodAccessPage, notFoundPage } from "./copy/pages";
import { getInvolvedPage, sellPage, sponsorPage, volunteerPage, contactPage, sponsorTiersDefaults } from "./copy/get-involved";
import { applyPage } from "./copy/apply";
import { privacyPage, accessibilityPage } from "./copy/legal";
import { portalCopy } from "./copy/portal";
import { emailCopy } from "./copy/email";
import type { GenerateHints } from "@/sanity/schema/generate";

// Every editable one-off document in Sanity ("singletons"): its id, its place in the Studio, and its
// default copy. The id is also the document's type and its cache tag. Pure data: the Studio and the
// site both read it.

export type StudioGroup = "site" | "pages" | "involved" | "portal";

interface Singleton<T> {
  title: string;
  group: StudioGroup;
  defaults: T;
  hints?: GenerateHints;
}

const FIELD_KINDS = ["text", "email", "tel", "textarea", "select", "checkboxes", "agree"];
const formHints: GenerateHints = {
  options: { "fields[].kind": FIELD_KINDS },
  help: { fields: "The form's questions. Name is the field's id: keep it short, lowercase and unique." },
};

const define = <T,>(s: Singleton<T>) => s;

export const SINGLETONS = {
  siteSettings: define({
    title: "Site settings",
    group: "site",
    defaults: siteDefaults,
    hints: {
      options: {
        "nav[].key": ["visit", "vendors", "events", "food-access", "get-involved"],
        "categories[].key": ["produce", "meat", "dairy", "bakery", "prepared", "flowers", "crafts", "other"],
      },
      help: {
        categories: "Vendor categories. The key is saved with each vendor and application, so change only the label.",
        announcement: "The bar above the header. It hides itself after the 'Until' date.",
        statusUntil: "After this date the status line switches to 'Status after'.",
        formsEnabled: "Leave off until an online form provider is connected; until then forms ask people to email instead.",
        url: "The site's address, used in links, the sitemap and calendar files.",
      },
    },
  }),
  argoEvent: define({
    title: "Christmas at The Argo",
    group: "site",
    defaults: argoDefaults,
    hints: {
      options: { "program[].status": ["confirmed", "planned", "hidden"] },
      help: {
        slug: "The page's address. Changing it breaks existing links.",
        program: "Confirmed items show as they are, planned ones get a 'Planned' label, hidden ones stay off the site.",
        makersComplete: "Turn on once every maker is announced.",
        "promo.show": "Switch off to take the feature off the home and Events pages now. It also goes on its own after the event day.",
        "promo.from": "The home page feature shows from this date through the event.",
        sections: "The event page's sections. Drag to change the order; open one to hide or show it.",
      },
    },
  }),
  sponsors: define({ title: "Sponsors", group: "involved", defaults: sponsorTiersDefaults }),
  homePage: define({ title: "Home", group: "pages", defaults: homePage }),
  visitPage: define({ title: "Visit", group: "pages", defaults: visitPage }),
  vendorsPage: define({ title: "Vendors", group: "pages", defaults: vendorsPage }),
  eventsPage: define({ title: "Events", group: "pages", defaults: eventsPage }),
  nightMarketPage: define({ title: "Night Market", group: "pages", defaults: nightMarketPage }),
  foodAccessPage: define({ title: "Food access", group: "pages", defaults: foodAccessPage }),
  privacyPage: define({ title: "Privacy", group: "pages", defaults: privacyPage }),
  accessibilityPage: define({ title: "Accessibility", group: "pages", defaults: accessibilityPage }),
  notFoundPage: define({ title: "Page not found", group: "pages", defaults: notFoundPage }),
  getInvolvedPage: define({ title: "Get involved", group: "involved", defaults: getInvolvedPage }),
  sellPage: define({ title: "Sell with us", group: "involved", defaults: sellPage }),
  sponsorPage: define({ title: "Sponsor", group: "involved", defaults: sponsorPage, hints: formHints }),
  volunteerPage: define({ title: "Volunteer", group: "involved", defaults: volunteerPage, hints: formHints }),
  contactPage: define({ title: "Contact", group: "involved", defaults: contactPage, hints: formHints }),
  applyPage: define({
    title: "Apply to sell",
    group: "involved",
    defaults: applyPage,
    hints: { help: { stallSizes: "Applications store the words chosen, so reword existing choices with care.", yearsSelling: "Applications store the words chosen, so reword existing choices with care." } },
  }),
  portalCopy: define({
    title: "Portal words",
    group: "portal",
    defaults: portalCopy,
    hints: { help: { nav: "The tabs in the portal. Change the labels only; the paths must match real pages." } },
  }),
  emailCopy: define({
    title: "Portal emails",
    group: "portal",
    defaults: emailCopy,
    hints: { help: { brandLine: "The small line above every email's heading." } },
  }),
};

export type SingletonId = keyof typeof SINGLETONS;
export type CopyOf<K extends SingletonId> = (typeof SINGLETONS)[K]["defaults"];
