# BizFinder: business solutions directory (demo MVP)

## What it is

A frontend-only demo of a directory for business solutions, a bit like Justdial but for businesses.

- A **business that needs a solution** searches by heading, type, need and city, opens a company and sends an enquiry.
- A **company that provides a solution** lists the service it offers (what it serves, where, how it charges, how to contact it) and then answers the enquiries that arrive.

Everything is demo. There is no backend and no database. All data is made up, and nothing is sent, paid or shared between browsers. Changes are saved in this browser only (`localStorage`).

The product name is a placeholder. Change it in one place: `APP_NAME` in `src/config.ts`.

## How to run it

You need Node 20 or newer.

```bash
npm install
npm run dev        # development server (prints a local address)
npm test           # unit tests (Vitest)
npm run build      # type-check, then build dist/ and dist-single/index.html
npm run preview    # serve the built dist/ folder
```

**No server needed:** double-click `dist-single/index.html`. It is one file with all JavaScript and CSS inside, and it works from `file://` because the app uses hash routing (`#/...`).

## The demo script

The same script is on the `/guide` page inside the app.

1. Sign in as **"I need a solution"**.
2. Choose **Lead generation > Insurance**, location **Austin**, and search.
3. Open **Brooks Growth Partners - Insurance Leads** and send an enquiry.
4. Open **My enquiries**. It shows as **Sent**.
5. Click **Switch role**. Open **Enquiries**, find the new one at the top, change its status and send a reply.
6. Click **Switch role** again. **My enquiries** shows **Provider replied** with the reply. Optionally, as the provider, create a new listing and find it by searching as the other role.

The other two named demo listings are **Brooks Growth Partners - Event Planning** (Networking > Event organizers, Mumbai and Pune) and **Brooks Growth Partners - Resale Launch** (Reselling > Secondhand selling, Seattle).

"Reset demo data" is on the sign-in page (Sign out, then the link at the bottom).

## Structure

```
src/
  config.ts            product name (APP_NAME), data version key, storage keys
  types.ts             shared types
  data/
    taxonomy.ts        the 3 headings and 14 types, pricing models, budget and timeline options
    cities.ts          the fixed city list (6 US, 6 India)
    listings.ts        seed listings (64) and the demo ids
    enquiries.ts       seed enquiries (4 in the provider inbox, 2 sent by the searcher)
    people.ts          the two demo accounts
    seed.ts            builds a fresh copy of the seed data
    store.ts           THE data layer: the only module that reads or writes data
    *.test.ts          data-layer tests (including storage failure and version change)
  lib/
    search.ts          filter, rank and sort logic, URL <-> filters
    search.test.ts     search tests
    format.ts          date, initials, email check
  state/hooks.ts       React hooks over the store
  components/          Layout (top bar + route guard), ProviderCard, CitySelect, small UI pieces
  pages/               one file per screen
vite.config.ts         normal build + test config
vite.single.config.ts  single-file build (vite-plugin-singlefile)
```

To replace the demo storage with a real backend later, change the functions in `src/data/store.ts`. The screens only call those functions.

## Decisions made

Defaults I took where the brief was silent or open:

1. **Product name** is "BizFinder", kept in `APP_NAME`.
2. **Listing names.** A listing has one name field ("company name"). Brooks Growth Partners has eight listings, so each is named "Brooks Growth Partners - <service>" (for example "Brooks Growth Partners - Insurance Leads") so the guide can point to an exact one.
3. **Remote companies in location searches.** If a location is chosen, results include companies that serve that city **and** companies marked "Also works remotely". Only the first get the "Serves your location" badge. Remote-only matches get a grey "Works remotely" badge. Best match ranks direct matches first.
4. **Text search.** Words are lower-cased, filler words (like "I", "need", "the") are ignored, and every remaining word must appear in the name, services or descriptions. Name matches rank highest, then services, then descriptions.
5. **Type filter** is switched off until a heading is chosen (the brief says it depends on the heading). Changing the heading clears the type.
6. **Enquiry form is a page** (`/enquire/:listingId`), not a modal. It is prefilled with the demo searcher's name, company and email.
7. **Confirmation** after sending is a green banner at the top of My enquiries.
8. **Reply auto-status.** Saving a reply on a "New" enquiry moves it to "Contacted". The provider can still set any status by hand.
9. **Searcher status labels.** "Provider replied" when a reply exists, otherwise "Sent". The provider's New / Contacted / Closed status is not shown to the searcher.
10. **Delete confirmation** is an inline "Yes, delete / Cancel" bar, not a browser pop-up.
11. **Provider can open the public page** of any listing (read only). Only the searching role sees "Send enquiry".
12. **Listing form rules.** Required: company name, heading, type, short description (max 160), full description, at least one service, at least one city or "Also works remotely", contact person, valid email. Phone and website are optional. A service typed but not yet added still counts when you save.
13. **Seed dates move with the clock.** On first load (and on reset) seed dates are shifted so the newest seed item is a day or two old. This keeps "newest first" correct for new items even if the presenter's computer date is off.
14. **Seed data counts.** 64 listings: 56 by other fictional companies (4 per type) and 8 by Brooks Growth Partners. One Brooks listing (Education) is **paused** on purpose so the Paused state is visible. The provider dashboard therefore starts at 7 active listings.
15. **Enquiries are stored with the provider name** at the time of sending. If a listing is deleted later, the enquiry still shows in the inbox.
16. **Two enquiries in the provider inbox have replies** (Contacted and Closed) and two are New, so the inbox shows different statuses. The searcher starts with two sent enquiries (one with a reply).
17. **Storage.** Data and the signed-in role are stored under two `localStorage` keys. The data has a version (`DATA_VERSION` in `src/config.ts`). If the version differs, or the saved data is damaged, the seed is loaded again. If `localStorage` is blocked, the app keeps everything in memory.
18. **`npm run build`** also creates `dist-single/index.html` (the brief asks for both).
19. **Icons.** Headings are marked with a text symbol plus their name (not colour alone). No images or icon fonts are loaded.
20. **Tailwind 3** is used (stable and familiar). Fonts are the system fonts.

## What is fake

- Every company, person, email address and phone number. Emails use `example.com`. US phone numbers use the reserved 555-01xx range and Indian numbers are `+91 00000 000xx`. Websites are `*.example.com`.
- The sign-in: there are no accounts or passwords, just two one-click demo accounts.
- Sending: an enquiry is only saved in this browser. No email or SMS is sent, and the "provider" is you after switching role.
- Prices and budgets: the pricing model on each listing is descriptive text only. No payment exists.
- The seed enquiries, their dates and their replies.
- Data is never shared between browsers or devices.
# demo_project
