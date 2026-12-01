# Sanity: editing the site's content

The Market's words, pages, events, vendors and portal copy are edited in **Sanity**, in a Studio
built into the site at **/studio**. The vendor portal's records (vendors as a CRM, applications,
market dates, rosters, updates, tasks, files) stay in Supabase.

Until Sanity is connected, the site runs on the built-in default copy, so nothing breaks in the meantime.

## What lives where

| In the Studio | Still in the portal (Supabase) |
|---|---|
| Site settings: name, email, address, social links, announcement bar, menu, footer, vendor category labels | Vendor records, contacts, notes and statuses |
| Every public page's words, buttons, cards, tables and FAQs | Applications and their photos |
| Christmas at The Argo: programme, makers, merchants, sponsors | Market dates, logistics, rosters, stall numbers |
| Events and markets shown on the public site | Updates to vendors and who's read them |
| Public vendor profiles (/vendors) | Event tasks, notes, partners and files |
| Portal words: headings, help text, tabs, empty states | Logins and roles |
| Portal email wording | |
| Vendor guides (setup, teardown, house rules) | |

Two things stay in code because the server checks them: form error messages ("Enter your name.")
and the vendor category keys. The Supabase login email (magic link and code) is set in the Supabase
dashboard; see vendor-portal-setup.md.

## One-time setup

1. **Create the project.** At [sanity.io/manage](https://www.sanity.io/manage), create a project with a
   `production` dataset (public is fine: everything in it is public website copy). Copy the project ID.
2. **Add environment variables** to `.env.local` and to Vercel (Project → Settings → Environment
   Variables). See `.env.example`:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`: the project ID.
   - `NEXT_PUBLIC_SANITY_DATASET`: `production`.
   - `SANITY_API_WRITE_TOKEN`: in the project's API → Tokens, add a token with **Editor** permission.
     It's used by the seed script and the admin's "Approve and publish" button. Server only.
   - `SANITY_REVALIDATE_SECRET`: any long random string. You'll paste the same value into the webhook.
3. **Allow the site to use the Studio.** In API → CORS origins, add `http://localhost:3000` and the live
   site's address (for example `https://wfbmarkets.org`), each with **Allow credentials** ticked.
4. **Upload the current content.**

   ```bash
   npm run sanity:seed
   ```

   This creates every page and setting from the default copy, the markets and events, and copies the
   vendor guides from the portal's database. It never overwrites what's there, so it's safe to run again.
   After a developer adds a new field, running it again fills in that field's default copy. After a
   developer adds a page section, running it again adds the section to that page's Sections list (after
   the section it follows in code), keeping the editors' order and hidden sections.
5. **Refresh the site on publish.** In API → Webhooks, create a webhook:
   - URL: `https://<your site>/api/revalidate`
   - Dataset: `production`
   - Trigger on: Create, Update, Delete
   - Filter: leave empty
   - Projection: `{_type, _id}`
   - Status: enabled. HTTP method: POST. Secret: the `SANITY_REVALIDATE_SECRET` value.

   Without the webhook, changes still appear, but only within a day.
6. **Invite editors.** In the project's Members tab, invite the people who'll edit the site. They sign in
   to the Studio with their own Sanity account. To reach /studio they must also be portal admins.

## Day to day

- **Change the site's words:** open /studio → Pages (or Get involved), pick the page, edit, **Publish**.
  Fields follow the page from top to bottom. Text in `{curly brackets}`, like `{email}` or `{stall}`,
  is filled in by the site: keep it as it is.
- **Hide, show or reorder a page's sections:** every page's document (and Christmas at The Argo) starts
  with **Sections**. Drag a section to move it; open one and switch off "Show on the page" to hide it;
  Publish. The waves and stripes between sections redraw themselves for the new order. The page's
  opening (hero or title) always shows. Some sections also hide themselves when they have nothing to
  show, such as "Coming soon" with no upcoming events.
- **Take Christmas at The Argo off the home page:** hide "Christmas at The Argo feature" in Home →
  Sections, or switch off Christmas at The Argo → Promo → Show, which also takes it off the Events page.
  Either way it goes on its own after the event day.
- **Announce a vendor:** when you press **Approve and publish** on a vendor in the admin, their profile goes
  to the Studio as a draft Vendor. Open it, add a photo and check the one-line description, then Publish.
  You can also add vendors straight in the Studio.
- **Add an event:** Studio → Events → new. An event with an "Own page" (like Christmas at The Argo)
  links there instead of to /events/<address>.
- **Vendor guides:** Studio → Vendor portal → Vendor guides. "Shown for" picks which kind of market's
  dates show the guide in the portal; leave it as "Every market" for all.
- **Emails:** Studio → Vendor portal → Portal emails. One paragraph per line; `**bold**` and
  `[links](https://…)` work.

## For developers

- Each one-off document's default copy is a plain object in `content/copy/*` or `content/defaults/*`,
  registered in `content/registry.ts`. The Studio fields are generated from it
  (`sanity/schema/generate.ts`), so adding a key adds a field. Then run `npm run sanity:seed`.
- Pages read content through `content/cms.ts` (`getCopy("visitPage")`, `getEvents()`, `getVendors()`…).
  Results are cached and tagged by document type; `/api/revalidate` clears a tag when Sanity calls it.
- Collections (markets, events, vendors, guides) are defined in `sanity/schema/documents.ts`.
- Check the schema with `npx sanity schema validate`.
