import { Schibsted_Grotesk } from "next/font/google";
import { Logo } from "@/components/wfb";
import { SmartLink } from "@/components/wfb/utils";
import { argoPath as pathOf, promoShowing } from "@/content/defaults/argo";
import { formatDate, formatTimeRange } from "@/content/format";
import { getArgo, getCopy, getSite } from "@/content/cms";
import { Signup } from "./Signup";

// An exploration of a modern, minimal home page. The first screen is a horizon: sky above, lake below,
// and the Market's name set edge to edge across the waterline. Everything else stays quiet.

const grotesk = Schibsted_Grotesk({ subsets: ["latin"], display: "swap" });

const GUTTER = "px-[clamp(20px,3.5vw,56px)]";
const LINK = "underline decoration-1 underline-offset-[6px] hover:decoration-2";
const NAV_LINK = "inline-flex min-h-[44px] items-center text-[17px] font-medium text-ink no-underline hover:underline hover:underline-offset-[6px]";
const CTA = "inline-flex min-h-[52px] items-center rounded-full bg-corn px-7 text-[17px] font-semibold text-on-corn no-underline hover:bg-corn-tint";

export async function MinimalHome() {
  const [argo, site, home] = await Promise.all([getArgo(), getSite(), getCopy("homePage")]);
  const argoPath = pathOf(argo);
  const { whatYoullFind, exploreTiles: explore } = home;
  const showArgo = promoShowing(argo);
  const ways = explore.filter((t) => t.href !== argoPath);

  return (
    <div
      className={`${grotesk.className} bg-[#eef4f4] text-ink [--ring:var(--deep)] [&_:is(a,button,input,summary):focus-visible]:[outline:3px_solid_var(--ring)] [&_:is(a,button,input,summary):focus-visible]:[outline-offset:2px]`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:bg-paper focus:p-3">Skip to content</a>

      <div className="flex min-h-svh flex-col bg-(--bay)">
        <div className="flex flex-1 flex-col bg-(--glass)">
          <header className={`relative flex items-center justify-between py-5 ${GUTTER}`}>
            <Logo variant="badge" width={64} href="/" />
            <nav aria-label="Main" className="flex gap-8 max-desktop:hidden">
              {site.nav.map((l) => <SmartLink key={l.href} href={l.href} className={NAV_LINK}>{l.label}</SmartLink>)}
            </nav>
            <details className="group desktop:hidden">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">Menu</span>
                <span className="hidden group-open:inline">Close</span>
              </summary>
              <nav aria-label="Main" className={`absolute inset-x-0 top-full z-10 box-border flex h-[calc(100svh-112px)] flex-col gap-2 bg-(--glass) pt-5 ${GUTTER}`}>
                {site.nav.map((l) => <SmartLink key={l.href} href={l.href} className="text-[clamp(32px,9vw,44px)] leading-[1.25] font-medium tracking-[-.02em] text-ink no-underline">{l.label}</SmartLink>)}
              </nav>
            </details>
          </header>
          <p className={`mt-auto mb-0 max-w-[24ch] pt-[clamp(48px,10vh,120px)] pb-[clamp(16px,3vh,32px)] text-[clamp(24px,3vw,40px)] leading-[1.15] font-medium tracking-[-.015em] ${GUTTER}`}>
            Saturdays by the lake, starting {site.opening.toLowerCase()}.
          </p>
        </div>

        <h1 className="m-0 font-[inherit]">
          <span className={`block bg-[linear-gradient(to_bottom,var(--glass)_var(--horizon),var(--bay)_var(--horizon))] shadow-[0_-1px_0_var(--glass)] [--horizon:55%] max-tablet:[--horizon:31%] ${GUTTER}`}>
            <span className="@container block">
              <span className="horizon-text block text-[17.2cqw] leading-[1.14] font-medium tracking-[-.045em] whitespace-nowrap max-tablet:text-[24.8cqw] max-tablet:leading-[1.02]">
                <span className="max-tablet:block">Whitefish</span> <span className="max-tablet:block">Bay</span>
              </span>
            </span>
          </span>
          <span className={`block bg-(--bay) pt-2 text-[clamp(28px,4.4vw,64px)] leading-[1.1] font-medium tracking-[-.02em] text-on-bay ${GUTTER}`}>Farmers Market</span>
        </h1>

        <div className={`flex flex-1 items-end justify-end bg-(--bay) pt-[clamp(24px,4vh,56px)] pb-[clamp(28px,4vh,48px)] text-on-bay [--ring:var(--corn)] max-tablet:justify-start ${GUTTER}`}>
          {showArgo ? (
            <section aria-labelledby="next-event" className="max-w-[420px]">
              <h2 id="next-event" className="m-0 text-[clamp(24px,2.2vw,30px)] leading-[1.2] font-medium tracking-[-.015em]">{argo.title}</h2>
              <p className="mt-2 mb-5 text-[18px] leading-[28px]">
                {formatDate(argo.date)}, {formatTimeRange(argo.start, argo.end)}. {argo.admission}.
              </p>
              <SmartLink href={argoPath} className={CTA}>See the plans</SmartLink>
            </section>
          ) : (
            <SmartLink href="/events" className={CTA}>See all events</SmartLink>
          )}
        </div>
      </div>

      <main id="main">
        <section aria-labelledby="find" className={`grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-8 gap-y-8 py-[clamp(72px,11vw,168px)] max-desktop:grid-cols-1 ${GUTTER}`}>
          <h2 id="find" className="m-0 max-w-[12ch] text-[clamp(28px,3vw,40px)] leading-[1.15] font-medium tracking-[-.015em]">What you&rsquo;ll find</h2>
          <dl className="m-0 grid gap-[clamp(20px,2.4vw,36px)]">
            {whatYoullFind.map((t) => (
              <div key={t.label}>
                <dt className="text-[clamp(38px,6vw,84px)] leading-[1.05] font-medium tracking-[-.03em]">{t.label}</dt>
                <dd className="m-0 mt-1 max-w-[52ch] text-[18px] leading-[28px] text-ink-muted">{t.note}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="more" className={`grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-8 gap-y-8 pb-[clamp(72px,11vw,168px)] max-desktop:grid-cols-1 ${GUTTER}`}>
          <h2 id="more" className="m-0 max-w-[12ch] text-[clamp(28px,3vw,40px)] leading-[1.15] font-medium tracking-[-.015em]">More than a market</h2>
          <ul className="m-0 grid list-none grid-cols-3 gap-8 p-0 max-tablet:grid-cols-1">
            {ways.map((t) => (
              <li key={t.label}>
                <SmartLink href={t.href!} className={`tap-target text-[24px] leading-[1.3] font-medium text-ink ${LINK}`}>{t.label}</SmartLink>
                <p className="mt-2 mb-0 max-w-[34ch] text-[18px] leading-[28px] text-ink-muted">{t.note}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="newsletter" className={`bg-(--bay) pt-[clamp(64px,8vw,120px)] pb-8 text-on-bay [--ring:var(--corn)] ${GUTTER}`}>
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-8 gap-y-6 max-desktop:grid-cols-1">
          <h2 className="m-0 max-w-[12ch] text-[clamp(28px,3vw,40px)] leading-[1.15] font-medium tracking-[-.015em]">Get the dates first</h2>
          <Signup />
        </div>
        <div className="mt-[clamp(64px,8vw,120px)] flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[16px]">
          <p className="m-0">{site.legalName}</p>
          <ul className="m-0 flex list-none flex-wrap gap-x-6 p-0">
            <li><a href={`mailto:${site.email}`} className="inline-flex min-h-[44px] items-center text-on-bay no-underline hover:underline">{site.email}</a></li>
            <li><SmartLink href="/privacy" className="inline-flex min-h-[44px] items-center text-on-bay no-underline hover:underline">Privacy</SmartLink></li>
            <li><SmartLink href="/accessibility" className="inline-flex min-h-[44px] items-center text-on-bay no-underline hover:underline">Accessibility</SmartLink></li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
