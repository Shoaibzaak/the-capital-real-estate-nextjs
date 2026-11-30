/**
 * GUJRANWALA SOCIETIES / AREAS — public market research, checked 2026-11-29.
 *
 * Sources (public guides and listing averages — see README.md):
 *   Zameen.com area guides and listings, ilaan.com Gujranwala price guide
 *   (15 Nov 2026), which.pk, jaga.pk, emanholdings.pk, pakera.pk FBR table
 *   (SRO 1691(I)/2024, amended SRO 653(I)/2026), wall.pk, ashiana.pk, raabty.com.
 *
 * Prices below are INDICATIVE asking ranges from those public sources.
 * They move daily and depend on the exact block, possession status,
 * corner/park-facing position and dues. They are NOT live quotes and NOT
 * official society prices. Every page that shows them carries the
 * disclaimer "Indicative prices — checked 29 Nov 2026. Confirm the live
 * rate with the office before paying anything."
 * No listing text or photo was copied from any of those sites.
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
  image: string;
}

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const CHECKED_ON = "29 November 2026";

export const gujranwalaAreas: GujranwalaArea[] = [
  {
    slug: "dha-gujranwala",
    name: "DHA Gujranwala",
    shortName: "DHA",
    location: "Main GT Road, Gujranwala",
    status: "DHA scheme · Sectors A–Q",
    description:
      "The Defence Housing Authority scheme on Main GT Road — about 11,000 kanal, Phase 1, Sectors A to Q. Possession is live in Sectors C and G, and Sectors K and L are construction-ready. It is the premium, gated option in the city and the home of our office. Full price guide, sector table and listings are on the dedicated DHA page.",
    sizes: "5, 8, 10 Marla · 1, 2 Kanal",
    highlights: ["Gated DHA community", "Possession live in Sectors C & G", "Main GT Road frontage", "Our office is inside DHA"],
    priceGuide: [
      { size: "5 Marla", category: "Residential file", lowLakh: 16.5, highLakh: 18.1, note: "Cheapest way into any DHA scheme in Punjab" },
      { size: "5 Marla", category: "Located plot", lowLakh: 27, highLakh: 60, note: "Sector K cheapest, Sector A dearest" },
      { size: "10 Marla", category: "Located plot", lowLakh: 42, highLakh: 105, note: "Sector Q cheapest, Sector C dearest" },
      { size: "1 Kanal", category: "Located plot", lowLakh: 64, highLakh: 123, note: "Executive Block 2.75–3.25 crore" },
    ],
    image: img("photo-1500382017468-9049fed747ef"),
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
    image: img("photo-1564013799919-ab600027ffc6"),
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
    image: img("photo-1600585154340-be6161a56a0c"),
  },
  {
    slug: "master-city",
    name: "Master City Gujranwala",
    shortName: "Master City",
    location: "Sialkot Bypass, Gujranwala",
    status: "Developing society · Blocks A–D1",
    description:
      "Master City sits on Sialkot Bypass and is one of the more affordable gated options in Gujranwala, with blocks A to D1. It suits first-time buyers and investors looking for a low entry price — 5 Marla plots start at roughly PKR 20 lakh, well below DHA and Citi Housing.",
    sizes: "5, 7, 10 Marla · 1 Kanal",
    highlights: ["Low entry price", "Sialkot Bypass location", "Blocks A–D1", "Good for first-time buyers"],
    priceGuide: [
      { size: "5 Marla", category: "Plot", lowLakh: 19, highLakh: 50, note: "Most listings 20–35 lakh" },
      { size: "7 Marla", category: "Plot", lowLakh: 28, highLakh: 40, note: "Mid-size plots" },
      { size: "10 Marla", category: "Plot", lowLakh: 38, highLakh: 68, note: "Most listings 38–65 lakh" },
      { size: "1 Kanal", category: "Plot", lowLakh: 170, highLakh: 180, note: "Around PKR 1.7 crore" },
    ],
    image: img("photo-1600596542815-ffad4c1539a9"),
  },
  {
    slug: "wapda-town",
    name: "Wapda Town Gujranwala",
    shortName: "Wapda Town",
    location: "Gujranwala",
    status: "Established town · Blocks A2, B3",
    description:
      "Wapda Town is a long-established, settled town in Gujranwala with large plots and big houses — mostly 1 Kanal and above. It is one of the dearer established areas in the city, with 1 Kanal plots trading at several crore rupees.",
    sizes: "1 Kanal and above",
    highlights: ["Settled, established town", "Large plots and houses", "Strong community"],
    priceGuide: [
      { size: "1 Kanal", category: "Plot", lowLakh: 400, highLakh: 552, note: "Zameen Aug 2026 index about 5.52 crore" },
    ],
    image: img("photo-1600607687939-ce8a6c25118c"),
  },
  {
    slug: "satellite-town",
    name: "Satellite Town Gujranwala",
    shortName: "Satellite Town",
    location: "Gujranwala",
    status: "Oldest premium town in the city",
    description:
      "Satellite Town is Gujranwala's oldest premium residential town — central, fully settled, with shops, schools and hospitals nearby. It has the highest FBR per-marla rate of the areas in this guide, and 1 Kanal houses here are among the most expensive in the city.",
    sizes: "5, 10 Marla · 1 Kanal",
    highlights: ["Central location", "Fully settled", "Highest FBR per-marla rate in this guide"],
    priceGuide: [
      { size: "5 Marla", category: "House", lowLakh: 170, highLakh: 180, note: "Small houses from about PKR 1.7 crore" },
      { size: "1 Kanal", category: "House", lowLakh: 600, highLakh: 1500, note: "Large houses 6–15 crore" },
    ],
    image: img("photo-1512917774080-9991f1c4c750"),
  },
  {
    slug: "model-town",
    name: "Model Town Gujranwala",
    shortName: "Model Town",
    location: "Gujranwala",
    status: "Established town",
    description:
      "Model Town is a well-known established town in Gujranwala with a mix of older houses and newer construction. Ten Marla houses are the common size, trading at several crore rupees.",
    sizes: "10 Marla · 1 Kanal",
    highlights: ["Established town", "Mix of old and new houses", "Central Gujranwala"],
    priceGuide: [
      { size: "10 Marla", category: "House", lowLakh: 700, highLakh: 800, note: "10 Marla houses 7–8 crore" },
    ],
    image: img("photo-1580587771525-78b9dba3b914"),
  },
  {
    slug: "peoples-colony",
    name: "People's Colony Gujranwala",
    shortName: "People's Colony",
    location: "Gujranwala",
    status: "Established colony",
    description:
      "People's Colony is a large, established residential colony in Gujranwala with a wide range of house sizes, including smaller 4 Marla houses that suit buyers on a tighter budget.",
    sizes: "4, 5, 10 Marla",
    highlights: ["Large established colony", "Smaller houses available", "Affordable entry"],
    priceGuide: [
      { size: "4 Marla", category: "House", lowLakh: 130, highLakh: 140, note: "Small houses from about PKR 1.3 crore" },
    ],
    image: img("photo-1600047509807-ba8f99d2cdde"),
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
    image: img("photo-1600566753086-00f18fb6b3ea"),
  },
  {
    slug: "gujranwala-cantt",
    name: "Gujranwala Cantt / Rahwali",
    shortName: "Cantt / Rahwali",
    location: "Gujranwala Cantt, Rahwali",
    status: "Cantt area · Defence Phase 2",
    description:
      "Gujranwala Cantt, including Rahwali and Defence Phase 2, is the cantonment area of the city — secure, clean and well-planned, with 1 Kanal plots among the dearest outside DHA. DC Colony itself sits inside the Cantt area.",
    sizes: "10 Marla · 1 Kanal",
    highlights: ["Secure cantt area", "Well-planned streets", "Defence Phase 2"],
    priceGuide: [
      { size: "1 Kanal", category: "Plot", lowLakh: 500, highLakh: 520, note: "Around PKR 5 crore" },
    ],
    image: img("photo-1560448204-e02f11c3d0e2"),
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
    image: img("photo-1522708323590-d24dbb6b0267"),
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
    image: img("photo-1546412414-e1885259563a"),
  },
  {
    slug: "johar-city",
    name: "Johar City Gujranwala",
    shortName: "Johar City",
    location: "Gujranwala",
    status: "Developing society",
    description:
      "Johar City is a developing society in Gujranwala with one of the lowest FBR per-marla rates in this guide. It suits buyers and investors looking for the lowest entry price in the city.",
    sizes: "5, 10 Marla",
    highlights: ["Lowest FBR per-marla rate in this guide", "Developing society", "Low entry price"],
    priceGuide: [
      { size: "5 Marla", category: "Plot", lowLakh: 15, highLakh: 30, note: "Indicative — confirm with the office" },
      { size: "10 Marla", category: "Plot", lowLakh: 30, highLakh: 60, note: "Indicative — confirm with the office" },
    ],
    image: img("photo-1518684079-3c830dcef090"),
  },
];

/**
 * One representative listing per society (except DHA, which already has
 * 9 listings in projects.ts). priceFrom is the LOW end of the indicative
 * range above — the description always states the full range and the
 * checked date, so nobody mistakes it for a live quote.
 * Shape matches the Project type in projects.ts (checked structurally
 * when imported there).
 */
export const areaListings = [
  {
    slug: "dc-colony-5-marla-plot",
    name: "5 Marla Plot, DC Colony — Gujranwala",
    location: "DC Colony, Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "DC Colony",
    type: "Plot",
    purpose: "buy",
    priceFrom: 9000000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    status: "For Sale",
    handover: "Immediate transfer",
    paymentPlan: "Full payment",
    image: img("photo-1564013799919-ab600027ffc6"),
    tagline: "A 5 Marla plot in settled DC Colony.",
    description:
      "A 5 Marla residential plot in DC Colony, Gujranwala. Indicative asking range PKR 90 lakh–1.2 crore (checked 29 Nov 2026) — confirm the live rate with the office before paying anything.",
    amenities: ["Settled colony", "Wide streets", "Near Cantt area", "Strong resale demand"],
  },
  {
    slug: "citi-housing-5-marla-plot-phase-1",
    name: "5 Marla Plot, Citi Housing Phase 1 — Gujranwala",
    location: "Citi Housing Phase 1, Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "Citi Housing",
    type: "Plot",
    purpose: "buy",
    priceFrom: 4700000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    status: "For Sale",
    handover: "Immediate transfer",
    paymentPlan: "Full payment",
    image: img("photo-1600585154340-be6161a56a0c"),
    tagline: "Resale plot in sold-out Phase 1 — full NOC.",
    description:
      "A 5 Marla residential plot in Citi Housing Phase 1, Gujranwala — fully matured, full NOC, 100% sold out so this is a resale plot. Indicative asking range PKR 47–61 lakh (checked 29 Nov 2026).",
    amenities: ["Full NOC / GDA approved", "Gated society", "Parks nearby", "Commercial area nearby"],
  },
  {
    slug: "master-city-5-marla-plot",
    name: "5 Marla Plot, Master City — Gujranwala",
    location: "Master City, Sialkot Bypass, Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "Master City",
    type: "Plot",
    purpose: "buy",
    priceFrom: 1900000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    status: "For Sale",
    handover: "Immediate transfer",
    paymentPlan: "Full payment",
    image: img("photo-1600596542815-ffad4c1539a9"),
    tagline: "Low entry price on Sialkot Bypass.",
    description:
      "A 5 Marla residential plot in Master City, Sialkot Bypass, Gujranwala. Indicative asking range PKR 19–50 lakh, most listings 20–35 lakh (checked 29 Nov 2026) — one of the lowest entry prices in Gujranwala.",
    amenities: ["Low entry price", "Sialkot Bypass", "Gated society", "Good for first-time buyers"],
  },
  {
    slug: "wapda-town-1-kanal-plot",
    name: "1 Kanal Plot, Wapda Town — Gujranwala",
    location: "Wapda Town, Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "Wapda Town",
    type: "Plot",
    purpose: "buy",
    priceFrom: 40000000,
    currency: "PKR",
    configuration: "1 Kanal Residential Plot",
    beds: "—",
    baths: 0,
    area: "1 Kanal",
    status: "For Sale",
    handover: "Immediate transfer",
    paymentPlan: "Full payment",
    image: img("photo-1600607687939-ce8a6c25118c"),
    tagline: "A full Kanal in settled Wapda Town.",
    description:
      "A 1 Kanal residential plot in Wapda Town, Gujranwala. Indicative asking range PKR 4–5.52 crore (checked 29 Nov 2026) — confirm the live rate with the office before paying anything.",
    amenities: ["Settled town", "Large plot", "Wide streets", "Strong community"],
  },
  {
    slug: "satellite-town-1-kanal-house",
    name: "1 Kanal House, Satellite Town — Gujranwala",
    location: "Satellite Town, Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "Satellite Town",
    type: "House",
    purpose: "buy",
    priceFrom: 60000000,
    currency: "PKR",
    configuration: "5 Bed House",
    beds: "5",
    baths: 5,
    area: "1 Kanal",
    status: "Ready",
    handover: "Ready to move",
    paymentPlan: "Full payment / bank finance available",
    image: img("photo-1512917774080-9991f1c4c750"),
    tagline: "A large house in Gujranwala's oldest premium town.",
    description:
      "A 1 Kanal house in Satellite Town, Gujranwala. Indicative asking range PKR 6–15 crore (checked 29 Nov 2026) — central, fully settled, with shops, schools and hospitals nearby.",
    amenities: ["Central location", "Ready to move", "Near schools and hospitals", "Fully settled"],
  },
  {
    slug: "model-town-10-marla-house",
    name: "10 Marla House, Model Town — Gujranwala",
    location: "Model Town, Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "Model Town",
    type: "House",
    purpose: "buy",
    priceFrom: 70000000,
    currency: "PKR",
    configuration: "5 Bed House",
    beds: "5",
    baths: 5,
    area: "10 Marla",
    status: "Ready",
    handover: "Ready to move",
    paymentPlan: "Full payment / bank finance available",
    image: img("photo-1580587771525-78b9dba3b914"),
    tagline: "A 10 Marla house in established Model Town.",
    description:
      "A 10 Marla house in Model Town, Gujranwala. Indicative asking range PKR 7–8 crore (checked 29 Nov 2026) — confirm the live rate with the office before paying anything.",
    amenities: ["Established town", "Ready to move", "Central Gujranwala", "Near markets"],
  },
  {
    slug: "peoples-colony-4-marla-house",
    name: "4 Marla House, People's Colony — Gujranwala",
    location: "People's Colony, Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "People's Colony",
    type: "House",
    purpose: "buy",
    priceFrom: 13000000,
    currency: "PKR",
    configuration: "3 Bed House",
    beds: "3",
    baths: 3,
    area: "4 Marla",
    status: "Ready",
    handover: "Ready to move",
    paymentPlan: "Full payment",
    image: img("photo-1600047509807-ba8f99d2cdde"),
    tagline: "A small, affordable house in People's Colony.",
    description:
      "A 4 Marla house in People's Colony, Gujranwala. Indicative asking range PKR 1.3–1.4 crore (checked 29 Nov 2026) — a smaller, affordable house in a large established colony.",
    amenities: ["Affordable entry", "Ready to move", "Established colony", "Near markets"],
  },
  {
    slug: "garden-town-10-marla-plot",
    name: "10 Marla Plot, Garden Town — Gujranwala",
    location: "Garden Town Phase 3, Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "Garden Town",
    type: "Plot",
    purpose: "buy",
    priceFrom: 16500000,
    currency: "PKR",
    configuration: "10 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "10 Marla",
    status: "For Sale",
    handover: "Immediate transfer",
    paymentPlan: "Full payment",
    image: img("photo-1600566753086-00f18fb6b3ea"),
    tagline: "A 10 Marla plot in Garden Town Phase 3.",
    description:
      "A 10 Marla residential plot in Garden Town Phase 3, Gujranwala. Indicative asking range PKR 1.65–1.68 crore (checked 29 Nov 2026) — confirm the live rate with the office before paying anything.",
    amenities: ["Settled area", "Phase 3", "Wide streets", "Near markets"],
  },
  {
    slug: "gujranwala-cantt-1-kanal-plot",
    name: "1 Kanal Plot, Gujranwala Cantt — Rahwali",
    location: "Gujranwala Cantt, Rahwali",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "Gujranwala Cantt",
    type: "Plot",
    purpose: "buy",
    priceFrom: 50000000,
    currency: "PKR",
    configuration: "1 Kanal Residential Plot",
    beds: "—",
    baths: 0,
    area: "1 Kanal",
    status: "For Sale",
    handover: "Immediate transfer",
    paymentPlan: "Full payment",
    image: img("photo-1560448204-e02f11c3d0e2"),
    tagline: "A full Kanal in secure Cantt / Rahwali.",
    description:
      "A 1 Kanal residential plot in Gujranwala Cantt (Rahwali / Defence Phase 2). Indicative asking range around PKR 5 crore (checked 29 Nov 2026) — secure, clean and well-planned cantt area.",
    amenities: ["Secure cantt area", "Well-planned streets", "Near DC Colony", "Defence Phase 2"],
  },
  {
    slug: "royal-palm-city-5-marla-plot",
    name: "5 Marla Plot, Royal Palm City — Gujranwala",
    location: "Royal Palm City, Eminabad More, Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "Royal Palm City",
    type: "Plot",
    purpose: "buy",
    priceFrom: 6800000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    status: "For Sale",
    handover: "Immediate transfer",
    paymentPlan: "Full payment",
    image: img("photo-1522708323590-d24dbb6b0267"),
    tagline: "A 5 Marla plot in GDA-approved Royal Palm City.",
    description:
      "A 5 Marla residential plot in Royal Palm City, Eminabad More, Gujranwala. Indicative asking range around PKR 68 lakh (checked 29 Nov 2026) — GDA-approved society at a mid-range price.",
    amenities: ["GDA approved", "Eminabad More", "Gated society", "Mid-range price"],
  },
  {
    slug: "gepco-town-5-marla-plot",
    name: "5 Marla Plot, GEPCO Town — Gujranwala",
    location: "GEPCO Town, Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "GEPCO Town",
    type: "Plot",
    purpose: "buy",
    priceFrom: 2000000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    status: "For Sale",
    handover: "Immediate transfer",
    paymentPlan: "Full payment",
    image: img("photo-1546412414-e1885259563a"),
    tagline: "An affordable plot in settled GEPCO Town.",
    description:
      "A 5 Marla residential plot in GEPCO Town, Gujranwala. Indicative range PKR 20–40 lakh (checked 29 Nov 2026) — an affordable settled option; confirm the live rate with the office.",
    amenities: ["Established town", "Affordable entry", "Wide streets", "Near markets"],
  },
  {
    slug: "johar-city-5-marla-plot",
    name: "5 Marla Plot, Johar City — Gujranwala",
    location: "Johar City, Gujranwala",
    city: "Gujranwala",
    country: "Gujranwala, Pakistan",
    developer: "Johar City",
    type: "Plot",
    purpose: "buy",
    priceFrom: 1500000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    status: "For Sale",
    handover: "Immediate transfer",
    paymentPlan: "Full payment",
    image: img("photo-1518684079-3c830dcef090"),
    tagline: "The lowest entry price in Gujranwala.",
    description:
      "A 5 Marla residential plot in Johar City, Gujranwala. Indicative range PKR 15–30 lakh (checked 29 Nov 2026) — the lowest entry price in this guide; confirm the live rate with the office.",
    amenities: ["Lowest entry price", "Developing society", "Good for investors", "Near main roads"],
  },
];

export function getArea(slug: string): GujranwalaArea | undefined {
  return gujranwalaAreas.find((a) => a.slug === slug);
}

export const gujranwalaSources = [
  { name: "Zameen.com area guides and listings", url: "https://www.zameen.com/" },
  { name: "ilaan.com Gujranwala prices guide (15 Nov 2026)", url: "https://www.ilaan.com/blog/house-for-sale-in-gujranwala-2026-prices-by-area-and-what-to-check-before-you-buy" },
  { name: "which.pk — DHA Gujranwala prices", url: "https://which.pk/property/gujranwala/dha-gujranwala/" },
  { name: "pakera.pk — FBR per-marla rates (SRO 1691(I)/2024, amended SRO 653(I)/2026)", url: "https://pakera.pk/" },
];
