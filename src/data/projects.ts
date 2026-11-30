/**
 * STATIC DATA LAYER — the single source of truth for all listings.
 *
 * Everything on the site reads from this file. No page or component
 * fetches data anywhere else.
 *
 * HOW TO GO FULL-STACK LATER (see README.md / DEPLOY.md for the full guide):
 *   1. Create an API route, e.g. `src/app/api/projects/route.ts`, that reads
 *      from your database (Supabase / MongoDB / Postgres / WordPress REST API).
 *   2. In the pages, replace `import { projects } from "@/data/projects"`
 *      with `await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/projects`)`
 *      (or a direct DB call in a Server Component).
 *   3. Keep the `Project` type below unchanged — the UI needs no edits.
 *
 * Prices below are indicative "from" prices for the Dubai off-plan
 * projects, as published in public project listings at the time of
 * building. The original site this replica is based on shows project names/locations
 * but no prices on its homepage, so treat these as starting-price
 * guides, not live quotes. Lahore listings use PKR.
 */

export type Purpose = "buy" | "rent";
export type PropertyType = "Apartment" | "House" | "Plot" | "Commercial";

export interface Project {
  slug: string;
  name: string;
  location: string;
  city: "Dubai" | "Lahore" | "Gujranwala";
  country: string;
  developer: string;
  type: PropertyType;
  purpose: Purpose;
  /** Starting price in the project's currency (AED for Dubai, PKR for Lahore). */
  priceFrom: number;
  currency: "AED" | "PKR";
  /** e.g. "Studio, 1, 2 & 3 Bed" */
  configuration: string;
  beds: string;
  baths: number;
  area: string;
  status: "New Launch" | "Under Construction" | "Ready" | "For Sale" | "For Rent";
  handover: string;
  paymentPlan: string;
  image: string;
  tagline: string;
  description: string;
  amenities: string[];
  featured?: boolean;
  trending?: boolean;
}

export interface Service {
  slug: string;
  title: string;
  image: string;
  summary: string;
  points: string[];
}

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const projects: Project[] = [
  {
    slug: "samana-waves-2-jvc-dubai",
    name: "Samana Waves 2 at JVC Dubai",
    location: "Jumeirah Village Circle (JVC)",
    city: "Dubai",
    country: "Dubai, UAE",
    developer: "Samana Developers",
    type: "Apartment",
    purpose: "buy",
    priceFrom: 1100000,
    currency: "AED",
    configuration: "Studio, 1 & 2 Bed Apartments",
    beds: "Studio – 2",
    baths: 2,
    area: "430 – 1,150 sq.ft",
    status: "New Launch",
    handover: "Q4 2027",
    paymentPlan: "8-year payment plan, 1% monthly",
    image: img("photo-1512453979798-5ea266f8880c"),
    tagline: "Resort-style living with private pools in the heart of JVC.",
    description:
      "Samana Waves 2 is a resort-inspired residential tower in Jumeirah Village Circle. Apartments come with private pools, smart-home features and access to a leisure deck, gym and kids' play area — a short drive from Dubai Marina and Mall of the Emirates.",
    amenities: ["Private pool", "Gym & leisure deck", "Kids' play area", "Smart home", "Covered parking"],
    featured: true,
    trending: true,
  },
  {
    slug: "samana-california-2-al-furjan",
    name: "Samana California 2 Al Furjan",
    location: "Al Furjan",
    city: "Dubai",
    country: "Dubai, UAE",
    developer: "Samana Developers",
    type: "Apartment",
    purpose: "buy",
    priceFrom: 1250000,
    currency: "AED",
    configuration: "Studio, 1 & 2 Bed Apartments",
    beds: "Studio – 2",
    baths: 2,
    area: "450 – 1,200 sq.ft",
    status: "New Launch",
    handover: "Q2 2028",
    paymentPlan: "Flexible payment plan, 1% monthly",
    image: img("photo-1518684079-3c830dcef090"),
    tagline: "California-inspired living minutes from Dubai Marina.",
    description:
      "Samana California 2 brings a relaxed, California-inspired lifestyle to Al Furjan, close to the metro, Dubai Marina and Ibn Battuta Mall. Residences feature private pools, a health club and landscaped courtyards.",
    amenities: ["Private pool", "Health club", "Landscaped courtyard", "Metro nearby", "Retail on site"],
    featured: true,
    trending: true,
  },
  {
    slug: "samana-barari-views-majan",
    name: "Samana Barari Views at Majan",
    location: "Majan, Dubailand",
    city: "Dubai",
    country: "Dubai, UAE",
    developer: "Samana Developers",
    type: "Apartment",
    purpose: "buy",
    priceFrom: 1450000,
    currency: "AED",
    configuration: "Studio, 1, 2 & 3 Bed Apartments",
    beds: "Studio – 3",
    baths: 3,
    area: "420 – 1,600 sq.ft",
    status: "Under Construction",
    handover: "Q4 2027",
    paymentPlan: "8-year payment plan, 1% monthly",
    image: img("photo-1546412414-e1885259563a"),
    tagline: "A 28-storey tower with private pools, in green Majan.",
    description:
      "Samana Barari Views is a 28-storey residential project with four podiums in Majan, Dubailand. Studios and 1–3 bedroom apartments each offer a private pool area, with easy access to Downtown Dubai, Dubai Hills and the airport.",
    amenities: ["Private pool", "Valet parking", "Gym & spa", "Kids' pool", "Concierge"],
    trending: true,
  },
  {
    slug: "samana-golf-views-dubai-sports-city",
    name: "Samana Golf Views at Dubai Sports City",
    location: "Dubai Sports City",
    city: "Dubai",
    country: "Dubai, UAE",
    developer: "Samana Developers",
    type: "Apartment",
    purpose: "buy",
    priceFrom: 980000,
    currency: "AED",
    configuration: "Studio, 1, 2 & 3 Bed Apartments",
    beds: "Studio – 3",
    baths: 2,
    area: "400 – 1,450 sq.ft",
    status: "Under Construction",
    handover: "Q3 2028",
    paymentPlan: "8-year payment plan, 1% monthly",
    image: img("photo-1600607687939-ce8a6c25118c"),
    tagline: "Golf-course views and resort amenities in Sports City.",
    description:
      "Samana Golf Views is a lavish residential project in the heart of Dubai Sports City, overlooking the golf course. Compact studios and spacious 1–3 bedroom apartments come with private pools and resort-style amenities.",
    amenities: ["Private pool", "Golf views", "Gym", "Swimming pool deck", "Family lounge"],
    trending: true,
  },
  {
    slug: "samana-skyros-arjan-dubai",
    name: "Samana Skyros at Arjan Dubai",
    location: "Arjan, Al Barsha South",
    city: "Dubai",
    country: "Dubai, UAE",
    developer: "Samana Developers",
    type: "Apartment",
    purpose: "buy",
    priceFrom: 1050000,
    currency: "AED",
    configuration: "Studio, 1 & 2 Bed Apartments",
    beds: "Studio – 2",
    baths: 2,
    area: "410 – 1,100 sq.ft",
    status: "Under Construction",
    handover: "Q1 2028",
    paymentPlan: "Flexible payment plan",
    image: img("photo-1522708323590-d24dbb6b0267"),
    tagline: "A 17-storey modern tower with 441 residences in Arjan.",
    description:
      "Samana Skyros is a classic 17-storey high-rise in Arjan, Dubai, with more than 440 residences. Studios and 1–2 bedroom apartments with private pools, plus a full range of amenities for families and investors.",
    amenities: ["Private pool", "Gym", "Kids' area", "Retail shops", "Covered parking"],
    trending: true,
  },
  {
    slug: "samana-barari-views-2-majan",
    name: "Samana Barari Views 2 at Majan Dubai",
    location: "Majan, Dubailand",
    city: "Dubai",
    country: "Dubai, UAE",
    developer: "Samana Developers",
    type: "Apartment",
    purpose: "buy",
    priceFrom: 1500000,
    currency: "AED",
    configuration: "Studio, 1, 2 & 3 Bed Apartments",
    beds: "Studio – 3",
    baths: 3,
    area: "430 – 1,650 sq.ft",
    status: "New Launch",
    handover: "Q2 2028",
    paymentPlan: "8-year payment plan, 1% monthly",
    image: img("photo-1560448204-e02f11c3d0e2"),
    tagline: "The follow-up to Barari Views — new launch in Majan.",
    description:
      "Samana Barari Views 2 is the newly launched follow-up to the Barari Views tower in Majan, Dubailand. Resort-style apartments with private pools, aimed at end-users and investors looking for Dubailand growth.",
    amenities: ["Private pool", "Gym & spa", "Leisure deck", "Kids' pool", "Concierge"],
    featured: true,
  },
  {
    slug: "dha-phase-6-house-lahore",
    name: "1 Kanal Modern House, DHA Phase 6",
    location: "DHA Phase 6, Lahore",
    city: "Lahore",
    country: "Lahore, Pakistan",
    developer: "DHA Lahore",
    type: "House",
    purpose: "buy",
    priceFrom: 95000000,
    currency: "PKR",
    configuration: "5 Bed, 6 Bath House",
    beds: "5",
    baths: 6,
    area: "1 Kanal",
    status: "Ready",
    handover: "Ready to move",
    paymentPlan: "Full payment / bank finance available",
    image: img("photo-1600596542815-ffad4c1539a9"),
    tagline: "A brand-new designer house in the heart of DHA Phase 6.",
    description:
      "A 1 Kanal modern house in DHA Phase 6, Lahore — 5 bedrooms with attached baths, a double-height lounge, imported fittings, a home theatre room and a lush green lawn. Walking distance to the commercial market and main boulevard.",
    amenities: ["Double-height lounge", "Home theatre", "Imported fittings", "Green lawn", "Car porch for 3"],
    featured: true,
    trending: true,
  },
  {
    slug: "dha-phase-10-file-lahore",
    name: "10 Marla Residential File, DHA Phase 10",
    location: "DHA Phase 10, Lahore",
    city: "Lahore",
    country: "Lahore, Pakistan",
    developer: "DHA Lahore",
    type: "Plot",
    purpose: "buy",
    priceFrom: 12500000,
    currency: "PKR",
    configuration: "10 Marla Residential Plot File",
    beds: "—",
    baths: 0,
    area: "10 Marla",
    status: "For Sale",
    handover: "Immediate transfer",
    paymentPlan: "Full payment",
    image: img("photo-1600585154340-be6161a56a0c"),
    tagline: "A clear 10 Marla file in the upcoming DHA Phase 10.",
    description:
      "A genuine 10 Marla residential file in DHA Phase 10, Lahore — ideal for building your own home or for a medium-term investment as the phase develops. All dues clear, ready for transfer through DHA.",
    amenities: ["All dues clear", "Ready for transfer", "Corner options available", "Near main boulevard"],
    trending: true,
  },
];

/**
 * DHA GUJRANWALA — scraped public market data, checked 2026-11-29.
 *
 * Sources (public market guides, NOT official DHA circulars):
 *   - DHA's own open-market price list (16–30 Sep 2026), as reported by
 *     which.pk — https://which.pk/property/gujranwala/dha-gujranwala/
 *   - Zameen.com price index via which.pk (Aug 2026 averages)
 *   - ilaan.com Gujranwala house-price guide, Nov 2026
 *     https://www.ilaan.com/blog/house-for-sale-in-gujranwala-2026-prices-by-area-and-what-to-check-before-you-buy
 *   - saiban.pk DHA Gujranwala prices, 14 Nov 2026 — https://www.saiban.pk/blog/dha-gujranwala
 *   - manahilestate.com DHA Gujranwala plot prices, 6 Oct 2026
 *     https://manahilestate.com/latest-plot-prices-in-dha-gujranwala/
 *   - emanholdings.pk DHA Gujranwala investment guide, 11 Nov 2026
 *
 * Prices below are INDICATIVE asking ranges from those public sources.
 * They move daily and depend on the exact sector, block, possession
 * status, corner/park-facing position and dues. They are NOT live quotes
 * and NOT official DHA prices. Every page that shows them carries the
 * disclaimer "Indicative prices — checked 29 Nov 2026. Confirm the live
 * rate with the office before paying anything."
 * No listing text or photo was copied from any of those sites.
 */

export interface DhaPriceRow {
  size: string;
  category: string;
  lowLakh: number;
  highLakh: number;
  note: string;
}

/** Indicative located-plot and file ranges, in PKR lakh. */
export const dhaPriceGuide: DhaPriceRow[] = [
  { size: "5 Marla", category: "Residential file (unallocated)", lowLakh: 16.5, highLakh: 18.1, note: "Cheapest way into any DHA scheme in Punjab" },
  { size: "10 Marla", category: "Residential file (unallocated)", lowLakh: 29, highLakh: 31.2, note: "Allocation files trade higher" },
  { size: "1 Kanal", category: "Residential file (unallocated)", lowLakh: 54, highLakh: 55, note: "Allocation files trade higher" },
  { size: "4 Marla", category: "Commercial file", lowLakh: 82.5, highLakh: 91.5, note: "8 Marla commercial file ~PKR 2.4 crore" },
  { size: "5 Marla", category: "Located residential plot", lowLakh: 27, highLakh: 60, note: "Sector K cheapest (27–38 lakh); Sector A dearest (45–60 lakh)" },
  { size: "10 Marla", category: "Located residential plot", lowLakh: 42, highLakh: 105, note: "Sector Q cheapest (42–55 lakh); Sector C dearest (88 lakh–1.05 crore)" },
  { size: "1 Kanal", category: "Located residential plot", lowLakh: 64, highLakh: 123, note: "Sector Q cheapest (64–75 lakh); Executive Block 2.75–3.25 crore" },
  { size: "2 Kanal", category: "Located residential plot", lowLakh: 210, highLakh: 610, note: "Executive Block 4.8–6.1 crore" },
  { size: "10 Marla", category: "House (ready)", lowLakh: 370, highLakh: 420, note: "Sector G / Sector C examples, 5 bed, 6 bath" },
];

export interface DhaSector {
  sector: string;
  status: string;
  sizes: string;
  priceNote: string;
}

export const dhaSectors: DhaSector[] = [
  { sector: "Sector A", status: "Non-possession", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 45–60 lakh · 10 Marla PKR 75–95 lakh — dearest for 5 Marla" },
  { sector: "Sector B", status: "Non-possession", sizes: "5, 8, 10 Marla, 1 Kanal", priceNote: "5 Marla PKR 40–52 lakh · 1 Kanal PKR 1.10–1.23 crore" },
  { sector: "Sector C", status: "Possession live", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 35–48 lakh · 10 Marla PKR 88 lakh–1.05 crore — dearest for 10 Marla" },
  { sector: "Sector E", status: "Non-possession", sizes: "5, 10 Marla, 1 Kanal", priceNote: "5 Marla PKR 35–45 lakh · 1 Kanal PKR 95 lakh–1.22 crore" },
  { sector: "Sector G", status: "Possession live", sizes: "10 Marla, 1 Kanal", priceNote: "10 Marla PKR 66–72 lakh · 1 Kanal PKR 1.05–1.22 crore" },
  { sector: "Sector K", status: "Construction ready", sizes: "5, 8 Marla", priceNote: "5 Marla PKR 27–38 lakh — cheapest entry for a located plot" },
  { sector: "Sector L", status: "Construction ready", sizes: "10 Marla, 1 Kanal", priceNote: "10 Marla PKR 62–73 lakh · 1 Kanal PKR 92 lakh–1.15 crore" },
  { sector: "Sector Q", status: "Non-possession", sizes: "10 Marla, 1 Kanal", priceNote: "10 Marla PKR 42–55 lakh · 1 Kanal PKR 64–75 lakh — lowest entry for a located plot" },
  { sector: "Executive Block", status: "Possession live", sizes: "1, 2 Kanal", priceNote: "1 Kanal PKR 2.75–3.25 crore · 2 Kanal PKR 4.8–6.1 crore" },
];

export const dhaFacts = {
  location: "Main GT Road, Gujranwala",
  size: "About 11,000 kanal, Phase 1, Sectors A to Q",
  possession: "Possession live in Sectors C and G; Sectors K and L construction-ready",
  ballots:
    "3rd location ballot held late April 2026; 4th Smart Ballot on 17 September 2026 allotted plots to 2016 file holders in new blocks B6 and A2",
  developmentCharges: "Rs 13 lakh (5 Marla), Rs 18 lakh (10 Marla), Rs 32 lakh (1 Kanal) — DHA FAQ, Oct 2026",
  zameenAverage:
    "Zameen.com average asking price, Aug 2026: 5 Marla plot PKR 41.6 lakh; 10 Marla plot PKR 77.2 lakh",
  checkedOn: "29 November 2026",
  sources: [
    { name: "DHA open-market price list via which.pk", url: "https://which.pk/property/gujranwala/dha-gujranwala/" },
    { name: "ilaan.com Gujranwala prices guide", url: "https://www.ilaan.com/blog/house-for-sale-in-gujranwala-2026-prices-by-area-and-what-to-check-before-you-buy" },
    { name: "saiban.pk DHA Gujranwala prices", url: "https://www.saiban.pk/blog/dha-gujranwala" },
    { name: "manahilestate.com DHA Gujranwala plot prices", url: "https://manahilestate.com/latest-plot-prices-in-dha-gujranwala/" },
  ],
};

export const dhaListings: Project[] = [
  {
    slug: "dha-gujranwala-5-marla-plot-sector-a",
    name: "5 Marla Residential Plot, Sector A — DHA Gujranwala",
    location: "Sector A, DHA Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 4500000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    status: "For Sale",
    handover: "Non-possession",
    paymentPlan: "Full payment",
    image: img("photo-1500382017468-9049fed747ef"),
    tagline: "The dearest 5 Marla sector — prime location in DHA Gujranwala.",
    description:
      "A 5 Marla residential plot in Sector A, DHA Gujranwala. Indicative asking range PKR 45–60 lakh (checked 29 Nov 2026) — confirm the live rate with the office before paying anything.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-gujranwala-5-marla-plot-sector-k",
    name: "5 Marla Residential Plot, Sector K — DHA Gujranwala",
    location: "Sector K, DHA Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 2700000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    status: "For Sale",
    handover: "Construction ready",
    paymentPlan: "Full payment",
    image: img("photo-1564013799919-ab600027ffc6"),
    tagline: "Cheapest located 5 Marla plot in DHA Gujranwala.",
    description:
      "A 5 Marla residential plot in Sector K, DHA Gujranwala — the cheapest entry for a located plot. Indicative asking range PKR 27–38 lakh (checked 29 Nov 2026).",
    amenities: ["Gated DHA community", "Construction ready", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-gujranwala-10-marla-plot-sector-c",
    name: "10 Marla Residential Plot, Sector C — DHA Gujranwala",
    location: "Sector C, DHA Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 8800000,
    currency: "PKR",
    configuration: "10 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "10 Marla",
    status: "For Sale",
    handover: "Possession live",
    paymentPlan: "Full payment",
    image: img("photo-1600585154340-be6161a56a0c"),
    tagline: "Possession sector — build your house now.",
    description:
      "A 10 Marla residential plot in Sector C, DHA Gujranwala, where possession is live. Indicative asking range PKR 88 lakh–1.05 crore (checked 29 Nov 2026).",
    amenities: ["Possession live", "Gated DHA community", "Wide roads", "Near commercial area"],
  },
  {
    slug: "dha-gujranwala-10-marla-plot-sector-q",
    name: "10 Marla Residential Plot, Sector Q — DHA Gujranwala",
    location: "Sector Q, DHA Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 4200000,
    currency: "PKR",
    configuration: "10 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "10 Marla",
    status: "For Sale",
    handover: "Non-possession",
    paymentPlan: "Full payment",
    image: img("photo-1600596542815-ffad4c1539a9"),
    tagline: "Lowest entry for a located 10 Marla plot.",
    description:
      "A 10 Marla residential plot in Sector Q, DHA Gujranwala. Indicative asking range PKR 42–55 lakh (checked 29 Nov 2026) — the lowest entry for a located 10 Marla plot.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-gujranwala-1-kanal-plot-sector-g",
    name: "1 Kanal Residential Plot, Sector G — DHA Gujranwala",
    location: "Sector G, DHA Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 10500000,
    currency: "PKR",
    configuration: "1 Kanal Residential Plot",
    beds: "—",
    baths: 0,
    area: "1 Kanal",
    status: "For Sale",
    handover: "Possession live",
    paymentPlan: "Full payment",
    image: img("photo-1600607687939-ce8a6c25118c"),
    tagline: "Possession sector — a full Kanal in settled Sector G.",
    description:
      "A 1 Kanal residential plot in Sector G, DHA Gujranwala, where possession is live. Indicative asking range PKR 1.05–1.22 crore (checked 29 Nov 2026).",
    amenities: ["Possession live", "Gated DHA community", "Wide roads", "Near park and hospital"],
  },
  {
    slug: "dha-gujranwala-1-kanal-plot-executive-block",
    name: "1 Kanal Residential Plot, Executive Block — DHA Gujranwala",
    location: "Executive Block, DHA Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 27500000,
    currency: "PKR",
    configuration: "1 Kanal Residential Plot",
    beds: "—",
    baths: 0,
    area: "1 Kanal",
    status: "For Sale",
    handover: "Possession live",
    paymentPlan: "Full payment",
    image: img("photo-1512917774080-9991f1c4c750"),
    tagline: "Premium Executive Block living in DHA Gujranwala.",
    description:
      "A 1 Kanal residential plot in the Executive Block, DHA Gujranwala. Indicative asking range PKR 2.75–3.25 crore (checked 29 Nov 2026) — the premium end of the scheme.",
    amenities: ["Possession live", "Premium block", "Wide boulevards", "Gated DHA community"],
  },
  {
    slug: "dha-gujranwala-10-marla-house-sector-g",
    name: "10 Marla House, Sector G — DHA Gujranwala",
    location: "Sector G, DHA Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "DHA Gujranwala",
    type: "House",
    purpose: "buy",
    priceFrom: 37000000,
    currency: "PKR",
    configuration: "5 Bed, 6 Bath House",
    beds: "5",
    baths: 6,
    area: "10 Marla",
    status: "Ready",
    handover: "Ready to move",
    paymentPlan: "Full payment / bank finance available",
    image: img("photo-1580587771525-78b9dba3b914"),
    tagline: "A ready 5-bed house in possession Sector G.",
    description:
      "A ready 10 Marla house in Sector G, DHA Gujranwala — 5 bedrooms, 6 baths, 2 kitchens, in a settled block near the park and hospital. Indicative asking range PKR 3.7–4.2 crore (checked 29 Nov 2026).",
    amenities: ["Ready to move", "5 bedrooms", "2 kitchens", "Near park and hospital"],
  },
  {
    slug: "dha-gujranwala-5-marla-file",
    name: "5 Marla Residential File — DHA Gujranwala",
    location: "DHA Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 1650000,
    currency: "PKR",
    configuration: "5 Marla Residential File (unallocated)",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    status: "For Sale",
    handover: "Ballot / allocation pending",
    paymentPlan: "Full payment",
    image: img("photo-1600047509807-ba8f99d2cdde"),
    tagline: "The cheapest way into any DHA scheme in Punjab.",
    description:
      "A 5 Marla residential file in DHA Gujranwala (unallocated). Indicative range PKR 16.5–18.1 lakh (checked 29 Nov 2026). A file is not a located plot — verify allocation, dues and transfer status with DHA before paying token money.",
    amenities: ["Lowest entry point", "Full paid file", "Ballot eligible", "Transferable"],
  },
  {
    slug: "dha-gujranwala-1-kanal-file",
    name: "1 Kanal Residential File — DHA Gujranwala",
    location: "DHA Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 5400000,
    currency: "PKR",
    configuration: "1 Kanal Residential File (unallocated)",
    beds: "—",
    baths: 0,
    area: "1 Kanal",
    status: "For Sale",
    handover: "Ballot / allocation pending",
    paymentPlan: "Full payment",
    image: img("photo-1600566753086-00f18fb6b3ea"),
    tagline: "A full Kanal file at the lowest entry price.",
    description:
      "A 1 Kanal residential file in DHA Gujranwala (unallocated). Indicative range PKR 54–55 lakh (checked 29 Nov 2026). A file is not a located plot — verify allocation, dues and transfer status with DHA before paying token money.",
    amenities: ["Lowest entry point", "Full paid file", "Ballot eligible", "Transferable"],
  },
];

/** Every listing on the site — Dubai + Lahore + DHA Gujranwala + all Gujranwala societies. */
import { areaListings } from "./gujranwala-areas";
export const allListings: Project[] = [...projects, ...dhaListings, ...(areaListings as Project[])];

export const services: Service[] = [
  {
    slug: "consultancy",
    title: "Consultancy",
    image: img("photo-1560518883-ce09059eeffa"),
    summary:
      "Contact our professionally trained consultants for a consultation at your convenience. Share your requirements and we will assist you as well as we can.",
    points: [
      "Market analysis and investment trends",
      "Short-term and long-term investment advice",
      "Guidance on DHA and other authentic societies",
      "Overseas Pakistani buyer support",
    ],
  },
  {
    slug: "buying",
    title: "Buying",
    image: img("photo-1582407947304-fd86f028f716"),
    summary:
      "Share your budget and property requirements, and we will ensure seamless transactions at the best possible prices according to your wishes.",
    points: [
      "Houses, plots, apartments and commercial property",
      "Verified listings only — no disputed files",
      "Price negotiation on your behalf",
      "Complete documentation support",
    ],
  },
  {
    slug: "selling",
    title: "Selling",
    image: img("photo-1486406146926-c627a92ad1ab"),
    summary:
      "Selling through The Capital Real Estate will ensure your purpose is properly served. We locate suitable buyers without delay — get in touch today.",
    points: [
      "Free property valuation",
      "Marketing to our buyer network in Pakistan and abroad",
      "Buyer screening and verification",
      "Fast, transparent closing",
    ],
  },
];

export const agency = {
  name: "The Capital Real Estate",
  shortName: "The Capital",
  tagline: "Your trusted partner for property in Gujranwala & Dubai",
  // Client's phone / WhatsApp number, supplied by the owner 2026-11-29:
  // local format 0300 6469048 → international +92 300 6469048.
  phoneDisplay: "+92 300 6469048",
  // WHATSAPP — live. International format, no +, no spaces:
  // 0300 6469048 → 923006469048. The WhatsApp button and all detail-page
  // CTAs link to https://wa.me/923006469048?text=<prefilled message>.
  // If this is ever emptied, the button falls back to the /contact page
  // instead of a broken wa.me link. See README.md "WhatsApp".
  whatsappNumber: "923006469048",
  email: "thecapitalrealestate826@gmail.com",
  address: "Office No. 16, Main Road, DHA Gujranwala, Pakistan",
  addressShort: "DHA Gujranwala",
  hours: "Mon – Sun: 10:00 – 18:00",
};

export const values = [
  {
    title: "Professional Consultancy",
    text: "Trained, pragmatic consultants who understand the market and make your investment decisions easier.",
  },
  {
    title: "Quality Services",
    text: "Every listing is checked, every transaction is handled by the book — fair, smooth and efficient.",
  },
  {
    title: "Commitment",
    text: "We stay with you from the first call to the final transfer, and keep you updated on the market.",
  },
  {
    title: "Integrity",
    text: "Transparent transactions and high ethical standards in every dealing with our clients.",
  },
];

export function formatPrice(p: Project): string {
  if (p.currency === "AED") return `AED ${p.priceFrom.toLocaleString("en-US")}`;
  return `PKR ${p.priceFrom.toLocaleString("en-US")}`;
}

export function getProject(slug: string): Project | undefined {
  return allListings.find((p) => p.slug === slug);
}

export function formatLakh(lakh: number): string {
  if (lakh >= 100) return `PKR ${(lakh / 100).toFixed(2).replace(/\.00$/, "")} crore`;
  return `PKR ${lakh} lakh`;
}
