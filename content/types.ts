import type { Category, IconName, IllustrationName, MarketId } from "@/components/wfb";
import type { ReactNode } from "react";
import type { RichText } from "@/lib/pt";

export interface Vendor {
  slug: string;
  /** The vendor's record in the portal, when it was published from there. */
  supabaseId?: string;
  /** A photo of the stall or products; the illustration shows when there's none. */
  image?: string;
  name: string;
  categories: Category[];
  illustration: IllustrationName;
  /** One sentence naming real products. */
  description: string;
  /** A short paragraph for the vendor's own page. */
  about: string;
  products: string[];
  from: string;
  stall?: number;
  snap?: boolean;
  markets: MarketId[];
  /** Public contact details, shown on the website only when set. */
  email?: string;
  phone?: string;
  /** Full link, https included. */
  website?: string;
  /** The handle alone, without the @. */
  instagram?: string;
}

export interface MarketEvent {
  slug: string;
  /** YYYY-MM-DD */
  date: string;
  market: MarketId;
  title: string;
  /** 24-hour "HH:MM", local time in Whitefish Bay. */
  start: string;
  end: string;
  location: string;
  address: string;
  description: string;
  whatsOn: string[];
  rainOrShine?: boolean;
  /** A dedicated landing page, used instead of /events/[slug]. */
  href?: string;
  /** Replaces the market name above the title on the ticket. */
  eyebrow?: string;
  /** Anything unusual about the day: shown as a Notice under the header. */
  status?: { tone: "info" | "warning" | "danger"; title: string; text: string };
}

export interface Market {
  id: MarketId;
  name: string;
  when: string;
  hours: string;
  where: string;
  note?: string;
  blurb: string;
  href: string;
  /** "planned" until dates and a place are confirmed. */
  status: "planned" | "confirmed";
}

export interface Fact {
  icon: IconName;
  label: string;
  value: ReactNode;
}

export interface QA {
  q: string;
  a: ReactNode;
}

/** A question and answer as stored in Sanity. */
export interface FaqItem {
  q: string;
  a: RichText;
}
