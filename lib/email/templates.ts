import { formatDate, formatTime, formatTimeRange } from "@/content/format";
import { siteUrl } from "./config";
import type { Email } from "./send";
import { emailCopy as DEFAULT_COPY, type EmailCopy } from "@/content/copy/email";

// Portal emails: short, facts first, one button. Email clients don't support CSS variables, so the
// brand colours from brand/tokens/tokens.css are written out here (light theme).
const C = { canvas: "#f4ecdc", paper: "#fbf7ef", ink: "#1a2226", muted: "#4a5459", bay: "#1c5169", corn: "#f0b43c" };

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function layout({ brand, heading, paragraphs, button, footer }: { brand: string; heading: string; paragraphs: string[]; button: { label: string; href: string }; footer: string }) {
  const body = paragraphs.map((p) => `<p style="margin:0 0 14px;font:16px/1.55 Arial,Helvetica,sans-serif;color:${C.ink}">${p}</p>`).join("");
  return `<!doctype html><html><body style="margin:0;background:${C.canvas}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.canvas};padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:${C.paper};border:3px solid ${C.ink};border-radius:12px">
<tr><td style="padding:28px 28px 8px">
<p style="margin:0 0 6px;font:800 12px/1.2 Arial,Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:${C.bay}">${brand}</p>
<h1 style="margin:0 0 16px;font:800 24px/1.25 Arial,Helvetica,sans-serif;color:${C.ink}">${heading}</h1>
${body}
<p style="margin:22px 0 26px"><a href="${esc(button.href)}" style="display:inline-block;background:${C.bay};color:#fff;border:2px solid ${C.ink};border-radius:999px;padding:13px 24px;font:800 13px/1 Arial,Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;text-decoration:none">${esc(button.label)}</a></p>
</td></tr>
<tr><td style="padding:16px 28px 24px;border-top:2px dashed ${C.corn}"><p style="margin:0;font:13px/1.5 Arial,Helvetica,sans-serif;color:${C.muted}">${footer}</p></td></tr>
</table></td></tr></table></body></html>`;
}

type Vars = Record<string, string | number | undefined>;

/**
 * Editable wording as HTML: escaped, then **bold** and [links](https://…), then {tokens} filled in
 * (escaped). Tokens go in last, so a business name someone typed can never become markup or a link.
 */
function html(text: string, vars: Vars) {
  return esc(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t: string, href: string) =>
      /^(https?:\/\/|mailto:|\{\w+\}$)/i.test(href) ? `<a href="${href}" style="color:${C.bay}">${t}</a>` : m)
    .replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? esc(String(vars[k] ?? "")) : m));
}

/** The same wording as plain text, for the text part of the email. */
function plain(text: string, vars: Vars) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1 ($2)")
    .replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k] ?? "") : m));
}

interface Parts { subject: string; heading: string; paragraphs: string[]; button: string; footer?: string }

/** One email from its wording: the HTML layout and a plain-text version with the link written out. */
function compose(copy: EmailCopy, to: string, p: Parts, vars: Vars, href: string): Email {
  const paragraphs = p.paragraphs.filter((x) => x.trim());
  const footer = p.footer || copy.defaultFooter;
  return {
    to,
    subject: plain(p.subject, vars),
    html: layout({
      brand: esc(copy.brandLine),
      heading: html(p.heading, vars),
      paragraphs: paragraphs.map((x) => html(x, vars)),
      button: { label: plain(p.button, vars), href },
      footer: html(footer, vars),
    }),
    text: `${plain(p.heading, vars)}\n\n${paragraphs.map((x) => plain(x, vars)).join("\n\n")}\n\n${plain(p.button, vars)}: ${href}\n`,
  };
}

const loginLink = (email: string, next: string) => `${siteUrl()}/login?email=${encodeURIComponent(email)}&next=${encodeURIComponent(next)}`;

// Each template takes the wording from Sanity ("Portal emails"); without it, the defaults in content/copy/email.ts.

/** A vendor contact's invitation to the portal. */
export function vendorInvite(to: string, name: string, business: string, copy: EmailCopy = DEFAULT_COPY): Email {
  const t = copy.vendorInvite;
  const greeting = name ? plain(t.greeting, { name }) : t.greetingNoName;
  return compose(copy, to, t, { name, business, greeting }, loginLink(to, "/portal"));
}

/** An event partner's invitation. */
export function partnerInvite(to: string, name: string, organisation: string, marketName: string, copy: EmailCopy = DEFAULT_COPY): Email {
  return compose(copy, to, copy.partnerInvite, { name, organisation, market: marketName }, loginLink(to, "/partner"));
}

/** A new update, as a short notice that links to the full text in the portal. */
export function updateNotice(to: string, u: { id: string; title: string; excerpt: string; from?: string }, copy: EmailCopy = DEFAULT_COPY): Email {
  const t = copy.updateNotice;
  const from = u.from ? plain(t.fromPartner, { from: u.from }) : t.fromMarket;
  const href = `${siteUrl()}/portal/updates/${u.id}`;
  const profileUrl = `${siteUrl()}/portal/profile`;
  return {
    to,
    subject: u.title,
    html: layout({
      brand: esc(copy.brandLine),
      heading: esc(u.title),
      paragraphs: [`<span style="color:${C.muted};font-size:14px">${esc(from)}</span>`, esc(u.excerpt)],
      button: { label: t.button, href },
      footer: html(t.footer || copy.defaultFooter, { profileUrl }),
    }),
    text: `${u.title}\n${from}\n\n${u.excerpt}\n\n${t.button}: ${href}\n\n${plain(t.footer, { profileUrl })}\n`,
  };
}

/** A reminder to reply for a market date. */
export function attendanceReminder(to: string, d: { id: string; date: string; marketName: string; opensAt: string; closesAt: string; loadInAt: string; location: string }, copy: EmailCopy = DEFAULT_COPY): Email {
  const vars = {
    market: d.marketName,
    date: formatDate(d.date),
    when: `${formatDate(d.date)} · ${formatTimeRange(d.opensAt, d.closesAt)}`,
    loadIn: formatTime(d.loadInAt),
    location: d.location,
  };
  return compose(copy, to, copy.attendanceReminder, vars, `${siteUrl()}/portal/calendar/${d.id}`);
}

/** Tells an admin that someone applied to sell, with a link to the application. */
export function applicationNotice(to: string, a: { id: string; business: string; name: string; town: string; category: string }, copy: EmailCopy = DEFAULT_COPY): Email {
  return compose(copy, to, copy.applicationNotice, { business: a.business, name: a.name, town: a.town, category: a.category }, `${siteUrl()}/admin/applications/${a.id}`);
}

/** Thanks an applicant and says what happens next. */
export function applicationReceived(to: string, name: string, business: string, copy: EmailCopy = DEFAULT_COPY): Email {
  return compose(copy, to, copy.applicationReceived, { name, business }, siteUrl());
}
