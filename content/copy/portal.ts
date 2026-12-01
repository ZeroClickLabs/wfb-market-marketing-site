import { list } from "@/sanity/fields";

// Default copy for the vendor portal, the event partner area, the admin and the login page: page
// headings, help text, empty states and the tabs. Form labels and error messages tied to how a form
// works stay in code. {name}, {count} and the like are filled in by the page.

const page = (eyebrow: string, title: string, lead = "") => ({ eyebrow, title, lead });
const empty = (title: string, text = "") => ({ title, text });
const nav = (items: Array<{ label: string; path: string }>) => list<{ label: string; path: string }>({ label: "", path: "" }, items);

export const portalCopy = {
  /** "{first}" is the person's first name. */
  greeting: "Hi, {first}",
  greetingFallback: "there",
  roleLabels: { admin: "Admin", partner: "Partner", vendor: "Vendors" },
  signOut: "Sign out",
  nav: {
    /** The path after /portal, /admin or /partner/<event>. Only the labels should change. */
    vendor: nav([
      { label: "Home", path: "" },
      { label: "Calendar", path: "/calendar" },
      { label: "Updates", path: "/updates" },
      { label: "Assets", path: "/assets" },
      { label: "Profile", path: "/profile" },
    ]),
    admin: nav([
      { label: "Dashboard", path: "" },
      { label: "Vendors", path: "/vendors" },
      { label: "Applications", path: "/applications" },
      { label: "Markets", path: "/markets" },
      { label: "Updates", path: "/updates" },
      { label: "Guides", path: "/guides" },
      { label: "Assets", path: "/assets" },
    ]),
    partner: nav([
      { label: "Overview", path: "" },
      { label: "Dates", path: "/dates" },
      { label: "Updates", path: "/updates" },
      { label: "Files", path: "/files" },
      { label: "Plan", path: "/plan" },
    ]),
  },
  login: {
    title: "Vendor portal",
    lead: "For vendors, event partners and the Market team. Your access comes from an invitation; ask us if you need one.",
    linkError: "That login link didn't work or has expired. Enter your email for a new one.",
    emailLabel: "Email address",
    emailHint: "We'll email you a link and a code. No password needed.",
    sendButton: "Email me a login link",
    sending: "Sending…",
    checkEmail: "Check your email",
    codeLabel: "Or enter the code",
    /** {email} is filled in. */
    codeHint: "Sent to {email}. Handy if you opened the email on another device.",
    logIn: "Log in",
    checking: "Checking…",
    differentEmail: "Use a different email",
  },
  vendor: {
    home: { lead: "Your next market, what needs a reply, and news from the Market.", nextMarket: "Your next market", noDates: empty("No upcoming dates yet", "We’ll let you know as soon as we invite you to a market."), updates: "Updates", seeAll: "See all", caughtUp: "You're all caught up", toDo: "To do" },
    calendar: { ...page("Your season", "Calendar", "Every market date you're invited to. Let us know which ones you'll make, so we can plan the layout."), empty: empty("No upcoming dates", "We’ll email you when you’re invited to a market.") },
    date: { fromMarket: "From the Market", setup: "Setup and teardown", reply: "Your reply" },
    updates: { ...page("From the Market", "Updates", "News, reminders and changes. We also email new updates unless you've turned that off in your profile."), empty: empty("No updates yet") },
    assets: { ...page("Spread the word", "Assets", "Logos and ready-made posts for your own website and social media. Tag the Market when you post and we'll share it."), empty: empty("Nothing here yet") },
    profile: { ...page("Your business", "Profile", "What shoppers see about you on the Market's Vendors page."), publicProfile: "Public profile", team: "Team", email: "Email" },
  },
  partner: {
    home: { ...page("", "Your events", "The events you're planning with the Whitefish Bay Farmers Market."), empty: empty("No events yet", "The Market will add you to an event and let you know.") },
    /** {org} is the partner's organisation. */
    event: { eyebrow: "With {org}", lead: "What's coming up, what needs doing, and the latest from the Market.", nextDate: "Next date", dates: "Dates", noDates: empty("No upcoming dates"), updates: "Updates to vendors", allUpdates: "All updates", noUpdates: empty("No updates yet") },
    dates: { title: "Dates", lead: "Each date's vendors, stalls and logistics.", empty: empty("No upcoming dates"), logistics: "Logistics", guides: "Guides vendors see" },
    updates: { title: "Updates", lead: "What vendors at this event have been told, by you and by the Market.", empty: empty("No updates yet") },
    files: { title: "Files", lead: "Floor plans, parking maps and anything else vendors need. They can download these from their portal.", empty: empty("No files yet", "Add a floor plan or load-in map so vendors know where to go."), add: "Add a file" },
    plan: { title: "Plan", lead: "The to-do list and notes you share with the Market. Vendors don't see these." },
  },
  admin: {
    dashboard: { title: "Dashboard", lead: "What needs you this week.", nextMarket: "Next market", noDates: empty("No upcoming dates", "Add dates to a market to start inviting vendors."), noDatesSoon: empty("No dates coming up", "Add dates on a market’s page."), recentUpdates: "Recent updates", allUpdates: "All updates", tasksDue: "Event tasks due this week", profilesToReview: "Profiles to review" },
    vendors: { ...page("Everyone we work with", "Vendors", "Leads, applicants and active vendors in one list. Add anyone you're talking to, then invite them to the portal."), empty: empty("No vendors match", "Try a different search or clear the filters.") },
    newVendor: { title: "Add vendor", lead: "For anyone you're already talking to by email or phone. They don't need to apply." },
    vendor: { noProfile: empty("No profile yet", "The vendor fills this in from their portal."), marketDates: "Market dates", notInMarket: "Not in a market yet", noDates: empty("No upcoming dates", "Invite them from a market’s page."), notes: "Notes", status: "Status", people: "People", application: "Application", publishHelp: "Publishing sends this profile to the Studio as a draft vendor. Check it there, then press Publish to put it on the Vendors page.", openInStudio: "Open in the Studio" },
    applications: { ...page("From the website", "Applications", "Sent from the “Apply to sell” form. Each one is already in Vendors as an applicant."), empty: empty("No applications yet"), application: "Application", decision: "Decision" },
    markets: { ...page("Dates and rosters", "Markets", "Each market's dates, who's coming and where they're set up."), market: "Market", noDates: empty("No upcoming dates", "Add them below."), addDates: "Add dates", partners: "Event partners", partnerView: "See their view", vendors: "Vendors ({count})" },
    newMarket: { title: "New market", lead: "Name it, then add its dates: one event, or every week for a season." },
    date: { logistics: "Logistics", change: "Change this date" },
    updates: { ...page("To vendors", "Updates", "News and changes, in the portal and by email. See who's read each one."), empty: empty("No updates yet") },
    newUpdate: { title: "Write an update", lead: "Posts to the portal straight away. Email it too for anything vendors need to act on." },
    guides: { ...page("How it works", "Guides", "Setup, teardown and house rules. Vendors see them on each date's page."), everyMarket: "Every market", empty: empty("No guides here"), newButton: "New guide", studioNote: "Guides are written in the Studio, with the rest of the site's words.", editInStudio: "Edit in the Studio" },
    assets: { ...page("For vendors to share", "Assets", "Logos, social tiles and posters vendors can download from their portal."), add: "Add a file" },
    roster: { empty: empty("Nobody invited yet", "The Market invites vendors to each date.") },
    planning: { tasks: "Tasks", noTasks: empty("No tasks yet", "Add the first one below."), notes: "Notes", noNotes: empty("No notes yet") },
  },
};

export type PortalCopy = typeof portalCopy;
