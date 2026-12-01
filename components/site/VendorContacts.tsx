import { Button, Tag } from "@/components/wfb";
import { cx } from "@/components/wfb/utils";
import type { Vendor } from "@/content/types";

export interface VendorContactsCopy {
  emailLabel: string;
  phoneLabel: string;
  websiteButton: string;
  instagramButton: string;
  /** {name} is filled in. */
  noContact: string;
}

const TITLE = "m-0 font-display text-[32px] leading-[34px] font-normal uppercase tracking-[.02em]";
const BODY = "m-0 font-sans text-[16px] leading-[25px] font-normal";
const LABEL = "font-sans text-[12px] leading-[16px] font-extrabold uppercase tracking-[.14em] text-ink-muted";

/** Their website when they have one, otherwise their Instagram; nothing when they've given neither. */
function vendorLink(v: Vendor, copy: VendorContactsCopy) {
  if (v.website) return { href: v.website, label: copy.websiteButton };
  if (v.instagram) return { href: `https://www.instagram.com/${v.instagram}/`, label: copy.instagramButton, icon: "instagram" as const };
  return null;
}

/** "(262) 555-0188" as a link the phone can dial. */
const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

/**
 * Every published vendor with their description, public contact details and one link out: the
 * website when they have one, otherwise Instagram. Contact details only show when an editor has
 * set them, since the portal's phone number is private.
 */
export function VendorContacts({ vendors, copy }: { vendors: Vendor[]; copy: VendorContactsCopy }) {
  return (
    <ul className="m-0 grid list-none gap-5 p-0" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(320px, 100%), 1fr))" }}>
      {vendors.map((v) => {
        const link = vendorLink(v, copy);
        const contacts = [
          v.email ? { label: copy.emailLabel, value: v.email, href: `mailto:${v.email}` } : null,
          v.phone ? { label: copy.phoneLabel, value: v.phone, href: telHref(v.phone) } : null,
        ].filter((c) => c !== null);
        return (
          <li key={v.slug}>
            <article className="wfb wfb-card h-full hover:transform-none hover:shadow-none">
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex flex-wrap gap-2">
                  {v.categories.map((c) => <Tag key={c} category={c} />)}
                </div>
                <h3 className={TITLE}>{v.name}</h3>
                {v.from ? <p className={cx(LABEL, "m-0")}>{v.from}</p> : null}
                {v.description ? <p className={BODY}>{v.description}</p> : null}
                {contacts.length ? (
                  <dl className="m-0 grid gap-2 border-t-2 border-ink pt-3">
                    {contacts.map((c) => (
                      <div key={c.label} className="grid gap-0.5">
                        <dt className={LABEL}>{c.label}</dt>
                        <dd className="m-0 font-sans text-[17px] leading-[24px] font-bold break-words">
                          <a className="brand-link inline-flex min-h-[44px] items-center" href={c.href}>{c.value}</a>
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : !link ? (
                  <p className={cx(BODY, "border-t-2 border-ink pt-3 text-ink-muted")}>{copy.noContact.replace("{name}", v.name)}</p>
                ) : null}
                {link ? (
                  <div className="mt-auto pt-1.5">
                    <Button variant="outline" size="sm" icon={link.icon} iconAfter="arrow-right" href={link.href} rel="noopener">
                      {link.label}
                      <span className="sr-only">: {v.name}</span>
                    </Button>
                  </div>
                ) : null}
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
