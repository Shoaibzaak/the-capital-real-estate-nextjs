/**
 * FREE AI CHAT ASSISTANT — client-side knowledge base, no API, no key, no cost.
 *
 * This file is the whole "brain". It answers ONLY from the site's own data:
 * listings, Gujranwala areas, DHA sectors and prices, services, office,
 * team and hours. The DHA price data comes from the DHA Sector Pricing
 * Ranges Google Sheet (src/lib/prices.ts) when the page passes it in — see
 * `PriceData` below — and falls back to the prices baked into
 * src/data/projects.ts, which are kept in sync with the Sheet. It never
 * invents a price, a phone number or a listing that is not in the data.
 * When it does not know, it says so and points to the office email.
 *
 * The site is Gujranwala-only: DHA Gujranwala, DC Colony, Garden Town,
 * GEPCO Town, Ajwa City, Royal Palm City and Citi Housing.
 *
 * TO PLUG IN A REAL LLM LATER (optional, paid/free-tier key needed):
 *   1. Create an API route that calls your LLM with the question + a short
 *      summary of this same static data as context.
 *   2. In AiAssistant.tsx, replace the local answerQuestion() call with a
 *      fetch to /api/chat (see src/app/api/chat/route.ts — currently a stub).
 *   3. Keep answerQuestion() as the offline fallback when the API is down.
 */

import { agency, allListings, dhaFacts, dhaSectors, formatLakh, formatPrice, services, team, type DhaSector } from "@/data/projects";
import { CHECKED_ON, gujranwalaAreas } from "@/data/gujranwala-areas";

export const QUICK_QUESTIONS = [
  "What is the price of a 5 Marla plot in Sector A?",
  "Which sector is cheapest for 5 Marla?",
  "Tell me about Ajwa City Gujranwala",
  "Where is your office and what are your hours?",
];

const DISCLAIMER = ` (Indicative prices, checked ${CHECKED_ON} — confirm the live rate with our office before paying anything.)`;

function areaAnswer(area: (typeof gujranwalaAreas)[number]): string {
  const rows = area.priceGuide
    .map((r) => `• ${r.size} ${r.category}: ${formatLakh(r.lowLakh)} – ${formatLakh(r.highLakh)} — ${r.note}`)
    .join("\n");
  return `${area.name} — ${area.location}.\n${area.description}\nSizes: ${area.sizes}.\n\nIndicative prices:\n${rows}${DISCLAIMER}\n\nSee the full page: /gujranwala-areas/${area.slug}`;
}

function projectAnswer(name: string): string {
  const p = allListings.find((x) => x.name.toLowerCase().includes(name.toLowerCase()));
  if (!p) return "";
  // A plot has no size yet, so its area is "—" — don't show that empty detail.
  const areaPart = p.area && p.area !== "—" ? ` · ${p.area}` : "";
  return `${p.name} — ${p.location}, ${p.country}.\n${p.tagline}\nStarting from ${formatPrice(p)} (indicative, checked ${CHECKED_ON}).\n${p.configuration}${areaPart} · ${p.status} · Handover: ${p.handover}.\n${p.description}\n\nSee it here: /projects/${p.slug}`;
}

function teamAnswer(): string {
  return `Our team:\n${team
    .map((m) => `• ${m.name} — ${m.role}${m.phoneDisplay ? ` — call / WhatsApp ${m.phoneDisplay}` : ""}`)
    .join("\n")}\n\nOffice: ${agency.address}\nOffice phone / WhatsApp: ${agency.phoneDisplay}\nEmail: ${agency.email}\nHours: ${agency.hours}`;
}

/** Live DHA price data — passed in by the page (from the Google Sheet); falls back to the code data. */
export interface PriceData {
  /** Every DHA sector in the Sheet. */
  sectors: DhaSector[];
  /** Display date, e.g. "7 December 2026". */
  checkedOn: string;
}

const FALLBACK_DATA: PriceData = { sectors: dhaSectors, checkedOn: dhaFacts.checkedOn };

/** "5 marla" / "10 Marla" / "1 kanal" / "2 Kanal" / "4 Marla" / "8 Marla" → "5 Marla" etc. */
function parseSize(q: string): string | null {
  const m = q.match(/(\d+)\s*(marla|kanal)/);
  if (!m) return null;
  const unit = m[2] === "marla" ? "Marla" : "Kanal";
  return `${m[1]} ${unit}`;
}

/** Sector names the visitor might type — mapped to the Sheet's sector names. */
const SECTOR_ALIASES: [RegExp, string][] = [
  [/\bcz\s*-?\s*1\b/, "Commercial Zone 1"],
  [/\bcz\s*-?\s*2\b/, "Commercial Zone 2"],
  [/\bcz\s*-?\s*3\b/, "Commercial Zone 3"],
  [/commercial zone 1/, "Commercial Zone 1"],
  [/commercial zone 2/, "Commercial Zone 2"],
  [/commercial zone 3/, "Commercial Zone 3"],
  [/executive block/, "Executive Block"],
  [/rachna/, "Rachna Villas"],
  [/sector\s+([a-z])\b/, ""],
];
function parseSector(q: string): string | null {
  for (const [re, name] of SECTOR_ALIASES) {
    const m = q.match(re);
    if (!m) continue;
    if (name) return name;
    const letter = m[1].toUpperCase();
    return `Sector ${letter}`;
  }
  return null;
}

/** "5 Marla PKR 45–55 lakh" — the range for one size inside a sector's priceNote. */
function rangeForSector(sector: DhaSector, size: string): string | null {
  const part = sector.priceNote
    .split("·")
    .map((x) => x.trim())
    .find((x) => x.toLowerCase().startsWith(size.toLowerCase()));
  return part ?? null;
}

/** One size across a list of sectors: "• Sector A — 5 Marla PKR 45–55 lakh". */
function sizeAcrossSectors(sectors: DhaSector[], size: string): string[] {
  const lines: string[] = [];
  for (const s of sectors) {
    const r = rangeForSector(s, size);
    if (r) lines.push(`• ${s.sector} — ${r}`);
  }
  return lines;
}

/** Cheapest range for a size across sectors, as "Sector K — 5 Marla PKR 23–35 lakh". */
function cheapestForSize(sectors: DhaSector[], size: string): string | null {
  let best: { n: number; line: string } | null = null;
  for (const s of sectors) {
    const r = rangeForSector(s, size);
    if (!r) continue;
    const m = r.match(/PKR\s+([\d.]+)(?:\s*–\s*[\d.]+)?\s*(lakh|crore)/);
    if (!m) continue;
    const n = Number(m[1]) * (m[2] === "crore" ? 100 : 1);
    if (!best || n < best.n) best = { n, line: `${s.sector} — ${r}` };
  }
  return best?.line ?? null;
}

export function answerQuestion(raw: string, data?: PriceData): string {
  const q = raw.toLowerCase().trim();
  const { sectors, checkedOn } = data ?? FALLBACK_DATA;
  const disclaimer = ` (Indicative prices, checked ${checkedOn} — confirm the live rate with our office before paying anything.)`;
  if (!q) return "Ask me about a DHA sector price, a Gujranwala society, a plot or file, our team, or our office — or tap one of the quick questions below.";

  // Greeting
  if (/^(hi|hello|salam|assalam|hey|aoa)\b/.test(q) || q === "hi" || q === "hello") {
    return "Hello! I'm the Capital Real Estate assistant. I can help with property prices in Gujranwala (DHA, DC Colony, Citi Housing, Ajwa City and more), and our services. What are you looking for — a plot, a house, or an investment?";
  }

  // Team / CEO / Marketing Manager
  if (q.includes("zahid") || q.includes("waseem") || q.includes("ceo") || q.includes("marketing manager") || q.includes("team") || q.includes("who runs") || q.includes("owner") || q.includes("manager")) {
    return teamAnswer();
  }

  // Contact / office / hours / location
  if (q.includes("office") || q.includes("address") || q.includes("location") || q.includes("where are you") || q.includes("visit")) {
    return `Our office is at ${agency.address}.\nEmail: ${agency.email}\nHours: ${agency.hours}\nPhone / WhatsApp: ${agency.phoneDisplay}. The fastest way to reach us is WhatsApp — tap the green WhatsApp button and tell us the area, size and budget and we will reply with the live rate.\n\nTeam: Zahid Khan (CEO) and Waseem Akram (Marketing Manager, ${team[1].phoneDisplay}).`;
  }
  if (q.includes("hour") || q.includes("open") || q.includes("timing") || q.includes("when")) {
    return `We are open ${agency.hours}. You can email us any time at ${agency.email} and we will get back to you.`;
  }
  if (q.includes("email") || q.includes("contact") || q.includes("phone") || q.includes("number") || q.includes("whatsapp")) {
    return `Email: ${agency.email}\nOffice: ${agency.address}\nHours: ${agency.hours}\nPhone / WhatsApp: ${agency.phoneDisplay} — message us on WhatsApp with the area, size and budget you are interested in.\nMarketing Manager Waseem Akram: ${team[1].phoneDisplay}.`;
  }

  // Cheapest / best / compare
  if (q.includes("cheapest") || q.includes("lowest price") || q.includes("low budget") || q.includes("affordable")) {
    const d5 = cheapestForSize(sectors, "5 Marla");
    return `The cheapest entry points in Gujranwala (indicative, checked ${checkedOn}):\n• DHA Gujranwala — ${d5 ?? "5 Marla plot from PKR 23 lakh"}\n• GEPCO Town — 5 Marla plot from PKR 20 lakh\n• Ajwa City — 5 Marla plot from PKR 23 lakh (3-year instalments)\n• Citi Housing — 5 Marla plot from PKR 47 lakh\n• DC Colony — 5 Marla plot from PKR 90 lakh\nA file is NOT a located plot — always verify allocation and dues before paying. Tell me your budget and I can suggest the best fit.`;
  }
  if (q.includes("best") && (q.includes("invest") || q.includes("area") || q.includes("society"))) {
    return `For investment, most buyers look at DHA Gujranwala (located plots from PKR 23 lakh), Citi Housing (full NOC, Phase 1 sold out), DC Colony (settled, strong resale) and Ajwa City (new society, 3-year instalment plan). For living, DC Colony and Garden Town are the settled choices. Tell me your budget and whether you want to live there or invest, and I will narrow it down.`;
  }

  // Any price by sector + size, straight from the DHA rate sheet
  const wantSize = parseSize(q);
  const wantSector = parseSector(q);
  if ((wantSize || wantSector) && (q.includes("price") || q.includes("cost") || q.includes("rate") || q.includes("how much") || q.includes("marla") || q.includes("kanal") || q.includes("sector") || q.includes("plot") || q.includes("commercial zone") || q.includes("executive block") || q.includes("rachna"))) {
    if (wantSector && wantSize) {
      // A sector name can match more than one row (e.g. "Commercial Zone 2"
      // has a North and a South row) — answer with every match.
      const rows = sectors.filter((x) => x.sector === wantSector || x.sector.startsWith(`${wantSector} `));
      if (rows.length > 0) {
        const lines = rows
          .map((row) => {
            const range = rangeForSector(row, wantSize);
            return range ? `• ${row.sector} — ${range}` : null;
          })
          .filter((x): x is string => x !== null);
        if (lines.length > 0) {
          return `${wantSize} in ${wantSector} (indicative, checked ${checkedOn}):\n${lines.join("\n")}${disclaimer}\n\nFull guide: /dha-gujranwala — or WhatsApp ${agency.phoneDisplay} for the live rate.`;
        }
        return `We don't have a ${wantSize} rate listed for ${wantSector} in our rate sheet right now. WhatsApp ${agency.phoneDisplay} with the sector and size and the office will check the live rate for you.`;
      }
      return `I don't recognise that sector — we cover Sectors A to Q, Executive Block and Commercial Zones 1–3 in DHA Gujranwala. Tell me the sector and size (for example "10 Marla in Sector C") and I will give you the exact range.`;
    }
    if (wantSize && !wantSector) {
      const lines = sizeAcrossSectors(sectors, wantSize);
      if (lines.length > 0) {
        return `${wantSize} plots in DHA Gujranwala (indicative, checked ${checkedOn}):\n${lines.join("\n")}${disclaimer}\n\nFull guide: /dha-gujranwala — or WhatsApp ${agency.phoneDisplay} for the live rate on a specific plot.`;
      }
      return `We don't have a ${wantSize} rate in our DHA rate sheet right now. WhatsApp ${agency.phoneDisplay} with the size and budget and the office will check the live rate for you.`;
    }
    if (wantSector && !wantSize) {
      const row = sectors.find((x) => x.sector === wantSector) ??
        sectors.find((x) => x.sector.startsWith(wantSector));
      if (row) {
        return `${row.sector} — ${row.sizes}: ${row.priceNote} (indicative, checked ${checkedOn}).${disclaimer}\n\nFull guide: /dha-gujranwala.`;
      }
    }
  }

  // Specific Gujranwala area — match by name / short name
  for (const a of gujranwalaAreas) {
    const keys = [a.name.toLowerCase(), a.shortName.toLowerCase(), a.slug.replace(/-/g, " ")];
    if (keys.some((k) => q.includes(k))) return areaAnswer(a);
  }

  // DHA sectors list
  if (q.includes("sector")) {
    return `DHA Gujranwala sectors (checked ${checkedOn}):\n` +
      sectors.map((s) => `• ${s.sector} — ${s.sizes}: ${s.priceNote}`).join("\n") +
      `${disclaimer}\n\nFull guide: /dha-gujranwala`;
  }

  // DHA intro / DHA price by size only
  if (q.includes("dha")) {
    const size = parseSize(q);
    if (size) {
      const lines = sizeAcrossSectors(sectors, size);
      if (lines.length > 0) {
        return `DHA Gujranwala — ${size} (indicative, checked ${checkedOn}):\n` +
          lines.join("\n") +
          `${disclaimer}\n\nFull sector table: /dha-gujranwala`;
      }
    }
    return `DHA Gujranwala is on Main GT Road — about 11,000 kanal, Sectors A to Q. Located 5 Marla plots from PKR 23 lakh (Sector K).${disclaimer}\n\nFull price guide by sector: /dha-gujranwala — and our office is inside DHA at ${agency.address}.`;
  }

  // Generic price question for a named listing
  if (q.includes("price") || q.includes("cost") || q.includes("rate") || q.includes("how much")) {
    const hit = allListings.find((p) => q.includes(p.name.toLowerCase().split(",")[0].toLowerCase()));
    if (hit) return projectAnswer(hit.name);
    const starts = [
      cheapestForSize(sectors, "5 Marla"),
      cheapestForSize(sectors, "10 Marla"),
      cheapestForSize(sectors, "1 Kanal"),
    ].filter((x): x is string => x !== null);
    return `Prices depend on the area and size. A few starting points (indicative, checked ${checkedOn}):\n${starts.map((x) => `• ${x}`).join("\n")}\nTell me the society and size (for example "10 Marla in Citi Housing") and I will give you the exact range.`;
  }

  // Services
  if (q.includes("buy") || q.includes("sell") || q.includes("service") || q.includes("consult")) {
    return `We offer three services:\n${services.map((s) => `• ${s.title}: ${s.summary}`).join("\n")}\n\nMore detail: /services — or email ${agency.email} with your requirement.`;
  }
  if (q.includes("plot") || q.includes("file") || q.includes("house") || q.includes("apartment")) {
    return `We have ${allListings.length} listings on the site right now — plots and houses in 7 Gujranwala areas. Use the search on the home page, or tell me the area and size (for example "5 Marla plot in DHA") and I will find it for you.`;
  }

  // Fallback — honest, no invention
  return `I don't have an answer for that in our listings yet — I only answer from our own property data, so I won't guess. You can ask me any DHA sector and size price (for example "5 Marla in Sector A" or "1 Kanal in Executive Block"). Please email ${agency.email} with your question (include the area, size and budget if it is about a property) and our team will reply. Or try one of these: "cheapest society in Gujranwala", "5 Marla plot in DHA", "tell me about Ajwa City".`;
}
