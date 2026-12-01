// Default wording for the portal's emails (sent through Resend). The layout, colours and links are
// in lib/email/templates.ts. In the wording, {tokens} are filled in, **bold** works, and so do
// [links](https://…). One paragraph per line in the list.
//
// The Supabase login email (magic link and code) is separate: it lives in the Supabase dashboard.

const email = (subject: string, heading: string, paragraphs: string[], button: string, footer = "") => ({ subject, heading, paragraphs, button, footer });

export const emailCopy = {
  brandLine: "Whitefish Bay Farmers Market",
  defaultFooter: "You're getting this because you work with the Whitefish Bay Farmers Market.",
  /** {name}, {business} */
  vendorInvite: {
    ...email(
      "You're invited to the Whitefish Bay Farmers Market vendor portal",
      "You're invited to the vendor portal",
      [
        "{greeting}",
        "We've set up **{business}** in our vendor portal. It's where you'll confirm the dates you can make, find load-in and setup details, read updates from the Market, and keep your profile for our website up to date.",
        "Log in with this email address. We'll send you a link and a code; there's no password.",
      ],
      "Open the vendor portal",
    ),
    greeting: "Hi {name},",
    greetingNoName: "Hello,",
  },
  /** {name}, {organisation}, {market} */
  partnerInvite: email(
    "{market}: your planning access",
    "Plan {market} with us",
    [
      "Hi {name},",
      "You now have access to **{market}** in the Whitefish Bay Farmers Market portal, for {organisation}. You'll see the vendor line-up and their contacts, set stall numbers, keep the logistics up to date, write to vendors, and share a task list and notes with us.",
      "Log in with this email address. We'll send you a link and a code; there's no password.",
    ],
    "Open the event",
  ),
  /** The update's own title and text are used as they are. {from} */
  updateNotice: {
    button: "Read the update",
    fromMarket: "From the Market",
    fromPartner: "From {from}",
    footer: "You can turn off update emails in your [vendor profile]({profileUrl}). Invites and attendance reminders still come by email.",
  },
  /** {market}, {date}, {when}, {loadIn}, {location} */
  attendanceReminder: email(
    "Can you make it? {market}, {date}",
    "Can you make it?",
    [
      "**{market}**",
      "{when}",
      "Load-in from {loadIn} · {location}",
      "We haven't heard from you about this date yet. Let us know either way so we can plan the layout.",
    ],
    "Reply in the portal",
  ),
  /** {business}, {name}, {town}, {category} */
  applicationNotice: email(
    "New vendor application: {business}",
    "{business} applied to sell",
    ["**{name}** sent an application through the website.", "{category} · {town}"],
    "Read the application",
    "You're getting this because you're an admin of the Whitefish Bay Farmers Market portal.",
  ),
  /** {name}, {business} */
  applicationReceived: email(
    "We got your application",
    "Thanks for applying",
    [
      "Hi {name},",
      "We've received the application for **{business}**. Our vendor committee reads every one.",
      "Here's what happens next: we'll be in touch within two weeks. If it looks like a fit, a volunteer will arrange a visit to your farm or kitchen. We confirm stalls in the spring.",
    ],
    "Visit our website",
    "You're getting this because you applied to sell at the Whitefish Bay Farmers Market.",
  ),
};

export type EmailCopy = typeof emailCopy;
