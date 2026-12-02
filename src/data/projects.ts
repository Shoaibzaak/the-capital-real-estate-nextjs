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
 * Gujranwala-only site: DHA Gujranwala, DC Colony, Garden Town,
 * GEPCO Town, Ajwa City, Royal Palm City and Citi Housing.
 * Prices below are indicative "from" prices in PKR, as published in
 * public project listings at the time of building — treat them as
 * starting-price guides, not live quotes.
 */

export type Purpose = "buy" | "rent";
export type PropertyType = "Apartment" | "House" | "Plot" | "Commercial";

export interface Project {
  slug: string;
  name: string;
  location: string;
  city: "Gujranwala";
  country: string;
  developer: string;
  type: PropertyType;
  purpose: Purpose;
  /** Starting price in PKR. */
  priceFrom: number;
  currency: "PKR";
  /** e.g. "Studio, 1, 2 & 3 Bed" */
  configuration: string;
  beds: string;
  baths: number;
  area: string;
  status: "New Launch" | "Under Construction" | "Ready" | "For Sale" | "For Rent";
  handover: string;
  paymentPlan: string;
  /** Optional: only DHA Gujranwala listings have a real image. Other areas show no image. */
  image?: string;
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

/**
 * DHA GUJRANWALA — public market data, checked 2026-12-03.
 *
 * Main source: the daily-updated DHA Gujranwala plot-rates board at
 * emanholdings.pk (updated 3 Dec 2026, 00:04 PKT; 80 rates across
 * 13 sectors; board range PKR 27 lakh – 10 crore). The official DHA
 * Gujranwala site dhagwa.com publishes no rates table in text, so
 * rates are NOT claimed from dhagwa.com. Older public guides below
 * were used only for file prices, development charges and context.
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
 * disclaimer "Indicative prices — checked 3 Dec 2026. Confirm the live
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
  { size: "5 Marla", category: "Residential file (unallocated)", lowLakh: 16.5, highLakh: 17, note: "Cheapest way into any DHA scheme in Punjab" },
  { size: "10 Marla", category: "Residential file (unallocated)", lowLakh: 29, highLakh: 31, note: "Allocation files trade higher" },
  { size: "1 Kanal", category: "Residential file (unallocated)", lowLakh: 54, highLakh: 55, note: "Allocation files trade higher" },
  { size: "4 Marla", category: "Commercial file", lowLakh: 82.5, highLakh: 85, note: "8 Marla commercial file ~PKR 1.6–1.7 crore" },
  { size: "5 Marla", category: "Located residential plot", lowLakh: 27, highLakh: 60, note: "Sector K cheapest (27–38 lakh); Sector A dearest (45–60 lakh)" },
  { size: "10 Marla", category: "Located residential plot", lowLakh: 42, highLakh: 105, note: "Sector Q cheapest (42–55 lakh); Sector C6 dearest (92 lakh–1.05 crore)" },
  { size: "1 Kanal", category: "Located residential plot", lowLakh: 64, highLakh: 325, note: "Sector Q cheapest (64–75 lakh); Executive Block 2.75–3.25 crore" },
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
  { sector: "Sector A1", status: "Non-possession", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 45–56 lakh · 10 Marla PKR 75–82 lakh" },
  { sector: "Sector A2", status: "Non-possession", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 52–60 lakh · 10 Marla PKR 85–95 lakh" },
  { sector: "Sector B1", status: "Non-possession", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 40–45 lakh · 10 Marla PKR 70–78 lakh" },
  { sector: "Sector B4", status: "Non-possession", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 42–48 lakh · 10 Marla PKR 82–88 lakh" },
  { sector: "Sector B5", status: "Non-possession", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 45–52 lakh · 10 Marla PKR 80–88 lakh" },
  { sector: "Sector C1", status: "Possession live", sizes: "5 Marla", priceNote: "5 Marla PKR 37–42 lakh" },
  { sector: "Sector C2", status: "Possession live", sizes: "5 Marla", priceNote: "5 Marla PKR 35–40 lakh" },
  { sector: "Sector C3", status: "Non-possession", sizes: "5 Marla", priceNote: "5 Marla PKR 40–46 lakh" },
  { sector: "Sector C4", status: "Non-possession", sizes: "5 Marla", priceNote: "5 Marla PKR 42–48 lakh" },
  { sector: "Sector C5", status: "Possession live", sizes: "10 Marla", priceNote: "10 Marla PKR 88–96.5 lakh" },
  { sector: "Sector C6", status: "Non-possession", sizes: "10 Marla", priceNote: "10 Marla PKR 92 lakh–1.05 crore" },
  { sector: "Sector D1", status: "Non-possession", sizes: "1 Kanal", priceNote: "1 Kanal PKR 1.08–1.10 crore" },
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
  checkedOn: "3 December 2026",
  sources: [
    { name: "emanholdings.pk — DHA Gujranwala daily plot rates board (updated 3 Dec 2026)", url: "https://emanholdings.pk/dha-gujranwala/plot-rates-2026" },
    { name: "DHA Gujranwala official site (dhagwa.com)", url: "https://www.dhagwa.com/" },
    { name: "Zameen.com average asking prices via which.pk", url: "https://which.pk/property/gujranwala/dha-gujranwala/" },
  ]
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
      "A 5 Marla residential plot in Sector A, DHA Gujranwala. Indicative asking range PKR 45–60 lakh (checked 3 Dec 2026) — confirm the live rate with the office before paying anything.",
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
      "A 5 Marla residential plot in Sector K, DHA Gujranwala — the cheapest entry for a located plot. Indicative asking range PKR 27–38 lakh (checked 3 Dec 2026).",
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
      "A 10 Marla residential plot in Sector C, DHA Gujranwala, where possession is live. Indicative asking range PKR 88 lakh–1.05 crore (checked 3 Dec 2026).",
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
      "A 10 Marla residential plot in Sector Q, DHA Gujranwala. Indicative asking range PKR 42–55 lakh (checked 3 Dec 2026) — the lowest entry for a located 10 Marla plot.",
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
      "A 1 Kanal residential plot in Sector G, DHA Gujranwala, where possession is live. Indicative asking range PKR 1.05–1.22 crore (checked 3 Dec 2026).",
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
      "A 1 Kanal residential plot in the Executive Block, DHA Gujranwala. Indicative asking range PKR 2.75–3.25 crore (checked 3 Dec 2026) — the premium end of the scheme.",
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
      "A ready 10 Marla house in Sector G, DHA Gujranwala — 5 bedrooms, 6 baths, 2 kitchens, in a settled block near the park and hospital. Indicative asking range PKR 3.7–4.2 crore (checked 3 Dec 2026).",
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
      "A 5 Marla residential file in DHA Gujranwala (unallocated). Indicative range PKR 16.5–17 lakh (checked 3 Dec 2026). A file is not a located plot — verify allocation, dues and transfer status with DHA before paying token money.",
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
      "A 1 Kanal residential file in DHA Gujranwala (unallocated). Indicative range PKR 54–55 lakh (checked 3 Dec 2026). A file is not a located plot — verify allocation, dues and transfer status with DHA before paying token money.",
    amenities: ["Lowest entry point", "Full paid file", "Ballot eligible", "Transferable"],
  },
];

/** Every listing on the site — DHA Gujranwala (9) + the other 6 Gujranwala areas (1 each). Gujranwala only. */
import { areaListings } from "./gujranwala-areas";
export const allListings: Project[] = [...dhaListings, ...(areaListings as Project[])];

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
  tagline: "Your trusted partner for property in Gujranwala",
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
  address: "Commercial Zone 2, South Plaza, No. 16, Third Floor, DHA Gujranwala, Pakistan",
  addressShort: "Commercial Zone 2, DHA Gujranwala",
  hours: "Mon – Sun: 10:00 – 18:00",
};

export interface TeamMember {
  name: string;
  role: string;
  initials: string;
  bio: string;
  phoneDisplay?: string;
  phone?: string;
}

export const team: TeamMember[] = [
  {
    name: "Zahid Khan",
    role: "Chief Executive Officer (CEO)",
    initials: "ZK",
    bio: "Leads The Capital Real Estate and oversees every deal, from first call to final transfer.",
  },
  {
    name: "Waseem Akram",
    role: "Marketing Manager",
    initials: "WA",
    phoneDisplay: "+92 310 7334449",
    phone: "923107334449",
    bio: "Handles marketing and client enquiries — call or WhatsApp him for the live rate on any plot or house.",
  },
];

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
  return `PKR ${p.priceFrom.toLocaleString("en-US")}`;
}

export function getProject(slug: string): Project | undefined {
  return allListings.find((p) => p.slug === slug);
}

export function formatLakh(lakh: number): string {
  if (lakh >= 100) return `PKR ${(lakh / 100).toFixed(2).replace(/\.00$/, "")} crore`;
  return `PKR ${lakh} lakh`;
}
