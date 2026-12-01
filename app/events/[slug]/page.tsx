import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button, Logo, Notice, SectionHeading } from "@/components/wfb";
import { Band, Edge, EventTickets, FactList, LeafList, PageIntro, SiteShell, Split, Subhead, BodyText, ButtonRow } from "@/components/site";
import { getCopy, getEvent, getEvents, getMarkets, upcoming } from "@/content/cms";
import { formatDate, formatTimeRange, mapsUrl, todayISO } from "@/content/format";
import { fill } from "@/sanity/fields";

export const revalidate = 86400;

// Events with their own landing page (like Christmas at The Argo) redirect there instead; see next.config.ts.
export async function generateStaticParams() {
  return (await getEvents()).filter((e) => !e.href).map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  const e = await getEvent((await params).slug);
  return e ? { title: `${e.title}, ${formatDate(e.date)}`, description: `${formatDate(e.date)} · ${formatTimeRange(e.start, e.end)} · ${e.location}. ${e.description}` } : {};
}

const LOGO = { summer: "emblem", night: "night", popup: "popup", winter: "winter" } as const;

export default async function EventPage({ params }: PageProps<"/events/[slug]">) {
  const { slug } = await params;
  const [event, events, markets, page] = await Promise.all([getEvent(slug), getEvents(), getMarkets(), getCopy("eventsPage")]);
  if (!event) notFound();
  const c = page.eventPage;

  const market = markets.find((m) => m.id === event.market);
  if (!market) notFound();
  const past = event.date < todayISO();
  const more = upcoming(events).filter((e) => e.slug !== event.slug && e.market === event.market).slice(0, 2);
  const logo = LOGO[event.market];

  const notice = past ? (
    <Notice tone="info" title={fill(c.pastTitle, { date: formatDate(event.date, { year: true }) })} action={<Button variant="outline" size="sm" href={c.pastButton.href}>{c.pastButton.label}</Button>}>
      {c.pastText}
    </Notice>
  ) : event.status ? (
    <Notice tone={event.status.tone} title={event.status.title}>{event.status.text}</Notice>
  ) : undefined;

  return (
    <SiteShell section="events" theme={event.market === "night" ? "dark" : "light"} notice={notice}>
      <PageIntro
        eyebrow={market.name}
        title={event.title}
        lead={event.description}
        art={<Logo variant={logo} width={logo === "emblem" ? 240 : 360} label={logo === "emblem" ? undefined : `${market.name}, Whitefish Bay Farmers Market`} />}
        actions={past ? undefined : (
          <>
            <Button variant="accent" icon="map-pin" href={mapsUrl(event.address)}>{c.directionsButton}</Button>
            <Button variant="outline" icon="calendar" href={`/events/${event.slug}/calendar.ics`}>{c.calendarButton}</Button>
          </>
        )}
      >
        <FactList
          facts={[
            { icon: "calendar", label: c.dateLabel, value: formatDate(event.date) },
            { icon: "clock", label: c.timeLabel, value: formatTimeRange(event.start, event.end) },
            { icon: "map-pin", label: c.whereLabel, value: event.location },
            ...(event.rainOrShine ? [{ icon: "sun" as const, label: c.weatherLabel, value: c.rainOrShine }] : []),
          ]}
        />
      </PageIntro>

      <Edge from="kraft" to="canvas" />
      <Band ground="canvas">
        <Split>
          <div>
            <Subhead>{c.whatsOnHeading}</Subhead>
            <LeafList items={event.whatsOn} />
          </div>
          <div>
            <Subhead>{c.payingHeading}</Subhead>
            <BodyText>{c.payingText}</BodyText>
            {c.payingLink.label ? <Button variant="link" iconAfter="arrow-right" href={c.payingLink.href}>{c.payingLink.label}</Button> : null}
          </div>
        </Split>
      </Band>

      {more.length ? (
        <>
          <Edge from="canvas" to="kraft" />
          <Band ground="kraft">
            <SectionHeading eyebrow={c.moreEyebrow} title={market.name === "Pop-Up Markets" ? "More pop-ups" : fill(c.moreTitle, { market: market.name })} />
            <EventTickets events={more} rainOrShine={c.rainOrShine} />
            <ButtonRow>
              <Button variant="outline" iconAfter="arrow-right" href={c.allButton.href}>{c.allButton.label}</Button>
            </ButtonRow>
          </Band>
        </>
      ) : null}
    </SiteShell>
  );
}
