// The portal's outgoing emails, as the Server Actions and the reminder job send them.
// Each returns how many went out (0 when email is off) and throws if Resend refuses them.
// The wording comes from Sanity ("Portal emails"); if Sanity doesn't answer, the built-in wording is used,
// so invites and reminders never wait on the CMS.

import { excerpt } from "@/components/portal/Markdown";
import * as data from "@/lib/portal/data";
import { sendEmails } from "./send";
import { getCopy } from "@/content/cms";
import { applicationNotice, applicationReceived, attendanceReminder, partnerInvite, updateNotice, vendorInvite } from "./templates";

const unique = <T extends { email: string }>(xs: T[]) => [...new Map(xs.map((x) => [x.email.toLowerCase(), x])).values()];

export async function sendVendorInvite(vendorId: string, contact: { email: string; name: string }) {
  const found = await data.getAdminVendor(vendorId);
  const copy = await getCopy("emailCopy");
  return sendEmails([vendorInvite(contact.email, contact.name, found?.vendor.name ?? "your business", copy)]);
}

export async function sendPartnerInvite(partner: { email: string; name: string; organisation: string; marketId: string }) {
  const market = await data.getMarketById(partner.marketId);
  const copy = await getCopy("emailCopy");
  return sendEmails([partnerInvite(partner.email, partner.name, partner.organisation, market?.name ?? "your event", copy)]);
}

/** Tells an update's recipients about it, except people who've turned off update emails. */
export async function sendUpdateNotices(u: { id: string; title: string; body: string; vendorIds: string[]; from?: string }) {
  const targets = unique(await data.emailTargets(u.vendorIds, "update"));
  const copy = await getCopy("emailCopy");
  return sendEmails(targets.map((t) => updateNotice(t.email, { id: u.id, title: u.title, excerpt: excerpt(u.body, 400), from: u.from }, copy)));
}

/** Reminds vendors who haven't replied for a date. */
export async function sendReminders(date: { id: string; date: string; market: { name: string }; opensAt: string; closesAt: string; loadInAt: string; location: string }, vendorIds: string[]) {
  const targets = unique(await data.emailTargets(vendorIds, "always"));
  const copy = await getCopy("emailCopy");
  return sendEmails(targets.map((t) => attendanceReminder(t.email, { id: date.id, date: date.date, marketName: date.market.name, opensAt: date.opensAt, closesAt: date.closesAt, loadInAt: date.loadInAt, location: date.location }, copy)));
}

/** A new application from /apply: a notice to every admin and a thank-you to the applicant. */
export async function sendApplicationEmails(a: { id: string; business: string; name: string; email: string; town: string; category: string }) {
  const admins = [...new Set((await data.adminEmails()).map((e) => e.toLowerCase()))];
  const copy = await getCopy("emailCopy");
  return sendEmails([...admins.map((to) => applicationNotice(to, a, copy)), applicationReceived(a.email, a.name, a.business, copy)]);
}
