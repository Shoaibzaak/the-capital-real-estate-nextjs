/**
 * FREE AI CHAT ASSISTANT — client-side knowledge base, no API, no key, no cost.
 *
 * This file is the whole "brain". It answers ONLY from the site's own static
 * data (src/data/projects.ts + src/data/gujranwala-areas.ts): listings,
 * Gujranwala societies, DHA sectors, services, office and hours.
 * It never invents a price, a phone number or a listing that is not in the
 * data. When it does not know, it says so and points to the office email.
 *
 * TO PLUG IN A REAL LLM LATER (optional, paid/free-tier key needed):
 *   1. Create an API route that calls your LLM with the question + a short
 *      summary of this same static data as context.
 *   2. In AiAssistant.tsx, replace the local answerQuestion() call with a
 *      fetch to /api/chat (see src/app/api/chat/route.ts — currently a stub).
 *   3. Keep answerQuestion() as the offline fallback when the API is down.
 */

import { agency, allListings, dhaPriceGuide, dhaSectors, formatLakh, formatPrice, services } from "@/data/projects";
import { CHECKED_ON, gujranwalaAreas } from "@/data/gujranwala-areas";

export const QUICK_QUESTIONS = [
  "What is the price of a 5 Marla plot in DHA Gujranwala?",
  "Which Gujranwala society is cheapest?",
  "Tell me about Citi Housing Gujranwala",
  "What Samana projects do you have in Dubai?",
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
  return `${p.name} — ${p.location}, ${p.country}.\n${p.tagline}\nStarting from ${formatPrice(p)}${p.currency === "PKR" ? " (indicative, checked " + CHECKED_ON + ")" : ""}.\n${p.configuration} · ${p.area} · ${p.status} · Handover: ${p.handover}.\n${p.description}\n\nSee it here: /projects/${p.slug}`;
}

export function answerQuestion(raw: string): string {
  const q = raw.toLowerCase().trim();
  if (!q) return "Ask me about a Gujranwala society, a DHA plot, a Dubai project, or our office — or tap one of the quick questions below.";

  // Greeting
  if (/^(hi|hello|salam|assalam|hey|aoa)\b/.test(q) || q === "hi" || q === "hello") {
    return "Hello! I'm the Capital Real Estate assistant. I can help with property prices in Gujranwala (DHA, DC Colony, Citi Housing and more), Samana projects in Dubai, and our services. What are you looking for — a plot, a house, or an investment?";
  }

  // Contact / office / hours / location
  if (q.includes("office") || q.includes("address") || q.includes("location") || q.includes("where are you") || q.includes("visit")) {
    return `Our office is at ${agency.address}.\nEmail: ${agency.email}\nHours: ${agency.hours}\nPhone / WhatsApp: ${agency.phoneDisplay}. The fastest way to reach us is WhatsApp — tap the green WhatsApp button and tell us the area, size and budget and we will reply with the live rate.`;
  }
  if (q.includes("hour") || q.includes("open") || q.includes("timing") || q.includes("when")) {
    return `We are open ${agency.hours}. You can email us any time at ${agency.email} and we will get back to you.`;
  }
  if (q.includes("email") || q.includes("contact") || q.includes("phone") || q.includes("number") || q.includes("whatsapp")) {
    return `Email: ${agency.email}\nOffice: ${agency.address}\nHours: ${agency.hours}\nPhone / WhatsApp: ${agency.phoneDisplay} — message us on WhatsApp with the area, size and budget you are interested in.`;
  }

  // Cheapest / best / compare
  if (q.includes("cheapest") || q.includes("lowest price") || q.includes("low budget") || q.includes("affordable")) {
    return `The cheapest entry points in Gujranwala (indicative, checked ${CHECKED_ON}):\n• Johar City — 5 Marla plot from PKR 15 lakh\n• DHA Gujranwala — 5 Marla file from PKR 16.5 lakh\n• Master City — 5 Marla plot from PKR 19 lakh\n• GEPCO Town — 5 Marla plot from PKR 20 lakh\n• DHA Gujranwala — located 5 Marla plot (Sector K) from PKR 27 lakh\nA file is NOT a located plot — always verify allocation and dues before paying. Tell me your budget and I can suggest the best fit.`;
  }
  if (q.includes("best") && (q.includes("invest") || q.includes("area") || q.includes("society"))) {
    return `For investment, most buyers look at DHA Gujranwala (files from PKR 16.5 lakh, possession live in Sectors C & G), Citi Housing (full NOC, Phase 1 sold out) and DC Colony (settled, strong resale). For living, Satellite Town, Model Town and DC Colony are the settled, central choices. Tell me your budget and whether you want to live there or invest, and I will narrow it down.`;
  }

  // Specific Gujranwala area — match by name / short name
  for (const a of gujranwalaAreas) {
    const keys = [a.name.toLowerCase(), a.shortName.toLowerCase(), a.slug.replace(/-/g, " ")];
    if (keys.some((k) => q.includes(k))) return areaAnswer(a);
  }
  // "5 marla in dha" style price questions
  if (q.includes("dha")) {
    const size = q.includes("1 kanal") ? "1 Kanal" : q.includes("10 marla") ? "10 Marla" : q.includes("5 marla") ? "5 Marla" : q.includes("2 kanal") ? "2 Kanal" : q.includes("4 marla") ? "4 Marla" : "";
    if (size) {
      const rows = dhaPriceGuide.filter((r) => r.size === size);
      if (rows.length) {
        return `DHA Gujranwala — ${size} (indicative, checked ${CHECKED_ON}):\n` +
          rows.map((r) => `• ${r.category}: ${formatLakh(r.lowLakh)} – ${formatLakh(r.highLakh)} — ${r.note}`).join("\n") +
          `${DISCLAIMER}\n\nFull sector table: /dha-gujranwala`;
      }
    }
    if (q.includes("sector")) {
      return `DHA Gujranwala sectors (checked ${CHECKED_ON}):\n` +
        dhaSectors.map((s) => `• ${s.sector} — ${s.status}, ${s.sizes}: ${s.priceNote}`).join("\n") +
        `${DISCLAIMER}\n\nFull guide: /dha-gujranwala`;
    }
    if (q.includes("file")) {
      return `DHA Gujranwala files (unallocated, indicative, checked ${CHECKED_ON}):\n• 5 Marla file: PKR 16.5–18.1 lakh\n• 10 Marla file: PKR 29–31.2 lakh\n• 1 Kanal file: PKR 54–55 lakh\n• 4 Marla commercial file: PKR 82.5–91.5 lakh\nA file is NOT a located plot. Verify allocation, dues and transfer status with DHA before paying token money.`;
    }
    return `DHA Gujranwala is on Main GT Road — about 11,000 kanal, Sectors A to Q. Possession is live in Sectors C and G; Sectors K and L are construction-ready. 5 Marla files from PKR 16.5 lakh, located 5 Marla plots from PKR 27 lakh (Sector K).${DISCLAIMER}\n\nFull price guide by sector: /dha-gujranwala — and our office is inside DHA at ${agency.address}.`;
  }

  // Samana / Dubai projects
  if (q.includes("samana") || q.includes("dubai") || q.includes("waves") || q.includes("california") || q.includes("barari") || q.includes("golf") || q.includes("skyros")) {
    const hit = ["samana waves 2", "samana california 2", "samana barari views 2", "samana barari views", "samana golf views", "samana skyros"]
      .find((n) => q.includes(n));
    if (hit) return projectAnswer(hit);
    return `Our Dubai off-plan projects (Samana Developers, starting prices):\n• Samana Waves 2, JVC — from AED 1,100,000\n• Samana California 2, Al Furjan — from AED 1,250,000\n• Samana Barari Views, Majan — from AED 1,450,000\n• Samana Golf Views, Dubai Sports City — from AED 980,000\n• Samana Skyros, Arjan — from AED 1,050,000\n• Samana Barari Views 2, Majan — from AED 1,500,000\nAll have private pools and 8-year / 1%-monthly style payment plans. Ask me about one by name, or see them all at /projects.`;
  }

  // Generic price question for a named listing
  if (q.includes("price") || q.includes("cost") || q.includes("rate") || q.includes("how much")) {
    const hit = allListings.find((p) => q.includes(p.name.toLowerCase().split(",")[0].toLowerCase()));
    if (hit) return projectAnswer(hit.name);
    return `Prices depend on the area and size. A few starting points (indicative, checked ${CHECKED_ON}):\n• DHA Gujranwala 5 Marla file — PKR 16.5 lakh\n• Master City 5 Marla plot — PKR 19 lakh\n• Citi Housing 5 Marla plot — PKR 47 lakh\n• DC Colony 5 Marla plot — PKR 90 lakh\n• Samana Golf Views, Dubai — AED 980,000\nTell me the society and size (for example "10 Marla in Citi Housing") and I will give you the exact range.`;
  }

  // Services
  if (q.includes("buy") || q.includes("sell") || q.includes("service") || q.includes("consult")) {
    return `We offer three services:\n${services.map((s) => `• ${s.title}: ${s.summary}`).join("\n")}\n\nMore detail: /services — or email ${agency.email} with your requirement.`;
  }
  if (q.includes("plot") || q.includes("file") || q.includes("house") || q.includes("apartment")) {
    return `We have ${allListings.length} listings on the site right now — plots, houses and apartments in Gujranwala, Lahore and Dubai. Use the search on the home page, or tell me the area and size (for example "5 Marla plot in DHA") and I will find it for you.`;
  }

  // Fallback — honest, no invention
  return `I don't have an answer for that in our listings yet — I only answer from our own property data, so I won't guess. Please email ${agency.email} with your question (include the area, size and budget if it is about a property) and our team will reply. Or try one of these: "cheapest society in Gujranwala", "5 Marla plot in DHA", "Samana projects in Dubai".`;
}
