# The Capital Real Estate — Next.js Website

A modern, fast replica of a real-estate agency website (based on the structure of
redrealestate.com.pk), rebranded for **The Capital Real Estate** — Office No. 16,
Main Road, DHA Gujranwala, Pakistan. Email: **thecapitalrealestate826@gmail.com**

> **Note:** This is an original build inspired by the original site's structure and
> public project names. All copy was rewritten, images are from Unsplash (not the
> original site's images), and no phone number is published — the site shows
> "Phone: to be added" until the owner adds one. Project prices are indicative
> starting prices; confirm availability with the agency.

## WordPress or Next.js? (our recommendation)

**Next.js — recommended for this project.** Reasons:

| | Next.js (this repo) | WordPress |
|---|---|---|
| Speed / SEO | Very fast, server-rendered pages, great Core Web Vitals | Slower out of the box, needs caching plugins |
| Going full-stack later | Add API routes + a database (Supabase/Postgres) in the same repo — see below | Needs plugins / a separate backend, harder to customise |
| Design control | Full control, Tailwind, no theme limits | Limited by theme + page builder |
| Cost / hosting | Free tier on Vercel, deploy from GitHub in minutes | Hosting + domain + plugin licences |
| Non-technical editing | Needs a developer (or a headless CMS later) | Easier for a non-technical team to edit text |

**Choose WordPress instead only if** a non-technical team must edit pages themselves
every week and no developer is available. For a custom site that will grow into a
full-stack app (listings database, enquiry inbox, admin panel), Next.js is the
better investment — and that is what this repo is.

## Logo

The owner's logo is used in the header, footer and favicon. The original was a
hand-drawn mark on a CamScanner scan (`logo-source-scan.png` — kept in the repo
root for reference). It was professionally cleaned up keeping the exact same
concept and colours (green **#1fae22**, blue **#1d2be0**, red **#e30613**):
a green **C**, blue **E** bars inside it, and a red ribbon/bookmark forming a
house roof with a small red square door. The CamScanner watermark and white
page background were removed, edges were straightened and strokes made even.

- `public/logo.svg` — clean vector redraw (use this wherever you need the logo)
- `public/logo.png` — 2048px transparent PNG
- `public/favicon.png` / `src/app/favicon.ico` — favicon versions

## Run it locally

**On Windows (your PC):** first install Node.js 18 or newer from
https://nodejs.org (the LTS version — tick "Add to PATH" during install).
Then:

```cmd
:: Unzip the-capital-real-estate-nextjs.zip, then in the folder:
cd the-capital-real-estate-nextjs
npm install
npm run dev
:: open http://localhost:3000 in your browser
```

Press `Ctrl + C` in the terminal to stop the server. The same commands work
on Mac/Linux (use a normal terminal instead of Command Prompt).

Production build:

```bash
npm run build
npm run start
```

## Pages

| Route | What it is |
|---|---|
| `/` | Home — hero, working search/filter, Our Story, Trending Projects, values, What We Offer, Discover New Projects, CTA |
| `/projects` | All projects grid |
| `/projects/[slug]` | Project detail page (static, one page per project) |
| `/services` | Consultancy / Buying / Selling |
| `/about` | About Us — Who We Are, What We Do, Our Services, values |
| `/contact` | Contact — office, email, hours, enquiry form, map placeholder |
| `/dha-gujranwala` | DHA Gujranwala — price guide by size, sector table, 9 listings |
| `/gujranwala-areas` | All 13 Gujranwala societies — cards with indicative prices |
| `/gujranwala-areas/[slug]` | One page per society (e.g. DC Colony, Citi Housing) with its price guide and listings |

## WhatsApp

A green floating WhatsApp button (bottom-left, opposite the AI chat button on
the bottom-right) appears on every page, plus a "Chat on WhatsApp" button on
project and area detail pages, the home CTA and the contact page. On detail
pages the message is prefilled with that property / area name and price.

**Live number (supplied by the owner 2026-11-29): +92 300 6469048** — set in
one place:

```ts
// src/data/projects.ts — inside `agency`
whatsappNumber: "923006469048", // 0300 6469048, no +, no spaces, country code first
phoneDisplay: "+92 300 6469048",
```

The button links to `https://wa.me/923006469048?text=<prefilled message>`.
If the number is ever emptied (`""`), the button falls back to `/contact`
instead of a broken `wa.me` link, and goes live again the moment a number
is added here — no other code change needed.

## Free AI chat assistant

A chat button (💬, bottom-right) appears on every page. It is **free to use —
no API key, no paid service, no cost**. It answers from the site's own static
data (`src/lib/assistant.ts`): Gujranwala society prices, DHA plots/files and
sectors, Samana Dubai projects, services, office address, email and hours.
It says clearly when it does not know something and points the visitor to the
office email instead of guessing. Quick questions are offered in the chat
window. A stub API route (`src/app/api/chat/route.ts`) is included so a real
LLM can be plugged in later — see the comment at the top of that file.

## Data — the only files you edit to change listings

**`src/data/projects.ts`** — every project, service, value and the agency's
contact details live here, with TypeScript types (`Project`, `Service`).
**`src/data/gujranwala-areas.ts`** — all 13 Gujranwala societies (description,
sizes, indicative price guide) plus one representative listing per society.
No page fetches data from anywhere else.

To add a project: copy one object in the `projects` array, change the slug,
name, location, price, image and description. The home page, projects page
and detail page update automatically. To add a society: add one object to
`gujranwalaAreas` in `gujranwala-areas.ts` — the areas page, detail page and
chat assistant pick it up automatically.

> **Gujranwala prices are indicative only** — researched from public market
> guides (Zameen.com, ilaan.com, which.pk, FBR per-marla rates) and checked
> **29 November 2026**. Every page that shows them says so and tells the
> visitor to confirm the live rate with the office. No listing text or photo
> was copied from any other site.

## Going full-stack later (no UI changes needed)

1. **Database:** create tables in Supabase (free tier) or Postgres — one table
   `projects` with the same fields as the `Project` type, one table `enquiries`
   for the contact form.
2. **API routes:** add `src/app/api/projects/route.ts` (GET all projects,
   GET by slug) and `src/app/api/contact/route.ts` (POST an enquiry, save it
   and/or email it via Resend).
3. **Swap the data source:** in the pages, replace
   `import { projects } from "@/data/projects"` with a fetch to your API route
   (or a direct database call in a Server Component). Keep the `Project` type
   unchanged — the components already accept it.
4. **Admin:** add a simple protected `/admin` page that lists enquiries and
   lets you add/edit projects (or use the Supabase dashboard as the admin).
5. **Images:** upload project photos to Supabase Storage / Cloudinary and
   store their URLs in the database instead of Unsplash URLs.
6. **Map:** the contact page already shows the interactive Leaflet DHA map
   (`src/components/DhaLeafletMap.tsx`); no Google Maps embed is used.

## Analytics (free) — Google Analytics 4 + Search Console

The code is already in the site (`src/components/GoogleAnalytics.tsx`, wired into
`src/app/layout.tsx`) but it is **inactive until the owner adds two values in
Vercel** — no Measurement ID is invented anywhere in the code.

Set these in Vercel → project → Settings → Environment Variables (Production),
then redeploy:

- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — the GA4 Measurement ID, format `G-XXXXXXXXXX`.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — the Search Console HTML-tag verification
  code (just the `content="..."` value, not the whole tag).

Steps for the owner (he must do these himself — nobody can create a GA property
in his Google account for him):

1. Go to [analytics.google.com](https://analytics.google.com) → Admin → Create
   Property → name it "The Capital Real Estate" → copy the Measurement ID (`G-...`).
2. In Vercel, add `NEXT_PUBLIC_GA_MEASUREMENT_ID` = `G-...` (Production) and redeploy.
3. Go to [search.google.com/search-console](https://search.google.com/search-console)
   → Add property → URL prefix → enter the site URL (`https://the-capital-real-estate-nextjs.vercel.app`
   for now, the own domain later) → choose "HTML tag" verification → copy the
   `content="..."` value → add it in Vercel as `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`
   → redeploy → back in Search Console click **Verify**.

Until step 2 is done, Analytics collects nothing — the site works exactly as
before. No Meta Pixel, no paid analytics, no cookie banner.

## DHA prices from a Google Sheet (free) — live since 3 Dec 2026

DHA Gujranwala prices no longer live only in the code. They come from a
Google Sheet the owner edits — **DHA only for now**; the other 6 areas still
use the prices in the code.

**How it works:** the site reads the Sheet's published CSV
(`NEXT_PUBLIC_DHA_PRICES_CSV_URL`) and re-checks it every hour by itself
(`revalidate = 3600` on `/` and `/dha-gujranwala`). Edit a number in the
Sheet → the site shows it within an hour, with no code change, no GitHub
push, no deploy. The code in `src/lib/prices.ts` parses the CSV; on any
failure (no env var, Sheet unreachable, bad rows) it falls back to the
prices baked into `src/data/projects.ts`, so the pages never go blank.

**Sheet format** (tab "DHA Prices", headers exactly):
`sector | block | size | price_min_lakh | price_max_lakh | status | last_checked`
- Rows with `sector = "Guide"` build the price-guide table; `block` is the
  category (e.g. "Residential file (unallocated)").
- Every other row is one sector + size (e.g. "Sector A1", "A1", "5 Marla",
  45, 56, "Non-possession"). Empty min/max = no live rate yet ("Ask the office").
- `last_checked` is YYYY-MM-DD; the newest date is shown on the pages.
- Template with the current prices: `dha-prices-template.csv` in this repo.
- The Sheet must be shared **anyone with the link can VIEW** (reader only,
  never editor) so the site can fetch the CSV without a login.

**Instant refresh:** `GET /api/revalidate-prices?secret=<PRICES_REVALIDATE_SECRET>`
revalidates `/` and `/dha-gujranwala` at once. Wrong/missing secret → 401.
The secret is only in the Vercel env var `PRICES_REVALIDATE_SECRET`.

**Env vars** (Vercel → Settings → Environment Variables, Production):
- `NEXT_PUBLIC_DHA_PRICES_CSV_URL` — `https://docs.google.com/spreadsheets/d/<SHEET_ID>/gviz/tq?tqx=out:csv&sheet=DHA%20Prices`
- `PRICES_REVALIDATE_SECRET` — a random string (set once, keep private).

**Revert:** in the Sheet, File → Version history → pick an earlier version
(the site picks it up within an hour, or instantly via the refresh link).
To switch the Sheet off entirely, delete `NEXT_PUBLIC_DHA_PRICES_CSV_URL`
in Vercel and redeploy — the site goes back to the code prices.

**"How to update" tab (add to the Sheet):** 1) Edit a number in the DHA
Prices tab. 2) The website picks it up within an hour. 3) To update
instantly, open the refresh link above. 4) To undo, File → Version history
→ pick an earlier version. 5) Never rename the tab or the column headers.
Never share with "anyone can edit" — view-only link only.

## Deploy

See **[DEPLOY.md](DEPLOY.md)** — exact commands to push this to GitHub
(repo name: `the-capital-real-estate-nextjs`) and deploy it free on Vercel,
plus the optional GitHub Actions static-export alternative.

## Tech

Next.js 14 (App Router) · TypeScript · Tailwind CSS 3 · `next/image`
(Unsplash remote images) · Static data in `src/data/projects.ts` and
`src/data/gujranwala-areas.ts` · Free local chat assistant in
`src/lib/assistant.ts` + `src/components/AiAssistant.tsx`
