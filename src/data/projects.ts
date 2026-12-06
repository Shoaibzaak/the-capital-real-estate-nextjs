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
  /** Optional: only house-for-sale listings carry a photo. Plots have no image. */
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
 * DHA GUJRANWALA — market data, checked 2026-12-07.
 *
 * Main source: sector-wise rates supplied by the owner (handwritten list,
 * 7 Dec 2026) — sector-level ranges for Sectors A, B, C, D, E, G, J, K, L,
 * M, Q, Executive Block and Commercial Zones 1–3. The live numbers come
 * from the Google Sheet rate sheet ("The Capital Real Estate — DHA Prices");
 * this code copy is the fallback if the Sheet cannot be reached, so the
 * pages never go blank. Older sources below were used only for file prices,
 * development charges and context.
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

/** No file/plot guide rows — the owner removed the Guide table (Dec 2026). Kept as an empty list so the DHA page hides the guide table. */
export const dhaPriceGuide: DhaPriceRow[] = [];

export interface DhaSector {
  sector: string;
  status: string;
  sizes: string;
  priceNote: string;
}

export const dhaSectors: DhaSector[] = [
  { sector: "Sector A", status: "", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 45–55 lakh · 10 Marla PKR 75–95 lakh" },
  { sector: "Sector B", status: "", sizes: "5, 10 Marla, 1 Kanal", priceNote: "5 Marla PKR 40–45 lakh · 10 Marla PKR 70–85 lakh · 1 Kanal PKR 1.05–1.25 crore" },
  { sector: "Sector C", status: "", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 32–55 lakh · 10 Marla PKR 95 lakh–1.05 crore" },
  { sector: "Sector D", status: "", sizes: "1, 2 Kanal", priceNote: "1 Kanal PKR 1.25–1.35 crore · 2 Kanal PKR 2.5–3 crore" },
  { sector: "Sector E", status: "", sizes: "5, 10 Marla, 1 Kanal", priceNote: "5 Marla PKR 30–35 lakh · 10 Marla PKR 65–75 lakh · 1 Kanal PKR 1.05–1.25 crore" },
  { sector: "Sector G", status: "", sizes: "10 Marla, 1 Kanal", priceNote: "10 Marla PKR 85 lakh–1.25 crore · 1 Kanal PKR 1.05–1.35 crore" },
  { sector: "Sector J", status: "", sizes: "10 Marla, 1, 2 Kanal", priceNote: "10 Marla PKR 75–95 lakh · 1 Kanal PKR 1.20–1.35 crore · 2 Kanal PKR 1.5–3 crore" },
  { sector: "Sector K", status: "", sizes: "5, 8 Marla", priceNote: "5 Marla PKR 23–35 lakh — cheapest entry for a located plot · 8 Marla PKR 46–55 lakh" },
  { sector: "Sector L", status: "", sizes: "10 Marla, 1 Kanal", priceNote: "10 Marla PKR 65–75 lakh · 1 Kanal PKR 95 lakh–2.25 crore" },
  { sector: "Sector M", status: "", sizes: "1, 2 Kanal", priceNote: "1 Kanal PKR 72–85 lakh · 2 Kanal PKR 1.75–2.25 crore" },
  { sector: "Sector Q", status: "", sizes: "10 Marla, 1 Kanal", priceNote: "10 Marla PKR 35–90 lakh · 1 Kanal PKR 50–55 lakh" },
  { sector: "Executive Block", status: "", sizes: "1, 2 Kanal", priceNote: "1 Kanal PKR 2.5–3 crore · 2 Kanal PKR 4–4.5 crore" },
  { sector: "Commercial Zone 1", status: "", sizes: "4 Marla", priceNote: "4 Marla PKR 2.25–2.35 crore" },
  { sector: "Commercial Zone 2 North", status: "", sizes: "4 Marla", priceNote: "4 Marla PKR 2.25–3 crore" },
  { sector: "Commercial Zone 2 South", status: "", sizes: "4 Marla", priceNote: "4 Marla PKR 2.25–3.5 crore" },
  { sector: "Commercial Zone 3", status: "", sizes: "4 Marla", priceNote: "4 Marla PKR 2.35–3.5 crore" },
];

export const dhaFacts = {
  location: "Main GT Road, Gujranwala",
  size: "About 11,000 kanal, Phase 1, Sectors A to Q",
  ballots:
    "3rd location ballot held late April 2026; 4th Smart Ballot on 17 September 2026 allotted plots to 2016 file holders in new blocks B6 and A2",
  developmentCharges: "Rs 13 lakh (5 Marla), Rs 18 lakh (10 Marla), Rs 32 lakh (1 Kanal) — DHA FAQ, Oct 2026",
  zameenAverage:
    "Zameen.com average asking price, Aug 2026: 5 Marla plot PKR 41.6 lakh; 10 Marla plot PKR 77.2 lakh",
  checkedOn: "7 December 2026",
  sources: [
    { name: "Sector rates supplied by the owner (7 December 2026)", url: "https://docs.google.com/spreadsheets/d/1UNGhN2PTgzCJayK6jAZtzALcGop-pIfgC1jM74dxXAg/edit" },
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
    country: "Pakistan",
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
    tagline: "The dearest 5 Marla sector — prime location in DHA Gujranwala.",
    description:
      "A 5 Marla residential plot in Sector A, DHA Gujranwala. Indicative asking range PKR 45–55 lakh (checked 7 Dec 2026) — confirm the live rate with the office before paying anything.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-gujranwala-5-marla-plot-sector-k",
    name: "5 Marla Residential Plot, Sector K — DHA Gujranwala",
    location: "Sector K, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 2300000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    status: "For Sale",
    handover: "Construction ready",
    paymentPlan: "Full payment",
    tagline: "Cheapest located 5 Marla plot in DHA Gujranwala.",
    description:
      "A 5 Marla residential plot in Sector K, DHA Gujranwala — the cheapest entry for a located plot. Indicative asking range PKR 23–35 lakh (checked 7 Dec 2026).",
    amenities: ["Gated DHA community", "Construction ready", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-gujranwala-10-marla-plot-sector-c",
    name: "10 Marla Residential Plot, Sector C — DHA Gujranwala",
    location: "Sector C, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 9500000,
    currency: "PKR",
    configuration: "10 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "10 Marla",
    status: "For Sale",
    handover: "Possession live",
    paymentPlan: "Full payment",
    tagline: "Possession sector — build your house now.",
    description:
      "A 10 Marla residential plot in Sector C, DHA Gujranwala. Indicative asking range PKR 95 lakh–1.05 crore (checked 7 Dec 2026).",
    amenities: ["Gated DHA community", "Wide roads", "Near commercial area"],
  },
  {
    slug: "dha-gujranwala-10-marla-plot-sector-q",
    name: "10 Marla Residential Plot, Sector Q — DHA Gujranwala",
    location: "Sector Q, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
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
    tagline: "Lowest entry for a located 10 Marla plot.",
    description:
      "A 10 Marla residential plot in Sector Q, DHA Gujranwala. Indicative asking range PKR 35–90 lakh (checked 7 Dec 2026) — the lowest entry for a located 10 Marla plot.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-gujranwala-1-kanal-plot-sector-g",
    name: "1 Kanal Residential Plot, Sector G — DHA Gujranwala",
    location: "Sector G, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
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
    tagline: "Possession sector — a full Kanal in settled Sector G.",
    description:
      "A 1 Kanal residential plot in Sector G, DHA Gujranwala. Indicative asking range PKR 1.05–1.35 crore (checked 7 Dec 2026).",
    amenities: ["Gated DHA community", "Wide roads", "Near park and hospital"],
  },
  {
    slug: "dha-gujranwala-1-kanal-plot-executive-block",
    name: "1 Kanal Residential Plot, Executive Block — DHA Gujranwala",
    location: "Executive Block, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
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
    tagline: "Premium Executive Block living in DHA Gujranwala.",
    description:
      "A 1 Kanal residential plot in the Executive Block, DHA Gujranwala. Indicative asking range PKR 2.5–3 crore (checked 7 Dec 2026) — the premium end of the scheme.",
    amenities: ["Premium block", "Wide boulevards", "Gated DHA community"],
  },
  {
    slug: "dha-gujranwala-10-marla-house-sector-g",
    name: "10 Marla House, Sector G — DHA Gujranwala",
    location: "Sector G, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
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
    tagline: "A ready 5-bed house in Sector G.",
    description:
      "A ready 10 Marla house in Sector G, DHA Gujranwala — 5 bedrooms, 6 baths, 2 kitchens, in a settled block near the park and hospital. Indicative asking range PKR 3.7–4.2 crore (checked 3 Dec 2026).",
    amenities: ["Ready to move", "5 bedrooms", "2 kitchens", "Near park and hospital"],
  },
];

/** Every listing on the site — DHA Gujranwala (7) + the other 6 Gujranwala areas (1 each). Gujranwala only. */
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
  email: "za.khan251268@gmail.com",
  address: "Commercial Zone 2, South Plaza, No. 16, Third Floor, DHA Gujranwala, Pakistan",
  addressShort: "Commercial Zone 2, DHA Gujranwala",
  hours: "Mon – Sun: 10:00 – 18:00",
};

export interface TeamMember {
  name: string;
  role: string;
  initials: string;
  bio: string;
  photo?: string;
  phoneDisplay?: string;
  phone?: string;
}

export const team: TeamMember[] = [
  {
    name: "Zahid Khan",
    role: "Chief Executive Officer (CEO)",
    initials: "ZK",
    photo: "/zahid-khan.jpg",
    phoneDisplay: "+92 300 6469048",
    phone: "923006469048",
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
