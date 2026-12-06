/**
 * GUJRANWALA AREAS — public market research, checked 3 December 2026.
 *
 * The site covers ONLY these 7 Gujranwala areas now:
 *   DHA Gujranwala, DC Colony, Garden Town, GEPCO Town, Ajwa City,
 *   Royal Palm City and Citi Housing.
 *
 * Sources (public guides and listing averages):
 *   Zameen.com area guides and listings, ilaan.com Gujranwala price guide
 *   (15 Nov 2026), which.pk, emanholdings.pk DHA plot-rates board
 *   (updated 3 Dec 2026), raabty.com Ajwa City project page and
 *   wall.pk Ajwa City page.
 *
 * Prices below are INDICATIVE asking ranges from those public sources.
 * They move daily and depend on the exact block, possession status,
 * corner/park-facing position and dues. They are NOT live quotes and NOT
 * official society prices. Every page that shows them carries the
 * disclaimer "Indicative prices — checked 3 Dec 2026. Confirm the live
 * rate with the office before paying anything."
 * No listing text or photo was copied from any of those sites.
 *
 * IMAGES: only houses for sale show an image. Plots (and files) show NO
 * image at all — we have no real photos of their plots, so their listings
 * and area cards are text-only — never a generic placeholder passed off
 * as a plot or house. The only listing with a photo is the DHA 10 Marla
 * house in Sector G.
 *
 * This file has NO imports, so src/data/projects.ts can import it without
 * a circular dependency. The representative listings at the bottom match
 * the Project shape in projects.ts structurally.
 */

export interface AreaPriceRow {
  size: string;
  category: string;
  lowLakh: number;
  highLakh: number;
  note: string;
}

export interface GujranwalaArea {
  slug: string;
  name: string;
  shortName: string;
  location: string;
  status: string;
  description: string;
  sizes: string;
  highlights: string[];
  priceGuide: AreaPriceRow[];
  /** Optional: area headers have no image — only house-for-sale listings do. */
  image?: string;
}

export const CHECKED_ON = "7 December 2026";

export const gujranwalaAreas: GujranwalaArea[] = [
  {
    slug: "dha-gujranwala",
    name: "DHA Gujranwala",
    shortName: "DHA",
    location: "Main GT Road, Gujranwala",
    status: "DHA scheme · Sectors A–Q",
    description:
      "The Defence Housing Authority scheme on Main GT Road — about 11,000 kanal, Phase 1, Sectors A to Q. It is the premium, gated option in the city and the home of our office. Full price guide, sector table and listings are on the dedicated DHA page.",
    sizes: "5, 8, 10 Marla · 1, 2 Kanal",
    highlights: ["Gated DHA community", "Sector-wise prices on the DHA page", "Main GT Road frontage", "Our office is inside DHA"],
    priceGuide: [
      { size: "5 Marla", category: "Located plot", lowLakh: 23, highLakh: 55, note: "Sector K cheapest, Sector A dearest" },
      { size: "10 Marla", category: "Located plot", lowLakh: 35, highLakh: 125, note: "Sector Q cheapest, Sector G dearest" },
      { size: "1 Kanal", category: "Located plot", lowLakh: 50, highLakh: 300, note: "Sector Q cheapest, Executive Block dearest" },
      { size: "2 Kanal", category: "Located plot", lowLakh: 150, highLakh: 450, note: "Sector J cheapest, Executive Block dearest" },
      { size: "4 Marla", category: "Commercial plot", lowLakh: 225, highLakh: 350, note: "Commercial Zones 1–3" },
    ],
  },
  {
    slug: "dc-colony",
    name: "DC Colony Gujranwala",
    shortName: "DC Colony",
    location: "Gujranwala Cantt area, Gujranwala",
    status: "Established colony · Blocks Sawan, Bolan, Mehran, Satluj, Rachna, Kaghan",
    description:
      "DC Colony is one of Gujranwala's best-known established colonies, inside the Cantt area. It has wide streets, a settled community and strong demand for both houses and plots. Blocks include Sawan, Bolan, Mehran, Satluj, Rachna and Kaghan; the newer DC Colony Extension 3 is cheaper and suits buyers on a smaller budget.",
    sizes: "5, 10 Marla · 1 Kanal",
    highlights: ["Established, settled colony", "Wide streets", "Strong resale demand", "Extension 3 for smaller budgets"],
    priceGuide: [
      { size: "5 Marla", category: "House", lowLakh: 215, highLakh: 250, note: "Zameen area guide — houses" },
      { size: "10 Marla", category: "House", lowLakh: 250, highLakh: 475, note: "Zameen area guide — houses" },
      { size: "1 Kanal", category: "House", lowLakh: 400, highLakh: 1050, note: "Zameen area guide — houses" },
      { size: "5 Marla", category: "Plot", lowLakh: 90, highLakh: 120, note: "Plots in the main colony" },
      { size: "10 Marla", category: "Plot", lowLakh: 145, highLakh: 185, note: "Plots in the main colony" },
      { size: "1 Kanal", category: "Plot", lowLakh: 200, highLakh: 310, note: "Plots in the main colony" },
      { size: "5 Marla", category: "Plot — Extension 3", lowLakh: 30, highLakh: 45, note: "Extension 3, cheaper entry" },
      { size: "10 Marla", category: "Plot — Extension 3", lowLakh: 45, highLakh: 70, note: "Extension 3, cheaper entry" },
    ],
  },
  {
    slug: "citi-housing",
    name: "Citi Housing Gujranwala",
    shortName: "Citi Housing",
    location: "Main GT Road, Gujranwala",
    status: "GDA approved · Full NOC · Phases 1–4",
    description:
      "Citi Housing is Gujranwala's best-known private housing society, on Main GT Road. Phase 1 is fully matured, has a full NOC from GDA and is 100% sold out — so Phase 1 is resale only. Phases 2, 3 and 4 followed, with blocks AA, BB, CC, DD and EE. It is a fully gated society with its own commercial areas, parks and utilities.",
    sizes: "5, 10, 20 Marla · 1 Kanal",
    highlights: ["Full NOC / GDA approved", "Phase 1 sold out — resale only", "Gated society with commercial areas", "Phases 1–4"],
    priceGuide: [
      { size: "5 Marla", category: "Plot", lowLakh: 47, highLakh: 61, note: "Zameen Aug 2026 average 60.96 lakh" },
      { size: "10 Marla", category: "Plot", lowLakh: 73, highLakh: 134, note: "Zameen Aug 2026 average 1.34 crore" },
      { size: "20 Marla", category: "Plot", lowLakh: 185, highLakh: 375, note: "Larger plots, Phase 1–2" },
      { size: "5 Marla", category: "Plot — Phase 4", lowLakh: 35, highLakh: 45, note: "Phase 4, newest and cheapest entry" },
    ],
  },
  {
    slug: "garden-town",
    name: "Garden Town Gujranwala",
    shortName: "Garden Town",
    location: "Gujranwala",
    status: "Phase 3",
    description:
      "Garden Town (Phase 3) is a settled housing area in Gujranwala with 10 Marla and 1 Kanal plots. Prices sit between the premium DHA/DC Colony level and the cheaper developing societies.",
    sizes: "10 Marla · 1 Kanal",
    highlights: ["Settled area", "Phase 3", "Mid-range prices"],
    priceGuide: [
      { size: "10 Marla", category: "Plot", lowLakh: 165, highLakh: 168, note: "Around PKR 1.65–1.68 crore" },
      { size: "1 Kanal", category: "Plot", lowLakh: 335, highLakh: 360, note: "Around PKR 3.35–3.6 crore" },
    ],
  },
  {
    slug: "gepco-town",
    name: "GEPCO Town Gujranwala",
    shortName: "GEPCO Town",
    location: "Gujranwala",
    status: "Established town",
    description:
      "GEPCO Town is an established town in Gujranwala. Its FBR per-marla rate is on the lower side for an established area, which makes it one of the more affordable settled options in the city.",
    sizes: "5, 10 Marla",
    highlights: ["Established town", "Lower FBR per-marla rate", "Affordable settled option"],
    priceGuide: [
      { size: "5 Marla", category: "Plot", lowLakh: 20, highLakh: 40, note: "Indicative — confirm with the office" },
      { size: "10 Marla", category: "Plot", lowLakh: 40, highLakh: 80, note: "Indicative — confirm with the office" },
    ],
  },
  {
    slug: "ajwa-city",
    name: "Ajwa City Gujranwala",
    shortName: "Ajwa City",
    location: "Sialkot Bypass, Gujranwala — opposite Farooqi Colony",
    status: "New society · Dream Developers / Dream Builders · 3-year instalment plan",
    description:
      "Ajwa City is a new housing society on Sialkot Bypass, Gujranwala, opposite Farooqi Colony — a project of Dream Developers / Dream Builders. Plots are offered on a 3-year easy instalment plan with development charges included, and a 5% discount on full payment. Residential plots come in 5, 7, 10, 20 and 40 Marla; commercial plots in 4 and 8 Marla. Resale asking prices for 5 Marla plots are listed around PKR 26.75–70 lakh.",
    sizes: "5, 7, 10, 20, 40 Marla · Commercial 4, 8 Marla",
    highlights: ["3-year instalment plan", "Development charges included", "5% discount on full payment", "Sialkot Bypass location"],
    priceGuide: [
      { size: "5 Marla", category: "Residential plot", lowLakh: 23, highLakh: 23, note: "On instalments — 3-year plan" },
      { size: "7 Marla", category: "Residential plot", lowLakh: 33, highLakh: 33, note: "On instalments — 3-year plan" },
      { size: "10 Marla", category: "Residential plot", lowLakh: 43, highLakh: 43, note: "On instalments — 3-year plan" },
      { size: "20 Marla", category: "Residential plot", lowLakh: 76, highLakh: 76, note: "On instalments — 3-year plan" },
      { size: "40 Marla", category: "Residential plot", lowLakh: 150, highLakh: 150, note: "PKR 1.5 crore — on instalments" },
      { size: "4 Marla", category: "Commercial plot", lowLakh: 80, highLakh: 80, note: "Commercial — on instalments" },
      { size: "8 Marla", category: "Commercial plot", lowLakh: 160, highLakh: 160, note: "PKR 1.6 crore — commercial" },
      { size: "5 Marla", category: "Resale asking", lowLakh: 26.75, highLakh: 70, note: "Resale listings ask PKR 26.75–70 lakh" },
    ],
  },
  {
    slug: "royal-palm-city",
    name: "Royal Palm City Gujranwala",
    shortName: "Royal Palm City",
    location: "Eminabad More, Gujranwala",
    status: "GDA approved",
    description:
      "Royal Palm City is a GDA-approved society near Eminabad More, Gujranwala. It offers 5 Marla, 10 Marla and 1 Kanal plots at mid-range prices, below DHA and DC Colony but above the cheapest developing societies.",
    sizes: "5, 10 Marla · 1 Kanal",
    highlights: ["GDA approved", "Eminabad More location", "Mid-range prices"],
    priceGuide: [
      { size: "5 Marla", category: "Plot", lowLakh: 68, highLakh: 70, note: "Around PKR 68 lakh" },
      { size: "10 Marla", category: "Plot", lowLakh: 125, highLakh: 162, note: "10 Marla plots" },
      { size: "1 Kanal", category: "Plot", lowLakh: 285, highLakh: 330, note: "1 Kanal plots" },
    ],
  },
];

/**
 * One representative listing per society (except DHA, which already has
 * 9 listings in projects.ts). priceFrom is the LOW end of the indicative
 * range above — the description always states the full range and the
 * checked date, so nobody mistakes it for a live quote.
 * NO image on these listings — we have no real photos of their plots
 * or houses. Shape matches the Project type in projects.ts (checked
 * structurally when imported there).
 */
export const areaListings = [
  {
    slug: "dc-colony-5-marla-plot",
    name: "5 Marla Plot, DC Colony — Gujranwala",
    location: "DC Colony, Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DC Colony",
    type: "Plot",
    purpose: "buy",
    priceFrom: 9000000,
    priceTo: 12000000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    areaName: "DC Colony",
    status: "For Sale",
    handover: "Immediate transfer",
    paymentPlan: "Full payment",
    tagline: "A 5 Marla plot in settled DC Colony.",
    description:
      "A 5 Marla residential plot in DC Colony, Gujranwala. Indicative asking range PKR 90 lakh–1.2 crore (checked 3 Dec 2026) — confirm the live rate with the office before paying anything.",
    amenities: ["Settled colony", "Wide streets", "Near Cantt area", "Strong resale demand"],
  },
  {
    slug: "citi-housing-5-marla-plot-phase-1",
    name: "5 Marla Plot, Citi Housing Phase 1 — Gujranwala",
    location: "Citi Housing Phase 1, Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "Citi Housing",
    type: "Plot",
    purpose: "buy",
    priceFrom: 4700000,
    priceTo: 6100000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    areaName: "Citi Housing",
    status: "For Sale",
    handover: "Immediate transfer",
    paymentPlan: "Full payment",
    tagline: "Resale plot in sold-out Phase 1 — full NOC.",
    description:
      "A 5 Marla residential plot in Citi Housing Phase 1, Gujranwala — fully matured, full NOC, 100% sold out so this is a resale plot. Indicative asking range PKR 47–61 lakh (checked 3 Dec 2026).",
    amenities: ["Full NOC / GDA approved", "Gated society", "Parks nearby", "Commercial area nearby"],
  },
  {
    slug: "garden-town-10-marla-plot",
    name: "10 Marla Plot, Garden Town — Gujranwala",
    location: "Garden Town Phase 3, Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "Garden Town",
    type: "Plot",
    purpose: "buy",
    priceFrom: 16500000,
    priceTo: 16800000,
    currency: "PKR",
    configuration: "10 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "10 Marla",
    areaName: "Garden Town",
    status: "For Sale",
    handover: "Immediate transfer",
    paymentPlan: "Full payment",
    tagline: "A 10 Marla plot in Garden Town Phase 3.",
    description:
      "A 10 Marla residential plot in Garden Town Phase 3, Gujranwala. Indicative asking range PKR 1.65–1.68 crore (checked 3 Dec 2026) — confirm the live rate with the office before paying anything.",
    amenities: ["Settled area", "Phase 3", "Wide streets", "Near markets"],
  },
  {
    slug: "gepco-town-5-marla-plot",
    name: "5 Marla Plot, GEPCO Town — Gujranwala",
    location: "GEPCO Town, Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "GEPCO Town",
    type: "Plot",
    purpose: "buy",
    priceFrom: 2000000,
    priceTo: 4000000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    areaName: "GEPCO Town",
    status: "For Sale",
    handover: "Immediate transfer",
    paymentPlan: "Full payment",
    tagline: "An affordable plot in settled GEPCO Town.",
    description:
      "A 5 Marla residential plot in GEPCO Town, Gujranwala. Indicative range PKR 20–40 lakh (checked 3 Dec 2026) — an affordable settled option; confirm the live rate with the office.",
    amenities: ["Established town", "Affordable entry", "Wide streets", "Near markets"],
  },
  {
    slug: "ajwa-city-5-marla-plot",
    name: "5 Marla Plot, Ajwa City — Gujranwala",
    location: "Ajwa City, Sialkot Bypass, Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "Dream Developers",
    type: "Plot",
    purpose: "buy",
    priceFrom: 2300000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    areaName: "Ajwa City",
    status: "For Sale",
    handover: "3-year instalment plan",
    paymentPlan: "3-year easy instalments, development charges included, 5% discount on full payment",
    tagline: "New society on Sialkot Bypass — 3-year instalments.",
    description:
      "A 5 Marla residential plot in Ajwa City, Sialkot Bypass, Gujranwala (opposite Farooqi Colony), a project of Dream Developers / Dream Builders. Price PKR 23 lakh on a 3-year instalment plan, development charges included (checked 3 Dec 2026). Resale 5 Marla plots are listed around PKR 26.75–70 lakh.",
    amenities: ["3-year instalment plan", "Development charges included", "5% discount on full payment", "Sialkot Bypass"],
  },
  {
    slug: "royal-palm-city-5-marla-plot",
    name: "5 Marla Plot, Royal Palm City — Gujranwala",
    location: "Royal Palm City, Eminabad More, Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "Royal Palm City",
    type: "Plot",
    purpose: "buy",
    priceFrom: 6800000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    areaName: "Royal Palm City",
    status: "For Sale",
    handover: "Immediate transfer",
    paymentPlan: "Full payment",
    tagline: "A 5 Marla plot in GDA-approved Royal Palm City.",
    description:
      "A 5 Marla residential plot in Royal Palm City, Eminabad More, Gujranwala. Indicative asking range around PKR 68 lakh (checked 3 Dec 2026) — GDA-approved society at a mid-range price.",
    amenities: ["GDA approved", "Eminabad More", "Gated society", "Mid-range price"],
  },
];

export function getArea(slug: string): GujranwalaArea | undefined {
  return gujranwalaAreas.find((a) => a.slug === slug);
}

export const gujranwalaSources = [
  { name: "Zameen.com area guides and listings", url: "https://www.zameen.com/" },
  { name: "ilaan.com Gujranwala prices guide (15 Nov 2026)", url: "https://www.ilaan.com/blog/house-for-sale-in-gujranwala-2026-prices-by-area-and-what-to-check-before-you-buy" },
  { name: "emanholdings.pk — DHA Gujranwala plot rates board (updated 3 Dec 2026)", url: "https://emanholdings.pk/dha-gujranwala/plot-rates-2026" },
  { name: "raabty.com — Ajwa City Gujranwala project", url: "https://www.raabty.com/project_detail/ajwa-city-gujranwala" },
  { name: "wall.pk — Ajwa City Gujranwala", url: "https://wall.pk/gujranwala/ajwa-city/" },
];
