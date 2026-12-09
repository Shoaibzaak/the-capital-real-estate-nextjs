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
export type PropertyType = "Apartment" | "House" | "Plot" | "Commercial" | "File";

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
  /** Top of the asking range in PKR, when the Sheet/rate gives one. */
  priceTo?: number;
  currency: "PKR";
  /** e.g. "Studio, 1, 2 & 3 Bed" */
  configuration: string;
  beds: string;
  baths: number;
  area: string;
  /** Area/society name, e.g. "DHA Gujranwala", "DC Colony". */
  areaName?: string;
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

export const DHA_LOCATION_MAP_URL = "https://dhagwa.com/Home/LocationMap";
export const DHA_MASTER_PLAN_URL =
  "https://dhagwa.com/Content/LocationMap/ProvisionalMasterPlan_updated1.pdf";

export interface DhaOfficialMap {
  name: string;
  kind: string;
  /** True for the sectors where The Capital currently has plots/files, plus Commercial Zone 2 (our office). */
  capitalDeals: boolean;
  note: string;
  mapUrl: string;
  mapLabel: string;
}

export const dhaOfficialMaps: DhaOfficialMap[] = [
  // Sectors The Capital deals in — plots & files in hand
  {
    name: "Sector A",
    kind: "Residential sector",
    capitalDeals: true,
    note: "Fronts Main GT Road, near the Northern Entrance, next to Rachna Villas and Commercial Zone 1.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SEC%20A_UPDATED_SEP%202026.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Sector B",
    kind: "Residential sector",
    capitalDeals: true,
    note: "Fronts Main GT Road on the east, bounded by Chenab Road on the south, near the Southern Entrance.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SEC%20B_UPDATED_SEP%202026.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Commercial Zone 1",
    kind: "Commercial zone",
    capitalDeals: false,
    note: "Commercial zone on the GT Road side, adjoining Sector A near the Northern Entrance.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/CZ-01_updated.pdf",
    mapLabel: "Official zone map (PDF)",
  },
  {
    name: "Commercial Zone 2",
    kind: "Commercial zone",
    capitalDeals: true,
    note: "Commercial zone on the 200-ft Main Boulevard, by the Main Entrance from GT Road.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/CZ-02_updated.pdf",
    mapLabel: "Official zone map (PDF)",
  },
  {
    name: "Executive Block",
    kind: "Residential block",
    capitalDeals: true,
    note: "Premium block on the GT Road side, adjacent to Cantt. Possession is live here.",
    mapUrl: "https://dhagwa.com/Content/Images/executive_block_map.jpeg",
    mapLabel: "Official block map (JPG)",
  },
  {
    name: "Rachna Villas",
    kind: "Villa community",
    capitalDeals: false,
    note: "Gated villa community on the GT Road side, near Sector A and the Northern Entrance. Shown on the Provisional Master Plan.",
    mapUrl: DHA_MASTER_PLAN_URL,
    mapLabel: "See it on the Provisional Master Plan (PDF)",
  },
  // All other sectors & zones — for reference only
  {
    name: "Sector C",
    kind: "Residential sector",
    capitalDeals: true,
    note: "Residential sector shown on DHA Gujranwala's official master plan — see its official sector map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/Sec%20C%20Updated%2008%20Jul%2026.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Sector K & L",
    kind: "Residential sectors",
    capitalDeals: true,
    note: "Residential sectors shown on DHA Gujranwala's official master plan — see their official sector map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SEC%20K%20&%20L_Updated_30%20JUL%2026.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Sector G",
    kind: "Residential sector",
    capitalDeals: true,
    note: "Residential sector shown on DHA Gujranwala's official master plan — see its official sector map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/Sec%20G%20Updated%20Map%2011%20Oct%2024.pdf",
    mapLabel: "Official sector map (PDF)",
  },
  {
    name: "Sector D",
    kind: "Residential sector",
    capitalDeals: false,
    note: "Residential sector shown on DHA Gujranwala's official master plan — see its official sector map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/Sector%20D.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Sector J",
    kind: "Residential sector",
    capitalDeals: false,
    note: "Residential sector shown on DHA Gujranwala's official master plan — see its official sector map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SEC%20J_UPDATED_SEP%202026.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Sector Q",
    kind: "Residential sector",
    capitalDeals: true,
    note: "Residential sector shown on DHA Gujranwala's official master plan — see its official sector map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SectorQ.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Sector E",
    kind: "Residential sector",
    capitalDeals: false,
    note: "Residential sector shown on DHA Gujranwala's official master plan — see its official sector map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SEC%20E_UPDATED_SEP%202026.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Villa Sector A",
    kind: "Villa sector",
    capitalDeals: false,
    note: "Villa sector shown on DHA Gujranwala's official master plan — see its official sector map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/VillaMap.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Sector M",
    kind: "Residential sector",
    capitalDeals: false,
    note: "Residential sector shown on DHA Gujranwala's official master plan — see its official sector map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SEC-M_UPDATED_SEP-2026.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Commercial Zone 3",
    kind: "Commercial zone",
    capitalDeals: false,
    note: "Commercial zone shown on DHA Gujranwala's official master plan — see its official zone map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/CZ-3.jpg",
    mapLabel: "Official zone map (JPG)",
  },
  {
    name: "Sector K Main Commercial",
    kind: "Commercial area",
    capitalDeals: false,
    note: "Main commercial area of Sector K, shown on DHA Gujranwala's official master plan.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SEC%20K_MAIN%20COMMERCIAL.jpg",
    mapLabel: "Official commercial map (JPG)",
  },
  {
    name: "Sector L Main Commercial",
    kind: "Commercial area",
    capitalDeals: false,
    note: "Main commercial area of Sector L, shown on DHA Gujranwala's official master plan.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SEC%20L_MAIN%20COMMERCIAL.jpg",
    mapLabel: "Official commercial map (JPG)",
  },
  {
    name: "Sector M Main Commercial",
    kind: "Commercial area",
    capitalDeals: false,
    note: "Main commercial area of Sector M, shown on DHA Gujranwala's official master plan.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SEC%20M_MAIN%20COMMERCIAL.jpg",
    mapLabel: "Official commercial map (JPG)",
  },
  {
    name: "Dealer's Enclave — Commercial Zone 4",
    kind: "Commercial zone",
    capitalDeals: false,
    note: "Commercial zone (Dealer's Enclave) shown on DHA Gujranwala's official master plan — see its official zone map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/DEALER-ENCLAVE_SEP-2026.jpg",
    mapLabel: "Official zone map (JPG)",
  },
];

export const dhaListings: Project[] = [
  {
    slug: "dha-plot-376-sector-c1",
    name: "Plot 376 in Sector C1",
    location: "Sector C1, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 3500000,
    currency: "PKR",
    configuration: "Residential Plot",
    beds: "—",
    baths: 0,
    area: "—",
    areaName: "DHA Gujranwala",
    status: "For Sale",
    handover: "Ask the office",
    paymentPlan: "Full payment",
    tagline: "Development charges PKR 13 lakh paid.",
    description:
      "Plot 376 in Sector C1, DHA Gujranwala. Asking price PKR 35 lakh. Development charges PKR 13 lakh paid.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-plot-93-sector-j1",
    name: "Plot 93 in Sector J1",
    location: "Sector J1, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 9000000,
    currency: "PKR",
    configuration: "Residential Plot",
    beds: "—",
    baths: 0,
    area: "—",
    areaName: "DHA Gujranwala",
    status: "For Sale",
    handover: "Ask the office",
    paymentPlan: "Full payment",
    tagline: "Facing Park.",
    description: "Plot 93 in Sector J1, DHA Gujranwala. Asking price PKR 90 lakh. Facing park.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-plot-114-sector-b1",
    name: "Plot 114 in Sector B1",
    location: "Sector B1, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 7800000,
    currency: "PKR",
    configuration: "Residential Plot",
    beds: "—",
    baths: 0,
    area: "—",
    areaName: "DHA Gujranwala",
    status: "For Sale",
    handover: "Ask the office",
    paymentPlan: "Full payment",
    tagline: "Facing Park.",
    description: "Plot 114 in Sector B1, DHA Gujranwala. Asking price PKR 78 lakh. Facing park.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-plots-384-385-sector-l1",
    name: "Plots 384 + 385 in Sector L1",
    location: "Sector L1, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 15000000,
    currency: "PKR",
    configuration: "Residential Plot",
    beds: "—",
    baths: 0,
    area: "—",
    areaName: "DHA Gujranwala",
    status: "For Sale",
    handover: "Ask the office",
    paymentPlan: "Full payment",
    tagline: "Pair · 80 FT Road.",
    description:
      "Pair of plots 384 and 385 in Sector L1, DHA Gujranwala, on 80 FT Road. Asking price PKR 1.5 crore.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-plot-308-sector-j1",
    name: "Plot 308 in Sector J1",
    location: "Sector J1, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 11700000,
    currency: "PKR",
    configuration: "Residential Plot",
    beds: "—",
    baths: 0,
    area: "—",
    areaName: "DHA Gujranwala",
    status: "For Sale",
    handover: "Ask the office",
    paymentPlan: "Full payment",
    tagline: "Plot 308 in Sector J1.",
    description: "Plot 308 in Sector J1, DHA Gujranwala. Asking price PKR 1.17 crore.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-plot-21-sector-g4",
    name: "Plot 21 in Sector G4",
    location: "Sector G4, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 11000000,
    currency: "PKR",
    configuration: "Residential Plot",
    beds: "—",
    baths: 0,
    area: "—",
    areaName: "DHA Gujranwala",
    status: "For Sale",
    handover: "Ask the office",
    paymentPlan: "Full payment",
    tagline: "Development charges PKR 32 lakh paid.",
    description:
      "Plot 21 in Sector G4, DHA Gujranwala. Asking price PKR 1.1 crore. Development charges PKR 32 lakh paid.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-triplet-plots-130-series-sector-g4",
    name: "Triplet plots in Sector G4 (130 Series)",
    location: "Sector G4, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 40000000,
    currency: "PKR",
    configuration: "Residential Plot",
    beds: "—",
    baths: 0,
    area: "—",
    areaName: "DHA Gujranwala",
    status: "For Sale",
    handover: "Ask the office",
    paymentPlan: "Full payment",
    tagline: "Triplets · 130 Series.",
    description:
      "Three plots together in the 130 Series, Sector G4, DHA Gujranwala. Asking price PKR 4 crore.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-plots-305-306-sector-g3",
    name: "Plots 305 + 306 in Sector G3",
    location: "Sector G3, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 27000000,
    currency: "PKR",
    configuration: "Residential Plot",
    beds: "—",
    baths: 0,
    area: "—",
    areaName: "DHA Gujranwala",
    status: "For Sale",
    handover: "Ask the office",
    paymentPlan: "Full payment",
    tagline: "Pair · 80 FT Road.",
    description:
      "Pair of plots 305 and 306 in Sector G3, DHA Gujranwala, on 80 FT Road. Asking price PKR 2.7 crore.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-plot-214-sector-l5",
    name: "Plot 214 in Sector L5",
    location: "Sector L5, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 8500000,
    currency: "PKR",
    configuration: "Residential Plot",
    beds: "—",
    baths: 0,
    area: "—",
    areaName: "DHA Gujranwala",
    status: "For Sale",
    handover: "Ask the office",
    paymentPlan: "Full payment",
    tagline: "OBF.",
    description: "Plot 214 in Sector L5, DHA Gujranwala. Asking price PKR 85 lakh. OBF.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-plot-53-sector-l4",
    name: "Plot 53 in Sector L4",
    location: "Sector L4, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 10000000,
    currency: "PKR",
    configuration: "Residential Plot",
    beds: "—",
    baths: 0,
    area: "—",
    areaName: "DHA Gujranwala",
    status: "For Sale",
    handover: "Ask the office",
    paymentPlan: "Full payment",
    tagline: "SBF.",
    description: "Plot 53 in Sector L4, DHA Gujranwala. Asking price PKR 1 crore. SBF.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-plot-586-sector-q4",
    name: "Plot 586 in Sector Q4",
    location: "Sector Q4, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 6700000,
    currency: "PKR",
    configuration: "Residential Plot",
    beds: "—",
    baths: 0,
    area: "—",
    areaName: "DHA Gujranwala",
    status: "For Sale",
    handover: "Ask the office",
    paymentPlan: "Full payment",
    tagline: "80 FT Road.",
    description: "Plot 586 in Sector Q4, DHA Gujranwala, on 80 FT Road. Asking price PKR 67 lakh.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-plot-580-sector-q4",
    name: "Plot 580 in Sector Q4",
    location: "Sector Q4, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 6700000,
    currency: "PKR",
    configuration: "Residential Plot",
    beds: "—",
    baths: 0,
    area: "—",
    areaName: "DHA Gujranwala",
    status: "For Sale",
    handover: "Ask the office",
    paymentPlan: "Full payment",
    tagline: "80 FT Road.",
    description: "Plot 580 in Sector Q4, DHA Gujranwala, on 80 FT Road. Asking price PKR 67 lakh.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-plot-61-commercial-zone-1",
    name: "Plot 61 in Commercial Zone 1",
    location: "Commercial Zone 1, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 18500000,
    currency: "PKR",
    configuration: "Residential Plot",
    beds: "—",
    baths: 0,
    area: "—",
    areaName: "DHA Gujranwala",
    status: "For Sale",
    handover: "Ask the office",
    paymentPlan: "Full payment",
    tagline: "SBF.",
    description: "Plot 61 in Commercial Zone 1, DHA Gujranwala. Asking price PKR 1.85 crore. SBF.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-plot-131-commercial-zone-2-south",
    name: "Plot 131 in Commercial Zone 2 South",
    location: "Commercial Zone 2 South, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 23000000,
    currency: "PKR",
    configuration: "Residential Plot",
    beds: "—",
    baths: 0,
    area: "—",
    areaName: "DHA Gujranwala",
    status: "For Sale",
    handover: "Ask the office",
    paymentPlan: "Full payment",
    tagline: "SBF.",
    description:
      "Plot 131 in Commercial Zone 2 South, DHA Gujranwala. Asking price PKR 2.3 crore. SBF.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-plot-63-commercial-zone-2-south",
    name: "Plot 63 in Commercial Zone 2 South",
    location: "Commercial Zone 2 South, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 30000000,
    currency: "PKR",
    configuration: "Residential Plot",
    beds: "—",
    baths: 0,
    area: "—",
    areaName: "DHA Gujranwala",
    status: "For Sale",
    handover: "Ask the office",
    paymentPlan: "Full payment",
    tagline: "Corner.",
    description:
      "Plot 63 in Commercial Zone 2 South, DHA Gujranwala. Asking price PKR 3 crore. Corner plot.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
];

/** Every listing on the site — DHA Gujranwala (11: 7 plots/house + 4 files) + the other 6 Gujranwala areas (1 each). Gujranwala only. */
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
